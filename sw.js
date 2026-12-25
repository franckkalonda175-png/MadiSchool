const CACHE = "madi-school-v2";
const FICHIERS = ["./", "./index.html", "./manifest.json", "./cours.js"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((clés) =>
      Promise.all(clés.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});

// D'abord le réseau, sinon la copie enregistrée (utile hors ligne)
self.addEventListener("fetch", (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
