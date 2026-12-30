const revision = "gR5mGxqgnSYeghtzFH8bRqbXu1okBEjiyJ8/4zrMt6w=", assets = [["assets/MixerPanel-1msaWNn2.js","sha256-LCf0hSwRZtOAOC3+JQiF3YryX18YZoKO3QvJ/DtJwtU="],["assets/MixerPanel-pgexuXRp.css","sha256-9B2JrBPMDmLV2eRfTmABJJJIAfW16vUEeMoIeR0GeIk="],["assets/SleepPanel-CLBNVmIB.js","sha256-Q9JA0NjIKuVxXWDdOiVatoXunNNvJd5TeoAAPeXtPGg="],["assets/SongScreen-Coimc0HP.css","sha256-8T8Q26R0w/d/Qt8JRGEofAiTNV7kcUG8YUeUfwgJ1+g="],["assets/SongScreen-P8X86j1z.js","sha256-HvRHtucejoqyAeYtkOmR85StxAXS/bHj3fb5bp66mOs="],["assets/ThumbCanvas-Bo7wfZKr.js","sha256-TF6KVj30iLWU2kKK5fe6qA4VSnUF18EIidxn7NqyILQ="],["assets/ThumbTiles-DyCseojU.js","sha256-zgCq8XiLOx9ysI45cGzlxHRFfVhBD0XWaSl82vl80W4="],["assets/effects-C0a4gnQR.js","sha256-EQdeJ3TQPv5s72VvnKfuAFKIBMP6hC6A8Qkkrq55jKQ="],["assets/golos-text-cyrillic-ext-wght-normal-CthCu8M5.woff2","sha256-5ndjIVCXG7T1ZNzdgDQZCvX0riulTMfoeiodhxFFsQ0="],["assets/golos-text-cyrillic-wght-normal-CNrp4wrh.woff2","sha256-WrU03GNbzApmMcPQnmlqT2QPL1oJ1mPH8vIVFKO6X9E="],["assets/golos-text-extra-wght-normal-B-Vu6ict.woff2","sha256-Cecv28WZFL2pkWWWPcvw9uEkSqzWgI+/PQYl6QwRhIk="],["assets/golos-text-latin-ext-wght-normal-DPJQAUlZ.woff2","sha256-GjgjgAO5RZGzWjmarKXmoRTq5I4rnMua8mjNbOeLURY="],["assets/golos-text-latin-wght-normal-khihrcgy.woff2","sha256-jviLktTALrop2MvV9qU7VabLgGKCiVM7pWeaTPikOjg="],["assets/hls.light-CeEjMRn5.js","sha256-L92zz3ZnRMMVMwNeMN5VV4FBN11Vm/6cRsx1W2iFanY="],["assets/index-BK6gmMz-.css","sha256-WR4gMw5e9sEcqudl//4R/wFgep79uI6HvcYJTkA//hA="],["assets/index-cYpyacFD.js","sha256-P8LtaEdN3XGlkN9klhti8QroadZXomsdoqOMssgTx+o="],["assets/kit-Di-icGvq.pcm","sha256-ZH0CjCgeG4pe5QK/p4bEqgix0sYGdYYUE+YksIUxYg4="],["assets/licenses-wM4RAPHx.js","sha256-tq22SBIhDt/AnDgsO4IF8V2ZIoAvLb08gthGMyhcvcg="],["assets/objects-DqXOcBfH.js","sha256-CMmuY+bYBVsx4U4mDecn38pK6MiV4mos7aHZdEIi+Cg="],["assets/stage-DVsKQSXL.js","sha256-aIToI0BizrDd7jouU9TsDWc1wI/Jqh49EiFBT0BTL3o="],["assets/worklet-D_yO14WK.js","sha256-J1gXP7pFnUBUaLJ7GeMiQq09qAepfhFIxUypfgjbv3Y="],["favicon.svg","sha256-+Abnl3sJ5PHhlXKtEewOOflv6JVCjVSK0b3e1hw04O8="],["google.svg","sha256-50gUEkz9eHrSRbTKrVRVqIAu9/S5Zf2cp0MJ7VgfaGk="],["icon.svg","sha256-GeOSdiKZirww2H7zN+de3QZEd1X5O9fnT96xGBxXSRY="],["index.html","sha256-e4uCcBU4CmeNDCP1p20q7mbS2CNVTN90yc8Ul4hqKj8="],["no-cover.svg","sha256-se9RTZDrANByQPq6FqAIyrHF0f+frZmXAExD8G9nIg0="],["site.webmanifest","sha256-meN1XIQRGWZmmX+E5ShdyjSYPRYGp+AQqNe050qZaN0="],["touch-icon.png","sha256-3mFvm5TENobWCAZEUUVAbYYhdJkPpzBX8MiFhXx6GWQ="]];
// revision и assets подставляет site-cache.mjs. На одном origin могут жить другие сайты.
const scope = self.registration.scope;
const prefix = "LytenMusic:" + scope + ":";
const name = prefix + revision;
const url = path => new URL(path, scope).href;
const urls = new Set(assets.map(([path]) => url(path)));

self.addEventListener("install", event => event.waitUntil((async () => {
  const cache = await caches.open(name);
  // addAll атомарен. При неполной выкладке или обрыве остаётся прежняя сборка.
  await cache.addAll(assets.map(([path, integrity]) =>
    new Request(url(path), { cache: "reload", credentials: "omit", redirect: "error", integrity })));
  await self.skipWaiting();
})()));

self.addEventListener("activate", event => event.waitUntil((async () => {
  await self.clients.claim();
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== name) await caches.delete(key);
  }
})()));

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || req.headers.has("authorization") || req.headers.has("range")) return;
  const target = new URL(req.url);
  if (req.mode === "navigate") target.search = "";
  const key = target.href === scope ? url("index.html") : target.href;
  if (!urls.has(key)) return;
  event.respondWith(caches.match(key, { cacheName: name }).then(hit => hit || fetch(req)));
});
