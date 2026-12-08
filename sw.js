// Cache offline: sito e app funzionano anche senza rete dopo la prima visita.
const CACHE = "boxetimer-v2.1.0";
const FILES = ["./", "./it/", "./app/", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// network-first per le pagine (gli aggiornamenti arrivano subito), cache-first per il resto
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    const key = new URL(req.url); key.search = ""; key.hash = "";
    e.respondWith(fetch(req).then(r => { const c2 = r.clone(); caches.open(CACHE).then(c => c.put(key.href, c2)); return r; })
      .catch(() => caches.match(key.href).then(r => r || caches.match("./app/"))));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
  }
});
