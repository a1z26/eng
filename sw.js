// Сначала сеть, при её отсутствии — сохранённая копия.
const CACHE = "eng-v1";
const FILES = ["./", "index.html", "style.css", "core.js", "app.js", "data/lessons.js", "data/words.js", "data/talks.js", "icon.svg", "manifest.json"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
