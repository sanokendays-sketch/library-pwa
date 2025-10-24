const CACHE_NAME = "library-scanner-v1";
const urlsToCache = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "https://cdn.tailwindcss.com",
  "https://cdn.jsdelivr.net/npm/@ericblade/quagga2@1.2.6/dist/quagga.min.js"
];

// インストール時にキャッシュ
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log("📦 キャッシュ中:", CACHE_NAME);
      return cache.addAll(urlsToCache);
    })
  );
});

// オフライン時はキャッシュを返す
self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});

// 古いキャッシュ削除
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.map(key => {
        if (key !== CACHE_NAME) {
          console.log("🗑 古いキャッシュ削除:", key);
          return caches.delete(key);
        }
      }));
    })
  );
});
