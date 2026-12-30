const CACHE_NAME = "sai-dvvnl-pwa-v1";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // Google Apps Script API calls को कभी कैश न करें (हमेशा लाइव डेटा आए)
  if (event.request.url.includes("script.google.com")) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});