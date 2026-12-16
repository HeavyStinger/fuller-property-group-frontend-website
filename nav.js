const drops = () => document.querySelectorAll('details[data-fpg-drop]');
document.addEventListener('click', e => drops().forEach(d => {
  if (!d.contains(e.target) || e.target.closest('a')) d.open = false;
}));
document.addEventListener('keydown', e => { if (e.key === 'Escape') drops().forEach(d => d.open = false); });
// Maps only react once you click them, so scrolling the page never gets stuck on a map.
(() => {
  const touch = matchMedia('(hover: none)').matches;
  const css = '.fpg-map-guard{position:absolute;inset:0;z-index:1200;display:flex;align-items:center;justify-content:center;margin:0;padding:0;border:0;border-radius:inherit;background:transparent;cursor:pointer;transition:background-color .3s ease}'
    + '.fpg-map-guard[hidden]{display:none}'
    + '.fpg-map-guard span{padding:8px 16px;border-radius:999px;background:rgba(22,24,26,.85);color:#fff;font:600 14.562px/1.3 "Public Sans",system-ui,sans-serif;opacity:0;transform:translateY(4px);transition:opacity .3s ease,transform .3s ease;pointer-events:none}'
    + '.fpg-map-guard:hover,.fpg-map-guard:focus-visible{background:rgba(22,24,26,.14)}'
    + '.fpg-map-guard:hover span,.fpg-map-guard:focus-visible span{opacity:1;transform:none}'
    + '@media (hover:none){.fpg-map-guard span{position:absolute;left:12px;bottom:12px;opacity:1;transform:none}}';
  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');
  const arm = c => {
    if (c.dataset.fpgGuard) return;
    c.dataset.fpgGuard = '1';
    const o = document.createElement('button');
    o.type = 'button';
    o.className = 'fpg-map-guard';
    o.setAttribute('aria-label', 'Use the map');
    o.innerHTML = '<span>' + (touch ? 'Tap' : 'Click') + ' to use the map</span>';
    // keep wheel, double-click and touch gestures away from the map while it is locked
    ['wheel', 'dblclick', 'mousedown', 'pointerdown', 'touchstart'].forEach(t => o.addEventListener(t, e => e.stopPropagation(), { passive: true }));
    o.addEventListener('click', e => { e.stopPropagation(); o.hidden = true; c.classList.add('fpg-map-live'); });
    c._fpgLock = () => { o.hidden = false; c.classList.remove('fpg-map-live'); };
    c.addEventListener('mouseleave', e => { if (!e.buttons && c.classList.contains('fpg-map-live')) c._fpgLock(); });
    c.appendChild(o);
  };
  const live = () => document.querySelectorAll('.leaflet-container.fpg-map-live');
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; document.querySelectorAll('.leaflet-container').forEach(arm); });
  }).observe(document.documentElement, { childList: true, subtree: true });
  document.querySelectorAll('.leaflet-container').forEach(arm);
  document.addEventListener('pointerdown', e => live().forEach(c => { if (!c.contains(e.target)) c._fpgLock(); }), true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') live().forEach(c => c._fpgLock()); });
})();
document.head.insertAdjacentHTML('beforeend',
  '<style>header>div[class*="overflow-hidden"]{transition:max-height .35s cubic-bezier(.4,0,.2,1),opacity .3s ease,border-color .3s ease}</style>');
// Open saved pages with a normal page load, because a plain file server
// can't answer the requests the site makes when it switches pages by itself.
const saved = new Set(["/", "/about", "/contact", "/cookie-policy", "/faq", "/legal-disclaimer", "/list-your-property", "/listing-guidelines", "/listing-plans", "/login", "/payment-methods", "/privacy", "/properties/beachfront-villa-on-ambergris-caye-6b05fed153605703eb68d904", "/properties/caye-caulker-guest-house-6b05fed153605703eb68d90b", "/properties/hilltop-building-lot-in-belmopan-6b05fed153605703eb68d909", "/properties/hopkins-beach-house-6b05fed153605703eb68d90d", "/properties/jungle-eco-lodge-near-san-ignacio-6b05fed153605703eb68d906", "/properties/marina-condo-in-belize-city-6b05fed153605703eb68d907", "/properties/private-island-retreat-6b05fed153605703eb68d905", "/properties/riverfront-farm-in-toledo-6b05fed153605703eb68d90c", "/properties/sea-view-cottage-for-rent-6b05fed153605703eb68d908", "/properties/waterfront-commercial-space-6b05fed153605703eb68d90a", "/property-verification", "/refund-policy", "/register", "/report-listing", "/safety", "/sell", "/services", "/subdivisions/6b09e970b17ad2ac94677d90", "/subdivisions/6b09e970b17ad2ac94677d91", "/subdivisions/6b09e970b17ad2ac94677d92", "/subdivisions/6b09e970b17ad2ac94677d93", "/subdivisions/6b09e970b17ad2ac94677d94", "/subdivisions/6b09ec3d0e1e87d31f522e0a", "/subdivisions/6b09ec3d0e1e87d31f522e0b", "/subdivisions/6b09ec3d0e1e87d31f522e0c", "/subdivisions/6b09ec3d0e1e87d31f522e0d", "/subdivisions/6b09ec3d0e1e87d31f522e0e", "/terms"]);
window.addEventListener('click', e => {
  const a = e.target.closest?.('a[href]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.target) return;
  const url = new URL(a.href);
  if (url.origin === location.origin && saved.has(url.pathname.replace(/\/$/, '') || '/')) e.stopPropagation();
}, true);
