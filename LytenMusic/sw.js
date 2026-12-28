const revision = "XBRzS7cafUlc+fkttFnGWbJftTB18FZL5XYwzmNDulg=", assets = [["assets/MixerPanel-CYZMObPv.js","sha256-MCpnH1M7m8GwEOfcrYU4ulWxm7bdzwK4lZ4oXJrvcUQ="],["assets/MixerPanel-pgexuXRp.css","sha256-9B2JrBPMDmLV2eRfTmABJJJIAfW16vUEeMoIeR0GeIk="],["assets/SleepPanel-Buo6bEpv.js","sha256-AT0LT1vuW7nxo8PU0/WQE/GkFZ71xH+aQu4gaKbvx+Q="],["assets/SongScreen-CR6cfcrk.js","sha256-MiZ8xKurLHD0FZ5IWbnyByIvAUyQToXpVI6LQhuSKXY="],["assets/SongScreen-Coimc0HP.css","sha256-8T8Q26R0w/d/Qt8JRGEofAiTNV7kcUG8YUeUfwgJ1+g="],["assets/ThumbCanvas-BUqLJky2.js","sha256-A/VLh5dzm7ekHlEnwyARL1han1TZJv71QKc3IxMw/s8="],["assets/ThumbTiles-BPs_kjAF.js","sha256-A8RYY/ACQj5vZQZgPrmF7q1OTZwV/xhMQzix6A8fcq4="],["assets/effects-C61fF5ei.js","sha256-LM+JMOXSXcPH3acV+Yq03W9Z+SFw6LJQDznzwgJPOJk="],["assets/golos-text-cyrillic-ext-wght-normal-CthCu8M5.woff2","sha256-5ndjIVCXG7T1ZNzdgDQZCvX0riulTMfoeiodhxFFsQ0="],["assets/golos-text-cyrillic-wght-normal-CNrp4wrh.woff2","sha256-WrU03GNbzApmMcPQnmlqT2QPL1oJ1mPH8vIVFKO6X9E="],["assets/golos-text-extra-wght-normal-B-Vu6ict.woff2","sha256-Cecv28WZFL2pkWWWPcvw9uEkSqzWgI+/PQYl6QwRhIk="],["assets/golos-text-latin-ext-wght-normal-DPJQAUlZ.woff2","sha256-GjgjgAO5RZGzWjmarKXmoRTq5I4rnMua8mjNbOeLURY="],["assets/golos-text-latin-wght-normal-khihrcgy.woff2","sha256-jviLktTALrop2MvV9qU7VabLgGKCiVM7pWeaTPikOjg="],["assets/hls.light-CeEjMRn5.js","sha256-L92zz3ZnRMMVMwNeMN5VV4FBN11Vm/6cRsx1W2iFanY="],["assets/index-DFHR0Gnb.css","sha256-3oXgyJyU4tLB5jK1VKctVvZBgcirw9oxqSrPPzgUu+A="],["assets/index-Dc0GYlLw.js","sha256-OlaAzRlXngpnk3ccUwp6HltlptOI2PZLe0nX1j57Nc8="],["assets/kit-Di-icGvq.pcm","sha256-ZH0CjCgeG4pe5QK/p4bEqgix0sYGdYYUE+YksIUxYg4="],["assets/licenses-wM4RAPHx.js","sha256-tq22SBIhDt/AnDgsO4IF8V2ZIoAvLb08gthGMyhcvcg="],["assets/stage-BXTNCk5a.js","sha256-Ef4aIxE4DYaxPVsrLcsB8bT+0HioX4B44pQBFCskw2c="],["assets/worklet-D_yO14WK.js","sha256-J1gXP7pFnUBUaLJ7GeMiQq09qAepfhFIxUypfgjbv3Y="],["google.svg","sha256-50gUEkz9eHrSRbTKrVRVqIAu9/S5Zf2cp0MJ7VgfaGk="],["icon.svg","sha256-gViIXFg9AHQQajYuKLJa3IiMUoPnrH1xgDyYl0P2LSY="],["index.html","sha256-K+9taMF457rM/si4ZT684EXhiyFhyPvvgVdIpYBh528="],["no-cover.svg","sha256-se9RTZDrANByQPq6FqAIyrHF0f+frZmXAExD8G9nIg0="],["site.webmanifest","sha256-MjtpybEK53Aj64BkorsWCQLeqzQbnJKbruMA9IRuMjE="],["touch-icon.png","sha256-Yi7HE+0xuav4oE+L4W1unhhekIKRInDrLTOIBJFywtk="]];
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
