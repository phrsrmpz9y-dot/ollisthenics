/* How things feel to touch, everywhere on the page.
   1. Press: glass gives a little under the mouse, and light spreads from the exact spot you pressed.
   2. Picked: in every row of choices one drop of glass marks the picked one. It sets off gently, its front edge runs ahead
      and the back edge follows, so it stretches as it travels and draws itself together as it lands. It never bounces.
   Scrolling is left to the browser, which does it off the main thread and so never waits for the page.
   Looks only. Nothing here runs while nobody touches the page. */
(() => {
'use strict';
const still = matchMedia('(prefers-reduced-motion:reduce)'), calm = () => still.matches || !Element.prototype.animate;
const SOFT = 'cubic-bezier(.32,.72,0,1)';
/* a spring that settles without swinging past. w: how fast; the answer is the same at 60 or 120 frames a second */
const ease = (s, to, w, dt) => { const d = s.x - to, k = (s.v + w*d)*dt, e = Math.exp(-w*dt); s.x = to + (d + k)*e; s.v = (s.v - w*k)*e; };

/* ---------- 1. press ---------- */
/* a bare symbol has no glass for the light to fall on: it would show up as a faint square round it */
const bare = c => parseFloat(c.borderTopLeftRadius) < 10 && c.backgroundImage === 'none' && /^(transparent|rgba\(0, 0, 0, 0\))$/.test(c.backgroundColor) && c.boxShadow === 'none';
const PRESS = 'button,a.piece,a.round'; let held = null;
function press(el, e){ if (calm() || el.disabled || bare(getComputedStyle(el))) return; const r = el.getBoundingClientRect(); if (!r.width) return; if (getComputedStyle(el).position === 'static') el.classList.add('lq-at');
  const wash = document.createElement('i'), x = e.clientX - r.left, y = e.clientY - r.top, R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)); wash.className = 'lq'; wash.setAttribute('aria-hidden', 'true');
  const drop = document.createElement('i'); drop.style.cssText = `left:${x - R}px;top:${y - R}px;width:${2*R}px;height:${2*R}px`; wash.append(drop); el.append(wash);
  drop.animate([{transform:'scale(.15)', opacity:0}, {opacity:1, offset:.35}, {transform:'scale(1.5)', opacity:1}], {duration:620, easing:SOFT, fill:'forwards'});
  const to = `${(1 + Math.min(.05, 5/r.width)).toFixed(4)} ${(1 + Math.min(.045, 2.4/r.height)).toFixed(4)}`;
  held = {el, wash, a:el.animate([{scale:getComputedStyle(el).scale}, {scale:to}], {duration:220, easing:SOFT, fill:'forwards'}), to}; }
function let_go(){ if (!held) return; const {el, wash, a} = held; held = null; const at = getComputedStyle(el).scale; a.cancel();
  el.animate([{scale:at === 'none' ? '1' : at}, {scale:'1'}], {duration:520, easing:SOFT}); const f = wash.animate([{opacity:1}, {opacity:0}], {duration:520, delay:60, easing:'ease-out', fill:'both'}); f.onfinish = f.oncancel = () => wash.remove(); setTimeout(() => wash.remove(), 800); }
addEventListener('pointerdown', e => { let_go(); if (e.button) return; const el = e.target.closest && e.target.closest(PRESS); if (el && !el.closest('.gate,.mv-out,.stopall')) press(el, e); }, {passive:true, capture:true});
for (const k of ['pointerup', 'pointercancel', 'blur', 'dragend']) addEventListener(k, let_go, {passive:true, capture:true});

/* ---------- 2. the drop that marks what's picked ---------- */
const live = new Set(); let raf = 0, last = 0;
const tick = t => { const dt = Math.min(34, t - last); last = t; for (const d of live) if (!d.step(dt)) live.delete(d); raf = live.size ? requestAnimationFrame(tick) : 0; };
const run = d => { live.add(d); if (!raf){ last = performance.now(); raf = requestAnimationFrame(tick); } };
/* how one edge of the drop travels. The place it is pulled to glides ahead of it, so it sets off from nothing, however far it goes, and
   then pours into place with a long, soft end. Sent somewhere else on the way, it carries on from where it is and how fast it goes. */
