// Offline cache for the tracker. Your logged data is NOT stored here; it lives in the browser's own storage.
// Keep this in step with APP_VERSION in index.html so phones pick up the new copy.
const CACHE_NAME = 'tracker-app-3.3.0';
const APP_FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './game-art.webp', './exercise-moves.webp', './character.webp'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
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
    event.respondWith(
      fetch(request)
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
