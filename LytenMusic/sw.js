const revision = "KGPjSrn6KtMO8K/frP0dnFVzp/xr4pODttT3ktwJ4SI=", assets = [["assets/MixerPanel-BdZ1e_aP.js","sha256-9whqswGnaExLb9TNk58HFf189MGi83eXzxznQLEJAoU="],["assets/MixerPanel-pgexuXRp.css","sha256-9B2JrBPMDmLV2eRfTmABJJJIAfW16vUEeMoIeR0GeIk="],["assets/SleepPanel-DdYPRYN4.js","sha256-RSOIY6LAZ7Mxk+atpkAwcJ1aW9i8c+zibH/KtRx+rOk="],["assets/SongScreen-BxWELp6q.js","sha256-w/9inm31gPaVeRF6L0gSKohF/tLY6n76w38wfqTDFho="],["assets/SongScreen-DIaNsEDw.css","sha256-bzm82jr5mwgLlUuOjnHzY7lFba+9fKGzFtn0i+LxKhM="],["assets/ThumbCanvas-C-r5vLra.js","sha256-pMhLcXjqjWYf3BfkcQ0XY2K4ZevsXqsHiNG13o7iANU="],["assets/ThumbTiles-NG7_aZy_.js","sha256-b7Hh9rqvnEcTsUqug5Ku+jm/2GNAorPtebus9uLCUDc="],["assets/effects-BE0AJxcS.js","sha256-JaeQibhyAUL45w7TmWdqWHnZ/FV2uQJ3CU1Mnuc4VxM="],["assets/golos-text-cyrillic-ext-wght-normal-CthCu8M5.woff2","sha256-5ndjIVCXG7T1ZNzdgDQZCvX0riulTMfoeiodhxFFsQ0="],["assets/golos-text-cyrillic-wght-normal-CNrp4wrh.woff2","sha256-WrU03GNbzApmMcPQnmlqT2QPL1oJ1mPH8vIVFKO6X9E="],["assets/golos-text-extra-wght-normal-B-Vu6ict.woff2","sha256-Cecv28WZFL2pkWWWPcvw9uEkSqzWgI+/PQYl6QwRhIk="],["assets/golos-text-latin-ext-wght-normal-DPJQAUlZ.woff2","sha256-GjgjgAO5RZGzWjmarKXmoRTq5I4rnMua8mjNbOeLURY="],["assets/golos-text-latin-wght-normal-khihrcgy.woff2","sha256-jviLktTALrop2MvV9qU7VabLgGKCiVM7pWeaTPikOjg="],["assets/hls.light-CeEjMRn5.js","sha256-L92zz3ZnRMMVMwNeMN5VV4FBN11Vm/6cRsx1W2iFanY="],["assets/index-8pgZlYnv.js","sha256-cAkuYFIowOxuYmtAQyyN/s0t64aAQ+4xe+0MsmwLs9U="],["assets/index-Swpa71bu.css","sha256-ddxUzN/SheALs67rKYnHpfT6LzbsdRBoMhYS1kxaBB4="],["assets/kit-Di-icGvq.pcm","sha256-ZH0CjCgeG4pe5QK/p4bEqgix0sYGdYYUE+YksIUxYg4="],["assets/licenses-wM4RAPHx.js","sha256-tq22SBIhDt/AnDgsO4IF8V2ZIoAvLb08gthGMyhcvcg="],["assets/objects-DqXOcBfH.js","sha256-CMmuY+bYBVsx4U4mDecn38pK6MiV4mos7aHZdEIi+Cg="],["assets/stage-DfpZUhum.js","sha256-fWJuhnVYmyUz5dHPolMS+IcokjA5Ls1SrQ0OtIdovlw="],["assets/worklet-D_yO14WK.js","sha256-J1gXP7pFnUBUaLJ7GeMiQq09qAepfhFIxUypfgjbv3Y="],["favicon.svg","sha256-+Abnl3sJ5PHhlXKtEewOOflv6JVCjVSK0b3e1hw04O8="],["google.svg","sha256-50gUEkz9eHrSRbTKrVRVqIAu9/S5Zf2cp0MJ7VgfaGk="],["icon.svg","sha256-GeOSdiKZirww2H7zN+de3QZEd1X5O9fnT96xGBxXSRY="],["index.html","sha256-DKRIYnU0w9o+JaF1+kk+Q0CDCa12RNDX7PqRqzD2I/o="],["no-cover.svg","sha256-se9RTZDrANByQPq6FqAIyrHF0f+frZmXAExD8G9nIg0="],["site.webmanifest","sha256-meN1XIQRGWZmmX+E5ShdyjSYPRYGp+AQqNe050qZaN0="],["touch-icon.png","sha256-3mFvm5TENobWCAZEUUVAbYYhdJkPpzBX8MiFhXx6GWQ="]];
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