const pull = (e, to, w, dt) => { const n = Math.max(1, Math.round(dt/4)), h = dt/n/1000; for (let i = 0; i < n; i++){ e.g += (to - e.g)*(1 - Math.exp(-w*1.15*h)); ease(e, e.g, w, h); } };
const atRest = (e, to) => Math.abs(e.x - to) < .12 && Math.abs(e.g - to) < .12 && Math.abs(e.v) < 4;
/* the edge in front is quick and the one behind is slower, which is what stretches it. Further away, both take their time */
const FRONT = 20, BACK = 14.5, calmer = far => 1/(1 + Math.max(0, far - 1)*.07), FRAME = 1000/60;
/* box: the row. full: the drop is always as wide as the row, so only its height travels. That one is worked out ahead and handed to the
   compositor, so it glides on even while the section it leads to is being drawn */
function Drop(box, {full = false, cls = 'lqd'} = {}){ const el = document.createElement('i'); el.className = cls; el.setAttribute('aria-hidden', 'true'); box.append(el);
  const E = {}, W = {}; for (const k of ['l', 'r', 't', 'b']) E[k] = {x:0, v:0, g:0}; let on = null, goal = null, shown = false, ride = null;
  const spot = n => ({l:n.offsetLeft, r:n.offsetLeft + n.offsetWidth, t:n.offsetTop, b:n.offsetTop + n.offsetHeight});
  const draw = () => { const s = el.style; if (full) s.left = s.right = '0px'; else { s.left = E.l.x + 'px'; s.width = Math.max(4, E.r.x - E.l.x) + 'px'; } s.top = E.t.x + 'px'; s.height = Math.max(4, E.b.x - E.t.x) + 'px'; };
  const halt = () => { live.delete(D); if (ride){ const q = now(); Object.assign(E.t, q.t); Object.assign(E.b, q.b); ride.a.forEach(a => a.cancel()); ride = null; } };
  const now = () => ride.path[Math.min(ride.path.length - 1, Math.round((+ride.a[0].currentTime || 0)/FRAME))];
  function glide(p){ halt(); const t = {...E.t}, b = {...E.b}, path = [{t:{...t}, b:{...b}}], H = p.b - p.t; while (path.length < 110 && !(atRest(t, p.t) && atRest(b, p.b))){ pull(t, p.t, W.t, FRAME); pull(b, p.b, W.b, FRAME); path.push({t:{...t}, b:{...b}}); } path.push({t:{x:p.t, v:0, g:p.t}, b:{x:p.b, v:0, g:p.b}});
    const s = path.map(q => Math.max(.6, (q.b.x - q.t.x)/H)), o = {duration:(path.length - 1)*FRAME}, R = Math.min(H, el.offsetWidth || H)/2;   // longer and a touch thinner on the way, like a drop pulled along
    const a = el.animate(path.map((q, i) => ({transform:`translate3d(0,${((q.t.x + q.b.x)/2 - (p.t + p.b)/2).toFixed(2)}px,0) scale(${(1 - Math.min(.09, Math.max(0, s[i] - 1)*.07)).toFixed(4)},${s[i].toFixed(4)})`})), o);
    const c = el.animate(s.map(v => ({borderRadius:`${R}px / ${(R/v).toFixed(2)}px`})), o);   // keeps its ends round while it is long
    for (const k in E) E[k] = {x:p[k], v:0, g:p[k]}; draw(); ride = {a:[a, c], path}; a.onfinish = () => { if (ride && ride.a[0] === a) ride = null; }; }
  const D = {el, box, get edges(){ const p = Object.fromEntries(Object.entries(E).map(([k, s]) => [k, s.x])); if (ride){ const q = now(); p.t = q.t.x; p.b = q.b.x; } return p; },
    jump(p){ halt(); for (const k in E) E[k] = {x:p[k], v:0, g:p[k]}; draw(); },
    /* far: how many places away */
    to(n, {far = 1, jump = false, from = null} = {}){ if (!n || !n.offsetWidth){ if (shown){ shown = false; el.classList.remove('there'); } on = n || null; return; }
      const p = spot(n); if (from) D.jump(from); const same = on === n && goal; on = n;
      if (!shown && !from || jump || calm()){ shown = true; goal = p; D.jump(p); el.classList.add('there'); return; } shown = true; el.classList.add('there'); if (same && !from && Object.keys(p).every(k => p[k] === goal[k])) return; goal = p;
      const e = D.edges, q = calmer(far), dx = p.l - e.l, dy = p.t - e.t; W.l = (dx < 0 ? FRONT : BACK)*q; W.r = (dx < 0 ? BACK : FRONT)*q; W.t = (dy < 0 ? FRONT : BACK)*q; W.b = (dy < 0 ? BACK : FRONT)*q; if (full) glide(p); else run(D); },
    /* held part of the way between two places while a page is dragged: the edge in front runs ahead, so it stretches */
    between(a, b, t){ if (!shown || !a.offsetWidth || !b.offsetWidth) return; const p = spot(a), q = spot(b), f = 1 - (1 - t)*(1 - t), k = t*t, right = q.l > p.l, m = (x, y, u) => x + (y - x)*u;
      goal = null; D.jump({l:m(p.l, q.l, right ? k : f), r:m(p.r, q.r, right ? f : k), t:m(p.t, q.t, t), b:m(p.b, q.b, t)}); },
    settle(){ if (on && !shown && on.isConnected && on.offsetWidth){ D.to(on, {jump:true}); return; } if (on && on.isConnected && on.offsetWidth && shown){ const p = spot(on); if (goal && Object.keys(p).some(k => Math.abs(p[k] - goal[k]) > .5) && !(full && p.t === goal.t && p.b === goal.b)){ goal = p; D.jump(p); } } },
    step(dt){ if (!el.isConnected) return false; let busy = false; for (const k in E){ pull(E[k], goal[k], W[k], dt); if (!atRest(E[k], goal[k])) busy = true; } if (!busy) for (const k in E) E[k] = {x:goal[k], v:0, g:goal[k]}; draw(); return busy; }};
  if (window.ResizeObserver) new ResizeObserver(() => D.settle()).observe(box); return D; }

