/* Cooketmoi : garde l'appli et les recettes sur le téléphone pour qu'elles marchent sans internet.
   Changer VERSION à chaque mise à jour des fichiers. */
var VERSION = "cooketmoi-v1-2026-12-08";
var FICHIERS = ["./", "index.html", "app.css", "app.js", "controles.js", "recettes.json",
  "manifest.webmanifest", "icone.svg", "icone-192.png", "icone-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FICHIERS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (cles) {
    return Promise.all(cles.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Réseau d'abord (pour recevoir les mises à jour), sinon la copie gardée sur le téléphone.
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (rep) {
    var copie = rep.clone();
    caches.open(VERSION).then(function (c) { c.put(e.request, copie); });
    return rep;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match("index.html"); });
  }));
});
