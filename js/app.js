(() => {
  'use strict';

  const T = window.TRIP;
  const P = T.places;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const DAY_START = 7, DAY_END = 21;
  const pct = t => ((t - DAY_START) / (DAY_END - DAY_START)) * 100;

  function fmt(t, short) {
    let h = Math.floor(t), m = Math.round((t - h) * 60);
    const ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    const mm = m ? ':' + String(m).padStart(2, '0') : (short ? '' : ':00');
    return `${h}${mm}${short ? '' : ' '}${short ? ap[0].toLowerCase() : ap}`;
  }

  /* ---------- state ---------- */

  const store = {
    get(k, d) { try { const v = localStorage.getItem('bayplan:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('bayplan:' + k, JSON.stringify(v)); } catch {} },
  };

  const opts = store.get('opts', {});
  T.plans.forEach(p => {
    opts[p.id] = opts[p.id] || {};
    p.options.forEach(o => {
      if (!(o.key in opts[p.id])) opts[p.id][o.key] = o.toggle ? !!o.default : o.choices[0].v;
    });
  });

  const urlDays = new URLSearchParams(location.search).get('days');
  let picks = new Set(urlDays ? urlDays.toLowerCase().split('').filter(id => T.plans.some(p => p.id === id)) : store.get('picks', []));

  const matches = (item, o) => !item.when || Object.entries(item.when).every(([k, v]) => o[k] === v);
  const active = p => p.schedule.filter(i => matches(i, opts[p.id])).sort((a, b) => a.t - b.t);
  const span = p => { const s = active(p); return [s[0].t, s[s.length - 1].t]; };

  /* ---------- index (hero list) ---------- */

  function renderIndex() {
    $('#index').innerHTML = T.plans.map(p => {
      const [a, b] = span(p);
      return `<li style="--c:${p.color}">
        <a href="#plan-${p.id}">
          <span class="ix-letter">${p.id.toUpperCase()}</span>
          <span class="ix-main"><span class="ix-name">${esc(p.name)}</span><span class="ix-region">${esc(p.region)}</span></span>
          <span class="ix-time">${fmt(a, 1)}–${fmt(b, 1)}</span>
          <span class="ix-pick${picks.has(p.id) ? ' on' : ''}" aria-label="${picks.has(p.id) ? 'You’re in' : ''}"></span>
        </a></li>`;
    }).join('');
  }

  /* ---------- daylight bars ---------- */

  function bar(p, big) {
    const s = active(p), [a, b] = span(p);
    const ticks = s.map(i => `<span class="tick${i.key ? ' key' : ''}" style="left:${pct(i.t)}%" title="${fmt(i.t)} · ${esc(i.what)}"></span>`).join('');
    const hours = big ? [8, 10, 12, 14, 16, 18, 20].map(h => `<span class="hr" style="left:${pct(h)}%">${fmt(h, 1)}</span>`).join('') : '';
    return `<div class="bar${big ? ' big' : ''}" style="--c:${p.color}">
      <span class="night" style="left:${pct(T.sunset)}%"></span>
      <span class="span" style="left:${pct(a)}%;width:${pct(b) - pct(a)}%"></span>
      ${ticks}
      <span class="sunset" style="left:${pct(T.sunset)}%"><b>Sunset</b></span>
      ${hours}
    </div>`;
  }

  function renderGlance() {
    $('#glance').innerHTML = T.plans.map(p => `
      <a class="glance-row" href="#plan-${p.id}" style="--c:${p.color}">
        <span class="g-letter">${p.id.toUpperCase()}</span>
        <span class="g-name">${esc(p.name)}</span>
        ${bar(p)}
      </a>`).join('') +
      `<div class="glance-axis" aria-hidden="true"><span></span><span></span><div>${[8, 10, 12, 14, 16, 18, 20].map(h => `<i style="left:${pct(h)}%">${fmt(h, 1)}</i>`).join('')}</div></div>`;
  }

  /* ---------- plan sections ---------- */

  function controls(p) {
    return p.options.map(o => {
      const cur = opts[p.id][o.key];
      if (o.toggle) {
        return `<div class="ctl"><span class="ctl-label">${esc(o.label)}</span>
          <button type="button" class="switch" role="switch" aria-checked="${cur}" data-plan="${p.id}" data-key="${o.key}">
            <span class="knob"></span><span class="switch-txt">${cur ? 'Yes' : 'No'}</span></button></div>`;
      }
      return `<div class="ctl"><span class="ctl-label" id="lbl-${p.id}-${o.key}">${esc(o.label)}</span>
        <div class="seg" role="radiogroup" aria-labelledby="lbl-${p.id}-${o.key}">
          ${o.choices.map(c => `<button type="button" role="radio" aria-checked="${c.v === cur}" data-plan="${p.id}" data-key="${o.key}" data-v="${c.v}">${esc(c.label)}</button>`).join('')}
        </div></div>`;
    }).join('');
  }

  function schedule(p) {
    return active(p).map(i => `
      <li class="${i.key ? 'key' : ''}${i.t > T.sunset ? ' after-dark' : ''}">
        <time>${i.approx ? '<span class="approx">~</span>' : ''}${fmt(i.t)}</time>
        <div><strong>${esc(i.what)}</strong>${i.note ? `<p>${esc(i.note)}</p>` : ''}</div>
      </li>`).join('');
  }

  function notes(p) {
    return p.notes.map(n => {
      if (n.kind === 'list') return `<div class="note"><span class="note-k">${esc(n.title)}</span><ul>${n.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
      if (n.kind === 'idea') return `<div class="note"><span class="note-k">${esc(n.title)}</span><p>${esc(n.text)}</p></div>`;
      return `<div class="note"><span class="note-k">Good to know</span><p>${esc(n.text)}</p></div>`;
    }).join('');
  }

  function photo(p) {
    if (!p.photo || !matches(p.photo, opts[p.id])) return '';
    return `<figure class="photo">
      <div class="photo-frame">
        <img src="${esc(p.photo.src)}" alt="${esc(p.photo.caption)}" loading="lazy" onerror="this.parentNode.classList.add('empty');this.remove()">
        <div class="photo-empty"><span>Photo goes here</span><code>${esc(p.photo.src)}</code></div>
      </div>
      <figcaption>${esc(p.photo.caption)}</figcaption>
    </figure>`;
  }

  function renderPlans() {
    $('#plans').innerHTML = T.plans.map((p, n) => `
      <section class="plan" id="plan-${p.id}" style="--c:${p.color}" aria-labelledby="plan-${p.id}-h">
        <div class="plan-head reveal">
          <div class="plan-letter" aria-hidden="true">${p.id.toUpperCase()}</div>
          <div class="plan-title">
            <p class="eyebrow">Plan ${p.id.toUpperCase()} · ${esc(p.region)}</p>
            <h2 id="plan-${p.id}-h">${esc(p.name)}</h2>
            <p class="plan-line">${esc(p.line)}</p>
            <div class="plan-meta">
              <span class="chip">${esc(p.pace)}</span>
              <span class="chip" data-hours="${p.id}"></span>
              <button type="button" class="join" data-join="${p.id}" aria-pressed="${picks.has(p.id)}"></button>
              <button type="button" class="linkish" data-show-map="${p.id}">See it on the map →</button>
            </div>
          </div>
        </div>
        <div class="plan-bar reveal" data-bar="${p.id}"></div>
        <div class="plan-body">
          <ol class="sched reveal" data-sched="${p.id}"></ol>
          <aside class="plan-side reveal">
            ${p.options.length ? `<div class="ctls"><span class="side-k">Make it yours</span>${controls(p)}</div>` : ''}
            ${notes(p)}
            <div data-photo="${p.id}"></div>
          </aside>
        </div>
      </section>`).join('');
    T.plans.forEach(updatePlan);
  }

  function updatePlan(p) {
    const [a, b] = span(p);
    $(`[data-hours="${p.id}"]`).textContent = `${fmt(a)} – ${fmt(b)}`;
    $(`[data-bar="${p.id}"]`).innerHTML = bar(p, true);
    $(`[data-sched="${p.id}"]`).innerHTML = schedule(p);
    $(`[data-photo="${p.id}"]`).innerHTML = photo(p);
    const j = $(`[data-join="${p.id}"]`);
    j.setAttribute('aria-pressed', picks.has(p.id));
    j.textContent = picks.has(p.id) ? '✓ I’m in' : 'Count me in';
  }

  /* ---------- treats ---------- */

  function renderTreats() {
    $('#treat-list').innerHTML = T.treats.map((t, i) => `
      <article class="treat reveal">
        <span class="treat-n">0${i + 1}</span>
        <h3>${esc(t.name)}</h3>
        <p>${esc(t.text)}</p>
      </article>`).join('');
  }

  /* ---------- map ---------- */

  let map, layers = {}, focus = 'all';

  function pin(p, n) {
    return L.divIcon({
      className: 'pin',
      html: `<span style="--c:${p.color}">${p.id.toUpperCase()}<sub>${n}</sub></span>`,
      iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -16],
    });
  }

  function buildLayer(p) {
    const g = L.layerGroup();
    const seen = new Set(), pts = [];
    active(p).forEach(i => {
      if (!i.place || i.place === T.home || seen.has(i.place)) return;
      seen.add(i.place);
      pts.push({ ...P[i.place], i });
    });
    const line = [P[T.home].ll, ...pts.map(x => x.ll)];
    if (p.id === 'a') line.push(P[T.home].ll);
    L.polyline(line, { color: p.color, weight: 3, opacity: .85, dashArray: '2 7', lineCap: 'round' }).addTo(g);
    pts.forEach((x, k) => {
      L.marker(x.ll, { icon: pin(p, k + 1), title: x.name, riseOnHover: true })
        .bindPopup(`<span class="pop-k" style="color:${p.color}">Plan ${p.id.toUpperCase()} · ${fmt(x.i.t)}</span><b>${esc(x.name)}</b><span>${esc(x.i.what)}</span>`)
        .addTo(g);
    });
    g.bounds = L.latLngBounds(pts.map(x => x.ll));
    return g;
  }

  function drawMap(fit) {
    if (!map) return;
    Object.values(layers).forEach(l => map.removeLayer(l));
    layers = {};
    const shown = focus === 'all' ? T.plans : T.plans.filter(p => p.id === focus);
    let bounds = L.latLngBounds([]);
    shown.forEach(p => { layers[p.id] = buildLayer(p).addTo(map); bounds.extend(layers[p.id].bounds); });
    if (focus === 'all') bounds.extend(P[T.home].ll);
    if (fit && bounds.isValid()) map.flyToBounds(bounds, { padding: [40, 40], duration: reduceMotion ? 0 : .8, maxZoom: 14 });
    $$('#filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.focus === focus));
  }

  function initMap() {
    $('#filters').innerHTML = `<button type="button" data-focus="all">All plans</button>` +
      T.plans.map(p => `<button type="button" data-focus="${p.id}" style="--c:${p.color}"><b>${p.id.toUpperCase()}</b>${esc(p.name)}</button>`).join('');
    if (!window.L) { $('#leaflet').classList.add('nomap'); return; }
    map = L.map('leaflet', { scrollWheelZoom: false, zoomControl: false, attributionControl: true })
      .setView([37.95, -122.35], 9);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd', maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(map);
    L.marker(P[T.home].ll, {
      icon: L.divIcon({ className: 'pin home', html: '<span>Home</span>', iconSize: [56, 26], iconAnchor: [28, 13] }),
      title: 'Mountain View, home base',
    }).bindPopup('<b>Mountain View</b><span>Home base</span>').addTo(map);
    map.on('focus', () => map.scrollWheelZoom.enable());
    map.on('blur', () => map.scrollWheelZoom.disable());
    drawMap(true);
  }

  /* ---------- picks tray ---------- */

  function savePicks() {
    store.set('picks', [...picks]);
    $$('[data-pick-count]').forEach(e => { e.textContent = picks.size; e.classList.toggle('has', picks.size > 0); });
  }

  function planText(p) {
    return [`Plan ${p.id.toUpperCase()}: ${p.name}`, ...active(p).map(i => `  ${i.approx ? '~' : ''}${fmt(i.t)}  ${i.what}`)].join('\n');
  }

  function renderTray() {
    const chosen = T.plans.filter(p => picks.has(p.id));
    $('#tray-body').innerHTML = chosen.length
      ? `<ol class="tray-list">${chosen.map(p => {
          const [a, b] = span(p);
          return `<li style="--c:${p.color}"><span class="ix-letter">${p.id.toUpperCase()}</span>
            <a href="#plan-${p.id}" data-close-picks><b>${esc(p.name)}</b><span>${fmt(a)} – ${fmt(b)}</span></a>
            <button type="button" class="icon-btn" data-join="${p.id}" aria-label="Remove ${esc(p.name)}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5 L15 15 M15 5 L5 15"/></svg></button></li>`;
        }).join('')}</ol>`
      : `<p class="tray-empty">Nothing yet. Hit <em>Count me in</em> on any plan and it lands here, ready to send to the group.</p>`;
    $('#copy-plan').disabled = $('#share-link').disabled = !chosen.length;
  }

  function openTray() {
    renderTray();
    $('#tray').hidden = $('#scrim').hidden = false;
    requestAnimationFrame(() => document.body.classList.add('tray-open'));
    $('#tray [data-close-picks]').focus();
  }
  function closeTray() {
    document.body.classList.remove('tray-open');
    setTimeout(() => { $('#tray').hidden = $('#scrim').hidden = true; }, reduceMotion ? 0 : 250);
  }

  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); flash(msg); }
    catch { flash('Couldn’t reach the clipboard. Select and copy instead.'); }
  }
  function flash(msg) { const s = $('#tray-status'); s.textContent = msg; clearTimeout(flash.t); flash.t = setTimeout(() => s.textContent = '', 2600); }

  /* ---------- events ---------- */

  function setOpt(id, key, val) {
    opts[id][key] = val;
    store.set('opts', opts);
    const p = T.plans.find(x => x.id === id);
    $$(`[data-plan="${id}"][data-key="${key}"]`).forEach(b => {
      if (b.classList.contains('switch')) { b.setAttribute('aria-checked', val); $('.switch-txt', b).textContent = val ? 'Yes' : 'No'; }
      else b.setAttribute('aria-checked', b.dataset.v === val);
    });
    updatePlan(p); renderIndex(); renderGlance();
    if (focus === 'all' || focus === id) drawMap(false);
  }

  function toggleJoin(id) {
    picks.has(id) ? picks.delete(id) : picks.add(id);
    savePicks(); updatePlan(T.plans.find(p => p.id === id)); renderIndex();
    if (!$('#tray').hidden) renderTray();
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('button, a');
    if (!t) return;
    if (t.matches('[data-plan][data-v]')) setOpt(t.dataset.plan, t.dataset.key, t.dataset.v);
    else if (t.matches('.switch')) setOpt(t.dataset.plan, t.dataset.key, t.getAttribute('aria-checked') !== 'true');
    else if (t.matches('[data-join]')) toggleJoin(t.dataset.join);
    else if (t.matches('[data-focus]')) { focus = t.dataset.focus; drawMap(true); }
    else if (t.matches('[data-show-map]')) {
      focus = t.dataset.showMap; drawMap(true);
      $('#map').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    else if (t.matches('[data-open-picks]')) openTray();
    else if (t.matches('[data-close-picks]')) closeTray();
    else if (t.id === 'copy-plan') {
      const chosen = T.plans.filter(p => picks.has(p.id));
      copy(`Bay Area, winter break: my days\n\n${chosen.map(planText).join('\n\n')}\n\n${shareUrl()}`, 'Copied. Paste it into the chat.');
    }
    else if (t.id === 'share-link') copy(shareUrl(), 'Link copied.');
  });
  $('#scrim').addEventListener('click', closeTray);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#tray').hidden) closeTray(); });

  // arrow keys inside segmented controls
  document.addEventListener('keydown', e => {
    const b = e.target.closest('.seg [role=radio]');
    if (!b || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const all = $$('[role=radio]', b.parentNode), i = all.indexOf(b);
    const n = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
    n.focus(); n.click(); e.preventDefault();
  });

  const shareUrl = () => `${location.origin}${location.pathname}?days=${T.plans.filter(p => picks.has(p.id)).map(p => p.id).join('')}`;

  /* ---------- scroll niceties ---------- */

  function initReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.documentElement.classList.add('js-reveal');
    $$('.reveal').forEach(el => io.observe(el));
  }

  function initHeader() {
    const h = $('.top');
    const on = () => h.classList.toggle('scrolled', scrollY > 24);
    addEventListener('scroll', on, { passive: true }); on();
  }

  /* ---------- go ---------- */

  renderIndex();
  renderGlance();
  renderPlans();
  renderTreats();
  savePicks();
  initMap();
  initReveal();
  initHeader();
  if (urlDays) store.set('picks', [...picks]);
})();