/* every row of choices on the page gets one by itself */
const ROWS = '.seg,.tabs', drops = new Map(), root = document.body, keyOf = b => b.id || b.className.replace(/ ?liq/, '');
function look(){ timer = 0; const left = new Map(); for (const [b, o] of drops) if (!b.isConnected || b.closest('.mv-out,.going')){ if (!b.isConnected) left.set(o.key, o); drops.delete(b); }
  for (const b of root.querySelectorAll(ROWS)){ if (b.closest('.mv-out')) continue; const kids = [...b.children].filter(k => k.matches('button')), on = kids.find(k => k.classList.contains('on')); let o = drops.get(b);
    if (!o){ if (!on) continue; b.querySelectorAll(':scope > .lqd').forEach(x => x.remove()); b.classList.add('liq'); o = {key:keyOf(b), at:-1, d:Drop(b, {})}; drops.set(b, o);
      const old = left.get(o.key); if (old && on && old.at >= 0){ o.at = kids.indexOf(on); o.d.to(on, {from:old.d.edges, far:Math.abs(o.at - old.at)}); continue; } }
    if (!o.d.el.isConnected) b.append(o.d.el);   // the row was drawn again
    const at = on ? kids.indexOf(on) : -1; if (at === o.at && (at < 0 || o.d.on === on)) continue; o.d.to(on || null, {far:Math.max(1, Math.abs(at - o.at))}); o.d.on = on; o.at = at; } }
let timer = 0; const later = () => { if (!timer){ timer = 1; queueMicrotask(look); } };
if (root) new MutationObserver(later).observe(root, {childList:true, subtree:true, attributes:true, attributeFilter:['class']});

window.Liquid = {Drop, ease, calm, release:let_go,
  between:(row, a, b, t) => { if (drops.get(row)) drops.get(row).d.between(a, b, t); },
  rest:(row, on) => { if (drops.get(row)) drops.get(row).d.to(on); }};
})();
