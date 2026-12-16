import{a as e,n as t,t as n}from"./jsx-runtime-BiX_BIZ9.js";import{t as r}from"./useNavigate-B5SQ2a3E.js";import{t as i}from"./useServerFn-CNz3PrJ7.js";import{t as a}from"./utils-FREdMtAG.js";import{t as o}from"./PropertyCard-BeLTbRQt.js";import{t as s}from"./SiteLayout-CyHUzOT3.js";import{t as c}from"./house-DFcz4-6p.js";import{t as l}from"./loader-circle-DEKPL45U.js";import{t as u}from"./map-pin-CBzjzJ5c.js";import{t as d}from"./x-DjXExgx_.js";import{a as f,i as p,n as m,o as h,r as g}from"./price-ranges-D79HFcza.js";import{Cn as _,dt as v,ft as y,gt as b,ht as x,mt as S,pt as C,ut as w,yn as T,yt as E}from"./index-DDZ6HBHd.js";import{a as D,i as O,r as k,t as A}from"./constants-Bb2Z5GZb.js";import{t as j}from"./PageHero-DZapM_NT.js";import{t as M}from"./MapFrame-DGPj5vRA.js";import{t as N}from"./SaveSearchButton-DQJlW4Gk.js";var P=T(`LayoutGrid`,[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`,key:`6d4xhi`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`,key:`nxv5o0`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}]]),F=T(`Map`,[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,key:`169xi5`}],[`path`,{d:`M15 5.764v15`,key:`1pn4in`}],[`path`,{d:`M9 3.236v15`,key:`1uimfh`}]]),I=T(`SlidersHorizontal`,[[`line`,{x1:`21`,x2:`14`,y1:`4`,y2:`4`,key:`obuewd`}],[`line`,{x1:`10`,x2:`3`,y1:`4`,y2:`4`,key:`1q6298`}],[`line`,{x1:`21`,x2:`12`,y1:`12`,y2:`12`,key:`1iu8h1`}],[`line`,{x1:`8`,x2:`3`,y1:`12`,y2:`12`,key:`ntss68`}],[`line`,{x1:`21`,x2:`16`,y1:`20`,y2:`20`,key:`14d8ph`}],[`line`,{x1:`12`,x2:`3`,y1:`20`,y2:`20`,key:`m0wm8r`}],[`line`,{x1:`14`,x2:`14`,y1:`2`,y2:`6`,key:`14e1ph`}],[`line`,{x1:`8`,x2:`8`,y1:`10`,y2:`14`,key:`1i6ji0`}],[`line`,{x1:`16`,x2:`16`,y1:`18`,y2:`22`,key:`1lctlv`}]]),L=e(t(),1),R=n(),z=`w-full appearance-none border border-navy/15 bg-white px-3.5 py-3 font-body text-[13px] text-navy outline-none transition-colors focus:border-gold`;function B({label:e,value:t,onChange:n,options:r,placeholder:i,hint:a}){return(0,R.jsxs)(`label`,{className:`flex flex-col gap-1.5`,children:[(0,R.jsx)(`span`,{className:`field-label text-navy/50`,children:e}),(0,R.jsxs)(`span`,{className:`relative`,children:[(0,R.jsxs)(`select`,{value:t??``,onChange:e=>n(e.target.value),className:z,children:[i?(0,R.jsx)(`option`,{value:``,children:i}):null,r.map(e=>(0,R.jsx)(`option`,{value:e.value,children:e.label},e.value))]}),(0,R.jsx)(`span`,{className:`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-navy/40`,children:`▾`})]}),a?(0,R.jsx)(`span`,{className:`font-body text-[9.5px] font-medium uppercase tracking-[0.14em] text-navy/40`,children:a}):null]})}function V({active:e,onClick:t,children:n}){return(0,R.jsx)(`button`,{type:`button`,onClick:t,"aria-pressed":e,className:a(`border px-3 py-1.5 font-body text-[10px] font-medium uppercase tracking-[0.14em] transition-colors`,e?`border-navy bg-navy text-white`:`border-navy/15 text-navy/60 hover:border-navy/40`),children:n})}// The Properties filters, as designed in website/test-filters.html. build_sidebar.py puts this
// inside the page's compiled script, so these one-letter names come from there:
// R jsx runtime, L React, O property types, A districts, D sort options,
// C bedroom steps, y bathroom steps, x floor areas, S land areas, v amenities, h price ranges.
function fpgEl(type, props, ...children) {
  return (0, R.jsxs)(type, children.length ? { ...props, children } : { ...props });
}
function fpgShort(n) {
  return n >= 1e6 ? `BZ$${n / 1e6}M` : n >= 1e3 ? `BZ$${n / 1e3}k` : `BZ$${n}`;
}
function fpgSorts() {
  return D.map(o => (0, R.jsx)(`option`, { value: o.value, children: o.label }, o.value));
}
// A band's upper limit is saved one dollar short of the next band, so a price on the line counts once.
function fpgTop(n) {
  return (n + 1) % 100 === 0 ? n + 1 : n;
}
function H({ value, onChange, resultCount, load, children }) {
  const el = fpgEl;
  const [query, setQuery] = (0, L.useState)(value.q || ``);
  const [open, setOpen] = (0, L.useState)(false);
  const [all, setAll] = (0, L.useState)(null); // every listing, for the counts and price chart
  const [menu, setMenu] = (0, L.useState)(null); // which drop-down beside the search box is open
  const amenities = Array.isArray(value.amenities) ? value.amenities : [];

  (0, L.useEffect)(() => { setQuery(value.q || ``); }, [value.q]);
  (0, L.useEffect)(() => {
    if ((value.q || ``) === query) return;
    const timer = setTimeout(() => onChange({ q: query || void 0 }), 450);
    return () => clearTimeout(timer);
  }, [query, value.q, onChange]);
  (0, L.useEffect)(() => {
    if (!open) return;
    const onKey = e => { if (e.key === `Escape`) setOpen(false); };
    document.addEventListener(`keydown`, onKey);
    return () => document.removeEventListener(`keydown`, onKey);
  }, [open]);
  (0, L.useEffect)(() => {
    if (!menu) return;
    const onPress = e => { if (!e.target.closest(`.fpg-pop`)) setMenu(null); };
    const onKey = e => { if (e.key === `Escape`) setMenu(null); };
    document.addEventListener(`pointerdown`, onPress);
    document.addEventListener(`keydown`, onKey);
    return () => { document.removeEventListener(`pointerdown`, onPress); document.removeEventListener(`keydown`, onKey); };
  }, [menu]);
  (0, L.useEffect)(() => {
    let live = true;
    (async () => {
      const found = [];
      let cursor;
      for (let page = 0; page < 20; page++) {
        const result = await load({ data: { sort: `featured`, limit: 12, cursor } });
        found.push(...(result.items || []));
        cursor = result.next_cursor;
        if (!cursor) break;
      }
      if (live && !cursor) setAll(found);
    })().catch(() => {});
    return () => { live = false; };
  }, []);

  // Listings carry no amenities, land size or keyword match, so show no counts when those are on.
  const countable = all && !value.q && !amenities.length && !value.lot ? all : null;
  const matches = (p, skip) =>
    (!value.kind || p.listing_kind === value.kind) &&
    (skip === `district` || !value.district || p.district === value.district) &&
    (!value.town || (p.town || ``).toLowerCase().includes(value.town.toLowerCase())) &&
    (skip === `type` || !value.type || p.property_type === value.type) &&
    (skip === `price` || ((!value.min || p.price >= value.min) && (!value.max || p.price <= value.max))) &&
    (!value.beds || p.bedrooms >= value.beds) && (!value.baths || p.bathrooms >= value.baths) &&
    (!value.sqft || p.sqft >= value.sqft);
  const count = (key, field, wanted) =>
    countable ? countable.filter(p => matches(p, key) && (wanted === void 0 || p[field] === wanted)).length : void 0;

  const option = (label, pressed, onClick, total) =>
    el(`button`, { type: `button`, className: `fpg-opt`, 'aria-pressed': pressed, disabled: total === 0 && !pressed, onClick },
      label, total === void 0 ? null : el(`i`, {}, total));
  const options = (...items) => el(`div`, { className: `fpg-opts` }, ...items);
  const group = (title, ...body) => el(`div`, { className: `fpg-group` }, el(`h3`, {}, title), ...body);
  const sheetOnly = (title, ...body) => el(`div`, { className: `fpg-group fpg-in-bar` }, el(`h3`, {}, title), ...body);
  const setKind = kind => onChange({ kind, min: void 0, max: void 0 });
  const tab = (label, kind) => option(label, value.kind === kind, () => setKind(kind));
  const atLeast = (key, steps, label) =>
    options(option(`Any`, !value[key], () => onChange({ [key]: void 0 })),
      ...steps.map(n => option(label(n), value[key] === n, () => onChange({ [key]: n }))));

  const price = () => {
    if (!value.kind) {
      return [el(`p`, { className: `fpg-hint` }, `Prices differ for sales and rentals. Choose one first.`),
        options(option(`Buy`, false, () => setKind(`sale`)), option(`Rent`, false, () => setKind(`rent`)))];
    }
    return chart(h(value.kind).map(r => r.min).filter(Boolean));
  };

  // The chart is the price filter: tap a bar, then tap a second one to stretch the range to it.
  const chart = steps => {
    const edges = [0, ...steps, Infinity];
    const pool = !all ? [] : countable ? countable.filter(p => matches(p, `price`)) : all.filter(p => p.listing_kind === value.kind);
    const bins = edges.slice(0, -1).map((from, i) => pool.filter(p => p.price >= from && p.price < edges[i + 1]).length);
    const top = Math.max(1, ...bins);
    const short = n => fpgShort(n).slice(3);
    const band = i => i === 0 ? `Under ${fpgShort(edges[1])}` : i === bins.length - 1 ? `${fpgShort(edges[i])} or more` : `${fpgShort(edges[i])} to ${short(edges[i + 1])}`;
    const things = n => `${n} ${n === 1 ? `property` : `properties`}`;

    const priced = Boolean(value.min || value.max);
    const chosen = bins.map((_, i) => priced && edges[i + 1] > (value.min || 0) && edges[i] < (value.max || Infinity));
    const first = chosen.indexOf(true), last = chosen.lastIndexOf(true);
    const clearPrice = () => onChange({ min: void 0, max: void 0 });
    const pick = (from, to) => onChange({ min: edges[from] || void 0, max: edges[to + 1] === Infinity ? void 0 : edges[to + 1] - 1 });
    const tap = i => {
      if (first < 0 || first !== last) pick(i, i);
      else if (i === first) clearPrice();
      else pick(Math.min(first, i), Math.max(first, i));
    };
    const range = value.min && value.max ? `${fpgShort(value.min)} to ${short(fpgTop(value.max))}`
      : value.min ? `${fpgShort(value.min)} or more` : value.max ? `Under ${fpgShort(fpgTop(value.max))}` : ``;

    return [el(`figure`, { className: `fpg-chart` },
      all && !pool.length ? el(`p`, { className: `fpg-hint` }, `Nothing ${value.kind === `rent` ? `to rent` : `for sale`} matches your other filters.`) : null,
      el(`div`, { className: `fpg-cols` }, ...bins.map((total, i) =>
        el(`button`, { type: `button`, className: [`fpg-col`, total && `has`, chosen[i] && `in`].filter(Boolean).join(` `),
          'aria-pressed': chosen[i], 'aria-label': all ? `${band(i)}, ${things(total)}` : band(i), onClick: () => tap(i) },
          el(`span`, { className: `fpg-tip` }, all ? el(`b`, {}, things(total)) : null, band(i)),
          el(`span`, { className: `fpg-num` }, total || ``),
          el(`span`, { className: `fpg-barfill`, style: { height: `${total / top * 70}px` } }),
          el(`span`, { className: `fpg-axis` }, i % 2 ? short(edges[i]) : ``)))),
      el(`div`, { className: `fpg-picked` },
        option(`Any price`, !priced, clearPrice),
        el(`span`, {}, priced ? el(`b`, {}, range) : `Or tap a bar, then a second one for a range.`)))];
  };

  const chips = [];
  const chip = (label, change) =>
    chips.push(el(`button`, { type: `button`, className: `fpg-chip`, 'aria-label': `Remove ${label}`, onClick: () => onChange(change) }, `${label} ✕`));
  if (value.q) chip(`“${value.q}”`, { q: void 0 });
  if (value.district) chip(value.district, { district: void 0 });
  if (value.town) chip(value.town, { town: void 0 });
  if (value.type) chip(O.find(t => t.value === value.type)?.label || value.type, { type: void 0 });
  if (value.min || value.max) {
    chip(value.min && value.max ? `${fpgShort(value.min)} – ${fpgShort(fpgTop(value.max))}` : value.min ? `Over ${fpgShort(value.min)}` : `Under ${fpgShort(fpgTop(value.max))}`,
      { min: void 0, max: void 0 });
  }
  if (value.beds) chip(`${value.beds}+ beds`, { beds: void 0 });
  if (value.baths) chip(`${value.baths}+ baths`, { baths: void 0 });
  if (value.sqft) chip(`${Number(value.sqft).toLocaleString(`en-US`)}+ ft²`, { sqft: void 0 });
  if (value.lot) chip(`${value.lot}+ acres`, { lot: void 0 });
  amenities.forEach(a => chip(a, { amenities: amenities.filter(other => other !== a) }));

  const clear = () => onChange({ q: void 0, district: void 0, town: void 0, type: void 0, min: void 0, max: void 0,
    beds: void 0, baths: void 0, sqft: void 0, lot: void 0, amenities: void 0 });
  const clearLink = () => el(`button`, { type: `button`, className: `fpg-link`, onClick: clear }, `Clear all`);
  const districts = A.filter(d => !all || value.district === d || all.some(p => p.district === d));
  const show = typeof resultCount === `number` ? `Show ${resultCount} ${resultCount === 1 ? `property` : `properties`}` : `Show results`;

  // District, property type and rooms sit beside the search box on wide screens
  // and inside the "All filters" sheet on phones.
  const districtChoices = () => [
    options(option(`All of Belize`, !value.district, () => { setMenu(null); onChange({ district: void 0 }); }, count(`district`)),
      ...districts.map(d => option(d, value.district === d, () => { setMenu(null); onChange({ district: d }); }, count(`district`, `district`, d)))),
    el(`input`, { className: `fpg-input fpg-town`, value: value.town || ``, onChange: e => onChange({ town: e.target.value || void 0 }),
      placeholder: `Town or village`, 'aria-label': `Town or village` }),
  ];
  const typeChoices = () => [options(...O.map(t => option(t.label, value.type === t.value,
    () => { setMenu(null); onChange({ type: value.type === t.value ? void 0 : t.value }); }, count(`type`, `property_type`, t.value))))];
  const roomChoices = () => [
    el(`p`, { className: `fpg-hint` }, `Bedrooms`), atLeast(`beds`, C, n => `${n}+`),
    el(`p`, { className: `fpg-hint` }, `Bathrooms`), atLeast(`baths`, y, n => `${n}+`),
  ];
  const icon = name => el(`i`, { className: `bi bi-${name}`, 'aria-hidden': `true` });
  const dropDown = (key, title, chosen, content) =>
    el(`div`, { className: `fpg-pop` },
      el(`button`, { type: `button`, className: chosen ? `fpg-pill on` : `fpg-pill`, 'aria-expanded': menu === key, onClick: () => setMenu(menu === key ? null : key) },
        el(`span`, {}, chosen || title), icon(`chevron-down`)),
      menu === key ? el(`div`, { className: `fpg-menu` }, ...content()) : null);
  const rooms = [value.beds && `${value.beds}+ bd`, value.baths && `${value.baths}+ ba`].filter(Boolean).join(` · `);

  return el(`div`, { className: `fpg-shop` },
    el(`link`, { rel: `stylesheet`, href: `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css` }),
    el(`div`, { className: `fpg-bar` },
      el(`div`, { className: `fpg-seg` }, tab(`All`, void 0), tab(`Buy`, `sale`), tab(`Rent`, `rent`)),
      el(`input`, { className: `fpg-input fpg-search`, type: `search`, value: query, onChange: e => setQuery(e.target.value),
        placeholder: `Search town, district or keyword`, 'aria-label': `Search properties` }),
      dropDown(`district`, `District`, value.district || value.town, districtChoices),
      dropDown(`type`, `Property type`, O.find(t => t.value === value.type)?.label, typeChoices),
      dropDown(`rooms`, `Beds & baths`, rooms, roomChoices),
      el(`button`, { type: `button`, className: `fpg-all`, onClick: () => setOpen(true) },
        icon(`gear`), `All filters`, chips.length ? el(`b`, {}, chips.length) : null)),
    el(`div`, { className: `fpg-chips` }, ...chips, chips.length ? clearLink() : null),
    el(`div`, { className: `fpg-body` },
      open ? el(`div`, { className: `fpg-backdrop`, onClick: () => setOpen(false) }) : null,
      el(`aside`, { className: open ? `fpg-side is-open` : `fpg-side`, role: open ? `dialog` : void 0, 'aria-modal': open || void 0, 'aria-label': `Filters` },
        el(`div`, { className: `fpg-side-head` }, el(`strong`, {}, `All filters`),
          el(`button`, { type: `button`, className: `fpg-link`, onClick: () => setOpen(false) }, `Close`)),
        el(`div`, { className: `fpg-scroll` },
          group(`Pick a price range`, ...price()),
          sheetOnly(`District`, ...districtChoices()),
          sheetOnly(`Property type`, ...typeChoices()),
          sheetOnly(`Bedrooms & bathrooms`, ...roomChoices()),
          group(`Floor area`, atLeast(`sqft`, x, n => `${n.toLocaleString(`en-US`)}+ ft²`)),
          group(`Land area`, atLeast(`lot`, S, n => `${n}+ acres`)),
          group(`Features`, options(...v.map(a => option(a, amenities.includes(a),
            () => onChange({ amenities: amenities.includes(a) ? amenities.filter(other => other !== a) : [...amenities, a] })))))),
        el(`div`, { className: `fpg-foot` }, clearLink(),
          el(`button`, { type: `button`, className: `fpg-primary`, onClick: () => setOpen(false) }, show))),
      el(`div`, { className: `fpg-results` }, children)));
}
var U=`/media/2f6c836f-74582bd946f3a9d3759941ff4d1975d0_generated_image.png`,W=`linear-gradient(90deg, rgba(61,16,29,0.84) 0%, rgba(89,28,44,0.56) 55%, rgba(89,28,44,0.28) 100%)`;function G(){let e=w.useLoaderData(),t=w.useSearch(),n=r(),d=i(_),[f,p]=(0,L.useState)(e.items||[]),[m,h]=(0,L.useState)(e.next_cursor),[g,v]=(0,L.useState)(e.total),[y,x]=(0,L.useState)(!1),[S,C]=(0,L.useState)(`grid`);(0,L.useEffect)(()=>{p(e.items||[]),h(e.next_cursor),v(e.total)},[e]);let T=e=>{n({to:`/properties`,search:t=>{let n={...t,...e},r=Array.isArray(n.amenities)?n.amenities.join(`,`):n.amenities;return{...n,amenities:r||void 0}}})},D=async()=>{if(m&&!y){x(!0);try{let e=await d({data:{...E(t),amenities:E(t).amenities,sort:t.sort,limit:12,cursor:m}});p(t=>[...t,...e.items||[]]),h(e.next_cursor)}finally{x(!1)}}},O={...t,amenities:t.amenities?t.amenities.split(`,`).filter(Boolean):[]},k=f.filter(e=>typeof e.lat==`number`&&typeof e.lng==`number`).map(e=>({id:e.id,title:e.title,price:e.price,currency:e.currency,lat:e.lat,lng:e.lng})),A=f.length-k.length,I=b(t);return(0,R.jsxs)(s,{solidHeader:!0,children:[(0,R.jsx)(j,{image:U,focalPointX:.6,focalPointY:.55,overlay:W,children:(0,R.jsxs)(`div`,{className:`container-fpg`,children:[(0,R.jsxs)(`nav`,{className:`flex items-center gap-2 font-body text-[10px] uppercase tracking-[0.2em] text-white/75`,children:[(0,R.jsx)(c,{className:`h-3 w-3`,strokeWidth:1.6}),(0,R.jsx)(`span`,{children:`Belize`}),(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`/`}),(0,R.jsx)(`span`,{className:`text-gold`,children:`Marketplace`})]}),(0,R.jsx)(`p`,{className:`eyebrow mt-6 text-gold`,children:`Explore Belize real estate`}),(0,R.jsx)(`h1`,{className:`mt-4 max-w-[720px] font-heading text-[clamp(2.2rem,1.4rem+3vw,3.8rem)] leading-[1.05]`,children:`Find a place to call your own.`}),(0,R.jsx)(`p`,{className:`mt-5 max-w-[600px] font-body text-[16px] font-medium leading-relaxed text-white/95`,children:`Discover residential, commercial and investment properties across Belize. Explore available listings, compare opportunities and connect directly with property owners. Prices are shown in Belize dollars with US dollar equivalents.`}),(0,R.jsx)(`span`,{className:`fpg-page-hero-accent`,"aria-hidden":`true`})]})}),(0,R.jsx)(`section`,{className:`bg-ivory pb-24`,children:(0,R.jsxs)(`div`,{className:`container-fpg pt-10`,children:[(0,R.jsx)(`link`,{rel:`stylesheet`,href:`/filters.css`}),(0,R.jsxs)(H,{value:O,onChange:T,load:d,resultCount:g??f.length,children:[(0,R.jsxs)(`div`,{className:`fpg-tools`,children:[(0,R.jsx)(`p`,{className:`fpg-count`,"aria-live":`polite`,children:`${g??f.length} ${(g??f.length)===1?`property`:`properties`}${O.kind===`sale`?` for sale`:O.kind===`rent`?` for rent`:``}`}),(0,R.jsxs)(`div`,{className:`fpg-tools-right`,children:[(0,R.jsx)(`select`,{value:O.sort||`featured`,onChange:e=>T({sort:e.target.value}),"aria-label":`Sort`,className:`fpg-input`,children:fpgSorts()}),(0,R.jsx)(N,{search:t,resultCount:g??f.length}),(0,R.jsxs)(`div`,{className:`flex items-center gap-1 border border-navy/15 bg-white p-1`,children:[(0,R.jsxs)(`button`,{type:`button`,onClick:()=>C(`grid`),"aria-pressed":S===`grid`,className:a(`flex items-center gap-1.5 px-3.5 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors`,S===`grid`?`bg-navy text-white`:`text-navy/55 hover:text-navy`),children:[(0,R.jsx)(P,{className:`h-3.5 w-3.5`,strokeWidth:1.6}),`Grid`]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>C(`map`),"aria-pressed":S===`map`,className:a(`flex items-center gap-1.5 px-3.5 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors`,S===`map`?`bg-navy text-white`:`text-navy/55 hover:text-navy`),children:[(0,R.jsx)(F,{className:`h-3.5 w-3.5`,strokeWidth:1.6}),`Map`]})]})]})]}),f.length===0?(0,R.jsxs)(`div`,{className:`mt-10 border border-dashed border-navy/20 px-6 py-20 text-center`,children:[(0,R.jsx)(u,{className:`mx-auto h-6 w-6 text-gold`,strokeWidth:1.4}),(0,R.jsx)(`h2`,{className:`mt-5 font-heading text-2xl text-navy`,children:`No properties match your current search.`}),(0,R.jsx)(`p`,{className:`mx-auto mt-3 max-w-[460px] font-body text-sm leading-relaxed text-navy/55`,children:`Adjust your filters or save your search to be notified when matching listings become available.`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>n({to:`/properties`,search:{}}),className:`btn-outline-dark mt-7`,children:`Clear filters`})]}):S===`map`?(0,R.jsxs)(`div`,{className:`mt-6`,children:[(0,R.jsx)(M,{markers:k,zoom:8,className:`h-[420px] w-full overflow-hidden border border-navy/10 bg-navy-deep md:h-[560px]`,fallback:(0,R.jsx)(`div`,{className:`flex h-full items-center justify-center px-6 text-center font-body text-[12px] uppercase tracking-[0.16em] text-white/60`,children:k.length?`Loading map…`:`No listings in these results publish a map pin`})}),(0,R.jsxs)(`p`,{className:`mt-3 font-body text-[11px] leading-relaxed text-navy/45`,children:[`Pins are placed from the coordinates owners publish.`,A>0?` ${A} listing${A===1?``:`s`} in these results keep the exact location private.`:``]}),(0,R.jsx)(`div`,{className:`mt-6 fpg-grid`,children:f.map(e=>(0,R.jsx)(o,{property:e},e.id))})]}):(0,R.jsx)(`div`,{className:`mt-6 fpg-grid`,children:f.map(e=>(0,R.jsx)(o,{property:e},e.id))}),m&&(0,R.jsx)(`div`,{className:`mt-12 flex justify-center`,children:(0,R.jsx)(`button`,{type:`button`,onClick:D,disabled:y,className:`btn-outline-dark`,children:y?(0,R.jsxs)(`span`,{className:`flex items-center gap-2`,children:[(0,R.jsx)(l,{className:`h-3.5 w-3.5 animate-spin`,strokeWidth:1.6}),`Loading`]}):`Load more properties`})}),!m&&f.length>0&&(0,R.jsxs)(`p`,{className:`mt-10 text-center font-body text-[10.5px] uppercase tracking-[0.18em] text-navy/35`,children:[f.length,` of `,g??f.length,` properties shown`,Object.keys(I).length?` for this search`:``]})]})]})})]})}export{G as component};