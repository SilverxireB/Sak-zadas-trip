/* Vietnam '27 — uygulama mantığı */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function telHref(n) { return "tel:" + n.replace(/[^+\d]/g, ""); }
  function mapsUrl(q) { return "https://maps.google.com/?q=" + encodeURIComponent(q); }

  var toastTimer;
  function toast(msg, ms) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, ms || 2600);
  }
  function confetti(n) {
    if (reduceMotion) return;
    var colors = ["#f2c14e", "#a7231d", "#1f6f5c", "#c73c2e", "#faf5ea"];
    for (var i = 0; i < (n || 60); i++) {
      var c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = 2.2 + Math.random() * 2 + "s";
      c.style.animationDelay = Math.random() * 0.6 + "s";
      c.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      document.body.appendChild(c);
      c.addEventListener("animationend", function () { this.remove(); });
    }
  }

  /* ---------- zaman: Vietnam (+07) ve Türkiye (+03) ---------- */
  var VN_OFFSET = 7 * 3600000, TR_OFFSET = 3 * 3600000;
  function zoned(ms, off) { return new Date(ms + off); }     // alanları UTC getter'larıyla okunur
  function vnParts(ms) {
    var d = zoned(ms, VN_OFFSET);
    return { h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds(),
             date: d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()) };
  }
  function trClock(ms) {
    var d = zoned(ms, TR_OFFSET);
    return pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes());
  }

  var START = new Date(TRIP.startISO).getTime();
  var END = new Date(TRIP.endISO).getTime();
  var LEGS = TRIP.legs.map(function (l) {
    return { key: l.key, name: l.name, sub: l.sub,
             from: new Date(l.from).getTime(), to: new Date(l.to).getTime() };
  });
  function currentLeg(ms) {
    for (var i = 0; i < LEGS.length; i++) {
      if (ms >= LEGS[i].from && ms < LEGS[i].to) return { leg: LEGS[i], i: i };
    }
    return null;
  }

  /* ---------- yapılacaklar ---------- */
  $("#todoBox").innerHTML = TRIP.todos.map(function (t) {
    return "<div class='todo'><b>⚠️ " + t.t + "</b><p>" + t.d + "</p>" +
      (t.url ? "<a href='" + t.url + "' target='_blank' rel='noopener'>" + t.cta + " →</a>" : "") +
      "</div>";
  }).join("");

  /* ---------- uçuşlar ---------- */
  function flightRow(f) {
    return "<li><span class='fl-code'>" + f.code + "</span><span class='fl-main'>" +
      "<span class='fl-route'>" + f.from + " → " + f.to + "</span>" +
      "<span class='fl-time'>" + f.dep + " → " + f.arr + "</span>" +
      (f.pnr ? "<span class='fl-note'>" + f.pnr + "</span>" : "") +
      "</span></li>";
  }
  $("#flightsOut").innerHTML = TRIP.flights.out.map(flightRow).join("");
  $("#flightsBack").innerHTML = TRIP.flights.back.map(flightRow).join("");
  $("#flightMeta").textContent = TRIP.flights.baggage + " · " + TRIP.flights.paid;

  /* ---------- konaklama ---------- */
  $("#staysBox").innerHTML = TRIP.stays.map(function (s) {
    return "<div class='stay'><h5><a href='" + s.maps + "' target='_blank' rel='noopener'>" +
      s.name + " 📍</a></h5>" +
      "<div class='when'>" + s.inOut + "</div>" +
      "<div class='line'>" + s.addr + " · " + s.area + "</div>" +
      "<div class='line'>" + s.room + "</div>" +
      "<ul>" + s.notes.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul>" +
      "<a class='btn ghost' href='" + telHref(s.phone) + "'>📞 " + s.phone + "</a>" +
      "<div class='line' style='margin-top:6px'>" + s.ref + "</div></div>";
  }).join("");

  /* ---------- cepteki künyeler ---------- */
  $("#pocketRefs").innerHTML =
    TRIP.stays.map(function (s) {
      return "<li>🏠 <strong>" + s.name + "</strong> — " + s.ref +
        " · <a href='" + telHref(s.phone) + "'>" + s.phone + "</a></li>";
    }).join("") +
    "<li>✈️ VietJet PQ uçuşu — PNR <strong>7T9WNA</strong> (VJ329, 23 Oca 06:50)</li>" +
    "<li>🛂 E-vize çıktısı + pasaportlar (6 ay geçerli)</li>";

  /* ---------- rota ---------- */
  function renderRoute() {
    var now = Date.now();
    var cur = currentLeg(now);
    var LABELS = ["22–23 Oca", "23–31 Oca", "31 Oca – 4 Şub", "4–5 Şub"];
    $("#routeList").innerHTML = LEGS.map(function (l, i) {
      var isNow = cur && cur.i === i;
      return "<li" + (isNow ? " class='now'" : "") + ">" +
        "<span class='r-name'>" + l.name + "</span>" +
        "<span class='r-sub'>" + l.sub + "</span>" +
        "<span class='r-when'>" + LABELS[i] + (isNow ? " · şu an buradayız" : "") + "</span></li>";
    }).join("");
  }
  renderRoute();

  /* ---------- hero: geri sayım / canlı panel ---------- */
  var wxNow = null, wxCityName = "", liveBuilt = false;

  function greeting(h) {
    if (h >= 5 && h < 11) return "☀️ Günaydın!";
    if (h >= 11 && h < 17) return "🌴 İyi günler!";
    if (h >= 17 && h < 22) return "🌇 İyi akşamlar!";
    return "🌙 İyi geceler!";
  }

  function renderHero() {
    var box = $("#countdown");
    var now = Date.now();

    if (now >= END) {
      box.className = "countdown msg";
      box.innerHTML = "<div class='cell'><span class='num'>Hatıralar hâlâ taze 💛</span></div>";
      return;
    }

    if (now >= START) {
      var cur = currentLeg(now) || { leg: LEGS[LEGS.length - 1], i: LEGS.length - 1 };
      var vp = vnParts(now);

      if (!liveBuilt) {
        box.className = "countdown live-wrap";
        box.innerHTML =
          "<div class='live'>" +
          "<div class='live-head' id='liveHead'></div>" +
          "<div class='live-clock' id='liveClock'></div>" +
          "<div class='live-tz' id='liveTz'></div>" +
          "<button type='button' class='live-now' id='heroNow' hidden></button>" +
          "<div class='trip-track'>" +
            "<span class='tt-stop' style='left:0'>Yol</span>" +
            "<span class='tt-stop' style='left:38%'>Phu Quoc</span>" +
            "<span class='tt-stop' style='left:78%'>Saigon</span>" +
            "<span class='tt-boat' id='ttBoat'>⛵</span></div>" +
          "<div class='return-wrap' id='returnWrap' hidden></div>" +
          "<div class='live-wx' id='heroWx' hidden></div>" +
          "<div class='live-chips'>" +
          "<button type='button' data-go='panel-phuquoc' data-scroll='nearCard'>📍 Yakınım</button>" +
          "<button type='button' data-go='panel-rota' data-scroll='ideaCard'>🤔 Ne yapsak?</button>" +
          "<button type='button' data-go='panel-doga'>🎯 Bingo</button>" +
          "<button type='button' data-go='panel-cepte' data-scroll='moneyCard'>💱 Kur</button>" +
          "</div></div>";
        liveBuilt = true;
        var h2 = $(".hero h2");
        if (h2) h2.innerHTML = "Vietnam'<span class='thin'>dayız!</span>";
        var sub = $("#heroSub");
        if (sub) sub.textContent = "Plan cebinizde — panel sizi takip ediyor.";
        $all(".live-chips [data-go]").forEach(function (b) {
          b.addEventListener("click", function () {
            var t = b.dataset.scroll && $("#" + b.dataset.scroll);
            showPanel(b.dataset.go, { noScroll: !!t });
            if (t) {
              t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
              t.classList.remove("flash"); void t.offsetWidth; t.classList.add("flash");
            }
          });
        });
        $("#heroNow").addEventListener("click", function () {
          var li = $(".tl li.now");
          showPanel("panel-rota", { noScroll: !!li });
          if (li) li.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        });
      }

      var dayNo = Math.floor((now - START) / 86400000) + 1;
      $("#liveHead").innerHTML = greeting(vp.h) + " <b>" + dayNo + ". gün · " + cur.leg.name + "</b>";
      $("#liveClock").innerHTML = pad(vp.h) + ":" + pad(vp.m) + "<span>:" + pad(vp.s) + "</span>";
      $("#liveTz").textContent = "Vietnam saati · Türkiye " + trClock(now);
      var pct = Math.max(0, Math.min(100, (now - START) / (END - START) * 100));
      $("#ttBoat").style.left = pct + "%";

      // son gün: havalimanı ve uçuş geri sayımı
      var rw = $("#returnWrap");
      if (vp.date === "2027-02-04") {
        var mk = function (label, hh, mm) {
          var target = new Date(TRIP.endISO).getTime();
          // 4 Şubat Vietnam saatiyle hh:mm
          var base = Date.UTC(2027, 1, 4, hh - 7, mm, 0);
          var diff = base - now;
          if (diff <= 0) return "<div class='rb done'><span class='rb-l'>" + label + "</span><span class='rb-v'>geçti ✓</span></div>";
          var mins = Math.floor(diff / 60000);
          var val = mins >= 60 ? Math.floor(mins / 60) + "s " + pad(mins % 60) + "dk" : mins + " dk";
          return "<div class='rb" + (mins <= 90 ? " urgent" : "") + "'><span class='rb-l'>" + label +
            "</span><span class='rb-v'>" + val + "</span></div>";
        };
        rw.innerHTML = mk("🚕 Havalimanına çık", 15, 30) + mk("✈️ Uçuş T5654", 19, 20);
        rw.hidden = false;
      } else { rw.hidden = true; }

      renderRoute();
      return;
    }

    // gezi öncesi
    box.className = "countdown";
    var d = START - now;
    var days = Math.floor(d / 86400000);
    var hrs = Math.floor((d % 86400000) / 3600000);
    var min = Math.floor((d % 3600000) / 60000);
    var sec = Math.floor((d % 60000) / 1000);
    box.innerHTML =
      "<div class='cell'><span class='num'>" + days + "</span><span class='lbl'>gün</span></div>" +
      "<div class='cell'><span class='num'>" + pad(hrs) + "</span><span class='lbl'>saat</span></div>" +
      "<div class='cell'><span class='num'>" + pad(min) + "</span><span class='lbl'>dakika</span></div>" +
      "<div class='cell'><span class='num'>" + pad(sec) + "</span><span class='lbl'>saniye</span></div>";
  }
  renderHero();
  setInterval(renderHero, 1000);

  /* ---------- sekmeler ---------- */
  var mainEl = document.querySelector("main");
  function scrollToContent() {
    var top = mainEl.getBoundingClientRect().top + window.scrollY - 56;
    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
  }
  function showPanel(id, opts) {
    $all(".panel").forEach(function (p) { p.classList.toggle("active", p.id === id); });
    $all(".tabbar button").forEach(function (b) { b.classList.toggle("active", b.dataset.panel === id); });
    if (!(opts && opts.noScroll)) scrollToContent();
    if (history.replaceState) history.replaceState(null, "", "#" + id.replace("panel-", ""));
  }
  $all(".tabbar button").forEach(function (b) {
    b.addEventListener("click", function () { showPanel(b.dataset.panel); });
  });
  var hash = location.hash.replace("#", "");
  if (hash && $("#panel-" + hash)) showPanel("panel-" + hash, { noScroll: true });
  window.addEventListener("hashchange", function () {
    var h = location.hash.replace("#", "");
    if (h && $("#panel-" + h)) showPanel("panel-" + h);
  });

  /* ---------- "şu an" bandı (Saigon günleri) ---------- */
  var SAIGON_DATES = ["2027-01-31", "2027-02-01", "2027-02-02", "2027-02-03", "2027-02-04"];
  function updateNow() {
    var now = Date.now();
    var vp = vnParts(now);
    var banner = $("#nowBanner");
    var hn = $("#heroNow");
    $all(".tl li.now").forEach(function (li) { li.classList.remove("now"); });

    var cur = currentLeg(now);
    if (!cur) { banner.hidden = true; if (hn) hn.hidden = true; return; }

    var idx = SAIGON_DATES.indexOf(vp.date);
    if (idx > -1) {
      var items = $all("#saigonPlan > li");
      if (items[idx]) {
        items[idx].classList.add("now");
        var what = items[idx].querySelector(".what").textContent;
        var next = items[idx + 1];
        banner.hidden = false;
        banner.innerHTML = "📍 Bugün: <strong>" + what + "</strong>" +
          (next ? "<span class='nb-next'>Yarın: " + next.querySelector(".what").textContent + "</span>" : "");
        if (hn) {
          hn.innerHTML = "📍 <b>" + what + "</b>" +
            (next ? "<span class='ln-next'>Yarın · " + next.querySelector(".what").textContent + " ›</span>" : "");
          hn.hidden = false;
        }
        return;
      }
    }

    banner.hidden = false;
    banner.innerHTML = "📍 Şu an: <strong>" + cur.leg.name + "</strong>" +
      "<span class='nb-next'>" + cur.leg.sub + "</span>";
    if (hn) {
      hn.innerHTML = "📍 <b>" + cur.leg.name + "</b><span class='ln-next'>" + cur.leg.sub + " ›</span>";
      hn.hidden = false;
    }
  }
  updateNow();
  setInterval(updateNow, 60000);

  /* ---------- hava durumu ---------- */
  (function weather() {
    var DAYS = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
    var MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
    var ICONS = [[0, "☀️"], [1, "🌤️"], [2, "⛅"], [3, "☁️"], [45, "🌫️"], [51, "🌦️"], [61, "🌧️"], [80, "🌧️"], [95, "⛈️"]];
    function icon(c) { var b = "☀️"; ICONS.forEach(function (p) { if (c >= p[0]) b = p[1]; }); return b; }

    var now = Date.now();
    var cur = currentLeg(now);
    var city = (cur && (cur.leg.key === "saigon" || cur.leg.key === "donus"))
      ? TRIP.weather[1] : TRIP.weather[0];
    wxCityName = city.name;
    $("#wxCity").textContent = city.name;

    var KEY = "vn26-wx-" + city.key;
    function render(data) {
      var d = data.daily;
      if (!d || !d.time) return;
      var html = "";
      for (var i = 0; i < Math.min(4, d.time.length); i++) {
        var dt = new Date(d.time[i] + "T12:00:00Z");
        html += "<div class='wx-day'><div class='d'>" + dt.getUTCDate() + " " +
          MONTHS[dt.getUTCMonth()] + "<br>" + DAYS[dt.getUTCDay()] + "</div>" +
          "<div class='i'>" + icon(d.weather_code[i]) + "</div>" +
          "<div class='tt'>" + Math.round(d.temperature_2m_max[i]) + "°</div>" +
          "<div class='tn'>gece " + Math.round(d.temperature_2m_min[i]) + "°</div></div>";
      }
      $("#wxStrip").innerHTML = html;
      $("#wxNote").textContent = "Ocak, güneyin kuru mevsimi — yağmur nadir, nem yüksek. Güneş kremi ve şapka her gün.";
      $("#weatherCard").hidden = false;
      if (data.current) {
        wxNow = data.current;
        var hw = $("#heroWx");
        if (hw) {
          hw.innerHTML = wxCityName + " <b>" + Math.round(data.current.temperature_2m) + "°</b> " +
            icon(data.current.weather_code) + " · 💧 %" + Math.round(data.current.relative_humidity_2m || 0);
          hw.hidden = false;
        }
      }
    }
    try {
      var cached = JSON.parse(localStorage.getItem(KEY) || "null");
      if (cached && Date.now() - cached.at < 6 * 3600 * 1000) render(cached.data);
    } catch (e) {}

    if (Date.now() > START - 10 * 86400000 && Date.now() < END + 86400000) {
      var url = "https://api.open-meteo.com/v1/forecast?latitude=" + city.lat + "&longitude=" + city.lon +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
        "&current=temperature_2m,weather_code,relative_humidity_2m" +
        "&timezone=Asia%2FHo_Chi_Minh&forecast_days=4";
      fetch(url).then(function (r) { return r.json(); }).then(function (data) {
        render(data);
        try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data: data })); } catch (e) {}
      }).catch(function () {});
    }
  })();

  /* ---------- konum ---------- */
  var lastPos = null, watchId = null, posAt = null;
  try { lastPos = JSON.parse(sessionStorage.getItem("vn26-pos") || "null"); } catch (e) {}

  function haversine(a1, o1, a2, o2) {
    var R = 6371, rad = Math.PI / 180;
    var dLa = (a2 - a1) * rad, dLo = (o2 - o1) * rad;
    var x = Math.sin(dLa / 2) * Math.sin(dLa / 2) +
      Math.cos(a1 * rad) * Math.cos(a2 * rad) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)));
  }
  function fmtDist(km) {
    if (km < 0.06) return "buradasın";
    return km < 1 ? Math.round(km * 1000) + " m" : km.toFixed(1).replace(".", ",") + " km";
  }
  function fmtTravel(km) {
    if (km < 0.06) return "🎯";
    if (km < 0.9) return "yürüme";
    return "~" + Math.max(2, Math.round(km / 30 * 60)) + " dk";
  }
  function nearestOf(type, skip) {
    if (!lastPos) return null;
    var list = PLACES.filter(function (p) { return !type || p.t === type; })
      .map(function (p) { return { p: p, km: haversine(lastPos.la, lastPos.lo, p.la, p.lo) }; })
      .sort(function (a, b) { return a.km - b.km; });
    return list[(skip || 0) % Math.max(1, list.length)] || null;
  }
  function onFix(p) {
    lastPos = { la: p.coords.latitude, lo: p.coords.longitude };
    posAt = new Date();
    try { sessionStorage.setItem("vn26-pos", JSON.stringify(lastPos)); } catch (e) {}
    renderNear();
    if (!$("#ideaOut").hidden) showIdea();
  }
  function startWatch() {
    if (watchId !== null) return;
    if (!navigator.geolocation) { toast("Bu tarayıcı konum paylaşmıyor.", 4000); return; }
    watchId = navigator.geolocation.watchPosition(onFix, function (err) {
      if (err && err.code === 1) {
        navigator.geolocation.clearWatch(watchId);
        watchId = null;
        $("#nearStatus").hidden = true;
        $("#nearHint").hidden = false;
        $("#nearBtn").hidden = false;
        $("#nearBtn").textContent = "📍 Konumumu kullan";
        toast("Konum izni kapalı — tarayıcı ayarlarından açabilirsiniz.", 4500);
        return;
      }
      if (!lastPos) $("#nearBtn").textContent = "Konum aranıyor…";
    }, { enableHighAccuracy: false, timeout: 25000, maximumAge: 20000 });
  }

  var nearFilter = "all";
  var ICO = { beach: "🏖️", spot: "📌", food: "🍜", park: "🎢" };
  function renderNear() {
    if (!lastPos) return;
    var rows = PLACES
      .map(function (p) { return { p: p, km: haversine(lastPos.la, lastPos.lo, p.la, p.lo) }; })
      .filter(function (x) { return nearFilter === "all" || x.p.t === nearFilter; })
      .sort(function (a, b) { return a.km - b.km; })
      .slice(0, 8);
    $("#nearList").innerHTML = rows.map(function (x, i) {
      return "<a class='near-row" + (i === 0 ? " closest" : "") + "' href='" + mapsUrl(x.p.q) +
        "' target='_blank' rel='noopener'><span class='nr-ico'>" + ICO[x.p.t] + "</span>" +
        "<span class='nr-main'><span class='nr-name'>" + x.p.n + "</span>" +
        "<span class='nr-desc'>" + x.p.d + "</span></span>" +
        "<span class='nr-dist'>" + fmtDist(x.km) + "<small>" + fmtTravel(x.km) + "</small></span></a>";
    }).join("");
    $("#nearFilters").hidden = false;
    $("#nearBtn").hidden = true;
    $("#nearHint").hidden = true;
    var st = $("#nearStatus");
    st.innerHTML = "<span class='live-dot'></span>Konum canlı izleniyor" +
      (posAt ? " · " + pad(posAt.getHours()) + ":" + pad(posAt.getMinutes()) + " güncellendi" : "");
    st.hidden = false;
  }
  $("#nearBtn").addEventListener("click", function () {
    $("#nearBtn").textContent = "Konum alınıyor…";
    startWatch();
  });
  $all("#nearFilters button").forEach(function (b) {
    b.addEventListener("click", function () {
      nearFilter = b.dataset.f;
      $all("#nearFilters button").forEach(function (x) { x.classList.toggle("active", x === b); });
      renderNear();
    });
  });
  if (lastPos) renderNear();
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: "geolocation" }).then(function (st) {
      if (st.state === "granted") startWatch();
      st.onchange = function () { if (st.state === "granted") startWatch(); };
    }).catch(function () { if (lastPos) startWatch(); });
  } else if (lastPos) { startWatch(); }

  /* ---------- "Şimdi ne yapsak?" ---------- */
  var ideaTurn = 0;
  function buildIdea() {
    var now = Date.now();
    var vp = vnParts(now);
    var h = vp.h + vp.m / 60;
    var temp = wxNow ? Math.round(wxNow.temperature_2m) : null;
    var cur = currentLeg(now);
    var inSaigon = cur && (cur.leg.key === "saigon" || cur.leg.key === "donus");

    if (vp.date === "2027-02-04" && h >= 13) {
      return { head: "Toparlanma vakti", km: null,
        place: { n: "Tan Son Nhat Havalimanı", q: "Tan Son Nhat International Airport" },
        why: "Tết tatilinin ilk günü — trafik ağır. Uçuş 19:20, en geç 15:30'da yola çıkın." };
    }

    var want, head, why;
    if (h < 8) { want = inSaigon ? "spot" : "beach"; head = "Erken saat"; why = "Sıcak basmadan dışarı çıkmak için en iyi pencere; 10'dan sonra güneş sertleşiyor."; }
    else if (h < 11) { want = inSaigon ? "spot" : "beach"; head = "Sabah turu"; why = "Hava henüz ılık. Gezilecek yerler bu saatte daha tenha."; }
    else if (h < 13.5) { want = inSaigon ? "spot" : "beach"; head = "Son serin saat"; why = "13:00'ten sonra gölge arayın; şemsiye altı ya da kapalı mekân."; }
    else if (h < 16) { want = "food"; head = "Gölgede uzun öğle"; why = (temp ? "Günün en sıcak saati (" + temp + "°). " : "") + "Uzun bir öğle + klima molası en mantıklısı."; }
    else if (h < 18) { want = inSaigon ? "park" : "beach"; head = "İkindi"; why = "Güneş eğildi, su ve açık hava yeniden keyifli."; }
    else if (h < 20) { want = inSaigon ? "spot" : "beach"; head = "Altın saat"; why = "Gün batımı için en iyi zaman — fotoğraflar bambaşka oluyor."; }
    else if (h < 22.5) { want = "food"; head = "Akşam yemeği"; why = "Sokak tezgâhları ve gece pazarı şimdi en canlı."; }
    else { want = "food"; head = "Son bir tur"; why = "Kısa bir yürüyüş + meyve ya da dondurma, sonra yatış."; }

    if (temp && temp >= 33) why = "🌡️ " + temp + "° — gölge ve bol su. " + why;

    var hit = nearestOf(want, ideaTurn);
    if (hit) return { head: head, why: why, place: hit.p, km: hit.km };
    var fb = {
      beach: { n: "Ong Lang Plajı", q: "Ong Lang Beach Phu Quoc" },
      spot: { n: "Nguyen Hue yaya caddesi", q: "Nguyen Hue Walking Street" },
      park: { n: "VinWonders Phu Quoc", q: "VinWonders Phu Quoc" },
      food: { n: "Gece Pazarı", q: "Phu Quoc Night Market Duong Dong" }
    };
    return { head: head, why: why, place: fb[want], km: null };
  }
  function showIdea() {
    var i = buildIdea();
    var out = $("#ideaOut");
    out.innerHTML = "<b>" + i.head + " → " + i.place.n + "</b>" +
      (i.km !== null ? " <span class='tag'>" + fmtDist(i.km) + " · " + fmtTravel(i.km) + "</span>" : "") +
      "<span class='io-why'>" + i.why + "</span>" +
      "<a href='" + mapsUrl(i.place.q) + "' target='_blank' rel='noopener'>📍 Yol tarifi</a>";
    out.hidden = false;
    $("#ideaBtn").textContent = "🔄 Başka bir şey öner";
  }
  $("#ideaBtn").addEventListener("click", function () {
    if (!$("#ideaOut").hidden) ideaTurn++;
    if (!lastPos) startWatch();
    showIdea();
  });

  /* ---------- para çevirici ---------- */
  (function money() {
    var RKEY = "vn26-rate";
    var tryPerVnd = null, rateAt = null, rateLive = false;
    try {
      var c = JSON.parse(localStorage.getItem(RKEY) || "null");
      if (c && c.r) { tryPerVnd = c.r; rateAt = c.at; }
    } catch (e) {}

    $("#anchorList").innerHTML = TRIP.money.anchors.map(function (a) {
      return "<li><span>" + a[0] + "</span><b>" + a[1] + "</b></li>";
    }).join("");

    function fmtTry(v) {
      return v.toLocaleString("tr-TR", { maximumFractionDigits: v < 10 ? 2 : 0 });
    }
    function fmtVnd(v) { return Math.round(v).toLocaleString("tr-TR"); }

    function note() {
      var el = $("#rateNote");
      if (!tryPerVnd) { el.textContent = "Kur alınamadı — internet gerekiyor. Aşağıdaki çıpalar yine de iş görür."; return; }
      var per = Math.round(1 / tryPerVnd);
      el.textContent = "1 ₺ ≈ " + per.toLocaleString("tr-TR") + " ₫" +
        (rateLive ? " · canlı kur" : (rateAt ? " · " + new Date(rateAt).toLocaleDateString("tr-TR") + " kuru" : ""));
    }
    function recalc(from) {
      if (!tryPerVnd) return;
      var vi = $("#vndIn"), ti = $("#tryIn");
      if (from === "vnd") {
        var v = parseFloat(vi.value);
        ti.value = isNaN(v) ? "" : fmtTry(v * tryPerVnd);
      } else {
        var t = parseFloat(String(ti.value).replace(",", "."));
        vi.value = isNaN(t) ? "" : Math.round(t / tryPerVnd);
      }
    }
    $("#vndIn").addEventListener("input", function () { recalc("vnd"); });
    $("#tryIn").addEventListener("input", function () { recalc("try"); });
    note();

    fetch("https://open.er-api.com/v6/latest/VND")
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.rates && d.rates.TRY) {
          tryPerVnd = d.rates.TRY;
          rateLive = true;
          rateAt = Date.now();
          try { localStorage.setItem(RKEY, JSON.stringify({ r: tryPerVnd, at: rateAt })); } catch (e) {}
          note();
          recalc("vnd");
        }
      }).catch(function () { note(); });
  })();

  /* ---------- Bingo ---------- */
  var BINGO = [
    { emo: "🛵", txt: "Bir ışıkta 50 scooter say" },
    { emo: "🥢", txt: "Çubukla bir öğün bitir" },
    { emo: "🐉", txt: "Üç ejderha bul" },
    { emo: "🥭", txt: "Hiç yemediğin bir meyve dene" },
    { emo: "👋", txt: "Birine 'Xin chào' de" },
    { emo: "🧺", txt: "Konik şapka (nón lá) dene" },
    { emo: "🚡", txt: "Teleferikten denizi gör" },
    { emo: "🦒", txt: "Safaride zürafa besle" },
    { emo: "🐚", txt: "Plajda deniz kabuğu topla" },
    { emo: "🐉", txt: "Su kuklası gösterisini izle" },
    { emo: "🌸", txt: "Tết süsü / çiçek fotoğrafla" },
    { emo: "💌", txt: "Postaneden kartpostal at" }
  ];
  var BKEY = "vn26-bingo", bingoState;
  try { bingoState = JSON.parse(localStorage.getItem(BKEY) || "[]"); } catch (e) { bingoState = []; }

  var grid = $("#bingoGrid");
  BINGO.forEach(function (item, i) {
    var cell = document.createElement("button");
    cell.type = "button";
    cell.className = "bingo-cell" + (bingoState.indexOf(i) > -1 ? " done" : "");
    cell.innerHTML = "<span class='emo'>" + item.emo + "</span>" + item.txt;
    cell.addEventListener("click", function () {
      var idx = bingoState.indexOf(i);
      if (idx > -1) { bingoState.splice(idx, 1); cell.classList.remove("done"); }
      else {
        bingoState.push(i);
        cell.classList.add("done");
        confetti(18);
        if (bingoState.length === BINGO.length) {
          confetti(120);
          toast("🏆 BİNGO! Doğa şampiyon — madalya dönüş uçağında!", 4200);
        } else {
          toast("Damga alındı! " + bingoState.length + "/" + BINGO.length + " ✔");
        }
      }
      localStorage.setItem(BKEY, JSON.stringify(bingoState));
      renderBingoStatus();
    });
    grid.appendChild(cell);
  });
  function renderBingoStatus() {
    $("#bingoStatus").textContent = bingoState.length === BINGO.length
      ? "🏆 HEPSİ TAMAM — ŞAMPİYON!"
      : bingoState.length + " / " + BINGO.length + " görev tamamlandı";
  }
  renderBingoStatus();
  $("#bingoReset").addEventListener("click", function () {
    bingoState = [];
    localStorage.setItem(BKEY, "[]");
    $all(".bingo-cell").forEach(function (c) { c.classList.remove("done"); });
    renderBingoStatus();
    toast("Bingo sıfırlandı.");
  });

  /* ---------- bavul listesi ---------- */
  var CHECKS = [
    "Pasaportlar (6 ay geçerli, 2 boş sayfa)",
    "E-vize onayı — çıktı + telefonda PDF",
    "Uçuş biletleri + VietJet PNR 7T9WNA",
    "Otel onayları (Cavella 6209484640 · OlaStay 5852558795)",
    "Seyahat sağlık sigortası",
    "eSIM alındı / kuruldu",
    "Grab uygulaması kuruldu, hesap açıldı",
    "Nakit ₫ planı: OlaStay 7.005.566 ₫ + Cavella 2.000.000 ₫ depozito",
    "Kredi kartı yurt dışı kullanıma açık, banka bilgilendirildi",
    "Evrensel priz adaptörü (Vietnam'da A/C/F fişler)",
    "Güneş kremi 50+ · şapka · rashguard",
    "Sivrisinek kovucu + ısırık kremi",
    "Deniz ayakkabısı (iskele ve çakıl için)",
    "İlk yardım: ateş düşürücü, ishal ilacı, termometre",
    "Uçuş için: tablet, kulaklık, boyama, atıştırmalık",
    "Powerbank + şarj kabloları",
    "Islak mendil + el dezenfektanı",
    "Yağmurluk / ince kaban (Aşkabat aktarması soğuk olabilir)"
  ];
  var CKEY = "vn26-check", checkState;
  try { checkState = JSON.parse(localStorage.getItem(CKEY) || "[]"); } catch (e) { checkState = []; }

  var list = $("#checklist");
  CHECKS.forEach(function (txt, i) {
    var label = document.createElement("label");
    label.className = "check" + (checkState.indexOf(i) > -1 ? " done" : "");
    var box = document.createElement("input");
    box.type = "checkbox";
    box.checked = checkState.indexOf(i) > -1;
    var span = document.createElement("span");
    span.textContent = txt;
    label.appendChild(box); label.appendChild(span);
    box.addEventListener("change", function () {
      var idx = checkState.indexOf(i);
      if (box.checked && idx === -1) checkState.push(i);
      if (!box.checked && idx > -1) checkState.splice(idx, 1);
      label.classList.toggle("done", box.checked);
      localStorage.setItem(CKEY, JSON.stringify(checkState));
      if (checkState.length === CHECKS.length) { confetti(80); toast("🧳 Bavullar tamam — Vietnam sizi bekliyor!"); }
    });
    list.appendChild(label);
  });
  $("#checkReset").addEventListener("click", function () {
    checkState = [];
    localStorage.setItem(CKEY, "[]");
    $all("#checklist input").forEach(function (b) { b.checked = false; });
    $all("#checklist .check").forEach(function (c) { c.classList.remove("done"); });
    toast("Liste sıfırlandı.");
  });

  /* ---------- gizli sürpriz ---------- */
  var taps = 0, tapTimer;
  $("#logoStar").addEventListener("click", function () {
    taps++;
    clearTimeout(tapTimer);
    tapTimer = setTimeout(function () { taps = 0; }, 1600);
    if (taps >= 5) {
      taps = 0;
      confetti(120);
      toast("🤫 Gizli yıldızı buldun! Chúc mừng — ilk bánh mì senden 😄", 4200);
    }
  });

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("/sw.js").catch(function () {});
  }
})();
