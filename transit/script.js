// VECTOR Rentals · Commute — zero dependencies.
// <section class="vr" data-assets="assets/"></section> becomes Mina Park's look at Birch House on Sun, Dec 13, 9:40.
// Listing: the city map leads, the flat sits in a side panel; Drive / Transit redraw the route to Market Square on the same map.
// Route to work: the transit atlas and a stop ribbon — picking Museum lights its pin and opens the exit and the last walk.
// Saved: Save Birch House puts the flat on top, its price and minutes to work side by side, the other saved homes below.
// Replay demo restores the first state: Drive, nothing picked, Birch House not saved.
;(() => {
  'use strict';

  const svg = (d, s = 18, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    explore: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    saved: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/>',
    alerts: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    tours: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    chat: '<path d="M5 18.5V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    car: '<path d="M5 16v2.5M19 16v2.5M3.5 16h17v-4l-2-5h-13l-2 5z"/><circle cx="7.5" cy="13" r=".8"/><circle cx="16.5" cy="13" r=".8"/>',
    metro: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M8.5 17l-1 3h9l-1-3"/><circle cx="9.5" cy="14" r=".6"/><circle cx="14.5" cy="14" r=".6"/>',
    walk: '<circle cx="13" cy="4.5" r="1.6"/><path d="m10 21 2-6 3 3v3M9 12l1.5-4.5L14 9l2 3.5M10.5 7.5 8 9.5 7 13"/>',
    bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16 9.5 9h6L18 16M9.5 9 12 16l3.5-7M8 6h3"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    work: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 12.5h17"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    exit: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>',
    share: '<path d="M12 4v11M8 8l4-4 4 4M5 13v6h14v-6"/>',
    replay: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  };
  const ME = { name: 'Mina Park', pic: 'mina.jpg', role: 'Moving Feb 1' };
  const AGENT = { name: 'Jonah Reyes', pic: 'jonah.jpg', firm: 'Linden Lettings' };
  const usd = n => '$' + n.toLocaleString('en-US');

  // the flat and the homes saved before it; minutes are the weekday 8:30 commute to Market Square
  const BIRCH = { name: 'Birch House', street: '14 Birch Lane', area: 'Linden', price: 1640, m2: 54, floor: '3rd floor', pic: 'birch-1.jpg' };
  const GALLERY = [['birch-2.jpg', 'Bedroom'], ['birch-3.jpg', 'Kitchen'], ['birch-4.jpg', 'Bathroom']];
  const SAVED = [
    { name: 'Quay Rooms', street: '31 Ash Quay', m2: 42, price: 1490, mode: 'transit', min: 25, pic: 'quay.jpg' },
    { name: 'Cedar Flat', street: '40 Cedar Road', m2: 46, price: 1540, mode: 'drive', min: 29, pic: 'cedar.jpg' },
    { name: 'Linden Court', street: '2 Court Row', m2: 58, price: 1720, mode: 'transit', min: 31, pic: 'court.jpg' },
  ];
  const MODES = {
    drive: { label: 'Drive', icon: 'car', min: 28, arrive: '8:58 AM' },
    transit: { label: 'Transit', icon: 'metro', min: 18, arrive: '8:48 AM' },
  };
  const FASTER = MODES.drive.min - MODES.transit.min;
  const NEXT = SAVED.reduce((a, b) => (b.min < a.min ? b : a));
  const SLOWEST = Math.max(MODES.drive.min, ...SAVED.map(s => s.min));
  // the trip by transit: [time, stop, note] and the legs between the stops
  const STOPS = [
    ['8:30', 'Birch House', '14 Birch Lane, front door'],
    ['walk', '4 min walk · 300 m'],
    ['8:34', 'Linden', 'Line 2 towards Market · platform 1'],
    ['metro', '12 min metro · 4 stops, across the river'],
    ['8:46', 'Museum', 'Get off · last car', 'museum'],
    ['walk', '2 min walk'],
    ['8:48', 'Work · Market Square', 'Office entrance'],
  ];

  // ——— the city map (1000 × 1000 units); each screen crops its own part ———
  const ROUTE = {
    drive: 'M232 470 H704 Q720 470 720 454 V206 Q720 190 704 190 H620',
    walkA: 'M232 470 H300 V420',
    metro: 'M300 420 C 384 384 470 300 565 236',
    walkB: 'M565 236 V190 H620',
  };
  const bez = t => { const p = [[300, 420], [384, 384], [470, 300], [565, 236]], u = 1 - t; return [0, 1].map(i => +(u ** 3 * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t ** 3 * p[3][i]).toFixed(1)); };
  const ST_I = '<path class="vr-st-i" d="M-4 -6h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z M-6 -1h12 M-3 4l-1.5 3 M3 4l1.5 3" fill="none" stroke-width="1.6"/>';
  const station = (x, y, name, side, k, alt) => {
    const w = 16 + 10 * name.length, lx = side === 'l' ? -20 - w : 20;
    const lab = n => { const ww = 16 + 10 * n.length, xx = side === 'l' ? -20 - ww : 20; return `<rect x="${xx}" y="-14" width="${ww}" height="30" rx="9.6"/><text x="${xx + ww / 2}" y="7" text-anchor="middle" font-size="17">${n}</text>`; };
    return `<g class="vr-st" data-st="${name.toLowerCase()}" style="--k:${k}" transform="translate(${x} ${y})"><g class="vr-st-dot"><circle r="13"/>${ST_I}</g>`
      + `<g class="vr-st-l"${alt ? ' data-lab="base"' : ''}>${lab(name)}</g>${alt ? `<g class="vr-st-l" data-lab="sel">${lab(alt)}</g>` : ''}</g>`;
  };
  const map = (vb, o = {}) => `<svg class="vr-map-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid ${o.fit || 'slice'}" role="img" aria-label="${o.label}">
    <defs><pattern id="vr-blk${o.id}" width="64" height="58" patternUnits="userSpaceOnUse"><rect class="vr-blk-r" x="6" y="6" width="52" height="46" rx="5"/></pattern></defs>
    <rect class="vr-land" x="-300" y="-300" width="1600" height="1600"/>
    <rect x="-64" y="-58" width="1100" height="1100" fill="url(#vr-blk${o.id})"/>
    <rect class="vr-park" x="388" y="500" width="150" height="104" rx="8"/>
    <path class="vr-river" d="M-140 300 C 120 270 260 340 400 306 S 640 350 1140 316"/>
    <g class="vr-roads"><path d="M-100 470 H1100"/><path d="M720 -100 V1100"/><path d="M-100 190 H1100"/><path d="M232 1100 V470"/></g>
    <rect class="vr-plaza" x="596" y="168" width="48" height="44" rx="6"/>
    <g class="vr-dist"><text x="150" y="384">LINDEN</text><text x="540" y="122">MUSEUM QUARTER</text></g>
    <text class="vr-road-l" x="440" y="462">HARBOR ROAD</text><text class="vr-road-l" x="400" y="182">MARKET STREET</text>
    <text class="vr-road-l vr-park-l" x="420" y="560">LINDEN PARK</text><text class="vr-water-l" x="120" y="296">River Ash</text>
    ${o.line2 ? '<path class="vr-r-line2" d="M300 420 C 240 446 170 470 90 520"/><path class="vr-r-line2" d="M565 236 C 640 186 720 150 820 120"/>' : ''}
    <g class="vr-route">
      <path class="vr-r-ghost" d="${ROUTE.drive}"/>
      <path class="vr-r-drive" d="${ROUTE.drive}" pathLength="1"/>
      <path class="vr-r-walk vr-r-wa" d="${ROUTE.walkA}"/>
      <path class="vr-r-metro-casing" d="${ROUTE.metro}"/>
      <path class="vr-r-metro" d="${ROUTE.metro}" pathLength="1"/>
      <path class="vr-r-walk vr-r-wb" d="${ROUTE.walkB}"/>
      ${o.stops ? [.27, .52, .76].map(t => { const [x, y] = bez(t); return `<circle class="vr-st-mid" cx="${x}" cy="${y}" r="6"/>`; }).join('') : ''}
    </g>
    <g class="vr-work" transform="translate(620 190) scale(1.3)"><circle r="13"/><path d="M-5.3 -3.3h10.6v7.5h-10.6z M-2 -3.3v-1a1.2 1.2 0 0 1 1.2-1.2h1.6a1.2 1.2 0 0 1 1.2 1.2v1" fill="none" stroke-width="1.4"/></g>
    <g class="vr-home" transform="translate(232 470) scale(1.3)"><circle r="13"/><path d="M-5 0.5 0 -4l5 4.5v5h-3v-3.5h-4v3.5h-3z" fill="none" stroke-width="1.4"/></g>
    ${station(300, 420, 'Linden', 'l', 0)}${station(565, 236, 'Museum', 'r', 1, o.pick ? 'Museum · Exit B' : '')}
    ${o.ends === false ? '' : '<g class="vr-end-l"><rect x="94" y="461" width="114" height="30" rx="9.6"/><text x="151" y="482" text-anchor="middle" font-size="17">Birch House</text></g><g class="vr-end-l"><rect x="508" y="139" width="212" height="30" rx="9.6"/><text x="614" y="160" text-anchor="middle" font-size="17">Work · Market Square</text></g>'}
  </svg>`;

  let A = 'assets/';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(A + f)}" alt="${esc(alt)}" draggable="false">`;
  const crumbs = (...path) => `<nav class="vr-crumbs" aria-label="Breadcrumbs">${path.map(([go, l], i) => i < path.length - 1 ? `<button data-go="${go}">${l}</button><span aria-hidden="true">/</span>` : `<b aria-current="page">${l}</b>`).join('')}</nav>`;

  // ——— shell ———
  const side = () => `<aside class="vr-side">
    <div class="vr-brand"><span class="vr-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', 18, 2.2)}</span><span><b>VECTOR</b><i>Rentals</i></span></div>
    <nav class="vr-nav" aria-label="Sections">
      <button class="vr-nav-b" data-nav="explore" data-go="listing">${svg(P.explore, 19)}<span>Explore</span></button>
      <button class="vr-nav-b" data-nav="saved" data-go="saved">${svg(P.saved, 19)}<span>Saved</span><em data-count></em></button>
      <button class="vr-nav-b" data-nav="alerts">${svg(P.alerts, 19)}<span>Alerts</span><em class="is-new">3</em></button>
    </nav>
    <div class="vr-side-sec"><p class="vr-side-h">Your move</p>
      <button class="vr-quick">${svg(P.tours, 16)}<span>Tours</span><em>Tue</em></button>
      <button class="vr-quick">${svg(P.chat, 16)}<span>Messages</span><em>2</em></button></div>
    <div class="vr-side-card"><b>Move-in Feb 1</b><i>Budget up to $1,800 · 12-month lease</i><span class="vr-bar"><i style="width:62%"></i></span><em>Documents 5 of 8 ready</em></div>
    <div class="vr-side-foot"><button class="vr-quick">${svg(P.settings, 16)}<span>Settings</span></button></div>
  </aside>`;
  const top = () => `<header class="vr-top">
    <label class="vr-search">${svg(P.search, 16)}<input type="search" placeholder="Search Linden, streets, stations" aria-label="Search rentals"></label>
    <span class="vr-chip">${svg(P.work, 15)}Work · Market Square</span>
    <span class="vr-time">Sun, Dec 13 · 9:40</span>
    <button class="vr-bell" aria-label="Alerts">${svg(P.alerts, 18)}<i></i></button>
    <span class="vr-me">${img('vr-ava', ME.pic, ME.name)}<span><b>${ME.name}</b><i>${ME.role}</i></span></span>
  </header>`;

  // ——— Listing ———
  const listing = () => `<section class="vr-view" data-v="listing" aria-label="${BIRCH.name}">
    <div class="vr-vh"><div>${crumbs(['listing', 'Explore'], ['listing', 'Results'], ['', BIRCH.name])}<h1>${BIRCH.name}</h1><p>${BIRCH.street} · ${BIRCH.area} · listed 2 days ago</p></div></div>
    <div class="vr-card vr-mapcard vr-commute" data-mode="drive">
      ${map('60 -30 720 652', { id: 'l', label: 'Route from Birch House to Market Square' })}
      <div class="vr-mbar">
        <div class="vr-modes" role="tablist" aria-label="Travel mode">${Object.entries(MODES).map(([id, m]) => `<button role="tab" class="vr-mode is-${id}" data-modebtn="${id}" aria-selected="false">${svg(P[m.icon])}<b>${m.label}</b><i data-modemin="${id}">${id === 'drive' ? m.min + ' min' : ''}</i></button>`).join('')}</div>
        <div class="vr-res" aria-live="polite"><b class="vr-tn" data-tn="drive">${MODES.drive.min}</b><b class="vr-tn" data-tn="transit">${MODES.transit.min}</b><span>min</span></div>
        <span class="vr-delta">−${FASTER} min</span>
        <p class="vr-arr">arrive <span class="vr-arrs">${Object.entries(MODES).map(([id, m]) => `<b data-arr="${id}">${m.arrive}</b>`).join('')}</span><br>leave 8:30 · weekday</p>
        <button class="vr-open" data-go="route">Open route ${svg(P.arrow, 14)}</button>
      </div>
      <div class="vr-legs" data-legs="drive"><span class="vr-leg is-drive">${svg(P.car)}<b>9.4 km</b><i>Birch Lane · Harbor Road · Market Street</i></span><span class="vr-leg is-drive">${svg(P.clock)}<b>Light traffic</b><i>at 8:30</i></span></div>
      <div class="vr-legs" data-legs="transit"><span class="vr-leg" style="--k:0">${svg(P.walk)}<b>4 min</b><i>to Linden</i></span><span class="vr-leg" style="--k:1">${svg(P.metro)}<b>12 min</b><i>Line 2 · 4 stops</i></span><span class="vr-leg" style="--k:2">${svg(P.walk)}<b>2 min</b><i>Museum → Work</i></span></div>
    </div>
    <div class="vr-card vr-flat">
      <div class="vr-flat-ph">${img('vr-photo', BIRCH.pic, 'Birch House living room')}<span class="vr-tag">New · 2 days</span><span class="vr-g-n">1 / 12</span></div>
      <div class="vr-thumbs">${GALLERY.map(([f, a], k) => `<span>${img('vr-photo', f, a)}${k === 2 ? '<b>+8 photos</b>' : ''}</span>`).join('')}</div>
      <div class="vr-flat-h"><span class="vr-price">${usd(BIRCH.price)}<i>/mo</i></span><button class="vr-ghost vr-save-t" data-save aria-pressed="false">${svg(P.saved, 15)}<span>Save</span></button></div>
      <ul class="vr-facts"><li><b>1 bed</b><i>Separate</i></li><li><b>${BIRCH.m2} m²</b><i>+4 m² balcony</i></li><li><b>${BIRCH.floor}</b><i>Lift</i></li><li><b>Pets OK</b><i>Cats, dogs</i></li></ul>
      <dl class="vr-pay"><div><dt>Rent</dt><dd>${usd(BIRCH.price)}</dd></div><div><dt>Utilities, est.</dt><dd>$95</dd></div><div><dt>Deposit, once</dt><dd>${usd(BIRCH.price)}</dd></div><div class="is-total"><dt>Each month</dt><dd>${usd(BIRCH.price + 95)}</dd></div></dl>
      <div class="vr-ag">${img('vr-ava', AGENT.pic, AGENT.name)}<span><b>${AGENT.name}</b><i>${AGENT.firm} · replies in 1 h</i></span></div>
      <span class="vr-slot" style="align-self:flex-start;margin-left:4px">${svg(P.clock, 13)}Next tour · Tue 6:00 PM</span>
      <div class="vr-flat-b"><button class="vr-ghost">Message</button><button class="vr-btn">Book a tour</button></div>
    </div>
  </section>`;

  // ——— Route to work ———
  const route = () => `<section class="vr-view" data-v="route" aria-label="Route to work">
    <div class="vr-vh"><div>${crumbs(['listing', 'Explore'], ['listing', BIRCH.name], ['', 'Route to work'])}<h1>Route to work</h1><p>${BIRCH.name}, ${BIRCH.street} → Work · Market Square · weekday, leave 8:30 AM</p></div>
      <div class="vr-seg" role="tablist" aria-label="Travel mode"><button role="tab">${svg(P.car, 14)}Drive · 28 min</button><button role="tab" class="is-on">${svg(P.metro, 14)}Transit · 18 min</button><button role="tab">${svg(P.bike, 14)}Bike · 31 min</button></div>
      <button class="vr-ghost">${svg(P.share, 15)}Share</button></div>
    <div class="vr-card vr-mapcard vr-atlas">
      ${map('40 10 760 690', { id: 'r', label: 'Transit route atlas: Birch House, walk to Linden, Line 2 to Museum, walk to Market Square', stops: true, line2: true, pick: true })}
      <div class="vr-mbar"><div class="vr-res is-transit"><b>18</b><span>min</span></div><p class="vr-arr">Leave <b>8:30</b> · arrive <b>8:48 AM</b><br>Line 2 every 4 min · next train 8:34</p>
        <span class="vr-when">${svg(P.clock, 14)}Weekday · 8:30 AM</span></div>
      <div class="vr-legs"><span class="vr-leg is-drive">${svg(P.car)}<b>28 min</b><i>by car, dashed</i></span><span class="vr-leg">${svg(P.metro)}<b>−${FASTER} min</b><i>by metro</i></span></div>
    </div>
    <div class="vr-rcol">
      <div class="vr-card vr-rib">
        <div class="vr-ch"><div><h2>Stops</h2><p>4 min walk + 12 min metro + 2 min walk</p></div><span class="vr-count">18 min</span></div>
        <ol>${STOPS.map(([t, a, b, id]) => b === undefined
          ? `<li class="vr-stop is-leg"><time></time><span class="k${t === 'walk' ? ' is-walk' : ''}"></span><span>${svg(P[t], 14)}${a}</span></li>`
          : `<li class="vr-stop"${id ? ` data-stop="${id}"` : ''}><time>${t}</time><span class="k"></span>${id
            ? `<button class="vr-stop-b" data-pick="${id}" aria-expanded="false"><b>${a}</b><i>${b}</i><span class="vr-exit-w"><span class="vr-exit-c"><span class="vr-exit"><span>${svg(P.exit, 14)}Exit B · Gallery Street</span><span>${svg(P.walk, 14)}2 min walk · 150 m to the plaza</span></span></span></span></button>`
            : `<span><b>${a}</b><i>${b}</i></span>`}</li>`).join('')}</ol>
      </div>
      <div class="vr-card vr-buy">
        <div class="vr-mini">${img('', BIRCH.pic, 'Birch House living room')}<span><b>${BIRCH.name}</b><i>1 bed · ${BIRCH.m2} m² · ${BIRCH.area}</i></span><span class="vr-price" style="font-size:20px">${usd(BIRCH.price)}<i>/mo</i></span></div>
        <button class="vr-btn vr-save" data-save-go>${svg(P.saved, 16)}Save ${BIRCH.name}</button>
      </div>
    </div>
  </section>`;

  // ——— Saved ———
  const bar = (m) => `<u style="--v:${(m / SLOWEST).toFixed(3)}"></u>`;
  const row = s => `<li class="vr-row">${img('', s.pic, s.name)}<span><b>${s.name}</b><i>${s.street} · 1 bed · ${s.m2} m²</i></span><span class="vr-rp">${usd(s.price)}<i>/mo</i></span><span class="vr-rt"><span>${svg(P[MODES[s.mode].icon], 14)}${MODES[s.mode].label}</span><em>${s.min} min</em>${bar(s.min)}</span></li>`;
  const saved = () => `<section class="vr-view" data-v="saved" aria-label="Saved" style="grid-template-columns:minmax(0,1fr) 340px">
    <div class="vr-vh"><div>${crumbs(['', 'Saved'])}<h1>Saved homes</h1><p><span data-count></span> homes · fastest commute to Work · Market Square first</p></div>
      <div class="vr-seg"><button class="is-on">Commute</button><button>Price</button><button>Newest</button></div>
      <button class="vr-replay" data-replay>${svg(P.replay, 15)}Replay demo</button></div>
    <div class="vr-left">
      <div class="vr-card vr-lead">
        <div class="vr-lead-ph">${img('vr-photo', BIRCH.pic, 'Birch House living room')}<span class="vr-tag">Saved just now</span></div>
        <div class="vr-lead-b">
          <h2>${BIRCH.name}</h2><p>${BIRCH.street} · ${BIRCH.area} · 1 bed · ${BIRCH.m2} m² · ${BIRCH.floor}</p>
          <div class="vr-lead-k"><div><i>Rent</i><span class="vr-big">${usd(BIRCH.price)}<small>/mo</small></span></div><div><i>Commute, weekday 8:30</i><span class="vr-big is-pine">${svg(P.metro, 26)}${MODES.transit.min} min to work</span></div></div>
          <div class="vr-strip"><span>${svg(P.walk, 14)}4 min</span><span>${svg(P.metro, 14)}12 min · Line 2</span><span>${svg(P.walk, 14)}2 min</span><span style="color:var(--ink-3)">arrive ${MODES.transit.arrive}</span></div>
          <p class="vr-edge"><b>${NEXT.min - MODES.transit.min} min faster</b> than ${NEXT.name}, your next pick, for ${usd(BIRCH.price - NEXT.price)} more a month</p>
        </div>
      </div>
      <div class="vr-card vr-list">
        <div class="vr-ch"><div><h2>Also saved</h2><p>Same commute to Market Square, weekday 8:30</p></div></div>
        <ul>${SAVED.map(row).join('')}</ul>
      </div>
    </div>
    <div class="vr-scol">
      <div class="vr-card vr-smap">
        <div class="vr-ch"><div><h2>${BIRCH.name} → Work</h2><p>Line 2 via Museum · arrive ${MODES.transit.arrive}</p></div><span class="vr-count">${MODES.transit.min} min</span></div>
        <div class="vr-mapbox">${map('150 110 560 420', { id: 's', label: 'Mini map: Birch House to Market Square by metro', ends: false, fit: 'meet' })}</div>
      </div>
      <div class="vr-card" style="display:grid;gap:10px">
        <div class="vr-ag" style="padding:0">${img('vr-ava', AGENT.pic, AGENT.name)}<span><b>${AGENT.name}</b><i>${AGENT.firm} · ${BIRCH.name}</i></span><button class="vr-ghost" style="height:32px">Message</button></div>
        <span class="vr-slot">${svg(P.clock, 13)}Next tour · Tue 6:00 PM</span>
      </div>
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `<div class="vr-tint"></div><div class="vr-shell">${side()}<main class="vr-main">${top()}<div class="vr-views">${listing()}${route()}${saved()}</div></main></div>`;
    const st = { view: 'listing', mode: 'drive', saved: false, pick: null };
    const card = root.querySelector('.vr-commute');
    const atlas = root.querySelector('.vr-atlas');

    // Drive or Transit on the listing map; animate = the line draws, the minutes swap as it lands
    const mode = (m, animate = true) => {
      st.mode = m;
      card.dataset.mode = m;
      card.classList.remove('is-run');
      if (animate) { void card.offsetWidth; card.classList.add('is-run'); }
      root.querySelectorAll('[data-modebtn]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.modebtn === m)));
      root.querySelector('[data-modemin="transit"]').textContent = m === 'transit' || st.seen ? MODES.transit.min + ' min' : '';
      if (m === 'transit') st.seen = true;
    };
    // a stop on the ribbon: its pin on the atlas lights in the same colour, the exit and the last walk open
    const pick = (id) => {
      st.pick = id;
      atlas.dataset.pick = id || '';
      root.querySelectorAll('[data-stop]').forEach(e => e.classList.toggle('is-sel', e.dataset.stop === id));
      root.querySelectorAll('[data-pick]').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.pick === id)));
    };
    // saving keeps through normal navigation; the Saved list and its count follow it
    const save = (on) => {
      st.saved = on;
      root.dataset.saved = String(on);
      root.querySelectorAll('[data-save]').forEach(b => { b.setAttribute('aria-pressed', String(on)); b.querySelector('span').textContent = on ? 'Saved' : 'Save'; });
      root.querySelectorAll('[data-count]').forEach(e => { e.textContent = SAVED.length + (on ? 1 : 0); });
    };

    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // a new section: the old one fades in 0.14 s, the new one's cards rise one after another
    const go = (v, enter = true) => {
      if (v === st.view && enter) return;
      const prev = root.querySelector('.vr-view.is-on'), next = root.querySelector(`.vr-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vr-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out');
        later(() => prev.classList.remove('is-out'), 160);
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1300);
      }
      const nav = v === 'saved' ? 'saved' : 'explore';   // the listing and its route sit under Explore
      root.querySelectorAll('.vr-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.nav === nav ? 'page' : 'false'));
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.is-out, .is-enter').forEach(e => e.classList.remove('is-out', 'is-enter'));
      st.seen = false; mode('drive', false); pick(null); save(false); st.view = null; go('listing', false);
    };

    root.addEventListener('click', e => {
      const t = e.target;
      const m = t.closest('[data-modebtn]'); if (m) { if (m.dataset.modebtn !== st.mode) mode(m.dataset.modebtn); return; }
      const g = t.closest('[data-go]'); if (g && g.dataset.go) return go(g.dataset.go);
      const p = t.closest('[data-pick]'); if (p) return pick(st.pick === p.dataset.pick ? null : p.dataset.pick);
      if (t.closest('[data-save-go]')) { save(true); return go('saved'); }
      if (t.closest('[data-save]')) return save(!st.saved);
      if (t.closest('[data-replay]')) return reset();
    });

    root.querySelectorAll('.vr-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    root.vr = { go, mode, pick, save, reset, state: st };
  };

  document.querySelectorAll('.vr').forEach(mount);
})();
