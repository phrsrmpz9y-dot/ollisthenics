# Ollisthenics

Calisthenics skills as streams of steps. Hit a step's target on two different days and it ticks off. A home-screen web app; progress is saved on the phone only.

- `streams.js` and `img/`: exercise content, built by `tools/import.py`. Never change a step's `id` once it's live, because saved progress is stored under it.
- `core.js`: progress rules, saving and the timer. `node --test` checks it.
- `app.js`, `styles.css`: the screens. `sw.js`: opens with no signal.
