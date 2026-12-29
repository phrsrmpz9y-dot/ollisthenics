/* Ollisthenics core: progress rules, saving and the set timer. No screen code in here. */
(function (root) {
  const KEY = 'ollisthenics', DAYS_NEEDED = 2;
  const empty = () => ({ v: 1, log: [], manual: {} });
  const pad = n => String(n).padStart(2, '0');
  // the phone's own calendar day, so a late session never lands on tomorrow
  const dayOf = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

  // what one step asks for: how many sets, and how much in each
  function goal(step) {
    const t = step.target || {};
    return { hold: t.type === 'hold', amount: (t.type === 'hold' ? t.seconds : t.reps) || 1, sets: (t.sets || 1) * (t.per_side ? 2 : 1), perSide: !!t.per_side };
  }
  const key = (stream, step) => stream.id + '/' + step.id;

  function days(state, k) {
    const by = {};
    for (const e of state.log) if (e.k === k) (by[e.day] = by[e.day] || []).push(e);
    return by;
  }
  function sidesHit(sets, g) {
    const good = sets.filter(e => e.n >= g.amount);
    if (!g.perSide) return good.length;
    // a strong side can't cover for a weak one
    const half = g.sets / 2;
    return Math.min(half, good.filter(e => e.side === 'L').length) + Math.min(half, good.filter(e => e.side === 'R').length);
  }
  function stepStatus(state, stream, i) {
    const step = stream.steps[i], g = goal(step), k = key(stream, step), by = days(state, k);
    const hitDays = Object.keys(by).filter(d => sidesHit(by[d], g) >= g.sets).sort();
    const m = state.manual[k], before = i < (stream.start_step || 1) - 1;
    const done = m === undefined ? before || hitDays.length >= DAYS_NEEDED : m;
    const all = [].concat(...Object.values(by));
    return { done, hitDays, needed: DAYS_NEEDED, best: all.length ? Math.max(...all.map(e => e.n)) : null, by };
  }
  function streamStatus(state, stream) {
    const steps = stream.steps.map((_, i) => stepStatus(state, stream, i));
    const current = steps.findIndex(s => !s.done);
    const last = state.log.filter(e => e.k.startsWith(stream.id + '/')).reduce((a, e) => Math.max(a, e.ts), 0);
    return { steps, current, done: steps.filter(s => s.done).length, total: steps.length, complete: current < 0, last: last || null };
  }
  function today(state, stream, i, now = Date.now()) {
    const step = stream.steps[i], g = goal(step), sets = days(state, key(stream, step))[dayOf(now)] || [];
    const hit = sidesHit(sets, g);
    return { sets, hit, needed: g.sets, complete: hit >= g.sets };
  }
  function addSet(state, stream, step, n, { side, now = Date.now() } = {}) {
    if (!Number.isFinite(n) || n <= 0) return state;
    const e = { k: key(stream, step), n: Math.round(n), ts: now, day: dayOf(now) };
    if (side) e.side = side;
    return { ...state, log: [...state.log, e] };
  }
  const removeSet = (state, k, ts) => ({ ...state, log: state.log.filter(e => !(e.k === k && e.ts === ts)) });
  function setDone(state, stream, step, done) { return { ...state, manual: { ...state.manual, [key(stream, step)]: !!done } }; }

  function valid(s) {
    return !!s && s.v === 1 && Array.isArray(s.log) && !!s.manual && typeof s.manual === 'object' && !Array.isArray(s.manual) &&
      s.log.every(e => e && typeof e.k === 'string' && Number.isFinite(e.n) && Number.isFinite(e.ts) && /^\d{4}-\d\d-\d\d$/.test(e.day));
  }
  function load(store) {
    const raw = store.getItem(KEY);
    if (!raw) return empty();
    try { const s = JSON.parse(raw); if (valid(s)) return s; } catch (_) {}
    store.setItem(KEY + '-unreadable', raw); // keep it, never overwrite the only copy
    return empty();
  }
  // A raised target has to be earned again: a tick made by hand against the old one comes off, once. Sets are left alone, since a hit is always worked out against today's target.
  function raiseTargets(state, streams) {
    const seen = { ...state.seen }, manual = { ...state.manual }; let changed = false;
    for (const s of streams) for (const p of s.steps) {
      if (!p.target_changed) continue;
      const k = key(s, p), t = p.target, now = [t.type, t.sets, t.reps, t.seconds].map(x => x || '').join('/');
      if (seen[k] === now) continue;
      seen[k] = now; changed = true; if (manual[k]) delete manual[k];
    }
    return changed ? { ...state, manual, seen } : state;
  }
  // Wipes progress from before `at`, once per id, and keeps a copy of what was there. Anything logged since stays.
  function startOver(store, id, at) {
    if (store.getItem(KEY + '-fresh') === id) return;
    const s = load(store);
    if (s.log.length || Object.keys(s.manual).length) {
      store.setItem(KEY + '-before-' + id, JSON.stringify(s));
      store.setItem(KEY, JSON.stringify({ ...s, log: s.log.filter(e => e.ts >= at), manual: {} }));
    }
    store.setItem(KEY + '-fresh', id);
  }
  const save = (store, state) => store.setItem(KEY, JSON.stringify(state));
  const backup = state => JSON.stringify(state);
  function restore(text) { let s; try { s = JSON.parse(text); } catch (_) {} if (!valid(s)) throw new Error("That file isn't an Ollisthenics backup."); return s; }

  // Reads the clock instead of counting ticks, so it stays right if the phone locks mid-hold.
  function timer({ ready = 5, target = 0, now = Date.now } = {}) {
    let t0 = now(), end = null;
    return {
      read() {
        const ms = (end === null ? now() : end) - t0, r = ready * 1000;
        if (ms < r) return { phase: end === null ? 'ready' : 'stopped', left: Math.ceil((r - ms) / 1000), held: 0, hit: false };
        const held = Math.floor((ms - r) / 1000);
        return { phase: end === null ? 'hold' : 'stopped', left: Math.max(0, target - held), held, fill: target ? Math.min(1, (ms - r) / 1000 / target) : 0, hit: target > 0 && held >= target };
      },
      skipReady() { if (end === null && now() - t0 < ready * 1000) t0 = now() - ready * 1000; },
      stop() { if (end === null) end = now(); return this.read(); }
    };
  }
  const api = { empty, dayOf, goal, key, stepStatus, streamStatus, today, addSet, removeSet, setDone, load, startOver, raiseTargets, save, backup, restore, timer, DAYS_NEEDED };
  if (typeof module !== 'undefined') module.exports = api; else root.Core = api;
})(this);
