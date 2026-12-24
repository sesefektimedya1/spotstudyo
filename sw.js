/* Spot Stüdyo: servis çalışanı. Sayfaları (HTML) her zaman sunucudan taze getirir, eski sayfa saklamaz.
   Telefona "uygulama gibi kurulabilmesi" için de gereklidir. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r.url, { cache: 'no-store', credentials: 'same-origin', redirect: 'follow' }).catch(function () { return fetch(r); }));
  }
});
