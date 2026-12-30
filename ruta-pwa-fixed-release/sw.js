const CACHE = "ruta-idiomas-v21";
const ASSETS = ["./", "./manifest.json", "./icon.svg", "./privacidad.html", "./ruta-expansion-fr-it.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("ruta-idiomas-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  if (e.request.mode === "navigate") {
    const isAppHome = url.pathname === "/" || url.pathname === "/index.html";
    const isPrivacy = url.pathname === "/privacidad" || url.pathname === "/privacidad.html";
    e.respondWith(fetch(e.request).then(async response => {
      if (response.ok && isAppHome) {
        const cache = await caches.open(CACHE);
        await cache.put("./", response.clone());
      } else if (response.ok && isPrivacy) {
        const cache = await caches.open(CACHE);
        await cache.put("./privacidad.html", response.clone());
      }
      return response;
    }).catch(() => caches.open(CACHE).then(c => c.match(isAppHome ? "./" : isPrivacy ? "./privacidad.html" : e.request))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
