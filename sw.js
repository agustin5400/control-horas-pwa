const CACHE_NAME = "control-horas-cache-v1";
const urlsToCache = [
  ".",
  "index.html",
  "manifest.json",
  "icon-192.png",
  "icon-512.png"
  // Añade aquí los demás recursos (JS, CSS, imágenes) usados en tu proyecto
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
