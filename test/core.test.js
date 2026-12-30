const t = require('node:test'), a = require('node:assert/strict'), C = require('../core.js');
const S = { id: 'h', steps: [
  { id: 'a', target: { type: 'hold', sets: 1, seconds: 45 } },
  { id: 'b', target: { type: 'hold', sets: 3, seconds: 30 } },
  { id: 'c', target: { type: 'reps', sets: 1, reps: 5, per_side: true } }] };
const D = (d, h = 12) => new Date(2026, 11, d, h).getTime();
const add = (s, i, n, now, side) => ({ ...s, log: [...s.log, { k: C.key(S, S.steps[i]), n, ts: now, day: C.dayOf(now), ...(side && { side }) }] });
const store = o => ({ o: o || {}, getItem(k) { return this.o[k] ?? null; }, setItem(k, v) { this.o[k] = v; } });
t('ticking by hand works both ways', () => { let s = C.setDone(C.empty(), S, S.steps[0], false); a.equal(C.streamStatus(s, S).current, 0); s = C.setDone(s, S, S.steps[0], true); a.equal(C.streamStatus(s, S).current, 1); });
t('finishing a stream', () => { let s = C.empty(); S.steps.forEach(x => s = C.setDone(s, S, x, true)); a.equal(C.streamStatus(s, S).complete, true); });
t('saves, loads, backs up', () => { const m = store(), s = add(C.empty(), 1, 30, D(1)); C.save(m, s); a.deepEqual(C.load(m), s); a.deepEqual(C.restore(C.backup(s)), s); a.throws(() => C.restore('{"v":1}')); a.throws(() => C.restore('hi')); });
t('unreadable data is kept, not lost', () => { const m = store({ ollisthenics: '{bad' }); a.deepEqual(C.load(m), C.empty()); a.equal(m.o['ollisthenics-unreadable'], '{bad'); });
t('starting over happens once, keeps a copy and spares later sets', () => {
  const old = C.setDone(add(add(C.empty(), 1, 30, D(1)), 1, 31, D(5)), S, S.steps[0], true), m = store(); C.save(m, old);
  C.startOver(m, 'x', D(3)); let s = C.load(m); a.deepEqual(s.log.map(e => e.n), [31]); a.deepEqual(s.manual, {}); a.deepEqual(JSON.parse(m.o['ollisthenics-before-x']), old);
  s = C.setDone(add(s, 1, 40, D(2)), S, S.steps[0], true); C.save(m, s); C.startOver(m, 'x', D(3)); a.deepEqual(C.load(m), s); });
t('a raised target clears a hand tick once and keeps the sets', () => {
  const up = n => [{ ...S, steps: S.steps.map((p, i) => i === 1 ? { ...p, target_changed: true, target: { ...p.target, seconds: n } } : p) }];
  let s = C.setDone(C.setDone(add(C.empty(), 1, 30, D(1)), S, S.steps[1], true), S, S.steps[0], true);
  s = C.raiseTargets(s, up(40)); a.equal(s.manual['h/b'], undefined); a.equal(s.manual['h/a'], true); a.equal(s.log.length, 1);
  s = C.setDone(s, S, S.steps[1], true); a.equal(C.raiseTargets(s, up(40)), s); a.equal(C.raiseTargets(C.restore(C.backup(s)), up(40)).manual['h/b'], true);
  a.equal(C.raiseTargets(s, up(50)).manual['h/b'], undefined); });
t('completing moves on to the next one still to do, then round to any skipped', () => {
  let s = C.empty(); a.equal(C.streamStatus(s, S).done, 0); a.equal(C.nextUp(s, S, 0), 1);
  s = C.setDone(s, S, S.steps[1], true, D(2)); a.equal(C.isDone(s, S, S.steps[1]), true); a.equal(s.at['h/b'], D(2)); a.equal(C.nextUp(s, S, 0), 2);
  s = C.setDone(s, S, S.steps[2], true); a.equal(C.nextUp(s, S, 2), 0); s = C.setDone(s, S, S.steps[0], true); a.equal(C.nextUp(s, S, 0), -1);
  s = C.setDone(s, S, S.steps[1], false); a.equal(s.at['h/b'], undefined); a.equal(C.streamStatus(s, S).current, 1); });
t('old logged sets carry over once', () => {
  const old = () => { const s = C.empty(); delete s.simple; delete s.at; return s; };
  let s = add(add(add(old(), 1, 30, D(1)), 1, 30, D(1) + 1), 1, 31, D(1) + 2); s = add(add(s, 2, 5, D(1), 'L'), 2, 5, D(1), 'L'); s = add(s, 0, 44, D(2));
  const n = C.simplify(s, [S]); a.deepEqual(n.manual, { 'h/b': true }); a.equal(n.at['h/b'], D(1) + 2); a.equal(n.log.length, 6);
  const u = C.setDone(n, S, S.steps[1], false); a.equal(C.simplify(u, [S]), u);
  const kept = { ...old(), manual: { 'h/a': true } }; a.equal(C.isDone(C.simplify(kept, [S]), S, S.steps[0]), true); });
t('the warm-up clears each day and remembers the days it was finished', () => {
  const W = { ...S, id: 'w', daily: true }; let s = C.empty(); for (const p of S.steps) s = C.setDone(s, W, p, true, D(3));
  a.equal(C.streamStatus(s, W, D(3, 23)).complete, true); a.deepEqual(s.warm, ['2026-12-03']); a.equal(C.streamStatus(s, W, D(4, 1)).done, 0);
  s = C.setDone(s, W, S.steps[0], true, D(4)); a.equal(C.streamStatus(s, W, D(4)).done, 1); a.deepEqual(s.warm, ['2026-12-03']);
  s = C.setDone(s, W, S.steps[0], false, D(3)); a.deepEqual(s.warm, []); });
