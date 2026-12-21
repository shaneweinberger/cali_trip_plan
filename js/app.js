(() => {
  'use strict';

  const T = window.TRIP, P = T.places, ART = window.ART;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = T.plans.length;

  function fmt(t) {
    let h = Math.floor(t), m = Math.round((t - h) * 60);
    const ap = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return `${h}${m ? ':' + String(m).padStart(2, '0') : ''}${ap}`;
  }
  const art = key => `<svg viewBox="0 0 400 275" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[key] || ''}</svg>`;

  /* ---------- choices (remembered on this phone) ---------- */

  const opts = {};
  try { Object.assign(opts, JSON.parse(localStorage.getItem('bay:opts') || '{}')); } catch {}
  T.plans.forEach(p => {
    opts[p.id] = opts[p.id] || {};
    p.options.forEach(o => {
      const v = opts[p.id][o.key];
      const ok = o.toggle ? typeof v === 'boolean' : o.choices.some(c => c.v === v);
      if (!ok) opts[p.id][o.key] = o.toggle ? !!o.default : o.choices[0].v;
    });
  });
  const save = () => { try { localStorage.setItem('bay:opts', JSON.stringify(opts)); } catch {} };

  const matches = (s, o) => !s.when || Object.entries(s.when).every(([k, v]) => o[k] === v);
  const steps = p => p.schedule.filter(s => matches(s, opts[p.id])).sort((a, b) => a.t - b.t);
  const when = s => `${s.approx ? '~' : ''}${fmt(s.t)}`;

  /* ---------- intro ---------- */

  $('#intro-list').innerHTML = T.plans.map((p, i) =>
    `<li style="--c:${p.color};--i:${i}"><button type="button" data-jump="${i}"><b>${i + 1}</b>${esc(p.name)}</button></li>`).join('');

  /* ---------- pages ---------- */

  function facts(p) {
    return p.length ? `<span>${esc(p.length)}</span>` : '';
  }

  const choiceNote = (o, v) => esc((o.choices.find(c => c.v === v) || {}).note || '');

  function control(p, o) {
    const v = opts[p.id][o.key];
    if (o.toggle) {
      return `<div class="ctl">
        <div class="ctl-row"><span class="ctl-lbl" id="l-${p.id}-${o.key}">${esc(o.label)}</span>
        <button type="button" class="switch" role="switch" aria-checked="${v}" aria-labelledby="l-${p.id}-${o.key}" data-p="${p.id}" data-k="${o.key}">
          <i></i><span>${v ? 'Yes' : 'Skip'}</span></button></div>
        ${o.hint ? `<p class="ctl-hint">${esc(o.hint)}</p>` : ''}</div>`;
    }
    return `<div class="ctl"><span class="ctl-lbl" id="l-${p.id}-${o.key}">${esc(o.label)}</span>
      <div class="seg" role="radiogroup" aria-labelledby="l-${p.id}-${o.key}">
        ${o.choices.map(c => `<button type="button" role="radio" aria-checked="${c.v === v}" data-p="${p.id}" data-k="${o.key}" data-v="${c.v}">${esc(c.label)}</button>`).join('')}
      </div>${o.hint ? `<p class="ctl-hint">${esc(o.hint)}</p>` : ''}<p class="ctl-hint" data-note="${p.id}-${o.key}">${choiceNote(o, v)}</p></div>`;
  }

  const photo = s => {
    const key = s.photo || s.place, n = (T.photos || {})[key] || 0;
    if (!n) return '';
    const imgs = Array.from({ length: n }, (_, i) =>
      `<img src="images/${key}-${i + 1}.jpg" alt="${esc(s.what)}${n > 1 ? `, photo ${i + 1} of ${n}` : ''}" loading="lazy">`).join('');
    return `<figure class="snap${n > 1 ? ' multi' : ''}"><div class="gal">${imgs}</div>${n > 1
      ? `<div class="dots" aria-hidden="true"><i class="on"></i>${'<i></i>'.repeat(n - 1)}</div><span class="gal-n">1/${n}</span>` : ''}</figure>`;
  };
  const around = s => `${s.approx ? 'Around' : 'Suggested:'} ${fmt(s.t)}`;
  const acts = p => steps(p).filter(s => !s.leg);

  // remember what was on screen so changed stops can flash
  const seen = {};
  function diff(p, fresh) {
    const before = seen[p.id] || new Set();
    const now = new Set(steps(p).map(s => s.what + '@' + s.t));
    seen[p.id] = now;
    return s => fresh && !before.has(s.what + '@' + s.t) ? ' fresh' : '';
  }

  function glance(p, isNew) {
    let n = 0;
    return steps(p).map(s => s.leg
      ? `<li class="leg${isNew(s)}"><i></i><span>${when(s)} · ${esc(s.what)}</span></li>`
      : `<li class="${s.key ? 'key' : ''}${isNew(s)}"><button type="button" data-to="${p.id}-${n}">
          <b class="num">${++n}</b><span><strong>${esc(s.what)}</strong><small>${around(s)}</small></span><span class="arrow" aria-hidden="true">↓</span></button></li>`).join('');
  }

  function cards(p, isNew) {
    const list = acts(p);
    return list.map((s, k) => `
      <article class="card${s.key ? ' key' : ''}${photo(s) ? '' : ' nophoto'}${isNew(s)}" id="${p.id}-${k}">
        <div class="card-top"><b class="num" ${s.key ? 'title="Highlight"' : ''}>${k + 1}</b><span class="card-time">${around(s)}</span>${s.link
          ? `<a class="card-link" href="${esc(s.link)}" target="_blank" rel="noopener">${esc(s.linkText || 'Website')} ↗</a>` : ''}</div>
        <h4>${esc(s.what)}</h4>
        ${s.extra ? `<p class="card-extra">${esc(s.extra)}</p>` : ''}
        ${s.text ? `<p class="card-text">${esc(s.text)}</p>` : ''}
        ${photo(s)}
      </article>`).join('');
  }

  function renderPlan(p, fresh) {
    const isNew = diff(p, fresh);
    $(`[data-glance="${p.id}"]`).innerHTML = glance(p, isNew);
    $(`[data-cards="${p.id}"]`).innerHTML = cards(p, isNew);
    watchCards(p);
  }

  // on wide screens the map sits beside the stops and follows along
  const wide = matchMedia('(min-width: 1000px)');
  function focusStop(p, k) {
    const m = maps[p.id], s = acts(p)[k];
    if (!m || !s || !s.place || !m.byPlace[s.place]) return;
    const mk = m.byPlace[s.place];
    m.map.flyTo(mk.getLatLng(), Math.max(m.map.getZoom(), 12), { duration: calm ? 0 : .8 });
    mk.openPopup();
  }

  // the stop nearest the middle of the screen gets the spotlight
  const watchers = {};
  function watchCards(p) {
    const root = $(`#idea-${p.id}`);
    if (!('IntersectionObserver' in window)) { $$('.card', root).forEach(c => c.classList.add('on')); return; }
    if (watchers[p.id]) watchers[p.id].disconnect();
    const io = watchers[p.id] = new IntersectionObserver(es => es.forEach(e => {
      e.target.classList.toggle('on', e.isIntersecting);
      if (e.isIntersecting && wide.matches) focusStop(p, +e.target.id.split('-')[1]);
    }),
      { root, rootMargin: '-35% 0px -35% 0px' });
    $$('.card', root).forEach(c => io.observe(c));
  }

  function page(p, i) {
    const next = T.plans[i + 1];
    return `<section class="page" id="idea-${p.id}" style="--c:${p.color}" aria-labelledby="h-${p.id}">
      <div class="lead">
      <div class="hero">
        <div class="hero-art">${art(p.id)}</div>
        <p class="hero-k">Idea ${i + 1} of ${N}</p>
        <h2 id="h-${p.id}">${esc(p.name)}</h2>
        <p class="pitch">${esc(p.pitch)}</p>
        <div class="facts" data-facts="${p.id}">${facts(p)}</div>
        <div class="tags">${[p.vibe, ...(p.tags || [])].filter(Boolean).map(t => `<span>${esc(t)}</span>`).join('')}</div>
      </div>
      <div class="body">
        ${p.options.length ? `<div class="make"><h3>Make it yours</h3><p class="sub">Pick what sounds good and the plan below updates.</p>${p.options.map(o => control(p, o)).join('')}</div>` : ''}
        <h3>The day at a glance</h3>
        <p class="rough">Times are rough suggestions, not a schedule. We’ll go with the flow on the day.</p>
        <ol class="glance" data-glance="${p.id}"></ol>
        ${p.notes.map(n => `<p class="note">${esc(n)}</p>`).join('')}
        <h3>Stop by stop</h3>
        <p class="sub2">Keep scrolling. Each swipe moves to the next stop.</p>
      </div>
      </div>
      <div class="cards" data-cards="${p.id}"></div>
      <div class="body tail">
        <h3>Where we’d go</h3>
        <div class="map" data-map="${p.id}"></div>
        <button type="button" class="more" data-go="${i + 1}">${next ? `Next idea: ${esc(next.name)}` : 'See the wrap-up'} <span aria-hidden="true">→</span></button>
      </div>
    </section>`;
  }

  function outro() {
    return `<section class="page outro" id="idea-wrap" aria-labelledby="h-wrap">
      <div class="outro-in">
        <p class="hero-k">That’s the lineup</p>
        <h2 id="h-wrap">Let me know your thoughts. Can’t wait.</h2>
        <ol class="recap">${T.plans.map((p, i) => `<li style="--c:${p.color}"><button type="button" data-go="${i}">
          <span class="recap-art">${art(p.id)}</span><span><b>${esc(p.name)}</b></span><span aria-hidden="true">→</span></button></li>`).join('')}</ol>
        <h3>Additional quick places to hit</h3>
        <div class="treats">${T.treats.map(t => `<div><b>${esc(t.name)}</b><p>${esc(t.text)}</p></div>`).join('')}</div>
        <button type="button" class="more dark" data-go="0">Start again from idea 1 <span aria-hidden="true">↺</span></button>
        <p class="small">Times are rough and will move on the day. Sunset’s around 5.</p>
      </div>
    </section>`;
  }

  const pager = $('#pager');
  pager.innerHTML = T.plans.map(page).join('') + outro();
  const pages = $$('.page', pager);
  T.plans.forEach(p => renderPlan(p));

  $('#prog').innerHTML = T.plans.map((p, i) =>
    `<button type="button" role="tab" data-go="${i}" style="--c:${p.color}" aria-label="Idea ${i + 1}: ${esc(p.name)}"><i></i></button>`).join('');

  /* ---------- maps ---------- */

  const maps = {};
  function drawMap(p) {
    const el = $(`[data-map="${p.id}"]`);
    if (!window.L || !el) return;
    let m = maps[p.id];
    if (!m) {
      const touch = matchMedia('(pointer: coarse)').matches;
      const map = L.map(el, { scrollWheelZoom: false, dragging: !touch, touchZoom: false, doubleClickZoom: false, tap: false, zoomControl: !touch });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      m = maps[p.id] = { map, layer: L.layerGroup().addTo(map) };
      // refit whenever the map's box changes size (layout settling, window resize)
      if ('ResizeObserver' in window) {
        let w = 0, h = 0;
        const mapRO = new ResizeObserver(([e]) => {
          const r = e.contentRect;
          if (Math.round(r.width) === w && Math.round(r.height) === h) return;
          w = Math.round(r.width); h = Math.round(r.height);
          map.invalidateSize(); if (m.fit) m.fit();
        });
        mapRO.observe(el);
      }
    }
    m.layer.clearLayers();
    m.byPlace = {};
    const done = new Set(), pts = [];
    acts(p).forEach((s, k) => {
      if (!s.place || done.has(s.place)) return;
      done.add(s.place); pts.push({ ...P[s.place], s, n: k + 1 });
    });
    L.polyline(pts.map(x => x.ll), { color: p.color, weight: 4, opacity: .75, dashArray: '1 9', lineCap: 'round' }).addTo(m.layer);
    pts.forEach(x => m.byPlace[x.s.place] = L.marker(x.ll, {
      icon: L.divIcon({ className: 'pin', html: `<span style="--c:${p.color}">${x.n}</span>`, iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -12] }),
      title: x.name,
    }).bindPopup(`<b>${esc(x.name)}</b>${when(x.s)} · ${esc(x.s.what)}`, { closeButton: false }).addTo(m.layer));
    const b = L.latLngBounds(pts.map(x => x.ll));
    m.fit = () => pts.length > 1 ? m.map.fitBounds(b, { padding: [28, 28], maxZoom: 14 }) : m.map.setView(b.getCenter(), 13);
    m.map.invalidateSize();
    m.fit();
  }

  /* ---------- paging ---------- */

  let cur = 0;

  function setCurrent(i) {
    cur = i;
    const p = T.plans[i];
    $$('#prog button').forEach((b, k) => {
      b.classList.toggle('done', k < i);
      b.classList.toggle('now', k === i);
      b.setAttribute('aria-selected', k === i);
    });
    $('#bar-lbl').textContent = p ? `Idea ${i + 1} of ${N}` : 'Wrap-up';
    $('#prev').disabled = i === 0;
    const nx = T.plans[i + 1];
    $('#next').innerHTML = p ? `<small>${nx ? 'Next idea' : 'Last one'}</small>${nx ? esc(nx.name) : 'See the wrap-up'} <span aria-hidden="true">→</span>`
      : `<small>Back to</small>Idea 1 <span aria-hidden="true">↺</span>`;
    $('#next').style.setProperty('--c', (nx || p || T.plans[0]).color);
    document.querySelector('meta[name=theme-color]').content = p ? p.color : '#ffd84d';
    history.replaceState(null, '', '#idea-' + (p ? p.id : 'wrap'));
    if (p) drawMap(p);
    if (T.plans[i + 1]) requestAnimationFrame(() => drawMap(T.plans[i + 1]));
  }

  function goTo(i, smooth = true) {
    i = Math.max(0, Math.min(pages.length - 1, i));
    pager.scrollTo({ left: i * pager.clientWidth, behavior: smooth && !calm ? 'smooth' : 'auto' });
    if (!smooth) setCurrent(i);
  }

  let raf = 0;
  pager.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const i = Math.round(pager.scrollLeft / pager.clientWidth);
      if (i !== cur) setCurrent(i);
    });
  }, { passive: true });
  /* Stop cards on phones: a small swipe springs back to the same card.
     Moving on takes a real drag (a quarter of the screen) or a quick flick. */
  const cardDrag = (() => {
    let g = null;
    const centerTop = (page, el) => {
      const r = el.getBoundingClientRect(), pr = page.getBoundingClientRect();
      return page.scrollTop + r.top - pr.top - (page.clientHeight - r.height) / 2;
    };
    const settle = (page, top) => {
      const max = page.scrollHeight - page.clientHeight;
      page.style.scrollSnapType = 'none';
      page.scrollTo({ top: Math.max(0, Math.min(max, top)), behavior: calm ? 'auto' : 'smooth' });
      clearTimeout(page._snapBack);
      page._snapBack = setTimeout(() => { page.style.scrollSnapType = ''; }, 650);
    };
    pager.addEventListener('touchstart', e => {
      g = null;
      if (wide.matches || e.touches.length > 1) return;
      const page = e.target.closest('.page');
      if (!page || e.target.closest('a, button, input, .map')) return;
      const cards = [...page.querySelectorAll('.card')];
      // only take over when a card is sitting in its snapped spot
      const card = cards.find(c => Math.abs(centerTop(page, c) - page.scrollTop) < 24);
      if (!card) return;
      const t = e.touches[0];
      g = { page, cards, card, x: t.clientX, y: t.clientY, top: page.scrollTop, t0: e.timeStamp, mode: '' };
    }, { passive: true });
    pager.addEventListener('touchmove', e => {
      if (!g) return;
      const t = e.touches[0], dx = t.clientX - g.x, dy = t.clientY - g.y;
      if (!g.mode) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        g.mode = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        if (g.mode === 'y') g.page.style.scrollSnapType = 'none';
      }
      if (g.mode !== 'y') return;
      e.preventDefault();
      g.dy = dy; g.last = e.timeStamp;
      g.page.scrollTop = g.top - dy;
    }, { passive: false });
    const end = e => {
      if (!g || g.mode !== 'y') { g = null; return; }
      const { page, cards, card } = g, dy = g.dy || 0;
      const v = Math.abs(dy) / Math.max(1, (g.last || e.timeStamp) - g.t0);
      const go = Math.abs(dy) > page.clientHeight * 0.25 || (Math.abs(dy) > 70 && v > 0.6);
      const i = cards.indexOf(card), dir = dy < 0 ? 1 : -1;
      let top = centerTop(page, card);
      if (go) {
        const next = cards[i + dir];
        top = next ? centerTop(page, next) : top + dir * page.clientHeight;
      }
      g = null;
      settle(page, top);
    };
    pager.addEventListener('touchend', end);
    pager.addEventListener('touchcancel', end);
  })();

  const sizeCards = () => pager.style.setProperty('--ph', pager.clientHeight + 'px');
  addEventListener('resize', () => { sizeCards(); goTo(cur, false); });

  function openApp(i) {
    $('#intro').classList.add('gone');
    $('#app').hidden = false;
    requestAnimationFrame(() => { sizeCards(); goTo(i, false); $('#app').classList.add('on'); });
  }
  function showIntro() {
    $('#app').classList.remove('on');
    $('#intro').classList.remove('gone');
    $('#intro').scrollTop = 0;
    history.replaceState(null, '', location.pathname + location.search);
  }

  /* ---------- events ---------- */

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.to) { const c = document.getElementById(b.dataset.to); c && c.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); }
    else if ('start' in b.dataset) openApp(0);
    else if (b.dataset.jump) openApp(+b.dataset.jump);
    else if ('intro' in b.dataset) showIntro();
    else if (b.dataset.go) {
      const i = +b.dataset.go;
      goTo(i);
      if (b.classList.contains('more') || b.closest('.recap')) pages[i].scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    }
    else if (b.id === 'prev') goTo(cur - 1);
    else if (b.id === 'next') goTo(cur >= N ? 0 : cur + 1);
    else if (b.dataset.k) {
      const p = T.plans.find(x => x.id === b.dataset.p);
      const o = p.options.find(x => x.key === b.dataset.k);
      const v = o.toggle ? !opts[p.id][o.key] : b.dataset.v;
      if (v === opts[p.id][o.key]) return;
      opts[p.id][o.key] = v; save();
      if (o.toggle) { b.setAttribute('aria-checked', v); $('span', b).textContent = v ? 'Yes' : 'Skip'; }
      else $$(`[data-p="${p.id}"][data-k="${o.key}"]`).forEach(x => x.setAttribute('aria-checked', x.dataset.v === v));
      if (!o.toggle) { const n = $(`[data-note="${p.id}-${o.key}"]`); if (n) n.innerHTML = choiceNote(o, v); }
      renderPlan(p, true);
      $(`[data-facts="${p.id}"]`).innerHTML = facts(p);
      drawMap(p);
    }
  });

  document.addEventListener('keydown', e => {
    if ($('#app').hidden || !$('#app').classList.contains('on')) return;
    if (e.target.closest('.leaflet-container, .seg')) return;
    if (e.key === 'ArrowRight') goTo(cur + 1);
    else if (e.key === 'ArrowLeft') goTo(cur - 1);
  });

  /* ---------- start ---------- */

  const h = location.hash.replace('#idea-', '');
  const start = h === 'wrap' ? N : T.plans.findIndex(p => p.id === h);
  if (start >= 0) openApp(start);
  // photo galleries: keep the dots and counter in step with the swipe
  document.addEventListener('scroll', e => {
    const g = e.target;
    if (!g.classList || !g.classList.contains('gal')) return;
    const i = Math.round(g.scrollLeft / g.clientWidth), f = g.parentNode;
    f.querySelectorAll('.dots i').forEach((d, k) => d.classList.toggle('on', k === i));
    const c = f.querySelector('.gal-n');
    if (c) c.textContent = `${i + 1}/${f.querySelectorAll('img').length}`;
  }, true);
  // tap/click a photo to see the next one (handy with a mouse)
  document.addEventListener('click', e => {
    const g = e.target.closest('.snap.multi .gal');
    if (!g) return;
    const w = g.clientWidth, end = g.scrollLeft + w >= g.scrollWidth - 4;
    g.scrollTo({ left: end ? 0 : g.scrollLeft + w, behavior: 'smooth' });
  });
})();
