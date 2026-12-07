// VECTOR Rentals — zero dependencies.
// <section class="vr" data-assets="assets/"></section> becomes Mina Park's flat hunt in Linden on Sun, Dec 6, 9:40.
// Explore: the saved search (Linden · 1 bed · up to $1,800), the district map, the newest rentals and the rent trend.
// Results: the 8 rentals as a list beside the map — a hover on a row lights its price on the map and back.
// Listing: one flat with its gallery, price and Commute to Work — Drive and Transit redraw the route to Market Square
// on the same map; leaving the listing closes the route preview and the next visit opens on Drive.
// Every count is taken from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const inner = (d, w = 2) => svg(d, { s: 24, w }).replace(/<\/?svg[^>]*>/g, '');
  const P = {
    explore: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    saved: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/>',
    alerts: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    tours: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    chat: '<path d="M5 18.5V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11" r="1.8"/>',
    area: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 9h5V4M15 20v-5h5"/>',
    car: '<path d="M5 16v2.5M19 16v2.5M3.5 16h17v-4l-2-5h-13l-2 5z"/><circle cx="7.5" cy="13" r=".8"/><circle cx="16.5" cy="13" r=".8"/>',
    metro: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 20l-1.5 1.5M15 20l1.5 1.5M8.5 17l-1 3h9l-1-3"/><circle cx="9.5" cy="14" r=".6"/><circle cx="14.5" cy="14" r=".6"/>',
    walk: '<circle cx="13" cy="4.5" r="1.6"/><path d="m10 21 2-6 3 3v3M9 12l1.5-4.5L14 9l2 3.5M10.5 7.5 8 9.5 7 13"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    work: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 12.5h17"/>',
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    x: '<path d="M7 7l10 10M17 7 7 17"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    paw: '<circle cx="7" cy="10" r="1.6"/><circle cx="10.5" cy="6.5" r="1.6"/><circle cx="14.5" cy="6.5" r="1.6"/><circle cx="18" cy="10" r="1.6"/><path d="M8.5 17c0-3 1.6-5 3.5-5s3.5 2 3.5 5c0 1.6-1.6 2-3.5 2s-3.5-.4-3.5-2z"/>',
    balcony: '<path d="M4 12h16M5 12v8M9 12v8M13 12v8M17 12v8M3 20h18M7 12V5h10v7"/>',
    wash: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 6h2"/>',
    lift: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m9 9 3-3 3 3M9 15l3 3 3-3"/>',
    phone: '<path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.2 5.2L15.5 13l4 1.5v3A2 2 0 0 1 17.5 19.5 14 14 0 0 1 4.5 6.5 2 2 0 0 1 6.5 4z"/>',
    heart: '<path d="M12 19.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 6.5a4.3 4.3 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  };
  const NAV = [['explore', 'Explore'], ['saved', 'Saved'], ['alerts', 'Alerts']];
  const ME = { name: 'Mina Park', pic: 'mina.jpg', role: 'Moving Feb 1' };
  const AGENT = { name: 'Jonah Reyes', pic: 'jonah.jpg', firm: 'Linden Lettings' };

  // the saved search, as it reads on Explore and Results
  const SEARCH = { area: 'Linden', beds: '1 bed', max: 1800, work: 'Market Square' };
  const FILTERS = [['pin', SEARCH.area], ['bed', SEARCH.beds], ['sliders', `Up to $${SEARCH.max.toLocaleString('en-US')}`]];
  // the rentals in Linden on the map (1000 × 1000 units): [id, name, street, $/mo, m², floor, x, y, drive min to work, note, pic]
  const RENTALS = [
    ['birch', 'Birch House', '14 Birch Lane', 1640, 54, '3rd floor', 232, 470, 28, 'New · 2 days', 'birch-1.jpg'],
    ['court', 'Linden Court', '2 Court Row', 1720, 58, '5th floor', 348, 548, 31, 'Balcony', 'court.jpg'],
    ['alder', 'Alder Loft', '9 Alder Street', 1580, 49, 'Top floor', 150, 410, 33, 'Skylight', 'alder.jpg'],
    ['quay', 'Quay Rooms', '31 Ash Quay', 1490, 42, '2nd floor', 438, 398, 25, 'River view', 'quay.jpg'],
    ['maple', 'Maple Yard', '6 Maple Yard', 1760, 61, '1st floor', 112, 560, 35, 'Garden', 'maple.jpg'],
    ['elm', 'Elm Row', '18 Elm Row', 1690, 52, '4th floor', 292, 640, 32, 'Lift', 'elm.jpg'],
    ['park', 'Park View', '1 Park Terrace', 1795, 57, '6th floor', 186, 742, 37, 'Park view', 'park.jpg'],
    ['cedar', 'Cedar Flat', '40 Cedar Road', 1540, 46, '2nd floor', 452, 612, 29, 'Pets OK', 'cedar.jpg'],
  ].map(([id, name, street, price, m2, floor, x, y, drive, note, pic]) => ({ id, name, street, price, m2, floor, x, y, drive, note, pic }));
  const COUNT = RENTALS.length;
  const usd = n => '$' + n.toLocaleString('en-US');
  const median = (() => { const p = RENTALS.map(r => r.price).sort((a, b) => a - b); return (p[COUNT / 2 - 1] + p[COUNT / 2]) / 2; })();

  // Birch House, the flat the reel opens
  const BIRCH = RENTALS[0];
  const GALLERY = ['birch-1.jpg', 'birch-2.jpg', 'birch-3.jpg', 'birch-4.jpg'];
  const WORK = { name: 'Work · Market Square', x: 620, y: 190 };
  const STATIONS = [['Linden', 300, 420], ['Museum', 565, 236]];
  // the commute, weekdays at 8:30 AM: drive along Birch Lane and Harbor Road; transit = walk, metro, walk
  const MODES = {
    drive: { label: 'Drive', icon: 'car', min: BIRCH.drive, arrive: '8:58 AM', legs: [['car', '9.4 km'], [null, 'Birch Lane, Harbor Road'], [null, 'Light traffic']] },
    transit: { label: 'Transit', icon: 'metro', min: 18, arrive: '8:48 AM', legs: [['walk', '4 min walk'], ['metro', '12 min metro'], ['walk', '2 min walk']] },
  };
  const ROUTE = {
    drive: 'M232 470 H704 Q720 470 720 454 V206 Q720 190 704 190 H620',
    walkA: 'M232 470 H300 V420',
    metro: 'M300 420 C 384 384 470 300 565 236',
    walkB: 'M565 236 V190 H620',
  };
  // rent in Linden for a 1-bed, last six months
  const TREND = [['Jul', 1760], ['Aug', 1745], ['Sep', 1730], ['Oct', 1715], ['Nov', 1700], ['Dec', median]];
  const ALERTS = [['New in Linden', 'Birch House · $1,640', '2 d'], ['Price drop', 'Quay Rooms · −$60', '3 d'], ['Tour slot', 'Linden Court · Tue 6 PM', '4 d']];
  const SAVED = ['court', 'quay'];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(A + f)}" alt="${esc(alt)}" draggable="false">`;
  let A = 'assets/';
  const rent = id => RENTALS.find(r => r.id === id);

  // ——— the city map, drawn once per screen; each screen crops its own part ———
  const VIEW = { explore: '84 330 432 600', results: '30 120 640 720', listing: '100 140 700 350' };
  const blocks = () => {
    let s = '';
    for (let x = 0; x < 1000; x += 64) for (let y = 0; y < 1000; y += 58) {
      if (x >= 80 && x < 280 && y >= 696 && y < 820) continue;   // Linden Park
      s += `<rect x="${x + 6}" y="${y + 6}" width="52" height="46" rx="5"/>`;
    }
    return s;
  };
  const BLOCKS = blocks();
  const pill = (r, k) => { const t = usd(r.price), w = t.length * 7.6 + 18; return `<g class="vr-mk" data-mk="${r.id}" transform="translate(${r.x} ${r.y})" style="--i:${k}" role="button" tabindex="-1" aria-label="${esc(r.name)} ${t}"><rect class="vr-mk-b" x="${-w / 2}" y="-30" width="${w}" height="22" rx="11"/><path class="vr-mk-t" d="M-5 -8.5 0 -3 5 -8.5z"/><text class="vr-mk-l" y="-14.5" text-anchor="middle">${t}</text><circle class="vr-mk-d" r="3.4"/></g>`; };
  // a text pill on the map; fs = font size in map units (the commute map is drawn smaller, its labels larger)
  const label = (x, y, t, cls, anchor = 'middle', fs = 12.5) => { const w = t.length * fs * .56 + fs * 1.6, h = fs * 1.76, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2; return `<g class="${cls}"><rect x="${x0}" y="${y - h * .64}" width="${w}" height="${h}" rx="${h * .32}"/><text x="${x0 + w / 2}" y="${y + fs * .12}" text-anchor="middle" font-size="${fs}">${esc(t)}</text></g>`; };
  const map = (key) => `<svg class="vr-map-svg" viewBox="${VIEW[key]}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Map of Linden and the old town">
      <rect class="vr-land" x="-200" y="-200" width="1400" height="1400"/>
      <g class="vr-blocks">${BLOCKS}</g>
      ${key === 'listing' ? '' : '<rect class="vr-park" x="84" y="700" width="190" height="116" rx="12"/>'}
      <path class="vr-river" d="M-40 300 C 120 270 260 340 400 306 S 640 350 1040 316"/>
      <g class="vr-roads">
        <path d="M0 470 H1000"/><path d="M720 0 V1000"/><path d="M0 190 H1000"/><path d="M232 1000 V470"/>${key === 'listing' ? '' : '<path d="M0 652 C 300 610 600 700 1000 640"/>'}
      </g>
      ${key === 'explore' ? '' : '<rect class="vr-plaza" x="596" y="168" width="48" height="44" rx="6"/>'}
      <g class="vr-dist"><text x="214" y="384">LINDEN</text>${key === 'listing' ? '' : `<text x="${key === 'results' ? 440 : 560}" y="128">MUSEUM QUARTER</text><text x="178" y="770">Linden Park</text>`}</g>
      ${key === 'listing' ? `<g class="vr-route">
        <path class="vr-r-drive" d="${ROUTE.drive}" pathLength="1"/>
        <path class="vr-r-walk vr-r-wa" d="${ROUTE.walkA}"/>
        <path class="vr-r-metro-casing" d="${ROUTE.metro}"/>
        <path class="vr-r-metro" d="${ROUTE.metro}" pathLength="1"/>
        <path class="vr-r-walk vr-r-wb" d="${ROUTE.walkB}"/>
        ${STATIONS.map(([n, x, y], k) => `<g class="vr-st" style="--k:${k}" transform="translate(${x} ${y})"><g class="vr-st-dot"><circle r="13"/><g transform="translate(-8 -8) scale(.667)" class="vr-st-i">${inner(P.metro, 2.4)}</g></g>${label(k ? 20 : -20, 5, n, 'vr-st-l', k ? 'start' : 'end', 17)}</g>`).join('')}
      </g>` : ''}
      ${key === 'explore' ? '' : `<g class="vr-work" transform="translate(${WORK.x} ${WORK.y})${key === 'listing' ? ' scale(1.3)' : ''}"><circle r="13"/><g transform="translate(-7.5 -7.5) scale(.625)">${inner(P.work, 2.2)}</g></g>`}
      ${key === 'listing' ? `<g class="vr-home" transform="translate(${BIRCH.x} ${BIRCH.y}) scale(1.3)"><circle r="13"/><g transform="translate(-7.5 -7.5) scale(.625)">${inner(P.home, 2.2)}</g></g>
        ${label(BIRCH.x - 24, BIRCH.y + 5, BIRCH.name, 'vr-end-l', 'end', 17)}${label(WORK.x - 6, WORK.y - 32, WORK.name, 'vr-end-l', 'middle', 17)}`
        : key === 'results' ? `${label(WORK.x, WORK.y - 26, WORK.name, 'vr-end-l')}<g class="vr-mks">${RENTALS.map(pill).join('')}</g>`
        : `<g class="vr-dots">${RENTALS.map(r => `<circle class="vr-dot${r.id === 'birch' ? ' is-new' : ''}" cx="${r.x}" cy="${r.y}" r="${r.id === 'birch' ? 8 : 6}"/>`).join('')}</g>`}
    </svg>`;

  // ——— shell ———
  const side = () => `<aside class="vr-side">
    <div class="vr-brand"><span class="vr-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Rentals</i></span></div>
    <nav class="vr-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vr-nav-b"${id === 'explore' ? ' data-go="explore"' : ''} data-nav="${id}">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'saved' ? `<em>${SAVED.length}</em>` : id === 'alerts' ? `<em class="is-new">${ALERTS.length}</em>` : ''}</button>`).join('')}</nav>
    <div class="vr-side-sec">
      <p class="vr-side-h">Your move</p>
      <button class="vr-quick">${svg(P.tours, { s: 16 })}<span>Tours</span><em>Tue</em></button>
      <button class="vr-quick">${svg(P.chat, { s: 16 })}<span>Messages</span><em>2</em></button>
    </div>
    <div class="vr-side-card"><b>Move-in Feb 1</b><i>Budget up to ${usd(SEARCH.max)} · 12-month lease</i><span class="vr-bar"><i style="width:62%"></i></span><em>Documents 5 of 8 ready</em></div>
    <div class="vr-side-foot"><button class="vr-quick">${svg(P.settings, { s: 16 })}<span>Settings</span></button></div>
  </aside>`;
  const top = () => `<header class="vr-top">
    <label class="vr-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search Linden, streets, stations" aria-label="Search rentals"></label>
    <span class="vr-chip">${svg(P.work, { s: 15 })}Work · ${SEARCH.work}</span>
    <span class="vr-time">Sun, Dec 6 · 9:40</span>
    <button class="vr-bell" aria-label="Alerts">${svg(P.alerts, { s: 18 })}<i></i></button>
    <span class="vr-me">${img('vr-ava', ME.pic, ME.name)}<span><b>${ME.name}</b><i>${ME.role}</i></span></span>
  </header>`;
  const chips = () => `<span class="vr-chips">${FILTERS.map(([i, t]) => `<span class="vr-fchip">${svg(P[i], { s: 14 })}${t}${svg(P.x, { s: 12, w: 2 })}</span>`).join('')}</span>`;
  const crumbs = (...path) => `<nav class="vr-crumbs" aria-label="Breadcrumbs">${path.map(([id, l], i) => i < path.length - 1 ? `<button data-go="${id}">${l}</button><span aria-hidden="true">/</span>` : `<b aria-current="page">${l}</b>`).join('')}</nav>`;
  const meta = r => `<span class="vr-meta"><span>1 bed</span><span>${r.m2} m²</span><span>${r.drive} min to work</span></span>`;

  // ——— screens ———
  const explore = () => `<section class="vr-view" data-v="explore" aria-label="Explore">
    <div class="vr-vh"><div><h1>Explore</h1><p>Good morning, Mina · ${COUNT} rentals match your search, 3 new since Friday</p></div><button class="vr-ghost">${svg(P.saved, { s: 15 })}Saved search</button></div>
    <div class="vr-card vr-searchcard">
      <div><p class="vr-kicker">Your search</p><h2>${SEARCH.area} · ${SEARCH.beds} · Up to ${usd(SEARCH.max)}</h2>${chips()}<p class="vr-note">${svg(P.work, { s: 14 })}Commute checked to ${SEARCH.work} · weekdays at 8:30 AM</p></div>
      <button class="vr-btn vr-viewall" data-go="results">View ${COUNT} rentals${svg(P.arrow, { s: 17, w: 2 })}</button>
    </div>
    <div class="vr-card vr-mapcard">
      <div class="vr-ch"><div><h2>Linden</h2><p>${COUNT} rentals · median ${usd(median)}</p></div><span class="vr-pill">${svg(P.metro, { s: 13 })}Linden station</span></div>
      <div class="vr-map" data-map="explore"></div>
    </div>
    <div class="vr-new">${RENTALS.slice(0, 3).map((r, k) => `<article class="vr-card vr-lcard"${k ? '' : ` data-open="${r.id}"`}>
      <div class="vr-ph">${img('vr-photo', r.pic, r.name)}<span class="vr-tag">${r.note}</span><button class="vr-heart" aria-label="Save ${esc(r.name)}"${SAVED.includes(r.id) ? ' aria-pressed="true"' : ''}>${svg(P.heart, { s: 15 })}</button></div>
      <div class="vr-lc-b"><b>${r.name}</b><span class="vr-price">${usd(r.price)}<i>/mo</i></span></div><p class="vr-addr">${r.street} · ${r.floor}</p>${meta(r)}</article>`).join('')}</div>
    <div class="vr-card vr-trend">
      <div class="vr-ch"><div><h2>Rent in Linden</h2><p>1 bed · median by month</p></div><span class="vr-pill">−3.4% since July</span></div>
      <div class="vr-bars">${TREND.map(([m, v], k) => `<span style="--v:${((v - 1600) / 200).toFixed(3)}"${k === TREND.length - 1 ? ' class="is-now"' : ''}><b>${usd(v)}</b><i>${m}</i></span>`).join('')}</div>
    </div>
    <div class="vr-card vr-alerts">
      <div class="vr-ch"><div><h2>Alerts</h2><p>${SEARCH.area} under ${usd(SEARCH.max)}</p></div></div>
      <ul>${ALERTS.map(([h, s, t]) => `<li><span class="vr-al-i">${svg(P.alerts, { s: 14 })}</span><span><b>${h}</b><i>${s}</i></span><em>${t}</em></li>`).join('')}</ul>
    </div>
    <div class="vr-card vr-saved">
      <div class="vr-ch"><div><h2>Saved</h2><p>${SAVED.length} homes · 1 tour booked</p></div></div>
      <ul>${SAVED.map(id => { const r = rent(id); return `<li>${img('vr-thumb', r.pic, r.name)}<span><b>${r.name}</b><i>${usd(r.price)}/mo · ${r.m2} m²</i></span></li>`; }).join('')}</ul>
    </div>
  </section>`;

  const results = () => `<section class="vr-view" data-v="results" aria-label="Results">
    <div class="vr-vh">${crumbs(['explore', 'Explore'], ['results', 'Results'])}<div><h1>${COUNT} rentals</h1><p>${SEARCH.area} · ${SEARCH.beds} · Up to ${usd(SEARCH.max)} · commute to ${SEARCH.work}</p></div><span class="vr-chips">${FILTERS.map(([, t]) => `<span class="vr-fchip">${t}</span>`).join('')}</span><span class="vr-seg"><button class="is-on">Best match</button><button>Price</button><button>Commute</button></span></div>
    <div class="vr-card vr-list">
      <div class="vr-ch"><div><h2>Best match first</h2><p>Price, size and the drive at 8:30 AM</p></div><span class="vr-count">${COUNT} of ${COUNT}</span></div>
      <ul data-list>${RENTALS.map((r, k) => `<li class="vr-row${r.id === 'birch' ? ' is-open' : ''}" data-row="${r.id}" style="--i:${k}"${r.id === 'birch' ? ` tabindex="0" role="button" aria-label="Open ${esc(r.name)}"` : ''}>
        ${img('vr-rthumb', r.pic, r.name)}<span class="vr-row-t"><b>${r.name}</b><i>${r.street} · ${r.floor}</i>${meta(r)}</span><span class="vr-row-p"><b>${usd(r.price)}<i>/mo</i></b><em>${r.note}</em></span></li>`).join('')}</ul>
    </div>
    <div class="vr-card vr-bigmap">
      <div class="vr-ch"><div><h2>Map</h2><p>Prices per month · work pin at ${SEARCH.work}</p></div><span class="vr-legend"><i class="lg-mk"></i>Rental <i class="lg-work"></i>Work</span></div>
      <div class="vr-map" data-map="results"></div>
    </div>
  </section>`;

  const facts = [['1 bed', 'Separate bedroom'], [`${BIRCH.m2} m²`, 'Plus 4 m² balcony'], [BIRCH.floor, 'Lift, step-free'], ['Pets OK', 'Cats, small dogs']];
  const listing = () => `<section class="vr-view" data-v="listing" aria-label="${BIRCH.name}">
    <div class="vr-vh">${crumbs(['explore', 'Explore'], ['results', 'Results'], ['listing', BIRCH.name])}<div><h1>${BIRCH.name}</h1><p>${BIRCH.street} · ${SEARCH.area} · listed 2 days ago</p></div><span class="vr-bigprice">${usd(BIRCH.price)}<i>/mo</i></span><button class="vr-ghost">${svg(P.heart, { s: 15 })}Save</button><button class="vr-btn">Book a tour</button></div>
    <div class="vr-card vr-gallery">
      <div class="vr-g-main">${img('vr-photo', GALLERY[0], 'Birch House living room')}<span class="vr-tag">${BIRCH.note}</span><span class="vr-g-n">1 / ${GALLERY.length + 8}</span></div>
      <div class="vr-g-side">${GALLERY.slice(1).map((g, k) => `<span class="vr-g-t">${img('vr-photo', g, ['Bedroom', 'Kitchen', 'Bathroom'][k])}${k === 2 ? `<b>+8 photos</b>` : ''}</span>`).join('')}</div>
    </div>
    <div class="vr-card vr-commute" data-mode="drive">
      <div class="vr-ch"><div><h2>Commute to Work</h2><p>${SEARCH.work} · from the front door</p></div><span class="vr-when">${svg(P.clock, { s: 14 })}Weekday · 8:30 AM</span></div>
      <div class="vr-modes" role="tablist" aria-label="Travel mode">${Object.entries(MODES).map(([id, m]) => `<button role="tab" class="vr-mode" data-modebtn="${id}" aria-selected="false">${svg(P[m.icon], { s: 18 })}<b>${m.label}</b><i data-modemin="${id}">${id === 'drive' ? m.min + ' min' : ''}</i></button>`).join('')}</div>
      <div class="vr-map vr-cmap" data-map="listing"></div>
      <div class="vr-cfoot">
        <div class="vr-tbig" aria-live="polite"><b class="vr-tn" data-tn="drive">${MODES.drive.min}</b><b class="vr-tn" data-tn="transit">${MODES.transit.min}</b><span>min</span></div>
        <div class="vr-cinfo"><p class="vr-arrive">Door to door · arrive <span class="vr-arr">${Object.entries(MODES).map(([id, m]) => `<b data-arr="${id}">${m.arrive}</b>`).join('')}</span></p>
          ${Object.entries(MODES).map(([id, m]) => `<p class="vr-legs" data-legs="${id}">${m.legs.map(([i, t], k) => `<span style="--k:${k}">${i ? svg(P[i], { s: 14 }) : ''}${t}</span>`).join('<i>·</i>')}</p>`).join('')}</div>
      </div>
    </div>
    <div class="vr-card vr-about">
      <div class="vr-ch"><div><h2>About this flat</h2><p>Bright corner flat on a quiet lane</p></div></div>
      <p class="vr-desc">East-facing living room with oak floors and a deep window seat, a separate bedroom over the courtyard and a small balcony for morning coffee. Washer, dishwasher and fibre included.</p>
      <ul class="vr-facts">${facts.map(([b, s]) => `<li><span><b>${b}</b><i>${s}</i></span></li>`).join('')}</ul>
    </div>
    <div class="vr-card vr-costs">
      <div class="vr-ch"><div><h2>Monthly cost</h2><p>12-month lease · from Jan 15</p></div></div>
      <dl><div><dt>Rent</dt><dd>${usd(BIRCH.price)}</dd></div><div><dt>Utilities, est.</dt><dd>$95</dd></div><div><dt>Deposit, once</dt><dd>${usd(BIRCH.price)}</dd></div><div class="is-total"><dt>Each month</dt><dd>${usd(BIRCH.price + 95)}</dd></div></dl>
    </div>
    <div class="vr-card vr-agent">
      <div class="vr-ag">${img('vr-ava', AGENT.pic, AGENT.name)}<span><b>${AGENT.name}</b><i>${AGENT.firm} · replies in 1 h</i></span></div>
      <p class="vr-slot">Next tour · Tue 6:00 PM</p>
      <div class="vr-ag-b"><button class="vr-ghost">Call</button><button class="vr-ghost">Message</button></div>
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vr-bg', 'rentals-bg.jpg')}<div class="vr-tint"></div><div class="vr-shell">${side()}<main class="vr-main">${top()}<div class="vr-views">${explore()}${results()}${listing()}</div></main></div>`;
    root.querySelectorAll('[data-map]').forEach(m => { m.innerHTML = map(m.dataset.map); });
    const st = { view: 'explore', hot: null, mode: 'drive' };
    const card = root.querySelector('.vr-commute');

    // a hover on a row lights its price on the map, a hover on a price lights its row
    const hot = (id) => {
      st.hot = id;
      root.querySelectorAll('[data-row]').forEach(e => e.classList.toggle('is-hot', e.dataset.row === id));
      root.querySelectorAll('[data-mk]').forEach(e => e.classList.toggle('is-hot', e.dataset.mk === id));
      const mk = id && root.querySelector(`[data-mk="${id}"]`);
      if (mk && mk !== mk.parentNode.lastElementChild) mk.parentNode.appendChild(mk);   // the lit price sits on top of its neighbours; moved only once — a node re-inserted under the pointer loses its click
    };
    // Drive or Transit: the route, the minutes, the arrival and the legs; animate = the line draws, the minutes swap as it lands
    const mode = (m, animate = true) => {
      st.mode = m;
      card.dataset.mode = m;
      card.classList.toggle('is-anim', animate);
      if (animate) { card.classList.remove('is-run'); void card.offsetWidth; card.classList.add('is-run'); }
      root.querySelectorAll('[data-modebtn]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.modebtn === m)));
      if (m === 'transit') root.querySelector('[data-modemin="transit"]').textContent = MODES.transit.min + ' min';
    };
    const fresh = () => { root.querySelector('[data-modemin="transit"]').textContent = ''; card.classList.remove('is-run', 'is-anim'); mode('drive', false); };

    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // a new section: the old one fades in 0.14 s, the new one's cards rise one after another
    const go = (v, enter = true) => {
      if (v === st.view && enter) return;
      if (v === 'listing') fresh();   // every visit opens on Drive
      const prev = root.querySelector('.vr-view.is-on'), next = root.querySelector(`.vr-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      if (v !== 'results') hot(null);
      root.querySelectorAll('.vr-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true;
        later(() => { prev.classList.remove('is-out'); prev.inert = false; if (prev.dataset.v === 'listing') fresh(); }, 160);   // the fading listing takes no clicks; its route preview closes once it is gone
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1300);
      } else if (v !== 'listing') fresh();
      const nav = v === 'saved' || v === 'alerts' ? v : 'explore';   // Results and the listing sit under Explore
      root.querySelectorAll('.vr-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.nav === nav ? 'page' : 'false'));
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.is-out, .is-enter').forEach(e => e.classList.remove('is-out', 'is-enter'));
      root.querySelectorAll('.vr-view').forEach(e => { e.inert = false; });
      hot(null); fresh(); st.view = null; go('explore', false);
    };

    root.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
      const o = e.target.closest('[data-row="birch"], [data-mk="birch"], [data-open="birch"]'); if (o) return go('listing');
      const m = e.target.closest('[data-modebtn]'); if (m && m.dataset.modebtn !== st.mode) return mode(m.dataset.modebtn);
      const h = e.target.closest('.vr-heart'); if (h) h.setAttribute('aria-pressed', String(h.getAttribute('aria-pressed') !== 'true'));
    });
    root.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-row="birch"]')) { e.preventDefault(); go('listing'); }
    });
    const list = root.querySelector('[data-list]'), mks = root.querySelector('.vr-mks');
    root.addEventListener('pointerover', e => { const r = e.target.closest && e.target.closest('[data-row], [data-mk]'); if (r) hot(r.dataset.row || r.dataset.mk); });
    list.addEventListener('pointerleave', () => hot(null));
    mks.addEventListener('pointerleave', () => hot(null));

    root.querySelectorAll('.vr-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    root.vr = { go, hot, mode, reset, state: st };
  };

  document.querySelectorAll('.vr').forEach(mount);
})();
