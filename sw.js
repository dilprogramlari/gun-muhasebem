/* Gün Muhasebem: uygulamayı telefona kurulabilir ve internetsiz çalışır yapar.
   Her yayından önce SURUM'u artırın (v2, v3…); telefonlar yeni sürümü buradan anlar.
   Yalnızca kendi 'gunmuhasebem-' önbelleklerine dokunur (aynı adresteki diğer programlarınkine değil). */
var SURUM = 'gunmuhasebem-v1';
var DOSYALAR = ['./', 'index.html', 'manifest.json', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png', 'ikon-maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(SURUM).then(function (c) {
    return c.addAll(DOSYALAR.map(function (d) { return new Request(d, { cache: 'reload' }); }));
  }));
});
self.addEventListener('message', function (e) { if (e.data === 'hemen-guncelle') self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (x) { return x.indexOf('gunmuhasebem-') === 0 && x !== SURUM; })
      .map(function (x) { return caches.delete(x); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (r) {
    return r || fetch(e.request).catch(function () { return caches.match('index.html'); });
  }));
});
