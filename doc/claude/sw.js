const CACHE = '46f15fee459e';
const FILES = ["./assets/CanvasRenderer-CAKVqvnx.js","./assets/Filter-YmHf-x3R.js","./assets/RenderTargetSystem-w76MiPKm.js","./assets/WebGLRenderer-BCwMkVxc.js","./assets/WebGPURenderer-DueIm5Xa.js","./assets/baloo-2-devanagari-700-normal-Z90IhIzK.woff2","./assets/baloo-2-extra-700-normal-BebG7Nyf.woff2","./assets/baloo-2-latin-700-normal-NOEvWnmm.woff2","./assets/baloo-2-latin-ext-700-normal-Cbb3CNkZ.woff2","./assets/baloo-2-vietnamese-700-normal-DFSMjxfh.woff2","./assets/bangers-extra-400-normal-WfLx6WzB.woff2","./assets/bangers-latin-400-normal-BJhzaRUP.woff2","./assets/bangers-latin-ext-400-normal-B3y9IYTU.woff2","./assets/bangers-vietnamese-400-normal-Bw79319a.woff2","./assets/browserAll-DAnI3gf5.js","./assets/getTexelRangeBoxes-U2QcHeA-.js","./assets/index-CmBgg36z.js","./assets/index-Dj1yEc_5.css","./assets/init-Dvo6VTg5.js","./assets/voice-2hF1ZX9R.m4a","./assets/voice-BXxmWpvp.m4a","./assets/voice-BdSyZO7X.m4a","./assets/voice-Bg8UzLFN.m4a","./assets/voice-CN2uYWAk.m4a","./assets/voice-CPVFY3lc.m4a","./assets/voice-CYtMIbr1.m4a","./assets/voice-CkZblvRG.m4a","./assets/voice-CmmPqeTA.m4a","./assets/voice-Coo_h30y.m4a","./assets/voice-Cw_7nWqx.m4a","./assets/voice-CzRTt2I-.m4a","./assets/voice-DIOJnk8V.m4a","./assets/voice-DOrGr1Lc.m4a","./assets/voice-DUTnqonO.m4a","./assets/voice-DgL-l_fv.m4a","./assets/voice-DhTHoEoF.m4a","./assets/voice-DkKRUJUf.m4a","./assets/voice-DyKmxkjJ.m4a","./assets/voice-Q4a0b8z_.m4a","./assets/voice-peQWCpKe.m4a","./assets/voice-rYIWX8rk.m4a","./assets/webworkerAll-BTZJuPC-.js","./icon-180.png","./icon-192.png","./icon-512.png","./","./manifest.webmanifest"];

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
// Fetches every file, or only the missing ones. An old copy goes only when the new one is there.
const save = async (all, tell) => {
  const cache = await caches.open(NAME);
  let done = 0;
  await Promise.all(FILES.map(async (file) => {
    if (all || !(await cache.match(file, ANY))) {
      const answer = await fetch(new Request(file, { cache: 'reload' }));
      if (!answer.ok) throw new Error(file + ': ' + answer.status);
      await cache.put(file, answer);
    }
    tell({ done: ++done, total: FILES.length });
  }));
};
const tellAll = async (news) => { for (const client of await self.clients.matchAll({ includeUncontrolled: true })) client.postMessage(news); };
self.addEventListener('install', (event) => {
  event.waitUntil(save(false, tellAll).then(() => self.skipWaiting()));
});
self.addEventListener('message', (event) => {
  const [port] = event.ports;
  if (port) event.waitUntil(save(event.data.all, (news) => port.postMessage(news)).catch(() => port.postMessage({ failed: true })));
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
