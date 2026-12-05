const CACHE = "noor30-v4";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/css/style.css",
  "./assets/css/responsive.css",
  "./assets/css/themes.css",
  "./assets/js/storage.js",
  "./assets/js/auth.js",
  "./assets/js/app.js",
  "./data/translations.js",
  "./assets/images/logo.svg",
  "./assets/images/icon.svg",
  "./assets/images/icon-192.png",
  "./assets/images/icon-512.png",
];
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return response;
      })
      .catch(() =>
        caches
          .match(e.request)
          .then((cached) => cached || caches.match("./index.html")),
      ),
  );
});
