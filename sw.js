const CACHE = "madi-school-v5";
const FICHIERS = ["./", "./index.html", "./cours.js", "./quiz.js", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) =>
    Promise.allSettled(FICHIERS.map((f) => c.add(new Request(f, { cache: "reload" }))))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// La copie du téléphone s'affiche tout de suite ; la mise à jour se fait derrière
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const page = e.request.mode === "navigate";
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const copie = await c.match(e.request, { ignoreSearch: page });
    const reseau = fetch(e.request, page || e.request.url.startsWith(self.location.origin) ? { cache: "no-cache" } : {})
      .then((r) => {
        if (r.ok || r.type === "opaque") c.put(e.request, r.clone());
        return r;
      });
    if (!copie) return reseau;
    e.waitUntil(reseau.catch(() => {}));
    return copie;
  }));
});
