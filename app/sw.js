// Service worker de Cooketmoi : marche hors ligne, prend la dernière version dès qu'il y a du réseau.
// Même fonctionnement que les autres applis (Céline, Payement…) : la version vient de app.js (APPV).
const VERSION = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = 'cooketmoi-' + VERSION;
const FILES = ['./', './index.html', './app.css', './app.js', './controles.js', './references.js', './convertir.js', './courses.js', './decoupe.js', './recettes.json',
  './manifest.webmanifest', './icone.svg', './icone-192.png', './icone-512.png', './polices/fraunces.woff2', './polices/inter.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('cooketmoi-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => {
    if (r.ok && !new URL(req.url).search) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r =>
    r || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
