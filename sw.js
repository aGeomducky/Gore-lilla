// Saves the whole game on the device the first time you open it with Wi-Fi,
// so after that it starts with no internet. Change VERSION whenever you upload new files.
const VERSION = 'gorelila-v13';
const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/';
const FILES = [
  './', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './Ape/Ape_Web.glb',
  './Ape/Ape_Cut_Guide.json', './Ape/Ape_Headlamp.glb',
  ...['Fat', 'Flesh', 'Blood', 'Bone', 'Brain', 'BrainWhite', 'Heart', 'Lung', 'Organ', 'Gut'].flatMap(c => [`./Ape/Cut/Cut_${c}.jpg`, `./Ape/Cut/Cut_${c}_Normal.jpg`]),
  './Maps/TheSewers/TheSewers_Web.glb', './Maps/TheSewers/TheSewers_Lightmap_2048.jpg', './Maps/TheSewers/TheSewers_Data.json',
  './Maps/TheBase/TheBase_Web.glb', './Maps/TheBase/TheBase_Lightmap_2048.jpg', './Maps/TheBase/TheBase_Data.json',
  ...['OffWhite', 'Black', 'Gray', 'Red', 'Purple', 'Teal', 'Yellow', 'Blue'].map(c => `./Ape/Textures_1024/Ape_Body_${c}.jpg`),
  ...[1, 2, 3, 4, 5, 6].map(i => `./Ape/Textures/Blood_Splat_${i}.png`),
  THREE_CDN + 'build/three.module.js',
  THREE_CDN + 'examples/jsm/utils/BufferGeometryUtils.js',
  THREE_CDN + 'examples/jsm/utils/SkeletonUtils.js',
  THREE_CDN + 'examples/jsm/loaders/GLTFLoader.js',
  THREE_CDN + 'examples/jsm/environments/RoomEnvironment.js',
];
// the same files, in case they were uploaded into other folders
for (const f of [...FILES]) {
  if (f.startsWith('./Ape/')) FILES.push(f.replace('./', './GORE-LILA part 1 - game and apes/'));
  if (f.startsWith('./Maps/')) FILES.push(f.replace('./Maps/', './Maps 2/'));
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const isPage = e.request.mode === 'navigate';
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    if (isPage) { // the page: try the internet first so you get updates, use the saved copy when offline
      try { const r = await fetch(e.request); cache.put(e.request, r.clone()); return r; }
      catch { return (await cache.match(e.request, { ignoreSearch: true })) || (await cache.match('./index.html')); }
    }
    const hit = await cache.match(e.request);
    if (hit) return hit;
    const r = await fetch(e.request);
    if (r.ok) cache.put(e.request, r.clone());
    return r;
  })());
});
