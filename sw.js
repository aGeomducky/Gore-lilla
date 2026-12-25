// Saves the whole game on the device the first time you open it with Wi-Fi,
// so after that it starts with no internet. Change VERSION whenever you upload new files.
const VERSION = 'gorelila-v24';
const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/';
const FILES = [
  './', './index.html',
  './Ape_ColorMap.jpg', './Ape_Cut_Guide.json', './Ape_Guts.glb', './Ape_Headlamp.glb', './Ape_Web.glb', './Blood_Bag.glb', './Christmas.glb', 
  './Christmas_Data.json', './Cut_Blood.jpg', './Cut_Blood_Normal.jpg', './Cut_Bone.jpg', './Cut_Bone_Normal.jpg', './Cut_Brain.jpg', 
  './Cut_BrainWhite.jpg', './Cut_BrainWhite_Normal.jpg', './Cut_Brain_Normal.jpg', './Cut_Fat.jpg', './Cut_Fat_Normal.jpg', './Cut_Flesh.jpg', 
  './Cut_Flesh_Normal.jpg', './Cut_Gut.jpg', './Cut_Gut_Normal.jpg', './Cut_Heart.jpg', './Cut_Heart_Normal.jpg', './Cut_Lung.jpg', 
  './Cut_Lung_Normal.jpg', './Cut_Organ.jpg', './Cut_Organ_Normal.jpg', './Eyes_1.jpg', './Eyes_2.jpg', './Eyes_3.jpg', './Eyes_4.jpg', 
  './Gore_Noise.png', './Lobby.glb', './Lobby_Computer.glb', './Lobby_Data.json', './Lobby_Lightmap.jpg', './Lobby_Screens.glb', './Monster_Blind_Web.glb', 
  './Monster_Chainsaw_Web.glb', './Monster_Holograms.glb', './Monster_Rope_Scooper_Web.glb', './Monster_Rope_Web.glb', './Monster_Scooper_Web.glb', 
  './Monster_Smasher_Web.glb', './Pickaxe.glb', './Rope.glb', './TheBase_Data.json', './TheBase_Lightmap.jpg', './TheBase_Web.glb', 
  './TheSewers_Data.json', './TheSewers_Lightmap.jpg', './TheSewers_Web.glb', './Tube_Babies.glb', './color_codes.json', './holograms.js', 
  './icon-192.png', './icon-512.png', './keyboard.json', './level_screens.js', './lobby_computer.js', './lobby_screen.js', './look.js', 
  './manifest.webmanifest', './screens_three.js', './shop.js', './sounds.json', './sounds.pack', './vote_screen.js', 
  THREE_CDN + 'build/three.module.js',
  THREE_CDN + 'examples/jsm/utils/BufferGeometryUtils.js',
  THREE_CDN + 'examples/jsm/utils/SkeletonUtils.js',
  THREE_CDN + 'examples/jsm/loaders/GLTFLoader.js',
  THREE_CDN + 'examples/jsm/environments/RoomEnvironment.js',
  THREE_CDN + 'examples/jsm/libs/meshopt_decoder.module.js',
  'https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'no-cache' })).catch(() => {})))).then(() => self.skipWaiting()));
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
