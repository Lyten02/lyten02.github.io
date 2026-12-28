const revision = "vt4CDXnrONtlNn4VuYrj+StM3lOdYzZ21GQO52cadNQ=", assets = [["assets/MixerPanel-BCXaB5Iw.js","sha256-kPc/SPbt4/RYxjFzV2QxFZsRD3DTezdEJj7oENaWYoM="],["assets/MixerPanel-pgexuXRp.css","sha256-9B2JrBPMDmLV2eRfTmABJJJIAfW16vUEeMoIeR0GeIk="],["assets/SleepPanel-BrJmVaBs.js","sha256-Xu6+1PDtMDVGu+8ylc5Ip8RJwMHH79nZL75xy4+vffY="],["assets/SongScreen-Coimc0HP.css","sha256-8T8Q26R0w/d/Qt8JRGEofAiTNV7kcUG8YUeUfwgJ1+g="],["assets/SongScreen-DngWch8n.js","sha256-6q77JUKxRAGsAb9keibn1CKcJfMIr9c6JSd+OwcqEIs="],["assets/ThumbCanvas-BNo468m3.js","sha256-ecwagVfJM38z9enz7DX9Pjf399URMcnhB1zLzPOEFOo="],["assets/ThumbTiles-DYE2aQOJ.js","sha256-ADDV9/ULEIYTgjt60mjobVykRqHYFPtI97Di2H44nIc="],["assets/effects-CVjHTaOV.js","sha256-efeN6Ii2bsAMGN12P1nyArlhlEhSWs7r/WB/BAyzoJU="],["assets/golos-text-cyrillic-ext-wght-normal-CthCu8M5.woff2","sha256-5ndjIVCXG7T1ZNzdgDQZCvX0riulTMfoeiodhxFFsQ0="],["assets/golos-text-cyrillic-wght-normal-CNrp4wrh.woff2","sha256-WrU03GNbzApmMcPQnmlqT2QPL1oJ1mPH8vIVFKO6X9E="],["assets/golos-text-extra-wght-normal-B-Vu6ict.woff2","sha256-Cecv28WZFL2pkWWWPcvw9uEkSqzWgI+/PQYl6QwRhIk="],["assets/golos-text-latin-ext-wght-normal-DPJQAUlZ.woff2","sha256-GjgjgAO5RZGzWjmarKXmoRTq5I4rnMua8mjNbOeLURY="],["assets/golos-text-latin-wght-normal-khihrcgy.woff2","sha256-jviLktTALrop2MvV9qU7VabLgGKCiVM7pWeaTPikOjg="],["assets/hls.light-CeEjMRn5.js","sha256-L92zz3ZnRMMVMwNeMN5VV4FBN11Vm/6cRsx1W2iFanY="],["assets/index-BMKr9HCT.css","sha256-YrfMzGgoGv3ULLQ+NoK7Q4fXD+X9m3ZHen6PkCiKU9M="],["assets/index-CKGlLaBg.js","sha256-JRT7EBmd7Xm02Qd1uEjGODL5G7hSo2pbfbMm05XjDLk="],["assets/kit-Di-icGvq.pcm","sha256-ZH0CjCgeG4pe5QK/p4bEqgix0sYGdYYUE+YksIUxYg4="],["assets/licenses-wM4RAPHx.js","sha256-tq22SBIhDt/AnDgsO4IF8V2ZIoAvLb08gthGMyhcvcg="],["assets/objects-DqXOcBfH.js","sha256-CMmuY+bYBVsx4U4mDecn38pK6MiV4mos7aHZdEIi+Cg="],["assets/stage-knXE46xo.js","sha256-wo0FvYYOgkx6RcjQoqfnCflM8NL+aLbt406bj2iEFLQ="],["assets/worklet-D_yO14WK.js","sha256-J1gXP7pFnUBUaLJ7GeMiQq09qAepfhFIxUypfgjbv3Y="],["google.svg","sha256-50gUEkz9eHrSRbTKrVRVqIAu9/S5Zf2cp0MJ7VgfaGk="],["icon.svg","sha256-gViIXFg9AHQQajYuKLJa3IiMUoPnrH1xgDyYl0P2LSY="],["index.html","sha256-8e7T/cFAc3bxRaeRj3Woum2I6xBxILP1oXTDmkt9VUk="],["no-cover.svg","sha256-se9RTZDrANByQPq6FqAIyrHF0f+frZmXAExD8G9nIg0="],["site.webmanifest","sha256-MjtpybEK53Aj64BkorsWCQLeqzQbnJKbruMA9IRuMjE="],["touch-icon.png","sha256-Yi7HE+0xuav4oE+L4W1unhhekIKRInDrLTOIBJFywtk="]];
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
