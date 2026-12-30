/* Ollisthenics core: what's completed, and saving it. No screen code in here. */
(function (root) {
  const KEY = 'ollisthenics';
  // manual: completed steps. at: when each was completed. log: sets saved by the first version of the app, kept for the history.
  const empty = () => ({ v: 1, log: [], manual: {}, at: {}, simple: true });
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
  // a daily list, the warm-up, only counts what was ticked today, so it's clear again tomorrow
  const isDone = (state, stream, step, now = Date.now()) => { const k = key(stream, step); return state.manual[k] === true && (!stream.daily || dayOf(state.at?.[k] || 0) === dayOf(now)); };
  function streamStatus(state, stream, now) {
    const steps = stream.steps.map(p => isDone(state, stream, p, now)), done = steps.filter(Boolean).length;
    return { steps, current: steps.indexOf(false), done, total: steps.length, complete: done === steps.length };
  }
  // where to go once step i is completed: the next one still to do, or back round to one that was skipped
  function nextUp(state, stream, i) {
    const { steps } = streamStatus(state, stream), on = steps.indexOf(false, i + 1);
    return on >= 0 ? on : steps.indexOf(false);
  }
  function setDone(state, stream, step, done, now = Date.now()) {
    const k = key(stream, step), manual = { ...state.manual, [k]: !!done }, at = { ...state.at };
    if (done) at[k] = now; else delete at[k];
    const next = { ...state, manual, at }; if (!stream.daily) return next;
    const today = dayOf(now), days = (state.warm || []).filter(d => d !== today); // the days it was done in full
    return { ...next, warm: streamStatus(next, stream, now).complete ? [...days, today] : days };
  }
  // The first version logged sets. Anywhere those sets met the target in a day, the step counts as completed. Runs once.
  function simplify(state, streams) {
    if (state.simple) return state;
    const manual = { ...state.manual }, at = { ...state.at };
    for (const s of streams) for (const p of s.steps) {
      const k = key(s, p), g = goal(p); if (manual[k] !== undefined) continue;
      const hit = Object.values(days(state, k)).filter(l => sidesHit(l, g) >= g.sets).map(l => l[l.length - 1].ts).sort((a, b) => a - b)[0];
      if (hit) { manual[k] = true; at[k] = hit; }
    }
    return { ...state, manual, at, simple: true };
  }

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
    const seen = { ...state.seen }, manual = { ...state.manual }, at = { ...state.at }; let changed = false;
    for (const s of streams) for (const p of s.steps) {
      if (!p.target_changed) continue;
      const k = key(s, p), t = p.target, now = [t.type, t.sets, t.reps, t.seconds].map(x => x || '').join('/');
      if (seen[k] === now) continue;
      seen[k] = now; changed = true; if (manual[k]) { delete manual[k]; delete at[k]; }
    }
    return changed ? { ...state, manual, at, seen } : state;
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
  const upgrade = (state, streams) => simplify(raiseTargets(state, streams), streams);
  const save = (store, state) => store.setItem(KEY, JSON.stringify(state));
  const backup = state => JSON.stringify(state);
  function restore(text) { let s; try { s = JSON.parse(text); } catch (_) {} if (!valid(s)) throw new Error("That file isn't an Ollisthenics backup."); return s; }

  const api = { empty, dayOf, goal, key, isDone, streamStatus, nextUp, setDone, simplify, raiseTargets, upgrade, startOver, load, save, backup, restore };
  if (typeof module !== 'undefined') module.exports = api; else root.Core = api;
})(this);
