/* Ollisthenics screens. What's completed and saving live in core.js; exercise content in streams.js. */
(() => {
  const C = Core, $ = s => document.querySelector(s), view = $('#view'), sheet = $('#sheet');
  let store; try { store = localStorage; store.getItem('x'); } catch (_) { const m = {}; store = { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; }
  // Ollie asked for a clean slate on 29 Dec 2026, 15:01 UTC. Runs once on each phone.
  try { C.startOver(store, '2026-12-29', Date.UTC(2026, 11, 29, 15, 1, 57)); } catch (_) {}
  let state = C.load(store);
  { const s = C.upgrade(state, STREAMS); if (s !== state) { state = s; try { C.save(store, s); } catch (_) {} } }
  const commit = s => { state = s; try { C.save(store, s); } catch (_) { toast("Couldn't save. Your phone may be out of space."); } };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = { streams: '<path d="M5 19V9M12 19V5M19 19v-7"/>', chart: '<path d="M4 17l5-6 4 3 7-8"/>', back: '<path d="M15 5l-7 7 7 7"/>', flag: '<path d="M6 21V4.5M6 5h11.5l-2.5 4 2.5 4H6"/>', tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>' };
  const I = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n].replace('<path ', '<path pathLength="1" ')}</svg>`;
  const pic = (src, alt = '') => src ? `<img src="${esc(src)}" alt="${esc(alt)}">` : '';
  const short = p => p.short_target || p.target_text.replace(/^\d+$/, '$& reps').replace(/ seconds?/g, ' sec').replace(' in a session', '');
  const brief = p => short(p).replace(/, (floating|held|holding).*/, '').replace(/\b(calm|clean) /, '').replace(' tries', '');
  // Ollie's gym days. Just a grouping: any stream can be done on any day.
  const DAYS = [['Chest day', ['planche', 'handstand-push-up']], ['Back day', ['front-lever', 'muscle-up']], ['Leg day', ['handstand', 'l-sit']]];
  const ALL = [WARMUP, ...DAYS.flatMap(d => d[1]).map(id => STREAMS.find(s => s.id === id))], stream = id => ALL.find(s => s.id === id);
  const niceDay = d => { const [y, m, n] = d.split('-').map(Number), x = new Date(y, m - 1, n), t = C.dayOf(Date.now()), yd = new Date(); yd.setDate(yd.getDate() - 1);
    return d === t ? 'Today' : d === C.dayOf(yd.getTime()) ? 'Yesterday' : x.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
  let tt; const hush = () => { const t = $('#toast'); clearTimeout(tt); t.classList.add('bye'); tt = setTimeout(() => { t.hidden = true; }, 300); };
  function toast(m, undo) { const t = $('#toast'); t.textContent = m; t.classList.remove('bye'); t.hidden = false; if (undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = () => { hush(); undo(); }; t.append(b); } clearTimeout(tt); tt = setTimeout(hush, undo ? 5000 : 2600); }

  // ---- screens
  const seal = (on, n = '') => `<span class="seal${on ? ' on' : ''}">${on ? I('tick') : n}</span>`;
  const line = (a, b) => `<div class="line"><i style="width:${a / b * 100}%"></i></div>`;
  function home() {
    const all = STREAMS.map(s => C.streamStatus(state, s)), done = all.reduce((a, x) => a + x.done, 0), total = all.reduce((a, x) => a + x.total, 0);
    const now = new Date(), mon = C.dayOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getDay() + 6) % 7).getTime()), wk = STREAMS.flatMap(s => s.steps.map(p => C.key(s, p))).filter(k => state.manual[k] && state.at?.[k] && C.dayOf(state.at[k]) >= mon).length;
    return `<header class="card mast"><div class="brand"><img src="icons/mark.svg" alt=""><h1>Ollisthenics</h1></div><div class="chips num"><span>${now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span><span>${done} of ${total} steps</span><span><i class="${wk ? 'on' : ''}"></i>${wk} done this week</span></div></header>
    ${warmCard()}
    ${DAYS.map(([day, ids]) => `<section class="card"><div class="chead"><h2>${day}</h2></div><div class="rows">${ids.map(id => { const s = stream(id), i = STREAMS.indexOf(s);
      const st = all[i], cur = s.steps[st.current];
      return `<a class="piece stream" href="#/s/${s.id}" data-row="${s.id}"><div class="thumb">${pic(s.cover)}</div><div><div class="top"><b>${esc(s.name)}</b><span class="n num">${st.done} of ${st.total}</span></div><span class="cur">${st.complete ? 'Finished' : esc(cur.name)}</span>${line(st.done, st.total)}</div></a>`; }).join('')}</div></section>`).join('')}`;
  }
  function warmCard() {
    const s = WARMUP, st = C.streamStatus(state, s), say = st.complete ? 'Done for today' : st.done ? `Next: ${s.steps[st.current].name}` : `${s.steps.length} moves, about ${s.minutes} minutes`;
    return `<section class="card solo"><a class="piece stream" href="#/s/${s.id}" data-row="${s.id}"><div class="thumb">${pic(s.cover)}</div><div><div class="top"><b>${esc(s.name)}</b>${st.complete ? seal(true) : `<span class="n num">${st.done} of ${st.total}</span>`}</div><span class="cur">${esc(say)}</span>${line(st.done, st.total)}</div></a></section>`;
  }
  function streamView(s) {
    const st = C.streamStatus(state, s), groups = [];
    s.steps.forEach((p, i) => { const name = p.group || (s.daily ? 'Moves' : 'Steps'), last = groups[groups.length - 1]; if (last && last[0] === name) last[1].push(i); else groups.push([name, [i]]); });
    const row = i => { const p = s.steps[i], on = st.steps[i], href = `#/s/${s.id}/${p.id}`, now = i === st.current;
      return `<li><a class="piece step${on ? ' done' : now ? ' now' : ''}" href="${href}"${now ? ` data-row="${p.id}" aria-current="step"` : ''}>${seal(on, i + 1)}${now ? `<span><span class="t">${esc(p.name)}</span><span class="g">${esc(short(p))}</span></span>${pic(p.thumb || p.image)}` : `<span class="t">${esc(p.name)}</span><span class="g">${esc(brief(p))}</span>`}</a><button class="check" data-tick="${i}" aria-pressed="${on}" aria-label="${esc(p.name)} completed"></button></li>`; };
    return `<header class="card head"><a class="round" href="#/" aria-label="Back to streams">${I('back')}</a><div class="shead"><div><h1>${esc(s.name)}</h1><p>${s.daily ? `About ${s.minutes} minutes, before every session` : esc(s.end_skill)}</p></div>${pic(s.cover)}</div>${line(st.done, st.total)}</header>
    ${s.note ? `<p class="piece note">${esc(s.note)}</p>` : ''}
    ${st.complete ? `<p class="piece note">${s.daily ? '<b>You\'re warmed up.</b> This clears itself for tomorrow.' : '<b>You\'ve finished this stream.</b> Keep any of it sharp whenever you like.'}</p>` : ''}
    ${groups.map(([name, g]) => `<section class="card"><div class="chead"><h2>${esc(name)}</h2><span class="num">${g.filter(i => st.steps[i]).length} of ${g.length}</span></div><ol class="rows">${g.map(row).join('')}</ol></section>`).join('')}`;
  }
  function stepView(s, i) {
    const p = s.steps[i], on = C.isDone(state, s, p), when = state.at?.[C.key(s, p)];
    const fr = p.frames && p.frames.length ? p.frames : [{ image: p.image, alt: p.alt }];
    const m = p.mistake, mt = m && (typeof m === 'string' ? m : [m.title, m.fix].filter(Boolean).join(' ')), cap = t => t.charAt(0).toUpperCase() + t.slice(1);
    const facts = [p.kit && p.kit.length && ['You need', cap(p.kit.join(', '))], p.muscles && p.muscles.length && ['Works', cap(p.muscles.join(', '))]].filter(Boolean);
    return `<section class="card head"><a class="round" href="#/s/${s.id}" aria-label="Back to ${esc(s.name)}">${I('back')}</a>
      <div class="stage">${fr.map((f, j) => `<img src="${esc(f.image)}" alt="${esc(f.alt || p.alt || '')}" class="${j ? '' : 'on'}"${j ? ' aria-hidden="true"' : ''}>`).join('')}</div>
      ${fr.length > 1 ? `<div class="seg" role="group" aria-label="Positions">${fr.map((f, j) => `<button data-pose="${j}" class="${j ? '' : 'on'}" aria-pressed="${!j}">${esc(f.label || j + 1)}</button>`).join('')}</div>` : ''}</section>
      <section class="card title"><div class="in"><h1>${esc(p.name)}</h1>${p.why ? `<p class="why">${esc(p.why)}</p>` : ''}<div class="goal"><div><span>${s.daily ? 'Aim for' : 'Practise'}</span><b>${esc(short(p))}</b></div>${on ? `<span class="days">${seal(true)}${when ? niceDay(C.dayOf(when)) : 'Completed'}</span>` : ''}</div>${p.target.note ? `<p class="tip">${esc(p.target.note)}</p>` : ''}</div>${p.move_on ? `<div class="piece pass">${I('flag')}<div><h2>${i === s.steps.length - 1 ? 'You\'ve got it when' : 'Move on when'}</h2><p>${esc(p.move_on)}</p></div></div>` : ''}
      ${facts.length ? `<div class="facts" style="margin-top:12px">${facts.map((f, j) => `<div class="piece${j === facts.length - 1 && facts.length % 2 ? ' w' : ''}"><span>${f[0]}</span><b>${esc(f[1])}</b></div>`).join('')}</div>` : ''}</section>
      ${p.how && p.how.length ? `<section class="card"><div class="chead"><h2>How to do it</h2></div><ol class="rows nl">${p.how.map(h => `<li class="piece">${esc(h)}</li>`).join('')}</ol></section>` : ''}
      ${p.easier && p.easier.length ? `<section class="card"><div class="chead"><h2>Too hard? Build up to it</h2></div><ol class="rows nl">${p.easier.map(h => `<li class="piece">${esc(h)}</li>`).join('')}</ol></section>` : ''}
      ${p.cues && p.cues.length ? `<section class="card"><div class="chead"><h2>Think about</h2></div><ul class="rows">${p.cues.map(h => `<li class="piece">${esc(h)}</li>`).join('')}</ul></section>` : ''}
      ${mt ? `<section class="card"><div class="chead"><h2>Common mistake</h2></div><div class="piece bad${p.mistake_image ? ' pic' : ''}">${p.mistake_image ? pic(p.mistake_image, p.mistake_alt) : ''}<p>${esc(mt)}</p></div></section>` : ''}`;
  }
  function progress() {
    const names = {}, by = {}, day = d => by[d] = by[d] || { done: [], sets: {} };
    (state.warm || []).forEach(d => { day(d).warm = true; });
    STREAMS.forEach(s => { s.steps.forEach(p => { names[C.key(s, p)] = { s, p }; }); (s.retired || []).forEach(p => { names[C.key(s, p)] = { s, p, gone: true }; }); });
    Object.entries(state.at || {}).sort((a, b) => b[1] - a[1]).forEach(([k, ts]) => { if (state.manual[k] && names[k]) day(C.dayOf(ts)).done.push(k); });
    state.log.forEach(e => { if (names[e.k]) { const s = day(e.day).sets; (s[e.k] = s[e.k] || []).push(e.n); } });
    const days = Object.keys(by).sort().reverse(), total = Object.keys(names).filter(k => state.manual[k]).length;
    const row = (k, v) => { const x = names[k], body = `<span>${esc(x.p.name)}<small>${esc(x.s.name)}${x.gone ? ', no longer in the stream' : ''}</small></span>${v}`; return `<li>${x.gone ? `<div class="piece log">${body}</div>` : `<a class="piece log" href="#/s/${x.s.id}/${x.p.id}">${body}</a>`}</li>`; };
    const now = new Date(), dow = (now.getDay() + 6) % 7, cells = [];
    for (let w = 11; w >= 0; w--) { let c = ''; for (let d = 0; d < 7; d++) { const x = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow - w * 7 + d); c += `<i class="${x > now ? 'off' : by[C.dayOf(x.getTime())] ? 'on' : ''}"></i>`; } cells.push(`<div>${c}</div>`); }
    return `<section class="card"><div class="chead"><h2>Last 12 weeks</h2><span class="num">${total} completed</span></div><div class="week" aria-hidden="true">${cells.join('')}</div>${days.length ? '' : '<p class="pad">Each day you complete an exercise gets filled in here.</p>'}</section>
    ${days.slice(0, 30).map(d => { const { done, sets, warm } = by[d]; return `<section class="card"><div class="chead"><h2>${niceDay(d)}</h2></div><ul class="rows">${done.map(k => row(k, seal(true))).join('')}${warm ? `<li><a class="piece log" href="#/s/${WARMUP.id}"><span>${esc(WARMUP.name)}</span>${seal(true)}</a></li>` : ''}${Object.entries(sets).filter(([k]) => !done.includes(k)).map(([k, n]) => { const p = names[k].p; return row(k, `<span class="v num">${n.join(', ')} ${(p.target || p).type === 'hold' ? 'sec' : 'reps'}</span>`); }).join('')}</ul></section>`; }).join('')}
    <section class="card"><div class="chead"><h2>Backup</h2></div><p class="pad">Your progress is saved on this phone only. Keep a copy somewhere safe now and then.</p><div class="rows"><button class="piece act" data-do="backup">Save a backup</button><button class="piece act" data-do="restore">Restore from a backup</button></div></section>`;
  }

  // ---- moving around
  const dock = $('#dock');
  dock.innerHTML = `<nav class="tabs" aria-label="Main"><button data-tab="#/">${I('streams')}Streams</button><button data-tab="#/progress">${I('chart')}Progress</button></nav><div class="cta" hidden></div>`;
  const tabs = dock.querySelector('.tabs'), cta = dock.querySelector('.cta');
  let at = {}; const scrolls = {}; let lastHash = null, tapped = null, swiped = false;
  const parse = h => { const m = h.match(/^#\/s\/([^/]+)(?:\/([^/]+))?$/), s = m && stream(m[1]); return { h, s, i: s && m[2] ? s.steps.findIndex(p => p.id === m[2]) : -1 }; };
  const depth = p => p.i >= 0 ? 2 : p.s ? 1 : 0, GLIDE = 'cubic-bezier(.32,.72,0,1)';
  const page = p => p.i >= 0 ? stepView(p.s, p.i) : p.s ? streamView(p.s) : p.h === '#/progress' ? progress() : home();
  const cls = p => p.i >= 0 ? 'page stepview' : 'page';
  // the bar at the bottom, for the page called h
  function bar(p, move) {
    const step = p.i >= 0, was = cta.hidden ? 'tabs' : cta.textContent; tabs.hidden = step; cta.hidden = !step;
    if (step) cta.innerHTML = C.isDone(state, p.s, p.s.steps[p.i]) ? `<button class="btn soft" data-do="undo" aria-label="Completed. Undo">${I('tick')}Completed<span>Undo</span></button>` : `<button class="btn" data-do="done">Mark as completed</button>`;
    document.title = step ? p.s.steps[p.i].name : p.s ? p.s.name : p.h === '#/progress' ? 'Progress' : 'Ollisthenics';
    tabs.querySelectorAll('button').forEach(b => { const on = (b.dataset.tab === '#/progress') === (p.h === '#/progress'); b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
    if (move && !Liquid.calm() && was !== (step ? cta.textContent : 'tabs')) (step ? cta : tabs).animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: GLIDE });
  }
  function render(keep) {
    const p = parse(keep ? lastHash : location.hash || '#/'), { h, s, i } = p;
    if (!keep && lastHash) scrolls[lastHash] = at.y || 0;
    at = { s, i, y: keep ? at.y : 0 };
    const all = q => [...view.querySelectorAll(q)], ons = keep ? all('.seal').map(x => x.classList.contains('on')) : [], widths = keep ? all('.line i').map(x => x.style.width) : [], tops = keep ? all('.rows>li').map(x => x.offsetTop) : [];
    view.className = cls(p); view.innerHTML = page(p); bar(p, keep);
    if (keep) { // what changed since comes in; the rest stays put
      view.classList.add('still'); all('.seal').forEach((x, j) => { if (x.classList.contains('on') && !ons[j]) x.classList.add('tickin', 'draw'); });
      if (!Liquid.calm()) { const o = { duration: 460, easing: GLIDE };
        all('.line i').forEach((x, j) => { if (widths[j] && widths[j] !== x.style.width) x.animate([{ width: widths[j] }, { width: x.style.width }], o); });
        all('.rows>li').forEach((x, j) => { const d = tops[j] - x.offsetTop; if (d && Math.abs(d) < 200) x.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], o); }); }
    } else { scrollTo(0, at.i >= 0 ? 0 : scrolls[h] || 0); lastHash = h; warm(); }
  }

  // ---- side to side. Streams sits beside Progress, the warm-up beside the first stream, each stream beside the next one, each step beside the next one. Off the front of a row is the way back.
  const pages = $('#pages');
  function beside(dir) {
    const p = parse(lastHash);
    if (p.i >= 0) { const n = p.i + dir; return n < 0 ? `#/s/${p.s.id}` : p.s.steps[n] ? `#/s/${p.s.id}/${p.s.steps[n].id}` : null; }
    if (p.s) { const n = ALL.indexOf(p.s) + dir; return n < 0 ? '#/' : ALL[n] ? `#/s/${ALL[n].id}` : null; }
    return p.h === '#/progress' ? (dir < 0 ? '#/' : null) : dir > 0 ? '#/progress' : null;
  }
  // have the pictures on both sides ready, so nothing pops in half way across
  let wt; function warm() { clearTimeout(wt); wt = setTimeout(() => [-1, 1].forEach(d => { const h = beside(d), p = h && parse(h); if (!p || !p.s) return; const x = p.i >= 0 && p.s.steps[p.i], m = new Image(); m.src = x ? x.frames && x.frames.length ? x.frames[0].image : x.image : p.s.cover; m.decode?.().catch(() => {}); }), 250); }
  let vt = null, side = null, drag = null, finish = null, dragged = false;
  const place = dx => { view.style.transform = `translate3d(${dx}px,0,0)`; if (side) side.el.style.transform = `translate3d(${dx + side.dir * innerWidth}px,0,0)`; };
  function clear() { side?.el.remove(); side = null; view.style.transform = ''; view.classList.remove('moving'); }
  function mount(dir, h) {
    side?.el.remove(); side = null; view.classList.add('moving'); if (!h) return;
    const p = parse(h), el = document.createElement('div'), y = p.i >= 0 ? 0 : scrolls[h] || 0;
    el.className = cls(p) + ' side moving'; el.inert = true; el.innerHTML = page(p); el.style.top = scrollY - y + 'px'; side = { el, dir, h, p, y }; pages.append(el);
  }
  // let go: t is how far across it already is, v how fast it was going that way (pixels a millisecond)
  function settle(go, t = 0, v = 0) {
    const sd = side, D = innerWidth, from = view.style.transform || 'none', rest = go ? 1 - t : t, ms = Liquid.calm() ? 1 : v > 0 ? Math.max(260, Math.min(480, 2.25 * rest * D / v)) : 440;
    if (go) bar(sd.p, true); else if (sd && !depth(parse(lastHash))) Liquid.rest(tabs, tabs.querySelector('.on'));
    const o = { duration: ms, easing: GLIDE, fill: 'forwards' }, to = go ? -sd.dir * D : 0, an = [view.animate([{ transform: from }, { transform: `translate3d(${to}px,0,0)` }], o)];
    if (sd) an.push(sd.el.animate([{ transform: sd.el.style.transform }, { transform: `translate3d(${to + sd.dir * D}px,0,0)` }], o));
    const end = finish = () => {
      if (finish !== end) return; finish = null; clearTimeout(late);
      if (go) { // the page that slid in becomes the page
        const was = lastHash, up = history.state?.from; scrolls[was] = at.y || 0; lastHash = sd.h; at = { s: sd.p.s, i: sd.p.i, y: sd.y };
        view.className = cls(sd.p) + ' still'; view.replaceChildren(...sd.el.childNodes);
        if (up === sd.h) history.back(); else history.replaceState(depth(sd.p) && up ? { from: up } : null, '', sd.h);
      }
      an.forEach(a => a.cancel()); clear(); if (go) { scrollTo(0, sd.y); warm(); }
    };
    const late = setTimeout(end, ms + 120); an[0].onfinish = end;
  }
  function slideTo(h, dir) { finish?.(); vt?.skipTransition(); vt = null; mount(dir, h); place(0); settle(true); }
  addEventListener('pointerdown', e => {
    dragged = false; finish?.(); if (!e.isPrimary) { if (drag?.on) { settle(false, Math.abs(drag.t)); } drag = null; return; }
    const mid = e.target === document.documentElement; if (mid) { vt?.skipTransition(); vt = null; } // touched while a page was still arriving
    // the outer edges belong to the phone's own back swipe
    drag = e.pointerType === 'mouse' || sheet.open || !(mid || e.target.closest?.('#pages')) || e.clientX < 22 || e.clientX > innerWidth - 22 ? null : { id: e.pointerId, x: e.clientX, y: e.clientY, on: false, dir: 0, t: 0, pts: [] };
  }, { passive: true });
  addEventListener('pointermove', e => {
    const d = drag; if (!d || e.pointerId !== d.id) return; let dx = e.clientX - d.x; const dy = e.clientY - d.y;
    if (!d.on) { if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { drag = null; return; } if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 1.2) return; d.on = true; d.x = e.clientX; dx = 0; dragged = true; Liquid.release(); vt?.skipTransition(); vt = null; try { pages.setPointerCapture(d.id); } catch (_) {} }
    d.pts.push([e.timeStamp, dx]); while (d.pts.length > 2 && e.timeStamp - d.pts[0][0] > 90) d.pts.shift();
    if (!dx) return; const dir = dx < 0 ? 1 : -1; if (dir !== d.dir) { d.dir = dir; mount(dir, beside(dir)); }
    const D = innerWidth; if (!side) dx = -dir * (1 - 1 / (Math.abs(dx) / D * .55 + 1)) * D * .6; // nothing that way: it gives a little, then holds
    d.t = Math.abs(dx) / D; place(dx);
    if (side && !depth(side.p) && !depth(parse(lastHash))) { const b = tabs.querySelectorAll('button'); Liquid.between(tabs, b[dir > 0 ? 0 : 1], b[dir > 0 ? 1 : 0], Math.min(1, d.t)); }
  }, { passive: true });
  // once it's a sideways drag the browser needn't look for a fling in it, or it would swallow the next tap
  pages.addEventListener('touchmove', e => { if (drag?.on && e.cancelable) e.preventDefault(); }, { passive: false });
  function letGo(e) {
    const d = drag; if (!d || e.pointerId !== d.id) return; drag = null; if (!d.on) return; if (!d.dir) return clear();
    const [a, b] = [d.pts[0], d.pts[d.pts.length - 1]], fresh = e.timeStamp - b[0] < 80, v = fresh && b[0] > a[0] ? -d.dir * (b[1] - a[1]) / (b[0] - a[0]) : 0;
    const go = !!side && e.type === 'pointerup' && (d.t > .38 && v > -.15 || v > .3 && d.t > .03); settle(go, d.t, go ? v : -v);
  }
  addEventListener('pointerup', letGo); addEventListener('pointercancel', letGo);
  addEventListener('click', e => { if (dragged) { dragged = false; e.preventDefault(); e.stopPropagation(); } }, true);

  // the figure you tapped travels to its place on the next page, and back again
  function travel() {
    drag = null; finish?.(); clear();
    const from = parse(lastHash || '#/'), to = parse(location.hash || '#/'), deeper = depth(to) > depth(from), name = (el, n) => { if (el) el.style.viewTransitionName = n; return el; };
    if (!document.startViewTransition || Liquid.calm() || swiped || document.hidden) { swiped = false; render(); return; }
    const a = name(deeper ? tapped : depth(to) < depth(from) ? view.querySelector('.stage img.on,.shead img') : null, 'fig'); let b; tapped = null;
    const t = vt = document.startViewTransition(() => { name(a, ''); render(); b = name(deeper ? view.querySelector('.stage img.on,.shead img') : from.s ? view.querySelector(`[data-row="${from.i >= 0 ? from.s.steps[from.i].id : from.s.id}"] img`) : null, a ? 'fig' : ''); });
    t.ready.catch(() => {}); t.finished.catch(() => {}).then(() => name(b, ''));
  }
  addEventListener('scroll', () => { at.y = scrollY; }, { passive: true });
  addEventListener('popstate', e => { swiped = !!e.hasUAVisualTransition; });
  addEventListener('hashchange', () => {
    const was = lastHash; if ((location.hash || '#/') === was) return; // a swipe already took us there
    if (sheet.open) sheet.close(); travel();
    if (!history.state && depth(parse(location.hash)) > depth(parse(was))) history.replaceState({ from: was }, '');
  });
  // going up retraces your steps when it can, so the phone's own back swipe never leads somewhere odd
  const up = h => { finish?.(); if (history.state?.from === h) history.back(); else location.replace(h); };
  view.addEventListener('click', e => { const a = e.target.closest('a[data-row]'); tapped = a ? a.querySelector('img') : null; const r = e.target.closest('a.round'); if (r) { e.preventDefault(); up(r.getAttribute('href')); } });
  dock.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.do) { finish?.(); return b.dataset.do === 'done' ? complete() : untick(); }
    const v = b.querySelector('svg'); v.classList.remove('redraw'); void v.getBoundingClientRect(); v.classList.add('redraw'); finish?.(); const h = b.dataset.tab; if (lastHash === h) scrollTo({ top: 0, behavior: 'smooth' }); else if (depth(parse(lastHash))) up(h); else slideTo(h, h === '#/' ? -1 : 1); });
  view.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.pose) { const n = +b.dataset.pose; view.querySelectorAll('.stage img').forEach((x, j) => { x.classList.toggle('on', j === n); x.toggleAttribute('aria-hidden', j !== n); }); view.querySelectorAll('[data-pose]').forEach((x, j) => { x.setAttribute('aria-pressed', j === n); x.classList.toggle('on', j === n); }); }
    else if (b.dataset.tick) { const p = at.s.steps[+b.dataset.tick], on = C.isDone(state, at.s, p); commit(C.setDone(state, at.s, p, !on)); render(true); view.querySelector(`[data-tick="${b.dataset.tick}"]`)?.focus({ preventScroll: true }); }
    else ({ backup, restore: () => $('#restoreFile').click() })[b.dataset.do]?.();
  });
  function ask(title, text, acts) {
    sheet.innerHTML = `<h2 id="sheetTitle">${esc(title)}</h2><p>${esc(text)}</p>${acts.map((a, j) => `<button class="btn" data-j="${j}">${esc(a[0])}</button>`).join('')}<button class="btn soft" data-j="x">Cancel</button>`;
    sheet.onclick = e => { const b = e.target.closest('button'); if (b || e.target === sheet) shut(b && b.dataset.j !== 'x' ? acts[+b.dataset.j][1] : null); };
    sheet.classList.remove('shut'); sheet.showModal();
  }
  function shut(then) { if (Liquid.calm()) { sheet.close(); then?.(); return; } if (sheet.classList.contains('shut')) return; sheet.classList.add('shut'); setTimeout(() => { if (sheet.classList.contains('shut')) { sheet.close(); sheet.classList.remove('shut'); } then?.(); }, 320); }
  sheet.addEventListener('cancel', e => { e.preventDefault(); shut(); });
  // ---- completing an exercise: the tick draws itself, then the next one slides in
  function complete() {
    const { s, i } = at, p = s.steps[i], here = lastHash; commit(C.setDone(state, s, p, true)); render(true);
    const b = cta.querySelector('.btn'); b.className = 'btn did draw'; b.innerHTML = I('tick') + 'Completed'; b.inert = true;
    const n = C.nextUp(state, s, i), next = n >= 0 ? `#/s/${s.id}/${s.steps[n].id}` : s.daily ? '#/' : `#/s/${s.id}`;
    const undo = () => { finish?.(); commit(C.setDone(state, s, p, false)); if (lastHash === next && n >= 0) slideTo(here, n > i ? -1 : 1); else render(true); };
    toast(n >= 0 ? `${p.name} completed` : s.daily ? 'Warm-up done' : `${s.name} stream finished`, undo);
    setTimeout(() => { if (lastHash !== here || !C.isDone(state, s, p)) return; if (drag?.on || finish) return bar(parse(here), true); if (n >= 0) slideTo(next, n > i ? 1 : -1); else up(next); }, Liquid.calm() ? 0 : 750);
  }
  function untick() { commit(C.setDone(state, at.s, at.s.steps[at.i], false)); render(true); hush(); }
  async function backup() {
    const f = new File([C.backup(state)], `ollisthenics-${C.dayOf(Date.now())}.json`, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  $('#restoreFile').addEventListener('change', async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    try { const s = C.restore(await f.text()); ask('Restore this backup?', `It has ${Object.values(s.manual).filter(Boolean).length} completed steps, and replaces everything on this phone now.`, [['Restore', () => { commit(C.upgrade(s, STREAMS)); render(true); toast('Restored'); }]]); } catch (err) { toast(err.message); }
  });

  render();
  let shown = C.dayOf(Date.now()); document.addEventListener('visibilitychange', () => { const d = C.dayOf(Date.now()); if (!document.hidden && d !== shown) { shown = d; if (!sheet.open) render(true); } });
  navigator.storage?.persist?.().catch(() => {});
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    const sw = navigator.serviceWorker; let touched = false, fresh = false;
    sw.register('sw.js', { updateViaCache: 'none' }).catch(() => {}); sw.ready.then(r => r.active?.postMessage('fill'));
    // a new version is in: show it straight away if nobody has touched the page yet, or else the next time the app is put away
    if (sw.controller) sw.addEventListener('controllerchange', () => { fresh = true; if (!touched) location.reload(); });
    addEventListener('pointerdown', () => { touched = true; }, { passive: true, capture: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { if (fresh) location.reload(); } else { touched = false; sw.getRegistration().then(r => r?.update()).catch(() => {}); } });
  }
})();
