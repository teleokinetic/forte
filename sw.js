/* Forte — offline shell.
   Bump CACHE when shipping changes so clients pick up the new version. */

const CACHE = 'forte-v4.1.0';
// Critical shell is all-or-nothing; fonts and icons are best-effort so one flaky
// request on gym wifi can't silently sink the whole update.
const CRITICAL = [
  './',
  'index.html',
  'shared.css',
  'styles.css',
  'app.js',
  'seed.js',
  'clips.js',
  'clips.css',
  'lisboa.js',
  'lisboa.css',
  'manifest.webmanifest',
];
const EXTRAS = [
  'fonts/barlow-condensed-500.woff2',
  'fonts/barlow-condensed-600.woff2',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'clips/see-saw-press.html',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then(async (c) => {
        await c.addAll(CRITICAL);
        await Promise.allSettled(EXTRAS.map((u) => c.add(u)));
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first for navigations (so updates land), cache-first for assets.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Only this app's own files: Drive sync must never be served from cache.
  if (new URL(e.request.url).origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
          return res;
        })
        // Form clip frames carry ?mode=&view=; offline, any copy of the page will do.
        .catch(() => caches.match(e.request, { ignoreSearch: e.request.destination === 'iframe' })
          .then((r) => r || caches.match('index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }))
  );
});
