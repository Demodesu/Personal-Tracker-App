// Offline cache for the tracker. Your logged data is NOT stored here; it lives in the browser's own storage.
// Keep this in step with APP_VERSION in index.html so phones pick up the new copy.
const CACHE_NAME = 'tracker-app-3.3.1';
const APP_FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './game-art.webp', './exercise-moves.webp', './character.webp'];

self.addEventListener('install', event => {
  // cache: 'reload' skips the browser's own short-term copy (GitHub Pages keeps files for 10 minutes), so an update saves the new files.
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES.map(file => new Request(file, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => Promise.all(cacheNames.filter(cacheName => cacheName !== CACHE_NAME).map(cacheName => caches.delete(cacheName))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    // The app page: try the network first so updates arrive, fall back to the cached copy when offline.
    // cache: 'no-cache' asks the site whether the page changed every time (a quick check), instead of reusing a copy up to 10 minutes old.
    event.respondWith(
      fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' })
        .then(response => {
          const responseCopy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', responseCopy));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Icons and other files: cached copy first.
  event.respondWith(caches.match(request).then(cachedResponse => cachedResponse || fetch(request)));
});
