// Offline cache for the tracker. Your logged data is NOT stored here; it lives in the browser's own storage.
// Keep CACHE_NAME in step with APP_VERSION in index.html so phones pick up the new copy.
const CACHE_NAME = 'tracker-app-4.12.0';
const APP_FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

// Pictures have their own cache: they are only downloaded again when ART_CACHE_NAME changes, and a missing one never stops an update.
const ART_CACHE_NAME = 'tracker-art-4.0.0';
const MOVE_KEYS = [
  'wallPushUp', 'inclinePushUp', 'kneePushUp', 'pushUp', 'pikePushUp', 'chairDip', 'dumbbellShoulderPress',
  'dumbbellFloorPress', 'overheadTricepExtension', 'lateralRaise', 'benchPress', 'overheadPress', 'bodyweightSquat', 'chairStand',
  'reverseLunge', 'stepUp', 'wallSit', 'calfRaise', 'gobletSquat', 'squat', 'superman',
  'proneYRaise', 'shoulderBladeSqueeze', 'birdDog', 'invertedRow', 'dumbbellRow', 'bentOverRow', 'reverseFly',
  'bicepCurl', 'barbellRow', 'gluteBridge', 'goodMorning', 'standingHipExtension', 'romanianDeadlift', 'deadlift',
  'hamstringStretch', 'quadStretch', 'chestStretch', 'shoulderStretch', 'childsPose', 'catCow', 'hipFlexorStretch',
  'figureFourStretch', 'closeWallPushUp', 'palmPress', 'wallSlide', 'bandChestPress', 'plank', 'deadBug',
  'straightLegRaise', 'sideLegRaise', 'sidePlank', 'standingMarch', 'clamshell', 'crunch', 'bandRow',
  'bandPullApart', 'bandPulldown', 'declinePushUp'
];
const ART_FILES = [
  './game-art.webp?v=2',
  './portion-foods.webp', './portion-spoons.webp', './walk-map.webp', './space-map.webp', './qr-reader.js',
  ...['idle', 'ready', 'attack', 'hit', 'windup', 'slash', 'cheer', 'down'].flatMap(pose => [`./character/${pose}.webp`, `./character/styles-${pose}.webp`]),
  ...['mob-slime', 'mob-goblin', 'mob-bat', 'mob-skeleton', 'mob-wolf', 'mob-imp', 'mob-mimic', 'mob-rockPup', 'boss-golem', 'boss-wraith', 'boss-hydra', 'boss-hare', 'boss-duelist'].map(monster => `./monsters/${monster}.webp`),
  ...['cat', 'dog', 'fox'].map(pet => `./pets/${pet}.webp`),
  ...['cave', 'forest', 'ice', 'lava', 'castle', 'tower'].map(scene => `./backgrounds/${scene}.webp`),
  ...MOVE_KEYS.flatMap(key => [`./moves/${key}.webp`, `./move-layers/${key}.webp`])
];

self.addEventListener('install', event => {
  // cache: 'reload' skips the browser's own short-term copy (GitHub Pages keeps files for 10 minutes), so an update saves the new files.
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES.map(file => new Request(file, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => Promise.all(cacheNames.filter(cacheName => cacheName !== CACHE_NAME && cacheName !== ART_CACHE_NAME).map(cacheName => caches.delete(cacheName))))
      .then(() => self.clients.claim())
  );
});

let artDownload = null;   // so two requests at once don't download everything twice

/** Saves the pictures that aren't saved yet, a few at a time. */
async function cacheArt() {
  const cache = await caches.open(ART_CACHE_NAME);
  const saved = new Set((await cache.keys()).map(request => request.url));
  const waiting = ART_FILES.filter(file => !saved.has(new URL(file, self.location).href));
  const saveNext = async () => {
    while (waiting.length) await cache.add(new Request(waiting.shift(), { cache: 'reload' })).catch(() => { /* not there or offline: try again next time */ });
  };
  await Promise.all([saveNext(), saveNext(), saveNext(), saveNext()]);
  // Pictures the app no longer uses make room.
  const wanted = new Set(ART_FILES.map(file => new URL(file, self.location).href));
  await Promise.all((await cache.keys()).filter(request => !wanted.has(request.url)).map(request => cache.delete(request)));
}

self.addEventListener('message', event => {
  if (event.data === 'cache-art') {
    artDownload = artDownload || cacheArt().catch(() => { /* try again next time */ }).then(() => { artDownload = null; });
    event.waitUntil(artDownload);
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (new URL(request.url).pathname.endsWith('.mp4')) return;   // the trailer is streamed in pieces, straight from the site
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
  // Icons, pictures and other files: cached copy first.
  event.respondWith(caches.match(request).then(cachedResponse => cachedResponse || fetch(request)));
});
