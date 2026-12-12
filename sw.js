// Minimal service worker so phones treat Clavis as an installable app.
// It does not cache anything, so users always get the latest version.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
