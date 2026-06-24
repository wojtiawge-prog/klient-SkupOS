const CACHE = "zlommet-klient-cloud-v4";
const SHELL = ["./", "./index.html", "./cloud.js", "./app.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const url = e.request.url;
  // nigdy nie cache'uj konfiguracji, Supabase ani API
  if (url.indexOf("config.js") !== -1 || url.indexOf("supabase.co") !== -1 || url.indexOf("api.anthropic") !== -1) return;
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
