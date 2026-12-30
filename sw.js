/* Opens offline, for gyms with no signal. A version is only ever used whole: every file is fetched and checked against its fingerprint first, and until they all match the last version stays. */
const V = '7d3e039187'; // filled in by tools/import.py
importScripts('streams.js?v=' + V);
if (VERSION !== V) throw new Error('part of an update'); // the site is half way through changing: try again next time
const CACHE = 'ollisthenics-' + V;
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function code(c, f) {
  const r = await fetch(f + '?v=' + V, { cache: 'no-store' }), b = await r.arrayBuffer();
  if (!r.ok || !hex(await crypto.subtle.digest('SHA-256', b)).startsWith(FILES[f])) throw new Error('not yet: ' + f);
  const h = { headers: { 'content-type': r.headers.get('content-type') || '' } };
  await c.put(f, new Response(b, h)); if (f === 'index.html') await c.put('./', new Response(b, h));
}
// streams.js holds the fingerprints, so it can't hold its own: its version line vouches for it
async function data(c) { const r = await fetch('streams.js?v=' + V, { cache: 'no-store' }), t = await r.clone().text(); if (!t.includes(`const VERSION = '${V}'`)) throw new Error('not yet: streams.js'); await c.put('streams.js', r); }
// a drawing's name changes whenever the drawing does, so one we already have is always right
async function art(c, u) { const old = await caches.match(u); if (old) return c.put(u, old); const r = await fetch(u); if (!r.ok) throw new Error('not yet: ' + u); await c.put(u, r); }
async function fill() {
  const c = await caches.open(CACHE), have = new Set((await c.keys()).map(r => r.url)), missing = f => !have.has(new URL(f, location).href);
  await Promise.all([...Object.keys(FILES).filter(missing).map(f => code(c, f)), ...['streams.js'].filter(missing).map(() => data(c)), ...IMAGES.filter(missing).map(u => art(c, u))]);
}
self.addEventListener('install', e => { e.waitUntil(fill()); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ollisthenics-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// The other apps on this address can clear every cache when they update, so top ours up each time the app opens.
self.addEventListener('message', e => { if (e.data === 'fill') e.waitUntil(fill().catch(() => {})); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(h => h || fetch(e.request)));
});
