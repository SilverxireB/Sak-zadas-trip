/* Seyahatler — giriş sayfası mantığı.
   Tek yer: seyahat listesi. Yeni gezi eklerken buraya bir satır yeter. */
(function () {
  "use strict";

  var TRIPS = [
    {
      key: "vietnam",
      name: "Vietnam",
      where: "Phu Quoc · Saigon",
      start: "2027-01-22T07:20:00+03:00",
      end: "2027-02-05T05:45:00+03:00",
      url: "/vietnam/"
    },
    {
      key: "sakiz",
      name: "Sakız Adası",
      where: "Karfas · Pyrgi",
      start: "2026-07-26T05:30:00+03:00",
      end: "2026-07-28T23:00:00+03:00",
      url: "/sakiz/"
    }
  ];

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  /* Açılışta doğrudan en yakın seyahate gir.
     Geri tuşu (/?tumu=1) ya da hiç yaklaşan gezi yoksa liste gösterilir.
     location.replace kullanıyoruz ki tarayıcının geri tuşu döngüye girmesin. */
  function maybeJump() {
    if (/[?&]tumu=/.test(location.search)) return false;
    var up = soonest(Date.now());
    if (!up) return false;
    location.replace(up.t.url);
    return true;
  }

  function soonest(now) {
    return TRIPS
      .map(function (t) {
        return { t: t, s: new Date(t.start).getTime(), e: new Date(t.end).getTime() };
      })
      .filter(function (x) { return x.e > now; })
      .sort(function (a, b) { return a.s - b.s; })[0];
  }

  function render() {
    var now = Date.now();
    var upcoming = soonest(now);

    var nu = document.getElementById("nextUp");
    var vnState = document.getElementById("vnState");

    if (!upcoming) {
      nu.hidden = true;
      return;
    }

    var live = now >= upcoming.s;
    document.getElementById("nuDest").textContent =
      upcoming.t.name + " · " + upcoming.t.where;

    if (live) {
      var dayNo = Math.floor((now - upcoming.s) / 86400000) + 1;
      document.getElementById("nuCount").textContent = "🎉 Başladı — " + dayNo + ". gün";
      if (vnState && upcoming.t.key === "vietnam") vnState.textContent = "Şu an oradayız";
    } else {
      var d = upcoming.s - now;
      var days = Math.floor(d / 86400000);
      var hrs = Math.floor((d % 86400000) / 3600000);
      var min = Math.floor((d % 3600000) / 60000);
      var sec = Math.floor((d % 60000) / 1000);
      document.getElementById("nuCount").textContent =
        days + " gün " + pad(hrs) + ":" + pad(min) + ":" + pad(sec);

      // kart üstüne gün rozeti
      var card = document.querySelector(".trip." + upcoming.t.key);
      if (card && !card.querySelector(".t-count")) {
        var b = document.createElement("span");
        b.className = "t-count";
        b.textContent = days + " gün kaldı";
        card.insertBefore(b, card.querySelector(".t-go"));
      } else if (card) {
        card.querySelector(".t-count").textContent = days + " gün kaldı";
      }
    }
    nu.hidden = false;
  }

  if (maybeJump()) return;

  function start() {
    render();
    setInterval(render, 1000);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else { start(); }

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("/sw.js").catch(function () {});
  }
})();
