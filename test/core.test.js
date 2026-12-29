const t = require('node:test'), a = require('node:assert/strict'), C = require('../core.js');
const S = { id: 'h', start_step: 2, steps: [
  { id: 'a', target: { type: 'hold', sets: 1, seconds: 45 } },
  { id: 'b', target: { type: 'hold', sets: 3, seconds: 30 } },
  { id: 'c', target: { type: 'reps', sets: 1, reps: 5, per_side: true } }] };
const D = (d, h = 12) => new Date(2026, 11, d, h).getTime();
const add = (s, i, n, now, side) => C.addSet(s, S, S.steps[i], n, { now, side });
const store = o => ({ o: o || {}, getItem(k) { return this.o[k] ?? null; }, setItem(k, v) { this.o[k] = v; } });
t('steps before the start count as done', () => { const s = C.streamStatus(C.empty(), S); a.equal(s.done, 1); a.equal(s.current, 1); });
t('needs the full target on two different days', () => {
  let s = C.empty(); for (let i = 0; i < 6; i++) s = add(s, 1, 30, D(1) + i);
  a.equal(C.streamStatus(s, S).current, 1); a.equal(C.stepStatus(s, S, 1).hitDays.length, 1);
  s = add(add(s, 1, 30, D(3)), 1, 31, D(3) + 1); a.equal(C.stepStatus(s, S, 1).done, false);
  s = add(s, 1, 29, D(3) + 2); a.equal(C.stepStatus(s, S, 1).done, false);
  s = add(s, 1, 30, D(3) + 3); a.equal(C.stepStatus(s, S, 1).done, true); a.equal(C.streamStatus(s, S).current, 2); });
t('each side must hit it', () => { let s = add(add(C.empty(), 2, 5, D(1), 'L'), 2, 5, D(1) + 1, 'L'); a.equal(C.today(s, S, 2, D(1)).complete, false);
  s = add(s, 2, 5, D(1) + 2, 'R'); a.equal(C.today(s, S, 2, D(1)).complete, true); });
t('late night stays on the same day', () => { const s = add(C.empty(), 1, 30, D(1, 23)); a.equal(s.log[0].day, '2026-12-01'); a.equal(C.today(s, S, 1, D(2, 0)).hit, 0); });
t('ticking by hand works both ways', () => { let s = C.setDone(C.empty(), S, S.steps[0], false); a.equal(C.streamStatus(s, S).current, 0); s = C.setDone(s, S, S.steps[0], true); a.equal(C.streamStatus(s, S).current, 1); });
t('finishing a stream', () => { let s = C.empty(); S.steps.forEach(x => s = C.setDone(s, S, x, true)); a.equal(C.streamStatus(s, S).complete, true); });
t('undo and junk input', () => { let s = add(C.empty(), 1, 30, D(1)); a.equal(C.removeSet(s, 'h/b', D(1)).log.length, 0); a.equal(add(s, 1, NaN, D(1)).log.length, 1); a.equal(add(s, 1, 0, D(1)).log.length, 1); });
t('saves, loads, backs up', () => { const m = store(), s = add(C.empty(), 1, 30, D(1)); C.save(m, s); a.deepEqual(C.load(m), s); a.deepEqual(C.restore(C.backup(s)), s); a.throws(() => C.restore('{"v":1}')); a.throws(() => C.restore('hi')); });
t('unreadable data is kept, not lost', () => { const m = store({ ollisthenics: '{bad' }); a.deepEqual(C.load(m), C.empty()); a.equal(m.o['ollisthenics-unreadable'], '{bad'); });
t('timer follows the clock through a lock', () => { let n = 0; const x = C.timer({ ready: 5, target: 30, now: () => n });
  a.deepEqual([x.read().phase, x.read().left], ['ready', 5]); n = 5000; a.equal(x.read().phase, 'hold'); n = 34999; a.equal(x.read().hit, false); n = 47000; a.equal(x.read().hit, true); a.equal(x.stop().held, 42); n = 99000; a.equal(x.read().held, 42); });
t('stopping early or skipping the countdown', () => { let n = 0; const x = C.timer({ ready: 5, now: () => n }); n = 2000; a.equal(x.stop().held, 0); n = 0; const y = C.timer({ ready: 5, now: () => n }); n = 1000; y.skipReady(); n = 4000; a.equal(y.read().held, 3); });
t('starting over happens once, keeps a copy and spares later sets', () => {
  const old = C.setDone(add(add(C.empty(), 1, 30, D(1)), 1, 31, D(5)), S, S.steps[0], true), m = store(); C.save(m, old);
  C.startOver(m, 'x', D(3)); let s = C.load(m); a.deepEqual(s.log.map(e => e.n), [31]); a.deepEqual(s.manual, {}); a.deepEqual(JSON.parse(m.o['ollisthenics-before-x']), old);
  s = C.setDone(add(s, 1, 40, D(2)), S, S.steps[0], true); C.save(m, s); C.startOver(m, 'x', D(3)); a.deepEqual(C.load(m), s); });
t('with no start step, nothing counts as done', () => { const F = { ...S, start_step: undefined }; a.equal(C.streamStatus(C.empty(), F).done, 0); a.equal(C.streamStatus(C.empty(), F).current, 0); });
t('a raised target clears a hand tick once and keeps the sets', () => {
  const up = n => [{ ...S, steps: S.steps.map((p, i) => i === 1 ? { ...p, target_changed: true, target: { ...p.target, seconds: n } } : p) }];
  let s = C.setDone(C.setDone(add(C.empty(), 1, 30, D(1)), S, S.steps[1], true), S, S.steps[0], true);
  s = C.raiseTargets(s, up(40)); a.equal(s.manual['h/b'], undefined); a.equal(s.manual['h/a'], true); a.equal(s.log.length, 1);
  s = C.setDone(s, S, S.steps[1], true); a.equal(C.raiseTargets(s, up(40)), s); a.equal(C.raiseTargets(C.restore(C.backup(s)), up(40)).manual['h/b'], true);
  a.equal(C.raiseTargets(s, up(50)).manual['h/b'], undefined); });
