/* Opens offline, for gyms with no signal. Code is fetched fresh when there's a connection; drawings are kept and re-fetched only when VERSION changes. */
importScripts('streams.js');
const CACHE = 'ollisthenics-' + VERSION;
const SHELL = ['./', 'index.html', 'styles.css', 'core.js', 'streams.js', 'app.js', 'liquid.js', 'gate.js', 'style/satoshi.woff2', 'style/mist.webp', 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/mark.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll([...SHELL, ...IMAGES]))); self.skipWaiting(); });
// The other apps on this address can clear every cache when they update, so top ours up each time the app opens.
self.addEventListener('message', e => { if (e.data === 'fill') e.waitUntil(caches.open(CACHE).then(async c => { for (const u of [...SHELL, ...IMAGES]) if (!await c.match(u)) await c.add(u).catch(() => {}); })); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ollisthenics-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const keep = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; };
  if (/\/(img|style)\//.test(u.pathname)) return e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(keep)));
  const slow = new Promise((_, no) => setTimeout(no, 3000)); // one bar of signal shouldn't hold the app up
  const net = fetch(e.request.url, { cache: 'no-cache' }).then(keep);
  e.respondWith(Promise.race([net, slow]).catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || net)));
});
