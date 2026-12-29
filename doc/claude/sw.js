const CACHE = '4da09454b6d6';
const FILES = ["./assets/CanvasRenderer-BALV0gg2.js","./assets/Filter--6_TAsWb.js","./assets/RenderTargetSystem-DUU-z041.js","./assets/WebGLRenderer-BCk6ykki.js","./assets/WebGPURenderer-nnHcwJE4.js","./assets/baloo-2-devanagari-700-normal-Z90IhIzK.woff2","./assets/baloo-2-extra-700-normal-BebG7Nyf.woff2","./assets/baloo-2-latin-700-normal-NOEvWnmm.woff2","./assets/baloo-2-latin-ext-700-normal-Cbb3CNkZ.woff2","./assets/baloo-2-vietnamese-700-normal-DFSMjxfh.woff2","./assets/bangers-extra-400-normal-WfLx6WzB.woff2","./assets/bangers-latin-400-normal-BJhzaRUP.woff2","./assets/bangers-latin-ext-400-normal-B3y9IYTU.woff2","./assets/bangers-vietnamese-400-normal-Bw79319a.woff2","./assets/browserAll-BRN9ry_Z.js","./assets/getTexelRangeBoxes-DXlvWpb0.js","./assets/index-BE0RFKOK.js","./assets/index-h2vsJ4tA.css","./assets/init-C7ToD3qi.js","./assets/webworkerAll-ByXCxDnB.js","./icon-180.png","./icon-192.png","./icon-512.png","./","./manifest.webmanifest"];

// Servers often answer with "Vary: Origin", but the files are the same for everybody.
const ANY = { ignoreVary: true };
// Several versions may live in different folders of one server.
const MINE = 'wackelzahn ' + registration.scope + ' ';
const NAME = MINE + CACHE;
const stored = async (request) => (await caches.open(NAME)).match(request, ANY);
// A bad connection must not be worse than none: after three seconds or an error page the stored game starts.
const page = async (request) => {
  const answer = await fetch(request, { signal: AbortSignal.timeout(3000) }).catch(() => null);
  return answer && answer.ok ? answer : (await stored('./')) ?? answer ?? Response.error();
};
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(NAME).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith(MINE) && key !== NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  // The page comes fresh from the net if there is one, everything else has its version in the name.
  if (request.mode === 'navigate') event.respondWith(page(request));
  else event.respondWith(stored(request).then((hit) => hit ?? fetch(request)));
});
