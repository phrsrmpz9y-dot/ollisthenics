/* Ollisthenics screens. Rules, saving and timing live in core.js; exercise content in streams.js. */
(() => {
  const C = Core, $ = s => document.querySelector(s), view = $('#view'), ses = $('#session'), sheet = $('#sheet');
  const READY = 10, REST = 90;
  let store; try { store = localStorage; store.getItem('x'); } catch (_) { const m = {}; store = { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; }
  let state = C.load(store);
  const commit = s => { state = s; try { C.save(store, s); } catch (_) { toast("Couldn't save. Your phone may be out of space."); } };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = { streams: '<path d="M5 19V9M12 19V5M19 19v-7"/>', chart: '<path d="M4 17l5-6 4 3 7-8"/>', back: '<path d="M15 5l-7 7 7 7"/>', tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/>' };
  const I = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n].replace('<path ', '<path pathLength="1" ')}</svg>`;
  const pic = (src, alt = '') => src ? `<img src="${esc(src)}" alt="${esc(alt)}">` : '';
  const amt = (n, hold) => hold ? `${n} sec` : `${n} ${n === 1 ? 'rep' : 'reps'}`;
  const short = p => p.short_target || p.target_text.replace(/ seconds?/g, ' sec').replace(' in a session', '');
  const brief = p => short(p).replace(/, (floating|held|holding).*/, '').replace(/\b(calm|clean) /, '').replace(' tries', '');
  const stream = id => STREAMS.find(s => s.id === id);
  const niceDay = d => { const [y, m, n] = d.split('-').map(Number), x = new Date(y, m - 1, n), t = C.dayOf(Date.now()), yd = new Date(); yd.setDate(yd.getDate() - 1);
    return d === t ? 'Today' : d === C.dayOf(yd.getTime()) ? 'Yesterday' : x.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
  let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, 2600); }

  // ---- screens
  const seal = (on, n = '') => `<span class="seal${on ? ' on' : ''}">${on ? I('tick') : n}</span>`;
  const line = (a, b) => `<div class="line"><i style="width:${a / b * 100}%"></i></div>`;
  function home() {
    const all = STREAMS.map(s => C.streamStatus(state, s)), done = all.reduce((a, x) => a + x.done, 0), total = all.reduce((a, x) => a + x.total, 0);
    const now = new Date(), mon = C.dayOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getDay() + 6) % 7).getTime()), wk = new Set(state.log.filter(e => e.day >= mon).map(e => e.day)).size;
    return `<header class="card mast"><div class="brand"><img src="icons/mark.svg" alt=""><h1>Ollisthenics</h1></div><div class="chips num"><span>${now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span><span>${done} of ${total} steps</span><span><i class="${wk ? 'on' : ''}"></i>${wk} ${wk === 1 ? 'day' : 'days'} this week</span></div></header>
    <section class="card"><div class="chead"><h2>Streams</h2></div><div class="rows">${STREAMS.map((s, i) => {
      const st = all[i], cur = s.steps[st.current];
      return `<a class="piece stream" href="#/s/${s.id}" data-row="${s.id}"><div class="thumb">${pic(s.cover)}</div><div><div class="top"><b>${esc(s.name)}</b><span class="n num">${st.done} of ${st.total}</span></div><span class="cur">${st.complete ? 'Finished' : esc(cur.name)}</span>${line(st.done, st.total)}</div></a>`; }).join('')}</div></section>`;
  }
  function streamView(s) {
    const st = C.streamStatus(state, s);
    return `<header class="card head"><a class="round" href="#/" aria-label="Back to streams">${I('back')}</a><div class="shead"><div><h1>${esc(s.name)}</h1><p>${esc(s.end_skill)}</p></div>${pic(s.cover)}</div>${line(st.done, st.total)}</header>
    ${s.note ? `<p class="piece note">${esc(s.note)}</p>` : ''}
    ${st.complete ? '<p class="piece note"><b>You\'ve finished this stream.</b> Keep any of it sharp whenever you like.</p>' : ''}
    <section class="card"><div class="chead"><h2>Steps</h2><span class="num">${st.done} of ${st.total}</span></div><ol class="rows">${s.steps.map((p, i) => { const x = st.steps[i], href = `#/s/${s.id}/${p.id}`;
      if (i === st.current) return `<li><a class="piece step now" href="${href}" data-row="${p.id}" aria-current="step">${seal(false, i + 1)}<span><span class="t">${esc(p.name)}</span><span class="g">${esc(short(p))}${x.hitDays.length ? `, hit on ${x.hitDays.length} of ${x.needed} days` : ''}</span></span>${pic(p.thumb || p.image)}</a></li>`;
      return `<li><a class="piece step${x.done ? ' done' : ''}" href="${href}">${seal(x.done, i + 1)}<span class="t">${esc(p.name)}</span><span class="g">${esc(brief(p))}</span></a></li>`; }).join('')}</ol></section>`;
  }
  function stepView(s, i) {
    const p = s.steps[i], x = C.stepStatus(state, s, i), g = C.goal(p), td = C.today(state, s, i);
    const fr = p.frames && p.frames.length ? p.frames : [{ image: p.image, alt: p.alt }];
    const m = p.mistake, mt = m && (typeof m === 'string' ? m : [m.title, m.fix].filter(Boolean).join(' ')), cap = t => t.charAt(0).toUpperCase() + t.slice(1);
    const facts = [p.kit && p.kit.length && ['You need', cap(p.kit.join(', '))], x.best && ['Your best', amt(x.best, g.hold)], p.muscles && p.muscles.length && ['Works', cap(p.muscles.join(', '))]].filter(Boolean);
    return `<section class="card head"><a class="round" href="#/s/${s.id}" aria-label="Back to ${esc(s.name)}">${I('back')}</a><button class="round r" data-do="more" aria-label="More options">${I('more')}</button>
      <div class="stage">${fr.map((f, j) => `<img src="${esc(f.image)}" alt="${esc(f.alt || p.alt || '')}" class="${j ? '' : 'on'}"${j ? ' aria-hidden="true"' : ''}>`).join('')}</div>
      ${fr.length > 1 ? `<div class="seg" role="group" aria-label="Positions">${fr.map((f, j) => `<button data-pose="${j}" class="${j ? '' : 'on'}" aria-pressed="${!j}">${esc(f.label || j + 1)}</button>`).join('')}</div>` : ''}</section>
      <section class="card title"><div class="in"><h1>${esc(p.name)}</h1>${p.why ? `<p class="why">${esc(p.why)}</p>` : ''}<div class="goal"><b>${esc(short(p))}</b><span class="days" aria-label="${x.done ? 'Ticked off' : `Target hit on ${x.hitDays.length} of ${x.needed} days`}">${x.done ? seal(true) + 'Ticked off' : Array.from({ length: x.needed }, (_, d) => seal(d < x.hitDays.length)).join('') + `${x.hitDays.length} of ${x.needed} days`}</span></div></div>
      ${facts.length ? `<div class="facts" style="margin-top:12px">${facts.map((f, j) => `<div class="piece${j === facts.length - 1 && facts.length % 2 ? ' w' : ''}"><span>${f[0]}</span><b>${esc(f[1])}</b></div>`).join('')}</div>` : ''}</section>
      ${td.sets.length ? `<section class="card"><div class="chead"><h2>Today</h2><span class="num">${td.hit} of ${td.needed} at target</span></div><div class="sets">${td.sets.map(e => `<button class="set${e.n >= g.amount ? ' hit' : ''}" data-set="${e.ts}" aria-label="${e.side ? (e.side === 'L' ? 'Left, ' : 'Right, ') : ''}${amt(e.n, g.hold)}, tap to remove">${e.n >= g.amount ? I('tick') : ''}${e.side ? e.side + ' ' : ''}${amt(e.n, g.hold)}</button>`).join('')}</div></section>` : ''}
      ${p.how && p.how.length ? `<section class="card"><div class="chead"><h2>How to do it</h2></div><ol class="rows nl">${p.how.map(h => `<li class="piece">${esc(h)}</li>`).join('')}</ol></section>` : ''}
      ${p.cues && p.cues.length ? `<section class="card"><div class="chead"><h2>Think about</h2></div><ul class="rows">${p.cues.map(h => `<li class="piece">${esc(h)}</li>`).join('')}</ul></section>` : ''}
      ${mt ? `<section class="card"><div class="chead"><h2>Common mistake</h2></div><div class="piece bad${p.mistake_image ? ' pic' : ''}">${p.mistake_image ? pic(p.mistake_image, p.mistake_alt) : ''}<p>${esc(mt)}</p></div></section>` : ''}`;
  }
  function progress() {
    const by = {}; state.log.forEach(e => (by[e.day] = by[e.day] || []).push(e));
    const days = Object.keys(by).sort().reverse(), names = {}; STREAMS.forEach(s => s.steps.forEach(p => { names[C.key(s, p)] = { s, p }; }));
    const now = new Date(), dow = (now.getDay() + 6) % 7, cells = [];
    for (let w = 11; w >= 0; w--) { let c = ''; for (let d = 0; d < 7; d++) { const x = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow - w * 7 + d); c += `<i class="${x > now ? 'off' : by[C.dayOf(x.getTime())] ? 'on' : ''}"></i>`; } cells.push(`<div>${c}</div>`); }
    const since = C.dayOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow - 77).getTime()), n = days.filter(d => d >= since).length;
    return `<section class="card"><div class="chead"><h2>Last 12 weeks</h2><span class="num">${n} ${n === 1 ? 'day' : 'days'} trained</span></div><div class="week" aria-hidden="true">${cells.join('')}</div>${n ? '' : '<p class="pad">Each day you save a set gets filled in here.</p>'}</section>
    ${days.slice(0, 30).map(d => { const ks = {}; by[d].forEach(e => (ks[e.k] = ks[e.k] || []).push(e)); return `<section class="card"><div class="chead"><h2>${niceDay(d)}</h2></div><ul class="rows">${Object.entries(ks).map(([k, es]) => { const x = names[k]; if (!x) return ''; const h = C.goal(x.p).hold;
      return `<li><a class="piece log" href="#/s/${x.s.id}/${x.p.id}"><span>${esc(x.p.name)}<small>${esc(x.s.name)}</small></span><span class="v num">${es.map(e => e.n).join(', ')} ${h ? 'sec' : 'reps'}</span></a></li>`; }).join('')}</ul></section>`; }).join('')}
    <section class="card"><div class="chead"><h2>Backup</h2></div><p class="pad">Your progress is saved on this phone only. Keep a copy somewhere safe now and then.</p><div class="rows"><button class="piece act" data-do="backup">Save a backup</button><button class="piece act" data-do="restore">Restore from a backup</button></div></section>`;
  }

  // ---- moving around
  const dock = $('#dock');
  dock.innerHTML = `<nav class="tabs" aria-label="Main"><button data-tab="#/">${I('streams')}Streams</button><button data-tab="#/progress">${I('chart')}Progress</button></nav><div class="cta" hidden></div>`;
  const tabs = dock.querySelector('.tabs'), cta = dock.querySelector('.cta');
  let at = {}; const scrolls = {}; let lastHash = null, tapped = null, swiped = false;
  const parse = h => { const m = h.match(/^#\/s\/([^/]+)(?:\/([^/]+))?$/), s = m && stream(m[1]); return { h, s, i: s && m[2] ? s.steps.findIndex(p => p.id === m[2]) : -1 }; };
  function render(keep) {
    const { h, s, i } = parse(location.hash || '#/');
    if (!keep && lastHash) scrolls[lastHash] = at.y || 0;
    at = { s, i, y: keep ? at.y : 0 }; const isStep = s && i >= 0;
    view.className = isStep ? 'stepview' : '';
    view.innerHTML = isStep ? stepView(s, i) : s ? streamView(s) : h === '#/progress' ? progress() : home();
    tabs.hidden = !!isStep; cta.hidden = !isStep;
    if (isStep) { const g = C.goal(s.steps[i]), td = C.today(state, s, i); cta.innerHTML = `<button class="btn" data-do="start">${I('play')}${td.complete ? 'Do another set' : 'Start ' + (g.perSide ? 'a set' : 'set ' + (td.sets.length + 1))}</button>`; }
    document.title = isStep ? s.steps[i].name : s ? s.name : h === '#/progress' ? 'Progress' : 'Ollisthenics';
    tabs.querySelectorAll('button').forEach(b => { const on = (b.dataset.tab === '#/progress') === (h === '#/progress'); b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
    if (!keep) { scrollTo(0, isStep ? 0 : scrolls[h] || 0); lastHash = h; }
  }
  // the figure you tapped travels to its place on the next page, and back again
  function travel() {
    const from = parse(lastHash || '#/'), to = parse(location.hash || '#/'), depth = p => p.i >= 0 ? 2 : p.s ? 1 : 0, deeper = depth(to) > depth(from), name = (el, n) => { if (el) el.style.viewTransitionName = n; return el; };
    if (!document.startViewTransition || Liquid.calm() || swiped || document.hidden) { swiped = false; render(); return; }
    const a = name(deeper ? tapped : depth(to) < depth(from) ? view.querySelector('.stage img.on,.shead img') : null, 'fig'); let b; tapped = null;
    const t = document.startViewTransition(() => { name(a, ''); render(); b = name(deeper ? view.querySelector('.stage img.on,.shead img') : from.s ? view.querySelector(`[data-row="${from.i >= 0 ? from.s.steps[from.i].id : from.s.id}"] img`) : null, a ? 'fig' : ''); });
    t.ready.catch(() => {}); t.finished.catch(() => {}).then(() => name(b, ''));
  }
  addEventListener('scroll', () => { at.y = scrollY; }, { passive: true });
  addEventListener('popstate', e => { swiped = !!e.hasUAVisualTransition; });
  addEventListener('hashchange', () => { endSession(true); if (sheet.open) sheet.close(); travel(); });
  view.addEventListener('click', e => { const a = e.target.closest('a[data-row]'); tapped = a ? a.querySelector('img') : null; });
  dock.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.do) return begin(at.s, at.i);
    const v = b.querySelector('svg'); v.classList.remove('redraw'); void v.getBoundingClientRect(); v.classList.add('redraw'); if ((location.hash || '#/') !== b.dataset.tab) location.hash = b.dataset.tab; else scrollTo({ top: 0, behavior: 'smooth' }); });
  view.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.pose) { const n = +b.dataset.pose; view.querySelectorAll('.stage img').forEach((x, j) => { x.classList.toggle('on', j === n); x.toggleAttribute('aria-hidden', j !== n); }); view.querySelectorAll('[data-pose]').forEach((x, j) => { x.setAttribute('aria-pressed', j === n); x.classList.toggle('on', j === n); }); }
    else if (b.dataset.set) { const p = at.s.steps[at.i]; ask('Remove this set?', 'It comes off today\'s sets and your progress.', [['Remove set', () => { commit(C.removeSet(state, C.key(at.s, p), +b.dataset.set)); render(true); }]]); }
    else ({ more, backup, restore: () => $('#restoreFile').click() })[b.dataset.do]?.();
  });
  function ask(title, text, acts) {
    sheet.innerHTML = `<h2 id="sheetTitle">${esc(title)}</h2><p>${esc(text)}</p>${acts.map((a, j) => `<button class="btn" data-j="${j}">${esc(a[0])}</button>`).join('')}<button class="btn soft" data-j="x">Cancel</button>`;
    sheet.onclick = e => { const b = e.target.closest('button'); if (b || e.target === sheet) { shut(); if (b && b.dataset.j !== 'x') acts[+b.dataset.j][1](); } };
    sheet.classList.remove('shut'); sheet.showModal();
  }
  function shut() { if (Liquid.calm()) return sheet.close(); sheet.classList.add('shut'); setTimeout(() => { if (sheet.classList.contains('shut')) { sheet.close(); sheet.classList.remove('shut'); } }, 320); }
  sheet.addEventListener('cancel', e => { e.preventDefault(); shut(); });
  function more() {
    const { s, i } = at, p = s.steps[i], done = C.stepStatus(state, s, i).done;
    ask(p.name, done ? 'This step is ticked off. You can put it back on your list.' : 'Already got this one? You can tick it off without logging sets.',
      [[done ? 'Untick this step' : 'Tick it off', () => { commit(C.setDone(state, s, p, !done)); render(true); toast(done ? 'Back on your list' : 'Ticked off'); }]]);
  }
  async function backup() {
    const f = new File([C.backup(state)], `ollisthenics-${C.dayOf(Date.now())}.json`, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  $('#restoreFile').addEventListener('change', async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    try { const s = C.restore(await f.text()); ask('Restore this backup?', `It has ${s.log.length} sets, and replaces everything on this phone now.`, [['Restore', () => { commit(s); render(true); toast('Restored'); }]]); } catch (err) { toast(err.message); }
  });

  // ---- doing a set. You're often upside down, so sound carries it: short pips to get ready, one long to go, a pip every 10 seconds, three high at the target.
  let ac, lock, run = null, loop;
  function beep(f, d = .12, when = 0) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02); }
  async function awake() { try { lock = await navigator.wakeLock.request('screen'); } catch (_) {} }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && run) { awake(); ac?.resume?.(); tick(); } });
  function begin(s, i) {
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (_) {}
    awake(); const g = C.goal(s.steps[i]);
    run = { s, i, g, side: g.perSide ? 'L' : undefined }; if (g.perSide) pickSide();
    ses.hidden = false; ses.getAnimations().forEach(a => a.cancel()); ses.style.pointerEvents = ''; document.body.style.overflow = 'hidden'; view.inert = true; dock.inert = true;
    g.hold ? (g.perSide ? sideFirst() : startHold()) : askReps();
  }
  function pickSide() { const l = C.today(state, run.s, run.i).sets, L = l.filter(e => e.side === 'L' && e.n >= run.g.amount).length, R = l.filter(e => e.side === 'R' && e.n >= run.g.amount).length; run.side = L <= R ? 'L' : 'R'; }
  function endSession(now) { if (!run) return; clearInterval(loop); run = null; const off = () => { if (!run) { ses.hidden = true; ses.innerHTML = ''; } }; if (now || Liquid.calm()) off(); else { ses.style.pointerEvents = 'none'; const a = ses.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px)' }], { duration: 280, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'forwards' }); setTimeout(() => { off(); a.cancel(); ses.style.pointerEvents = ''; }, 280); } document.body.style.overflow = ''; view.inert = false; dock.inert = false; lock?.release?.().catch(() => {}); lock = null; if (at.s && at.i >= 0) render(true); }
  const vessel = kind => `<div class="vessel${kind}"><span class="ripple"></span><span class="ripple"></span><div class="liquid"><div class="tide"><i></i><b></b></div></div><p class="big" aria-hidden="true"></p><div class="wetbox" aria-hidden="true"><p class="big wet"></p></div></div>`;
  // how full the glass is, 0 to 1
  const fill = p => { const t = ses.querySelector('.tide'); if (t) { t.style.transform = `translate3d(0,${(1 - p) * 104}%,0)`; ses.querySelector('.wetbox').style.clipPath = `inset(${(1 - p) * 100}% 0 0 0)`; } }, digits = v => ses.querySelectorAll('.vessel .big').forEach(x => { x.textContent = v; });
  const head = t => `<header><button class="round" data-a="close" aria-label="Close">${I('x')}</button><span>${esc(t)}</span><i></i></header>`;
  const setNo = () => run.g.perSide ? (run.side === 'L' ? 'Left side' : 'Right side') : `Set ${C.today(state, run.s, run.i).sets.length + 1}`;
  const sides = () => run.g.perSide ? `<div class="seg" role="group" aria-label="Side"><button data-a="L" class="${run.side === 'L' ? 'on' : ''}" aria-pressed="${run.side === 'L'}">Left</button><button data-a="R" class="${run.side === 'R' ? 'on' : ''}" aria-pressed="${run.side === 'R'}">Right</button></div>` : '';
  function sideFirst() { run.mode = 'side'; ses.className = 'session ses-in'; ses.innerHTML = head(run.s.steps[run.i].name) + `<div class="mid"><p class="say">Which side first?</p>${sides()}</div><button class="btn" data-a="go">${I('play')}Start</button>`; }
  function startHold() {
    clearInterval(loop); run.t = C.timer({ ready: READY, target: run.g.amount }); run.mode = 'hold'; run.beat = null; ses.className = 'session ses-in';
    ses.innerHTML = `<button class="stopall" data-a="tap" aria-label="Skip the countdown, or stop the hold"></button>` + head(setNo()) + `<div class="mid"><p class="say"></p>${vessel('')}<p class="sub"></p></div>`;
    ses.querySelector('header').style.zIndex = 2; tick(); loop = setInterval(tick, 100);
  }
  function tick() {
    if (!run) return;
    if (run.mode === 'rest') return restTick();
    if (run.mode !== 'hold') return;
    const r = run.t.read(); fill(r.fill || 0); const b = r.phase + (r.phase === 'ready' ? r.left : r.held); if (b === run.beat) return; run.beat = b;
    const q = s => ses.querySelector(s);
    if (r.phase === 'ready') { q('.say').textContent = 'Get into position'; digits(r.left); q('.sub').textContent = 'Tap to start now'; if (r.left <= 3) beep(520); }
    else { ses.classList.toggle('hit', r.hit); q('.say').textContent = r.hit ? 'Target hit' : 'Hold'; digits(r.held); q('.sub').textContent = r.hit ? 'Tap when you come down' : `${r.left} to go. Tap to stop`;
      if (r.held === 0) beep(780, .5); else if (r.held === run.g.amount) [0, .16, .32].forEach(w => beep(1040, .13, w)); else if (r.held % 10 === 0) beep(640); }
  }
  function result(n) {
    clearInterval(loop); run.mode = 'result'; run.n = n; ses.className = 'session ses-in';
    ses.innerHTML = head(setNo()) + `<div class="mid"><p class="say">${run.g.hold ? 'How long did you hold it?' : 'How many did you do?'}</p><div class="adjust"><button class="pm" data-a="-" aria-label="One less">${I('minus')}</button><p class="big" aria-live="polite">${n}</p><button class="pm" data-a="+" aria-label="One more">${I('plus')}</button></div><p class="sub">${run.g.hold ? 'seconds. Take off the time it took to reach your phone.' : 'clean reps. ' + esc(run.s.steps[run.i].target.note || 'Target ' + run.g.amount)}</p>${run.g.hold ? '' : sides()}</div><button class="btn" data-a="save">Save set</button><button class="btn soft" data-a="again">Don't count it</button>`;
    if (!run.g.hold) ses.querySelector('[data-a=again]').remove();
  }
  const askReps = () => result(run.g.amount);
  function saveSet() {
    const { s, i, g } = run, p = s.steps[i], was = C.stepStatus(state, s, i).done, had = C.today(state, s, i).complete;
    commit(C.addSet(state, s, p, run.n, { side: run.side })); const td = C.today(state, s, i), st = C.stepStatus(state, s, i);
    if (td.complete && !had) return finished(!was && st.done, st);
    if (g.perSide) pickSide(); rest(td);
  }
  function rest(td) {
    run.mode = 'rest'; run.end = Date.now() + REST * 1000; run.beat = null; ses.className = 'session ses-in';
    ses.innerHTML = head('Rest') + `<div class="mid"><p class="say">${td.complete ? 'Extra set saved' : `${td.hit} of ${td.needed} sets at target`}</p>${vessel(' clock')}<p class="sub"></p></div><button class="btn" data-a="next">${I('play')}${run.g.perSide ? (run.side === 'L' ? 'Left side' : 'Right side') : 'Start set ' + (td.sets.length + 1)}</button><button class="btn soft" data-a="close">Done for now</button>`;
    restTick(); clearInterval(loop); loop = setInterval(tick, 100);
  }
  function restTick() {
    const ms = Math.max(0, run.end - Date.now()), l = Math.ceil(ms / 1000); fill(ms / 1000 / REST); if (l === run.beat) return; const first = run.beat === null; run.beat = l;
    digits(`${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}`);
    ses.querySelector('.sub').textContent = l ? 'until your next set' : 'Ready when you are'; if (!l && !first) { beep(780, .3); clearInterval(loop); }
  }
  function finished(ticked, st) {
    run.mode = 'done'; const c = C.streamStatus(state, run.s), nx = c.current >= 0 ? run.s.steps[c.current] : null, already = !ticked && st.done;
    ses.className = 'session ses-in'; ses.innerHTML = head('') + `<div class="mid"><span class="seal on stamp draw">${I('tick')}</span><h1>${ticked ? 'Step ticked off' : 'Target hit today'}</h1><p class="sub" style="max-width:300px">${ticked ? (nx ? `Next up: ${esc(nx.name)}.` : `That's the whole ${esc(run.s.name)} stream finished.`) : already ? 'Still got it.' : 'Hit it on one more day and this step is ticked off.'}</p></div>${ticked && nx ? `<button class="btn" data-a="nextstep">See the next step</button><button class="btn soft" data-a="close">Done</button>` : '<button class="btn" data-a="close">Done</button>'}`;
    [0, .16, .32].forEach(w => beep(1040, .13, w));
  }
  ses.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || !run) return; const a = b.dataset.a;
    if (a === 'close') endSession();
    else if (a === 'L' || a === 'R') { run.side = a; ses.querySelectorAll('.seg button').forEach(x => { x.setAttribute('aria-pressed', x.dataset.a === a); x.classList.toggle('on', x.dataset.a === a); }); if (run.mode === 'result') ses.querySelector('header span').textContent = setNo(); }
    else if (a === 'go') startHold();
    else if (a === 'tap') { const r = run.t.read(); if (r.phase === 'ready') { run.t.skipReady(); tick(); } else { const x = run.t.stop(); x.held ? result(x.held) : startHold(); } }
    else if (a === '-' || a === '+') { run.n = Math.max(1, run.n + (a === '+' ? 1 : -1)); const n = ses.querySelector('.big'); n.textContent = run.n; if (!Liquid.calm()) n.animate([{ opacity: .3, transform: `translateY(${a === '+' ? 12 : -12}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.32,.72,0,1)' }); }
    else if (a === 'save') saveSet();
    else if (a === 'again') endSession();
    else if (a === 'next') { clearInterval(loop); run.g.hold ? startHold() : askReps(); }
    else if (a === 'nextstep') { const s = run.s, c = C.streamStatus(state, s).current; endSession(); location.replace(`#/s/${s.id}/${s.steps[c].id}`); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && run) endSession(); });

  render();
  navigator.storage?.persist?.().catch(() => {});
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) { navigator.serviceWorker.register('sw.js').catch(() => {}); navigator.serviceWorker.ready.then(r => r.active?.postMessage('fill')); }
})();
