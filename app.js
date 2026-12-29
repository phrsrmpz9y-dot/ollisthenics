/* Ollisthenics screens. Rules, saving and timing live in core.js; exercise content in streams.js. */
(() => {
  const C = Core, $ = s => document.querySelector(s), view = $('#view'), ses = $('#session'), sheet = $('#sheet');
  const READY = 10, REST = 90;
  let store; try { store = localStorage; store.getItem('x'); } catch (_) { const m = {}; store = { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; }
  let state = C.load(store);
  const commit = s => { state = s; try { C.save(store, s); } catch (_) { toast("Couldn't save. Your phone may be out of space."); } };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = { back: '<path d="M15 5l-7 7 7 7"/>', tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/>' };
  const I = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
  const pic = (src, alt = '') => src ? `<img src="${esc(src)}" alt="${esc(alt)}">` : '';
  const amt = (n, hold) => hold ? `${n} sec` : `${n} ${n === 1 ? 'rep' : 'reps'}`;
  const short = p => p.short_target || p.target_text.replace(/ seconds?/g, ' sec').replace(' in a session', '');
  const brief = p => short(p).replace(/, (floating|held|holding).*/, '').replace(/\b(calm|clean) /, '').replace(' tries', '');
  const stream = id => STREAMS.find(s => s.id === id);
  const niceDay = d => { const [y, m, n] = d.split('-').map(Number), x = new Date(y, m - 1, n), t = C.dayOf(Date.now()), yd = new Date(); yd.setDate(yd.getDate() - 1);
    return d === t ? 'Today' : d === C.dayOf(yd.getTime()) ? 'Yesterday' : x.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
  let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, 2600); }

  // ---- screens
  function home() {
    return `<div class="brand"><h1>Streams</h1><img src="icons/mark.svg" alt="Ollisthenics" height="40"></div>${STREAMS.length ? '' : '<p class="empty">Your exercises are still being drawn. They\'ll appear here when they\'re ready.</p>'}<div class="streams">${STREAMS.map(s => {
      const st = C.streamStatus(state, s), cur = s.steps[st.complete ? s.steps.length - 1 : st.current];
      return `<a class="stream" href="#/s/${s.id}"><div class="thumb">${pic(s.cover)}</div><div><div class="top"><b>${esc(s.name)}</b><span class="n num">${st.done} of ${st.total}</span></div>
      <span class="cur">${st.complete ? 'Finished' : esc(cur.name)}</span><div class="bar"><i style="width:${st.done / st.total * 100}%"></i></div></div></a>`; }).join('')}</div>`;
  }
  function streamView(s) {
    const st = C.streamStatus(state, s);
    return `<a class="back" href="#/" aria-label="Back to streams">${I('back')}</a><div class="shead"><div><h1>${esc(s.name)}</h1><p>${esc(s.end_skill)}</p></div>${pic(s.cover)}</div>
    ${st.complete ? '<p class="finished"><b>You\'ve finished this stream.</b><br>Every step is ticked off. Keep any of them sharp whenever you like.</p>' : ''}
    ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}<ol>${s.steps.map((p, i) => { const x = st.steps[i], href = `#/s/${s.id}/${p.id}`;
      if (i === st.current) return `<li><a class="step now" href="${href}" aria-current="step"><span class="dot">${i + 1}</span><span><span class="t">${esc(p.name)}</span><span class="g" style="display:block">${esc(short(p))}${x.hitDays.length ? `, hit on ${x.hitDays.length} of ${x.needed} days` : ''}</span></span>${pic(p.thumb || p.image)}</a></li>`;
      return `<li><a class="step${x.done ? ' done' : ''}" href="${href}"><span class="dot">${x.done ? I('tick') : i + 1}</span><span class="t">${esc(p.name)}</span><span class="g">${esc(brief(p))}</span></a></li>`; }).join('')}</ol>`;
  }
  function stepView(s, i) {
    const p = s.steps[i], x = C.stepStatus(state, s, i), g = C.goal(p), td = C.today(state, s, i);
    const fr = p.frames && p.frames.length ? p.frames : [{ image: p.image, alt: p.alt }];
    const m = p.mistake, mt = m && (typeof m === 'string' ? m : [m.title, m.fix].filter(Boolean).join(' '));
    return `<div class="hero"><a class="round" href="#/s/${s.id}" aria-label="Back to ${esc(s.name)}">${I('back')}</a><button class="round r" data-do="more" aria-label="More options">${I('more')}</button>
      <div class="stage">${fr.map((f, j) => `<img src="${esc(f.image)}" alt="${esc(f.alt || p.alt || '')}" class="${j ? '' : 'on'}"${j ? ' aria-hidden="true"' : ''}>`).join('')}</div>
      ${fr.length > 1 ? `<div class="poses" role="group" aria-label="Positions">${fr.map((f, j) => `<button data-pose="${j}" aria-pressed="${!j}">${esc(f.label || j + 1)}</button>`).join('')}</div>` : ''}</div>
      <h1>${esc(p.name)}</h1><div class="goal"><b>${esc(short(p))}</b><span class="days" aria-label="${x.done ? 'Ticked off' : `Target hit on ${x.hitDays.length} of ${x.needed} days`}">${x.done ? `<span class="dot on">${I('tick')}</span>Ticked off` : Array.from({ length: x.needed }, (_, d) => `<span class="dot${d < x.hitDays.length ? ' on' : ''}">${d < x.hitDays.length ? I('tick') : ''}</span>`).join('') + `${x.hitDays.length} of ${x.needed} days`}</span></div>
      ${p.why ? `<p class="why">${esc(p.why)}</p>` : ''}<p class="meta">${[p.muscles && p.muscles.length ? 'Works: ' + p.muscles.map(esc).join(', ') : '', p.kit && p.kit.length ? 'You need: ' + p.kit.map(esc).join(', ') : '', x.best ? 'Best: ' + amt(x.best, g.hold) : ''].filter(Boolean).join('<br>')}</p>
      ${td.sets.length ? `<section class="sec"><h2>Today</h2><div class="sets">${td.sets.map(e => `<button class="set${e.n >= g.amount ? ' hit' : ''}" data-set="${e.ts}" aria-label="${e.side ? (e.side === 'L' ? 'Left, ' : 'Right, ') : ''}${amt(e.n, g.hold)}, tap to remove">${e.n >= g.amount ? I('tick') : ''}${e.side ? e.side + ' ' : ''}${amt(e.n, g.hold)}</button>`).join('')}</div></section>` : ''}
      ${p.how && p.how.length ? `<section class="sec"><h2>How to do it</h2><ol class="lines n">${p.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol></section>` : ''}
      ${p.cues && p.cues.length ? `<section class="sec"><h2>Think about</h2><ul class="lines">${p.cues.map(h => `<li>${esc(h)}</li>`).join('')}</ul></section>` : ''}
      ${mt ? `<section class="sec"><h2>Common mistake</h2><div class="bad${p.mistake_image ? ' pic' : ''}">${pic(p.mistake_image)}<p>${esc(mt)}</p></div></section>` : ''}
      <div class="cta"><button class="btn" data-do="start">${I('play')}${td.complete ? 'Do another set' : 'Start ' + (g.perSide ? 'a set' : 'set ' + (td.sets.length + 1))}</button></div>`;
  }
  function progress() {
    const by = {}; state.log.forEach(e => (by[e.day] = by[e.day] || []).push(e));
    const days = Object.keys(by).sort().reverse(), names = {}; STREAMS.forEach(s => s.steps.forEach(p => { names[C.key(s, p)] = { s, p }; }));
    const now = new Date(), dow = (now.getDay() + 6) % 7, cells = [];
    for (let w = 11; w >= 0; w--) { let c = ''; for (let d = 0; d < 7; d++) { const x = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow - w * 7 + d); c += `<i class="${x > now ? 'off' : by[C.dayOf(x.getTime())] ? 'on' : ''}"></i>`; } cells.push(`<div>${c}</div>`); }
    const since = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow - 77), n = days.filter(d => d >= C.dayOf(since.getTime())).length;
    return `<h1>Progress</h1><p class="empty">${n ? `Trained on ${n} ${n === 1 ? 'day' : 'days'} in the last 12 weeks` : 'Each day you save a set gets filled in here.'}</p><div class="week" aria-hidden="true">${cells.join('')}</div>
    ${days.slice(0, 30).map(d => { const ks = {}; by[d].forEach(e => (ks[e.k] = ks[e.k] || []).push(e)); return `<section class="sec"><h2>${niceDay(d)}</h2><ul class="list">${Object.entries(ks).map(([k, es]) => { const x = names[k]; if (!x) return ''; const h = C.goal(x.p).hold;
      return `<li><a href="#/s/${x.s.id}/${x.p.id}">${esc(x.p.name)}<small>${esc(x.s.name)}</small></a><span class="v num">${es.map(e => e.n).join(', ')} ${h ? 'sec' : 'reps'}</span></li>`; }).join('')}</ul></section>`; }).join('')}
    <section class="sec"><h2>Backup</h2><p class="empty">Your progress is saved on this phone only. Keep a copy somewhere safe now and then.</p><button class="act" data-do="backup">Save a backup</button><button class="act" data-do="restore">Restore from a backup</button></section>`;
  }

  // ---- moving around
  let at = {}; const scrolls = {}; let lastHash = null;
  function render(keep) {
    const h = location.hash || '#/', m = h.match(/^#\/s\/([^/]+)(?:\/([^/]+))?$/), s = m && stream(m[1]), i = s && m[2] ? s.steps.findIndex(p => p.id === m[2]) : -1;
    if (!keep && lastHash) scrolls[lastHash] = at.y || 0;
    at = { s, i, y: 0 }; const isStep = s && i >= 0;
    view.className = isStep ? 'stepview' : ''; $('#tabs').hidden = !!isStep;
    view.innerHTML = isStep ? stepView(s, i) : s ? streamView(s) : h === '#/progress' ? progress() : home();
    document.title = isStep ? s.steps[i].name : s ? s.name : h === '#/progress' ? 'Progress' : 'Ollisthenics';
    document.querySelectorAll('#tabs a').forEach(a => { (a.dataset.tab === 'progress') === (h === '#/progress') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    if (!keep) { scrollTo(0, isStep ? 0 : scrolls[h] || 0); lastHash = h; }
  }
  addEventListener('scroll', () => { at.y = scrollY; }, { passive: true });
  addEventListener('hashchange', () => { endSession(); if (sheet.open) sheet.close(); render(); });
  view.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.pose) { const n = +b.dataset.pose; view.querySelectorAll('.stage img').forEach((x, j) => { x.classList.toggle('on', j === n); x.toggleAttribute('aria-hidden', j !== n); }); view.querySelectorAll('.poses button').forEach((x, j) => x.setAttribute('aria-pressed', j === n)); }
    else if (b.dataset.set) { const p = at.s.steps[at.i]; ask('Remove this set?', 'It comes off today\'s sets and your progress.', [['Remove set', () => { commit(C.removeSet(state, C.key(at.s, p), +b.dataset.set)); render(true); }]]); }
    else ({ start: () => begin(at.s, at.i), more, backup, restore: () => $('#restoreFile').click() })[b.dataset.do]?.();
  });
  function ask(title, text, acts) {
    sheet.innerHTML = `<h2 id="sheetTitle">${esc(title)}</h2><p>${esc(text)}</p>${acts.map((a, j) => `<button class="btn" data-j="${j}">${esc(a[0])}</button>`).join('')}<button class="btn soft" data-j="x">Cancel</button>`;
    sheet.onclick = e => { const b = e.target.closest('button'); if (b || e.target === sheet) { sheet.close(); if (b && b.dataset.j !== 'x') acts[+b.dataset.j][1](); } };
    sheet.showModal();
  }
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
    ses.hidden = false; document.body.style.overflow = 'hidden'; view.inert = true; $('#tabs').inert = true;
    g.hold ? (g.perSide ? sideFirst() : startHold()) : askReps();
  }
  function pickSide() { const l = C.today(state, run.s, run.i).sets, L = l.filter(e => e.side === 'L' && e.n >= run.g.amount).length, R = l.filter(e => e.side === 'R' && e.n >= run.g.amount).length; run.side = L <= R ? 'L' : 'R'; }
  function endSession() { if (!run) return; clearInterval(loop); run = null; ses.hidden = true; ses.innerHTML = ''; document.body.style.overflow = ''; view.inert = false; $('#tabs').inert = false; lock?.release?.().catch(() => {}); lock = null; if (at.s && at.i >= 0) render(true); }
  const head = t => `<header><button data-a="close" aria-label="Close">${I('x')}</button><span>${esc(t)}</span><i></i></header>`;
  const setNo = () => run.g.perSide ? (run.side === 'L' ? 'Left side' : 'Right side') : `Set ${C.today(state, run.s, run.i).sets.length + 1}`;
  const sides = () => run.g.perSide ? `<div class="sides" role="group" aria-label="Side"><button data-a="L" aria-pressed="${run.side === 'L'}">Left</button><button data-a="R" aria-pressed="${run.side === 'R'}">Right</button></div>` : '';
  function sideFirst() { run.mode = 'side'; ses.className = 'session'; ses.innerHTML = head(run.s.steps[run.i].name) + `<div class="mid"><p class="say">Which side first?</p>${sides()}</div><button class="btn" data-a="go">${I('play')}Start</button>`; }
  function startHold() {
    clearInterval(loop); run.t = C.timer({ ready: READY, target: run.g.amount }); run.mode = 'hold'; run.beat = null; ses.className = 'session';
    ses.innerHTML = `<button class="stopall" data-a="tap" aria-label="Skip the countdown, or stop the hold"></button>` + head(setNo()) + `<div class="mid"><p class="say"></p><p class="big" aria-hidden="true"></p><p class="sub"></p></div>`;
    ses.querySelector('header').style.zIndex = 2; tick(); loop = setInterval(tick, 100);
  }
  function tick() {
    if (!run) return;
    if (run.mode === 'rest') return restTick();
    if (run.mode !== 'hold') return;
    const r = run.t.read(), b = r.phase + (r.phase === 'ready' ? r.left : r.held); if (b === run.beat) return; run.beat = b;
    const q = s => ses.querySelector(s);
    if (r.phase === 'ready') { q('.say').textContent = 'Get into position'; q('.big').textContent = r.left; q('.sub').textContent = 'Tap to start now'; if (r.left <= 3) beep(520); }
    else { ses.classList.toggle('hold', !r.hit); ses.classList.toggle('hit', r.hit); q('.say').textContent = r.hit ? 'Target hit' : 'Hold'; q('.big').textContent = r.held; q('.sub').textContent = r.hit ? 'Tap when you come down' : `${r.left} to go. Tap to stop`;
      if (r.held === 0) beep(780, .5); else if (r.held === run.g.amount) [0, .16, .32].forEach(w => beep(1040, .13, w)); else if (r.held % 10 === 0) beep(640); }
  }
  function result(n) {
    clearInterval(loop); run.mode = 'result'; run.n = n; ses.className = 'session';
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
    run.mode = 'rest'; run.end = Date.now() + REST * 1000; run.beat = null; ses.className = 'session';
    ses.innerHTML = head('Rest') + `<div class="mid"><p class="say">${td.complete ? 'Extra set saved' : `${td.hit} of ${td.needed} sets at target`}</p><p class="big"></p><p class="sub"></p></div><button class="btn" data-a="next">${I('play')}${run.g.perSide ? (run.side === 'L' ? 'Left side' : 'Right side') : 'Start set ' + (td.sets.length + 1)}</button><button class="btn soft" data-a="close">Done for now</button>`;
    restTick(); clearInterval(loop); loop = setInterval(tick, 200);
  }
  function restTick() {
    const l = Math.max(0, Math.ceil((run.end - Date.now()) / 1000)); if (l === run.beat) return; const first = run.beat === null; run.beat = l;
    ses.querySelector('.big').textContent = `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}`; ses.querySelector('.big').style.fontSize = 'min(30vw,130px)';
    ses.querySelector('.sub').textContent = l ? 'until your next set' : 'Ready when you are'; if (!l && !first) { beep(780, .3); clearInterval(loop); }
  }
  function finished(ticked, st) {
    run.mode = 'done'; const c = C.streamStatus(state, run.s), nx = c.current >= 0 ? run.s.steps[c.current] : null, already = !ticked && st.done;
    ses.className = 'session'; ses.innerHTML = head('') + `<div class="mid"><span class="dot on" style="width:88px;height:88px;border-radius:44px;margin-bottom:14px">${I('tick').replace('<svg', '<svg style="width:46px;height:46px"')}</span><h1>${ticked ? 'Step ticked off' : 'Target hit today'}</h1><p class="sub" style="max-width:300px">${ticked ? (nx ? `Next up: ${esc(nx.name)}.` : `That's the whole ${esc(run.s.name)} stream finished.`) : already ? 'Still got it.' : 'Hit it on one more day and this step is ticked off.'}</p></div>${ticked && nx ? `<button class="btn" data-a="nextstep">See the next step</button><button class="btn soft" data-a="close">Done</button>` : '<button class="btn" data-a="close">Done</button>'}`;
    [0, .16, .32].forEach(w => beep(1040, .13, w));
  }
  ses.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || !run) return; const a = b.dataset.a;
    if (a === 'close') endSession();
    else if (a === 'L' || a === 'R') { run.side = a; ses.querySelectorAll('.sides button').forEach(x => x.setAttribute('aria-pressed', x.dataset.a === a)); if (run.mode === 'result') ses.querySelector('header span').textContent = setNo(); }
    else if (a === 'go') startHold();
    else if (a === 'tap') { const r = run.t.read(); if (r.phase === 'ready') { run.t.skipReady(); tick(); } else { const x = run.t.stop(); x.held ? result(x.held) : startHold(); } }
    else if (a === '-' || a === '+') { run.n = Math.max(1, run.n + (a === '+' ? 1 : -1)); ses.querySelector('.big').textContent = run.n; }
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
