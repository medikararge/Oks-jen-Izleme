// Uygulama olarak yüklenebilmesi için gerekli küçük servis çalışanı. Hiçbir şeyi önbelleğe almaz.
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
