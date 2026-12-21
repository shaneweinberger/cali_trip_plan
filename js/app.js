(() => {
  'use strict';

  const T = window.TRIP, P = T.places, ART = window.ART;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fmt(t) {
    let h = Math.floor(t), m = Math.round((t - h) * 60);
    const ap = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return `${h}${m ? ':' + String(m).padStart(2, '0') : ''}${ap}`;
  }

  /* ---------- choices ---------- */

  const opts = {};
  try { Object.assign(opts, JSON.parse(localStorage.getItem('bay:opts') || '{}')); } catch {}
  T.plans.forEach(p => {
    opts[p.id] = opts[p.id] || {};
    p.options.forEach(o => { if (!(o.key in opts[p.id])) opts[p.id][o.key] = o.toggle ? !!o.default : o.choices[0].v; });
  });
  const saveOpts = () => { try { localStorage.setItem('bay:opts', JSON.stringify(opts)); } catch {} };

  const matches = (i, o) => !i.when || Object.entries(i.when).every(([k, v]) => o[k] === v);
  const steps = p => p.schedule.filter(i => matches(i, opts[p.id])).sort((a, b) => a.t - b.t);
  const span = p => { const s = steps(p); return `${fmt(s[0].t)} – ${fmt(s[s.length - 1].t)}`; };
  const art = key => `<svg viewBox="0 0 400 275" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[key] || ''}</svg>`;

  /* ---------- home ---------- */

  function renderHome() {
    $('#cards').innerHTML = T.plans.map((p, i) => `
      <button class="card" type="button" data-open="${p.id}" style="--c:${p.color};--tint:${p.tint};--i:${i}">
        <span class="card-art">${art(p.id)}</span>
        <span class="card-body">
          <span class="card-tag"><b>${p.id.toUpperCase()}</b>Day trip</span>
          <span class="card-title">${esc(p.name)}</span>
          <span class="card-line">${esc(p.line)}</span>
          <span class="card-foot"><span class="pill">${span(p)}</span><span class="go" aria-hidden="true">→</span></span>
        </span>
      </button>`).join('');

    $('#treats').innerHTML = T.treats.map(t => `
      <div class="treat">
        <span class="treat-art">${art(t.art)}</span>
        <div><h3>${esc(t.name)}</h3><p>${esc(t.text)}</p></div>
      </div>`).join('');
  }

  /* ---------- viewer ---------- */

  let cur = -1, map, markers = [], line;

  function slideHTML(p, idx) {
    const list = steps(p);
    let n = 0;
    return `
      <article class="slide" style="--c:${p.color};--tint:${p.tint}">
        <header class="s-hero">
          <div class="s-art">${art(p.id)}</div>
          <div class="s-head">
            <span class="card-tag"><b>${p.id.toUpperCase()}</b>Day trip ${idx + 1} of ${T.plans.length}</span>
            <h2 id="slide-title">${esc(p.name)}</h2>
            <p>${esc(p.line)}</p>
            <div class="chips"><span class="pill">${span(p)}</span><span class="pill soft">${esc(p.region)}</span><span class="pill soft">${esc(p.pace)}</span></div>
          </div>
        </header>

        <div class="s-body">
          <section class="s-plan" aria-label="Itinerary">
            ${p.options.length ? `<div class="choices">${p.options.map(o => choice(p, o)).join('')}</div>` : ''}
            <h3 class="s-k">The plan <span>tap a stop to find it on the map</span></h3>
            <ol class="steps">
              ${list.map((s, k) => {
                const num = s.place && s.place !== T.home ? ++n : 0;
                return `<li>
                  <button type="button" class="step${s.key ? ' key' : ''}" data-step="${k}" ${num ? `data-pin="${num - 1}"` : ''}>
                    <span class="time">${s.approx ? '~' : ''}${fmt(s.t)}</span>
                    <span class="dot">${num || ''}</span>
                    <span class="what"><b>${esc(s.what)}</b>${s.key ? '<em>highlight</em>' : ''}${s.note ? `<small>${esc(s.note)}</small>` : ''}</span>
                  </button></li>`;
              }).join('')}
            </ol>
            ${p.notes.map(note).join('')}
          </section>

          <aside class="s-side">
            <div class="map-card">
              <div class="map-slot"></div>
              <button type="button" class="map-reset" data-reset>Show the whole day</button>
            </div>
            ${(p.photos || []).map(ph => `
              <figure class="polaroid"><img src="${esc(ph.src)}" alt="${esc(ph.caption)}" loading="lazy" onerror="this.closest('figure').remove()">
              <figcaption>${esc(ph.caption)}</figcaption></figure>`).join('')}
          </aside>
        </div>
      </article>`;
  }

  function choice(p, o) {
    const v = opts[p.id][o.key];
    if (o.toggle) return `<div class="choice"><span>${esc(o.label)}?</span>
      <div class="seg"><button type="button" data-key="${o.key}" data-v="true" aria-pressed="${v === true}">Yes</button><button type="button" data-key="${o.key}" data-v="false" aria-pressed="${v === false}">Skip</button></div></div>`;
    return `<div class="choice"><span>${esc(o.label)}</span>
      <div class="seg">${o.choices.map(c => `<button type="button" data-key="${o.key}" data-v="${c.v}" aria-pressed="${v === c.v}">${esc(c.label)}</button>`).join('')}</div></div>`;
  }

  function note(n) {
    if (n.kind === 'list') return `<div class="note"><b>${esc(n.title)}</b><p>${n.items.map(esc).join(' · ')}</p></div>`;
    return `<div class="note"><b>${esc(n.title || 'Good to know')}</b><p>${esc(n.text)}</p></div>`;
  }

  function show(i, dir = 0) {
    const p = T.plans[i];
    cur = i;
    const stage = $('#stage');
    $('#minimap-home').appendChild($('#minimap')); // keep the map alive across re-renders
    stage.innerHTML = slideHTML(p, i);
    const slide = $('.slide', stage);
    if (!calm && dir) slide.classList.add(dir > 0 ? 'from-right' : 'from-left');
    stage.scrollTop = 0;

    $('.map-slot', slide).appendChild($('#minimap'));
    drawMap(p);

    $('#dots').innerHTML = T.plans.map((q, k) => `<button type="button" data-go="${k}" style="--c:${q.color}" aria-label="${esc(q.name)}" ${k === i ? 'aria-current="true"' : ''}>${q.id.toUpperCase()}</button>`).join('');
    const prev = T.plans[i - 1], next = T.plans[i + 1];
    $('#prev').innerHTML = prev ? `<span>←</span><span><small>Previous</small>${esc(prev.name)}</span>` : '';
    $('#prev').hidden = !prev;
    $('#next').innerHTML = next ? `<span><small>Next up</small>${esc(next.name)}</span><span>→</span>` : `<span><small>That’s all five</small>Back to all trips</span><span>↺</span>`;
    $('#next').style.setProperty('--c', (next || p).color);
    history.replaceState(null, '', '#' + p.id);
  }

  function open(id) {
    const i = T.plans.findIndex(p => p.id === id);
    if (i < 0) return;
    const v = $('#viewer');
    if (v.hidden) {
      v.hidden = false;
      document.body.classList.add('locked');
      requestAnimationFrame(() => v.classList.add('on'));
      open.from = document.activeElement;
    }
    show(i);
    $('.v-home').focus({ preventScroll: true });
  }

  function close() {
    const v = $('#viewer');
    v.classList.remove('on');
    document.body.classList.remove('locked');
    $('#minimap-home').appendChild($('#minimap'));
    setTimeout(() => { v.hidden = true; }, calm ? 0 : 250);
    history.replaceState(null, '', location.pathname + location.search);
    cur = -1;
    if (open.from) open.from.focus({ preventScroll: true });
  }

  const go = d => {
    const n = cur + d;
    if (n >= T.plans.length) return close();
    if (n >= 0) show(n, d);
  };

  /* ---------- little map ---------- */

  function initMap() {
    if (!window.L) return;
    map = L.map('minimap', { zoomControl: false, scrollWheelZoom: false, attributionControl: true });
    L.control.zoom({ position: 'topright' }).addTo(map);
    // OpenStreetMap's standard tiles: free, no API key (please keep the attribution).
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
  }

  function drawMap(p) {
    if (!map) return;
    markers.forEach(m => m.remove()); markers = [];
    if (line) line.remove();
    const seen = new Set(), pts = [];
    steps(p).forEach(s => {
      if (!s.place || s.place === T.home || seen.has(s.place)) return;
      seen.add(s.place); pts.push({ ...P[s.place], s });
    });
    line = L.polyline(pts.map(x => x.ll), { color: p.color, weight: 4, opacity: .7, dashArray: '1 9', lineCap: 'round' }).addTo(map);
    pts.forEach((x, k) => {
      const m = L.marker(x.ll, {
        icon: L.divIcon({ className: 'pin', html: `<span style="--c:${p.color}">${k + 1}</span>`, iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14] }),
        title: x.name,
      }).bindPopup(`<b>${esc(x.name)}</b><span>${x.s.approx ? '~' : ''}${fmt(x.s.t)} · ${esc(x.s.what)}</span>`, { closeButton: false }).addTo(map);
      m.on('click', () => activate(k, false));
      markers.push(m);
    });
    requestAnimationFrame(() => { map.invalidateSize(); fit(false); });
  }

  function fit(anim = true) {
    if (!map || !markers.length) return;
    map.closePopup();
    const b = L.latLngBounds(markers.map(m => m.getLatLng()));
    if (markers.length === 1) map.setView(b.getCenter(), 13, { animate: anim });
    else map.fitBounds(b, { padding: [36, 36], maxZoom: 14, animate: anim });
    $$('.step').forEach(s => s.classList.remove('on'));
  }

  function activate(pin, fly = true) {
    $$('.step').forEach(s => s.classList.toggle('on', s.dataset.pin === String(pin)));
    const m = markers[pin];
    if (!m) return;
    if (fly) map.flyTo(m.getLatLng(), Math.max(map.getZoom(), 13), { duration: calm ? 0 : .7 });
    m.openPopup();
  }

  /* ---------- events ---------- */

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.open) open(b.dataset.open);
    else if ('close' in b.dataset) close();
    else if (b.dataset.go) { const k = +b.dataset.go; if (k !== cur) show(k, k > cur ? 1 : -1); }
    else if (b.id === 'next') go(1);
    else if (b.id === 'prev') go(-1);
    else if ('reset' in b.dataset) fit();
    else if (b.classList.contains('step')) {
      if (b.dataset.pin) activate(+b.dataset.pin);
      else { $$('.step').forEach(s => s.classList.toggle('on', s === b)); }
    }
    else if (b.dataset.key && cur >= 0) {
      const p = T.plans[cur], o = p.options.find(x => x.key === b.dataset.key);
      opts[p.id][o.key] = o.toggle ? b.dataset.v === 'true' : b.dataset.v;
      saveOpts();
      const y = $('#stage').scrollTop;
      show(cur); $('#stage').scrollTop = y;
      renderHome();
    }
  });

  document.addEventListener('keydown', e => {
    if (cur < 0) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight' && !e.target.closest('.leaflet-container')) go(1);
    else if (e.key === 'ArrowLeft' && !e.target.closest('.leaflet-container')) go(-1);
  });

  // swipe between trips on phones (not on the map)
  let sx = null, sy = 0;
  $('#stage').addEventListener('touchstart', e => {
    if (e.target.closest('.map-card')) { sx = null; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  $('#stage').addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    sx = null;
  }, { passive: true });

  /* ---------- go ---------- */

  renderHome();
  initMap();
  const h = location.hash.slice(1);
  if (T.plans.some(p => p.id === h)) open(h);
})();
