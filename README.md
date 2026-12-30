# Ollisthenics

Calisthenics skills as streams of steps. Each step shows how much to aim for; mark it completed and the next one comes in. A home-screen web app; progress is saved on the phone only.

- `streams.js` and `img/`: exercise content, built by `tools/import.py`. Never change a step's `id` once it's live, because saved progress is stored under it.
- `core.js`: what's completed, and saving it. `node --test` checks it.
- `app.js`, `styles.css`: the screens. `sw.js`: opens with no signal.
