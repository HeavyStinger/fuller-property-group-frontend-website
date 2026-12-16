"""Run by the GitHub Pages workflow, never by hand and never in the working folder.

    python .github/scripts/base_path.py --out dist --base /repo-name

Copies the site into --out and puts it under /repo-name, because GitHub serves a normal
repository at username.github.io/repo-name/ while the site's links start at "/".
Covers page links, /assets and /media, the router base path and the saved listings.
The files in the repository are not changed.
"""
import argparse
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

ap = argparse.ArgumentParser()
ap.add_argument("--out", required=True)
ap.add_argument("--base", required=True)
args = ap.parse_args()

BASE = "/" + args.base.strip().strip("/")
OUT = Path(args.out).resolve()
if OUT == ROOT or OUT in ROOT.parents:
    raise SystemExit("--out must not be the site folder or one of its parents")


def once(text, old, new, what):
    if text.count(old) != 1:
        raise SystemExit(f"base_path: expected exactly one {what}, found {text.count(old)}")
    return text.replace(old, new)


if OUT.exists():
    shutil.rmtree(OUT)
SKIP = shutil.ignore_patterns(".git", ".github", ".gitignore", "test*.html", "dist", "node_modules")
shutil.copytree(ROOT, OUT, ignore=lambda d, n: set(SKIP(d, n)) | {x for x in n if (Path(d) / x).resolve() == OUT})

ATTR = re.compile(r'(\b(?:href|src|action)=")/(?!/)')
ASSET = re.compile(r"(?<![\w./:-])/(assets|media)/")
RAWHREF = re.compile(r"(href:`)/(?=[a-z])")
PRELOAD = "j=function(e){return`/`+e}"
START = "e.update({basepath:``,serializationAdapters:t})"
patched = {"preload": 0, "router": 0, "nav": 0}

for f in OUT.rglob("*"):
    if not f.is_file() or f.suffix not in {".html", ".js", ".css", ".json"}:
        continue
    t = o = f.read_text(encoding="utf-8")

    if f.suffix == ".html":
        t = ATTR.sub(lambda m: m.group(1) + BASE + "/", t)
        t = re.sub(r"(<head[^>]*>)", lambda m: m.group(1) + f'<script>window.__FPG_BASE="{BASE}"</script>', t, count=1)
    t = ASSET.sub(lambda m: BASE + "/" + m.group(1) + "/", t)
    t = RAWHREF.sub(lambda m: m.group(1) + BASE + "/", t)

    if PRELOAD in t:
        t = t.replace(PRELOAD, "j=function(e){return(globalThis.__FPG_BASE||``)+`/`+e}")
        patched["preload"] += 1
    if f.suffix == ".js" and START in t:
        t = once(t, START, "e.update({basepath:globalThis.__FPG_BASE||``,serializationAdapters:t})", "router start")
        t = once(t, "import(`/local-data.js`)", f"import(`{BASE}/local-data.js`)", "local-data import")
        patched["router"] += 1
    if f.name == "nav.js":
        t = once(t, "url.pathname.replace(", "url.pathname.slice((window.__FPG_BASE || '').length).replace(", "nav path check")
        patched["nav"] += 1

    if t != o:
        f.write_text(t, encoding="utf-8", newline="")

if not all(patched.values()):
    raise SystemExit(f"base_path: a patch did not apply: {patched}")
(OUT / ".nojekyll").write_text("", encoding="utf-8")
print(f"built {sum(1 for p in OUT.rglob('*') if p.is_file())} files in {OUT} under {BASE}")
