const revision = "jGfNFsQozld8cIhd4fHm6zrJC1PXhoTrbGB2oTJTugs=", assets = [["assets/MixerPanel-4RJYPR_s.js","sha256-5Wrb0PUs1ta7CjBRCn6yR66m6C8WnBrGnzK1E4ZkllA="],["assets/MixerPanel-pgexuXRp.css","sha256-9B2JrBPMDmLV2eRfTmABJJJIAfW16vUEeMoIeR0GeIk="],["assets/SleepPanel-C9BKHgTC.js","sha256-qszRvXbQOtdnqmHm9sRA2oLAGgtnvk2dpdjsOkmFYeM="],["assets/SongScreen-BhFhap3R.js","sha256-dp2RiLczdluuoNxFM84osFo6Vl3NxLes2pcQ+hccCPc="],["assets/SongScreen-Coimc0HP.css","sha256-8T8Q26R0w/d/Qt8JRGEofAiTNV7kcUG8YUeUfwgJ1+g="],["assets/ThumbCanvas-CPp1F1vF.js","sha256-vOHz5u2LMmrPXOkzXNcmUwR2xidAhITQ/zOzQEHyDhc="],["assets/ThumbTiles-bmG2hDSH.js","sha256-fCrppLI8XvbMRFTJomHFXiGp9XGMvn6IoFWWe4nYxFc="],["assets/effects-0LQVnn8R.js","sha256-My24sjUoEPbXAW90D4y9uS9tn89JsS6eS12lCpui6/Q="],["assets/golos-text-cyrillic-ext-wght-normal-CthCu8M5.woff2","sha256-5ndjIVCXG7T1ZNzdgDQZCvX0riulTMfoeiodhxFFsQ0="],["assets/golos-text-cyrillic-wght-normal-CNrp4wrh.woff2","sha256-WrU03GNbzApmMcPQnmlqT2QPL1oJ1mPH8vIVFKO6X9E="],["assets/golos-text-extra-wght-normal-B-Vu6ict.woff2","sha256-Cecv28WZFL2pkWWWPcvw9uEkSqzWgI+/PQYl6QwRhIk="],["assets/golos-text-latin-ext-wght-normal-DPJQAUlZ.woff2","sha256-GjgjgAO5RZGzWjmarKXmoRTq5I4rnMua8mjNbOeLURY="],["assets/golos-text-latin-wght-normal-khihrcgy.woff2","sha256-jviLktTALrop2MvV9qU7VabLgGKCiVM7pWeaTPikOjg="],["assets/hls.light-CeEjMRn5.js","sha256-L92zz3ZnRMMVMwNeMN5VV4FBN11Vm/6cRsx1W2iFanY="],["assets/index-D-Fo6a1t.js","sha256-pxNIsED5JRZN70b10pRVFYUK+8iZi5STQbvyPTjfZ7o="],["assets/index-DFHR0Gnb.css","sha256-3oXgyJyU4tLB5jK1VKctVvZBgcirw9oxqSrPPzgUu+A="],["assets/kit-Di-icGvq.pcm","sha256-ZH0CjCgeG4pe5QK/p4bEqgix0sYGdYYUE+YksIUxYg4="],["assets/licenses-wM4RAPHx.js","sha256-tq22SBIhDt/AnDgsO4IF8V2ZIoAvLb08gthGMyhcvcg="],["assets/stage-D7KtUrws.js","sha256-v7cJ0Isob05+uyqRNrzseR+aJD54Zgp4TceyXeWY9E8="],["assets/worklet-D_yO14WK.js","sha256-J1gXP7pFnUBUaLJ7GeMiQq09qAepfhFIxUypfgjbv3Y="],["google.svg","sha256-50gUEkz9eHrSRbTKrVRVqIAu9/S5Zf2cp0MJ7VgfaGk="],["icon.svg","sha256-gViIXFg9AHQQajYuKLJa3IiMUoPnrH1xgDyYl0P2LSY="],["index.html","sha256-/ZeMpiNCaSPFCF/uWfjbf+9esu1mOSkgSBsgu76vVCE="],["no-cover.svg","sha256-se9RTZDrANByQPq6FqAIyrHF0f+frZmXAExD8G9nIg0="],["site.webmanifest","sha256-MjtpybEK53Aj64BkorsWCQLeqzQbnJKbruMA9IRuMjE="],["touch-icon.png","sha256-Yi7HE+0xuav4oE+L4W1unhhekIKRInDrLTOIBJFywtk="]];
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
