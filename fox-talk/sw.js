/* Fox Talk service worker */
var CACHE = 'foxtalk-v11';
var SHELL = [
  './',
  './index.html',
  './assets/styles.css?v=1205k',
  './assets/content.js?v=1205k',
  './assets/scenes.js?v=1205k',
  './assets/art.js?v=1205k',
  './assets/exam.css?v=1205k',
  './assets/exam-opic.js?v=1205k',
  './assets/exam-sjpt.js?v=1205k',
  './assets/app.js?v=1205k',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL).catch(function () {}); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return; // Gemini 등 외부 요청은 건드리지 않음
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    if (hit) {
      fetch(req).then(function (res) { caches.open(CACHE).then(function (c) { c.put(req, res); }); }).catch(function () {});
      return hit;
    }
    return fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    });
  }));
});
