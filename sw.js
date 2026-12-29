/* Seyahatler — çevrimdışı destek (tüm geziler için tek servis çalışanı).
   HTML/CSS/JS: önce ağ (güncellik), düşerse önbellek.
   Diğer her şey: önce önbellek. Yurt dışında internet olmasa da açılır. */

var CACHE = "seyahat-v4";
var SHELL = [
  "/",
  "/index.html",
  "/hub.css",
  "/hub.js",
  "/manifest.webmanifest",
  "/icon-192-v2.png",
  "/icon-512-v2.png",
  "/icon-mask-512-v2.png",
  "/sakiz/",
  "/sakiz/index.html",
  "/sakiz/styles.css",
  "/sakiz/app.js",
  "/sakiz/data.js",
  "/vietnam/",
  "/vietnam/index.html",
  "/vietnam/styles.css",
  "/vietnam/app.js",
  "/vietnam/data.js",
  "/vietnam/palms.svg",
  "/vietnam/boat.svg",
  "/vietnam/manifest.webmanifest",
  "/vietnam/icon-192.png",
  "/vietnam/icon-512.png",
  "/vietnam/icon-mask-512.png",
  "/vietnam/belgeler.js",
  "/vietnam/belgeler/vize-doga-0.bin",
  "/vietnam/belgeler/vize-doga-1.bin",
  "/vietnam/belgeler/vize-dogan-0.bin",
  "/vietnam/belgeler/vize-dogan-1.bin",
  "/vietnam/belgeler/vize-gizem-0.bin",
  "/vietnam/belgeler/vize-gizem-1.bin"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // Tek bir dosya eksik olsa bile kurulum devam etsin
      return Promise.all(SHELL.map(function (u) {
        return c.add(u).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);

  // Sunucu fonksiyonları (Sor) hiç önbelleğe girmesin
  if (url.origin === location.origin && url.pathname.indexOf("/api/") === 0) return;

  // Sayfalar: önce ağ, çevrimdışıysa önbellekteki kopya
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () {
        return caches.match(e.request).then(function (hit) {
          return hit || caches.match("/index.html");
        });
      })
    );
    return;
  }

  // Hava durumu: önce ağ, düşerse son cevap
  if (url.hostname.indexOf("open-meteo.com") > -1) {
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () { return caches.match(e.request); })
    );
    return;
  }

  // Kendi CSS/JS dosyalarımız: önce ağ
  if (url.origin === location.origin && /\.(css|js)$/.test(url.pathname)) {
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () { return caches.match(e.request); })
    );
    return;
  }

  // Geri kalan (yazı tipleri, ikonlar): önce önbellek
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        if (res.ok && (url.origin === location.origin ||
            url.hostname.indexOf("gstatic") > -1 || url.hostname.indexOf("googleapis") > -1)) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return undefined; });
    })
  );
});
