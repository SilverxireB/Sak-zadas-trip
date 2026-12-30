/* Vietnam '27 — uygulama */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
  var tel = function (n) { return "tel:" + n.replace(/[^+\d]/g, ""); };
  var maps = function (q) { return "https://maps.google.com/?q=" + encodeURIComponent(q); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  var DAYSTR = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

  var tTimer;
  function toast(m, ms) {
    var el = $("#toast");
    el.textContent = m; el.classList.add("show");
    clearTimeout(tTimer);
    tTimer = setTimeout(function () { el.classList.remove("show"); }, ms || 2600);
  }

  /* ---- zaman: Vietnam +07, Türkiye +03 ---- */
  var VN = 7 * 36e5, TR = 3 * 36e5;
  function vn(ms) {
    var d = new Date(ms + VN);
    return { h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds(),
      dow: d.getUTCDay(), dd: d.getUTCDate(), mo: d.getUTCMonth(),
      iso: d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()) };
  }
  function trClock(ms) { var d = new Date(ms + TR); return pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes()); }
  // Uçuş saatleri her zaman o havalimanının YEREL saati —
  // ISO metni zaten doğru ofseti taşıdığı için doğrudan okuyoruz.
  function hhmm(iso) { return iso.slice(11, 16); }
  function dmy(iso) { var p = iso.slice(0, 10).split("-"); return (+p[2]) + " " + MONTHS[+p[1] - 1]; }
  function dur(ms) {
    var m = Math.max(0, Math.floor(ms / 6e4));
    if (m < 60) return m + " dk";
    var h = Math.floor(m / 60), d = Math.floor(h / 24);
    if (d >= 1) return d + " gün " + (h % 24) + " sa";
    return h + " sa " + pad(m % 60) + " dk";
  }

  var START = +new Date(TRIP.startISO), END = +new Date(TRIP.endISO);
  var LEGS = TRIP.legs.map(function (l) {
    return { key: l.key, name: l.name, sub: l.sub, mood: l.mood, from: +new Date(l.from), to: +new Date(l.to) };
  });
  function legAt(ms) {
    for (var i = 0; i < LEGS.length; i++) if (ms >= LEGS[i].from && ms < LEGS[i].to) return { l: LEGS[i], i: i };
    return null;
  }

  /* zaman çizgisindeki olaylar — "sırada ne var" */
  var EVENTS = [];
  TRIP.segments.forEach(function (s) {
    if (s.layover || s.missing) return;
    EVENTS.push({ at: +new Date(s.dep), label: s.code + " · " + s.from + " → " + s.to, icon: "✈️" });
  });
  TRIP.stays.forEach(function (s) {
    EVENTS.push({ at: +new Date(s.inISO), label: s.name + " girişi", icon: "🏨" });
    EVENTS.push({ at: +new Date(s.outISO), label: s.name + " çıkışı", icon: "🧳" });
  });
  EVENTS.push({ at: +new Date("2027-02-04T15:30:00+07:00"), label: "Havalimanına çıkış (Tết trafiği)", icon: "🚕" });
  EVENTS.sort(function (a, b) { return a.at - b.at; });
  function nextEvent(now) {
    for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].at > now) return EVENTS[i];
    return null;
  }

  /* ============================================================
     HERO
     ============================================================ */
  var hero = $("#hero"), slot = $("#heroSlot"), built = "";

  function renderHero() {
    var now = Date.now();
    var cur = legAt(now);
    var mood = cur ? cur.l.mood : (now >= END ? "island" : "island");
    if (!hero.classList.contains(mood)) {
      hero.className = "hero " + mood;
    }

    if (now >= END) {
      if (built !== "done") {
        built = "done";
        $("#heroTitle").innerHTML = "Vietnam'<em>daydık</em>";
        $("#heroEyebrow").textContent = TRIP.dates;
        slot.innerHTML = "<div class='today'><h3>Hatıralar hâlâ taze</h3><p>14 gün, iki ada iki şehir, bir sürü phở.</p></div>";
      }
      return;
    }

    if (now < START) {
      if (built !== "pre") { built = "pre"; $("#heroTitle").innerHTML = "Vietnam'a<br><em>gidiyoruz</em>"; }
      var d = START - now;
      slot.innerHTML = "<div class='cd'>" +
        "<div><b>" + Math.floor(d / 864e5) + "</b><span>gün</span></div>" +
        "<div><b>" + pad(Math.floor(d % 864e5 / 36e5)) + "</b><span>saat</span></div>" +
        "<div><b>" + pad(Math.floor(d % 36e5 / 6e4)) + "</b><span>dakika</span></div>" +
        "<div><b>" + pad(Math.floor(d % 6e4 / 1e3)) + "</b><span>saniye</span></div></div>";
      return;
    }

    // gezi sürüyor
    if (built !== "live") {
      built = "live";
      $("#heroTitle").innerHTML = "Vietnam'<em>dayız</em>";
    }
    var v = vn(now);
    // Gün numarası takvim gününe göre — Plan sekmesindeki kartlarla birebir aynı
    var di = dayIndex(v.iso);
    var totalDays = DAYS.length;
    var dayNo = di > -1 ? di + 1 : Math.min(totalDays, Math.floor((now - START) / 864e5) + 1);
    $("#heroEyebrow").textContent = v.dd + " " + MONTHS[v.mo] + " " + DAYSTR[v.dow] + " · " + dayNo + " / " + totalDays;

    var today = DAYS.filter(function (x) { return x.d === v.iso; })[0];
    var title = today ? today.e + " " + today.t : (cur ? cur.l.name : "Vietnam");
    var sub = cur ? cur.l.sub : "";
    if (today && today.b[0]) {
      var txt = today.b[0][1].replace(/<[^>]+>/g, "");
      if (txt.length > 96) txt = txt.slice(0, 95).replace(/\s+\S*$/, "") + "…";
      sub = today.b[0][0] + ": " + txt;
    }

    var bars = "";
    for (var i = 0; i < totalDays; i++) bars += "<i class='" + (i < dayNo ? "on" : "") + "'></i>";

    var ne = nextEvent(now);
    var nextHtml = ne ? "<div class='t-next'><b>" + dur(ne.at - now) + "</b><span>" + ne.icon + " " + ne.label + "</span></div>" : "";

    slot.innerHTML = "<div class='today'>" +
      "<div class='t-top'><div><div class='t-day'>" + (cur ? cur.l.name : "") + "</div>" +
      "<div class='t-clock'>" + pad(v.h) + ":" + pad(v.m) + "</div></div>" +
      "<div class='t-tz'>Vietnam<br>TR " + trClock(now) + "</div></div>" +
      "<h3>" + title + "</h3><p>" + sub + "</p>" +
      "<div class='t-bar'>" + bars + "</div>" + nextHtml + "</div>";
  }
  renderHero();
  setInterval(renderHero, 1000);

  /* ============================================================
     PLAN
     ============================================================ */
  var LEG_WHEN = ["22–23 Oca", "23–31 Oca", "31 Oca – 4 Şub", "4–5 Şub"];
  function renderRoute() {
    var now = Date.now();
    $("#routeList").innerHTML = LEGS.map(function (l, i) {
      var cls = now >= l.to ? "past" : (now >= l.from ? "now" : "");
      return "<li class='" + cls + "'><span class='rn'>" + l.name + "</span>" +
        "<span class='rs'>" + l.sub + "</span>" +
        "<span class='rw'>" + LEG_WHEN[i] + (cls === "now" ? " · şu an buradayız" : "") + "</span></li>";
    }).join("");
  }
  renderRoute();
  setInterval(renderRoute, 6e4);

  function segHtml(s) {
    var cls = "seg" + (s.layover ? " lay" : "") + (s.tight ? " warn" : "") + (s.missing ? " miss" : "");
    var right = s.layover
      ? "<div class='rt'>" + (s.tight ? "Aktarma — dar!" : "Aktarma") + "</div><div class='tm'>" + dur(+new Date(s.arr) - +new Date(s.dep)) + " bekleme</div>"
      : "<div class='rt'><span class='code'>" + s.code + "</span>" + s.from + " → " + s.to + "</div>" +
        "<div class='tm'>" + dmy(s.dep) + " " + hhmm(s.dep) + " → " + hhmm(s.arr) + " · " + s.line + "</div>";
    return "<div class='" + cls + "'><div class='rail'></div><div class='body'>" + right +
      (s.note ? "<div class='nt'>" + s.note + "</div>" : "") + "</div></div>";
  }
  $("#segOut").innerHTML = TRIP.segments.filter(function (s) { return s.dir === "out"; }).map(segHtml).join("");
  $("#segBack").innerHTML = TRIP.segments.filter(function (s) { return s.dir === "back"; }).map(segHtml).join("");
  $("#flightNote").textContent = TRIP.flightNote;

  $("#staysBox").innerHTML = TRIP.stays.map(function (s) {
    return "<div class='card stay'><h4><a href='" + s.maps + "' target='_blank' rel='noopener'>" + s.name + " 📍</a></h4>" +
      "<div class='when'>" + s.inOut + "</div>" +
      "<div class='ln'>" + s.area + " · " + s.room + "</div>" +
      "<ul>" + s.notes.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul>" +
      "<div class='ln' style='margin-top:8px'>" + s.ref + "</div>" +
      "<a class='btn ghost' href='" + tel(s.phone) + "'>📞 " + s.phone + "</a></div>";
  }).join("");

  /* ---- alınacak biletler ---- */
  $("#ticketList").innerHTML = TICKETS.map(function (k) {
    return "<article class='card tk" + (k.hot ? " hot" : "") + "'>" +
      "<div class='tk-top'><span class='tk-e'>" + k.e + "</span>" +
      "<h4>" + k.t + "</h4>" +
      (k.badge ? "<span class='tk-b" + (k.good ? " ok" : "") + "'>" + k.badge + "</span>" : "") + "</div>" +
      (k.lede ? "<p class='tk-lede'>" + k.lede + "</p>" : "") +
      "<dl class='tk-rows'>" + k.rows.map(function (r) {
        return "<dt>" + r[0] + "</dt><dd>" + r[1] + "</dd>";
      }).join("") + "</dl>" +
      (k.best ? "<p class='tk-best'>✅ " + k.best + "</p>" : "") +
      (k.why ? "<p class='tk-why'>" + k.why + "</p>" : "") +
      "<ul class='tk-notes'>" + k.notes.map(function (n) {
        return "<li>" + n + "</li>";
      }).join("") + "</ul>" +
      (k.cta ? "<a class='btn' href='" + k.cta.u + "' target='_blank' rel='noopener'>" +
        k.cta.l + " →</a>" : "") + "</article>";
  }).join("");

  $("#spareList").innerHTML = SPARE.map(function (x) {
    return "<li><span class='e'>" + x.e + "</span><div><b>" + x.t + "</b><p>" + x.d + "</p></div></li>";
  }).join("");

  /* ---- 14 günlük plan ---- */
  function todayIso() { return vn(Date.now()).iso; }
  function dayIndex(iso) {
    for (var i = 0; i < DAYS.length; i++) if (DAYS[i].d === iso) return i;
    return -1;
  }
  function blocksHtml(day) {
    return "<ol class='slots'>" + day.b.map(function (p) {
      return "<li><span class='sl'>" + p[0] + "</span><p>" + p[1] + "</p></li>";
    }).join("") + "</ol>" +
      (day.tip ? "<p class='tipline'>💡 " + day.tip + "</p>" : "") +
      (day.swap ? "<p class='swapline'><b>Alternatif:</b> " + day.swap + "</p>" : "");
  }
  function renderDays() {
    var iso = todayIso();
    $("#dayList").innerHTML = DAYS.map(function (x, i) {
      var now = x.d === iso, past = x.d < iso;
      return "<article class='card day" + (now ? " now" : "") + (past ? " past" : "") +
        (x.hot ? " hot" : "") + "' id='gun-" + x.d + "'>" +
        "<div class='day-top'><span class='day-no'>" + (i + 1) + ". GÜN</span>" +
        "<span class='day-dt'>" + dmy(x.d + "T12:00:00+07:00") + " " + DAYSTR[new Date(x.d + "T12:00:00Z").getUTCDay()] + "</span></div>" +
        "<h4><span class='day-e'>" + x.e + "</span>" + x.t + "</h4>" +
        blocksHtml(x) + "</article>";
    }).join("");
  }
  renderDays();

  /* Bugün sekmesindeki "bugünün planı" kartı */
  function renderTodayPlan() {
    var iso = todayIso(), i = dayIndex(iso), box = $("#todayPlan");
    var day = i > -1 ? DAYS[i] : null, head;
    if (day) {
      head = "<span class='kicker'>Bugünün planı · " + (i + 1) + ". gün</span>";
    } else if (Date.now() < START) {
      day = DAYS[0];
      head = "<span class='kicker'>İlk gün · " + dmy(day.d + "T12:00:00+07:00") + "</span>";
    } else { box.innerHTML = ""; return; }
    box.innerHTML = "<article class='card day today-plan" + (day.hot ? " hot" : "") + "'>" +
      "<div class='day-top'>" + head + "</div>" +
      "<h4><span class='day-e'>" + day.e + "</span>" + day.t + "</h4>" +
      blocksHtml(day) +
      "<button class='btn ghost' type='button' id='allDays'>Tüm günleri gör</button></article>";
    var b = $("#allDays");
    if (b) b.addEventListener("click", function () { show("panel-plan"); });
  }

  /* ---- uyarılar (tamamlananı hatırla) ---- */
  var DKEY = "vn-todo-done", doneT;
  try { doneT = JSON.parse(localStorage.getItem(DKEY) || "[]"); } catch (e) { doneT = []; }
  function renderTodos() {
    $("#todoBox").innerHTML = TRIP.todos.map(function (t) {
      var on = doneT.indexOf(t.id) > -1;
      return "<div class='todo" + (on ? " done" : "") + "' data-id='" + t.id + "'>" +
        "<b>" + (on ? "✓ " : "⚠️ ") + t.t + "</b><p>" + t.d + "</p>" +
        (t.url && !on ? "<a href='" + t.url + "' target='_blank' rel='noopener'>" + t.cta + " →</a>" : "") +
        "<a href='#' class='mark' style='background:transparent;color:#8a6a5c;text-decoration:underline'>" +
        (on ? "geri al" : "halloldu") + "</a></div>";
    }).join("");
    $$("#todoBox .mark").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var id = a.closest(".todo").dataset.id;
        var i = doneT.indexOf(id);
        if (i > -1) doneT.splice(i, 1); else doneT.push(id);
        localStorage.setItem(DKEY, JSON.stringify(doneT));
        renderTodos();
      });
    });
  }
  renderTodos();
  renderTodayPlan();

  /* ---- uygulamalar ----
     Android'de önce uygulamanın kendi şeması denenir; açılmazsa Play Store
     kartına ya da siteye düşer. https adresiyle denemek işe yaramıyor:
     uygulamalar tanıtım sayfalarını sahiplenmediği için hep yedeğe düşüyordu. */
  var IS_ANDROID = /Android/i.test(navigator.userAgent);
  var PLAY = "https://play.google.com/store/apps/details?id=";

  function appLink(a) {
    if (!IS_ANDROID) return a.u;
    if (a.uri) return a.uri;                       // geo: gibi standart şemalar
    if (!a.pkg) return a.u;
    // Uygulama açılmazsa nereye düşsün: Play Store kartı ("Aç" tuşu) ya da site
    var fb = a.store ? PLAY + a.pkg : a.u;
    var scheme = "https", rest = a.u.replace(/^https?:\/\//, "");
    if (a.scheme) {
      var m = a.scheme.match(/^([a-z0-9+.\-]+):\/\/(.*)$/i);
      if (m) { scheme = m[1]; rest = m[2]; }
    }
    return "intent://" + rest + "#Intent;scheme=" + scheme + ";package=" + a.pkg +
      ";S.browser_fallback_url=" + encodeURIComponent(fb) + ";end";
  }

  function appHtml(a) {
    var href = appLink(a);
    // intent:// ve geo: yeni sekmede açılırsa Chrome "kullanıcı dokunuşu yok"
    // sayıp uygulamayı açmadan yedeğe düşüyor — bunlar aynı sekmede gitmeli.
    var ext = /^https?:/.test(href);
    return "<a class='app' href='" + href + "'" +
      (ext ? " target='_blank' rel='noopener'" : "") + ">" +
      "<span class='ic' style='background:" + a.c + "'>" + a.e + "</span>" +
      "<span><b>" + a.n + "</b><span class='d'>" + a.d + "</span></span></a>";
  }
  $("#appsFull").innerHTML = TRIP.apps.map(appHtml).join("");

  // En üstteki şerit: yandan kayan yuvarlak simgeler, hepsi tek dokunuş
  $("#quickBar").innerHTML = TRIP.apps.map(function (a) {
    var href = appLink(a), ext = /^https?:/.test(href);
    return "<a class='q' href='" + href + "'" + (ext ? " target='_blank' rel='noopener'" : "") + ">" +
      "<span class='q-ic' style='background:" + a.c + "'>" + a.e + "</span>" +
      "<span class='q-n'>" + a.n + "</span></a>";
  }).join("");

  /* ---- belgeler (şifreli kasa) ----
     Site herkese açık; vizede pasaport no, doğum tarihi ve fotoğraf var.
     Bu yüzden dosyalar sunucuda AES-GCM ile şifreli duruyor ve ancak
     telefonda, parolayla çözülüyor. Çözülen anahtar cihazda saklanıyor
     ki her açılışta parola sorulmasın ve çevrimdışı da çalışsın. */
  (function docs() {
    var box = $("#docsCard");
    if (!box) return;
    var ok = typeof DOCS !== "undefined" && DOCS.items && DOCS.items.length;
    if (!ok) { box.innerHTML = "<p class='meta'>Henüz belge eklenmedi.</p>"; return; }
    if (!window.crypto || !crypto.subtle) {
      box.innerHTML = "<p class='meta'>Bu tarayıcı şifreli belgeleri açamıyor.</p>"; return;
    }

    var KKEY = "vn-doc-key", key = null, urls = {};

    function b64d(s) {
      var b = atob(s), u = new Uint8Array(b.length);
      for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      return u;
    }
    function b64e(buf) {
      var u = new Uint8Array(buf), s = "";
      for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]);
      return btoa(s);
    }
    function impRaw(bits) {
      return crypto.subtle.importKey("raw", bits, { name: "AES-GCM" }, true, ["decrypt"]);
    }
    function derive(pass) {
      return crypto.subtle
        .importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveBits"])
        .then(function (base) {
          return crypto.subtle.deriveBits({
            name: "PBKDF2", salt: b64d(DOCS.kdf.salt),
            iterations: DOCS.kdf.iters, hash: "SHA-256"
          }, base, 256);
        })
        .then(impRaw);
    }
    function unseal(k, iv, data) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(iv) }, k, data);
    }
    function verify(k) {
      return unseal(k, DOCS.check.iv, b64d(DOCS.check.data)).then(function () { return k; });
    }

    function lockView(msg) {
      box.innerHTML =
        "<p class='lock-ln'>🔒 Belgeler şifreli. Parolayı bir kez girin, bu telefon hatırlar.</p>" +
        "<form class='lock-form' id='docForm'>" +
        "<input id='docPass' type='password' inputmode='text' autocomplete='off' placeholder='Parola'>" +
        "<button type='submit'>Aç</button></form>" +
        (msg ? "<p class='lock-err'>" + msg + "</p>" : "");
      $("#docForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var v = $("#docPass").value.trim();
        if (!v) return;
        var btn = $("#docForm button"); btn.disabled = true; btn.textContent = "…";
        derive(v).then(verify).then(function (k) {
          key = k;
          return crypto.subtle.exportKey("raw", k).then(function (raw) {
            try { localStorage.setItem(KKEY, b64e(raw)); } catch (err) {}
            listView();
          });
        }).catch(function () { lockView("Parola tutmadı."); });
      });
    }

    function listView() {
      var groups = {}, order = [];
      DOCS.items.forEach(function (it) {
        if (!groups[it.g]) { groups[it.g] = []; order.push(it.g); }
        groups[it.g].push(it);
      });
      box.innerHTML = order.map(function (g) {
        return "<div class='doc-g'>" + g + "</div><ul class='doc-list'>" +
          groups[g].map(function (it) {
            return "<li data-id='" + it.id + "'><span class='doc-e'>📄</span>" +
              "<div><b>" + it.t + "</b>" + (it.note ? "<p>" + it.note + "</p>" : "") + "</div>" +
              "<span class='doc-go'>Aç</span></li>";
          }).join("") + "</ul>";
      }).join("") +
        "<button type='button' class='btn ghost' id='docLock'>Kilitle</button>";

      $$("#docsCard .doc-list li").forEach(function (li) {
        li.addEventListener("click", function () { openDoc(li.dataset.id, li); });
      });
      $("#docLock").addEventListener("click", function () {
        try { localStorage.removeItem(KKEY); } catch (e) {}
        Object.keys(urls).forEach(function (k) { URL.revokeObjectURL(urls[k]); });
        urls = {}; key = null; lockView("");
      });
    }

    function partUrl(it, i) {
      var tag = it.id + "-" + i;
      if (urls[tag]) return Promise.resolve(urls[tag]);
      var p = it.parts[i];
      return fetch(p.f).then(function (r) {
        if (!r.ok) throw new Error("yok");
        return r.arrayBuffer();
      }).then(function (buf) {
        return unseal(key, p.iv, buf);
      }).then(function (plain) {
        urls[tag] = URL.createObjectURL(new Blob([plain], { type: p.k }));
        return urls[tag];
      });
    }

    function openDoc(id, li) {
      var it = DOCS.items.filter(function (x) { return x.id === id; })[0];
      if (!it) return;
      var go = li.querySelector(".doc-go"); go.textContent = "…";
      partUrl(it, 0).then(function (url) {
        go.textContent = "Aç";
        var extra = it.parts.slice(1).map(function (p, i) {
          return "<button type='button' class='btn ghost doc-alt' data-i='" + (i + 1) + "'>" +
            p.name + " aç</button>";
        }).join("");
        openSheet("<div class='doc-view'><h4>" + it.t + "</h4>" +
          "<img id='docImg' src='" + url + "' alt='" + it.t + "'>" +
          "<p class='doc-hint'>Büyütmek için görüntüye dokunun</p>" + extra + "</div>");
        // Pasaport kontrolünde QR'ın net okunması için tam boy aç
        $("#docImg").addEventListener("click", function () { window.open(url, "_blank"); });
        $$("#sheetBody .doc-alt").forEach(function (b) {
          b.addEventListener("click", function () {
            b.textContent = "…";
            partUrl(it, +b.dataset.i).then(function (u) {
              b.textContent = it.parts[+b.dataset.i].name + " aç";
              window.open(u, "_blank");
            }).catch(function () { b.textContent = "Açılamadı"; });
          });
        });
      }).catch(function () {
        go.textContent = "Aç";
        toast("Belge açılamadı — internet gerekebilir.");
      });
    }

    var saved = null;
    try { saved = localStorage.getItem(KKEY); } catch (e) {}
    if (saved) {
      impRaw(b64d(saved)).then(verify).then(function (k) { key = k; listView(); })
        .catch(function () { lockView(""); });
    } else { lockView(""); }
  })();

  /* ---- vizeler ---- */
  (function visas() {
    var v = TRIP.visas;
    $("#visaCard").innerHTML =
      "<p class='visa-ok'>✅ Üç kişinin e-vizesi de alındı.</p>" +
      "<div class='visa-band'><div><span>GEÇERLİ</span><b>" + v.validFrom + " – " + v.validTo + "</b></div>" +
      "<div><span>GİRİŞ</span><b>" + v.entries + "</b></div></div>" +
      "<ul class='visa-list'>" + v.people.map(function (p) {
        return "<li><b>" + p.who + "</b><span class='vno'>" + p.no + "</span>" +
          "<span class='vcode'>" + p.code + "</span></li>";
      }).join("") + "</ul>" +
      "<ul>" + v.notes.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul>" +
      "<a class='btn ghost' href='https://evisa.gov.vn/e-visa/search' target='_blank' rel='noopener'>Vizeyi portalda sorgula →</a>";
  })();

  /* ---- adres kartları ---- */
  $("#addrCards").innerHTML = TRIP.stays.map(function (s, i) {
    return "<div class='addr'><div class='who'>" + s.name + "</div>" +
      "<div class='vi'>" + s.addrVi + "</div><div class='acts'>" +
      "<a href='" + s.maps + "' target='_blank' rel='noopener'>Haritada aç</a>" +
      "<button type='button' data-copy='" + i + "'>Kopyala</button>" +
      "<a href='" + tel(s.phone) + "'>Ara</a></div></div>";
  }).join("");
  $$("#addrCards [data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var txt = TRIP.stays[+b.dataset.copy].addrVi;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast("Adres kopyalandı"); });
      else toast("Kopyalanamadı — elle seçin");
    });
  });

  /* ---- künyeler ---- */
  $("#pocketRefs").innerHTML =
    TRIP.stays.map(function (s) {
      return "<li>🏨 <b>" + s.name + "</b> — " + s.ref + " · <a href='" + tel(s.phone) + "'>" + s.phone + "</a></li>";
    }).join("") +
    "<li>✈️ VietJet VJ329 — PNR <b>7T9WNA</b> (23 Oca 06:50)</li>" +
    "<li>✈️ VietJet VJ332 — Trip.com <b>1653720097641437</b> (31 Oca 18:00)</li>" +
    TRIP.visas.people.map(function (p) {
      return "<li>🛂 <b>" + p.who + "</b> e-vize — " + p.no + "</li>";
    }).join("");

  /* ============================================================
     HAVA
     ============================================================ */
  (function weather() {
    var ICONS = [[0, "☀️"], [1, "🌤️"], [2, "⛅"], [3, "☁️"], [45, "🌫️"], [51, "🌦️"], [61, "🌧️"], [80, "🌧️"], [95, "⛈️"]];
    function icon(c) { var b = "☀️"; ICONS.forEach(function (p) { if (c >= p[0]) b = p[1]; }); return b; }
    var cur = legAt(Date.now());
    var city = (cur && (cur.l.key === "saigon" || cur.l.key === "donus")) ? TRIP.weather[1] : TRIP.weather[0];
    $("#wxCity").textContent = city.name;
    var KEY = "vn-wx-" + city.key;

    function draw(data) {
      var d = data.daily;
      if (!d || !d.time) return;
      var h = "";
      for (var i = 0; i < Math.min(4, d.time.length); i++) {
        var dt = new Date(d.time[i] + "T12:00:00Z");
        h += "<div class='wx-day'><div class='d'>" + dt.getUTCDate() + " " + MONTHS[dt.getUTCMonth()] +
          "<br>" + DAYSTR[dt.getUTCDay()] + "</div><div class='i'>" + icon(d.weather_code[i]) + "</div>" +
          "<div class='mx'>" + Math.round(d.temperature_2m_max[i]) + "°</div>" +
          "<div class='mn'>gece " + Math.round(d.temperature_2m_min[i]) + "°</div></div>";
      }
      $("#wxStrip").innerHTML = h;
      var sunset = d.sunset && d.sunset[0] ? d.sunset[0].slice(11, 16) : null;
      $("#wxNote").textContent = "Ocak güneyin kuru mevsimi — yağmur nadir, nem yüksek." +
        (sunset ? " Bugün gün batımı " + sunset + "." : "");
      $("#wxCard").hidden = false;
    }
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || "null");
      if (c && Date.now() - c.at < 6 * 36e5) draw(c.data);
    } catch (e) {}
    if (Date.now() > START - 12 * 864e5 && Date.now() < END + 864e5) {
      fetch("https://api.open-meteo.com/v1/forecast?latitude=" + city.lat + "&longitude=" + city.lon +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunset&timezone=Asia%2FHo_Chi_Minh&forecast_days=4")
        .then(function (r) { return r.json(); })
        .then(function (data) {
          draw(data);
          try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data: data })); } catch (e) {}
        }).catch(function () {});
    }
  })();

  /* ============================================================
     SOR (AI)
     ============================================================ */
  (function ask() {
    var out = $("#askOut"), input = $("#askInput"), busy = false;

    function ctx() {
      var now = Date.now(), v = vn(now), cur = legAt(now), ne = nextEvent(now);
      var parts = ["Şu an Türkiye'de " + trClock(now) + ", Vietnam'da " + pad(v.h) + ":" + pad(v.m) +
        ", tarih " + v.iso + "."];
      if (now < START) parts.push("Geziye " + Math.ceil((START - now) / 864e5) + " gün var, henüz yola çıkılmadı.");
      else if (now > END) parts.push("Gezi bitti, evdeyiz.");
      else parts.push("Şu an " + cur.l.name + " bacağındayız (" + cur.l.sub + "). Gezinin " +
        (dayIndex(v.iso) + 1) + ". günü.");
      var d = DAYS[dayIndex(v.iso)];
      if (d) {
        parts.push("Bugünün planı — " + d.t + ": " + d.b.map(function (p) {
          return p[0] + ": " + p[1].replace(/<[^>]+>/g, "");
        }).join(" | "));
      }
      if (ne) parts.push("Sıradaki olay: " + ne.label + ", " + dur(ne.at - now) + " sonra.");
      return parts.join(" ");
    }

    function send(q) {
      if (busy || !q.trim()) return;
      busy = true;
      out.hidden = false;
      out.className = "ask-out";
      out.innerHTML = "<span class='ask-q'>" + q.replace(/</g, "&lt;") + "</span>" +
        "<span class='dots'><span></span><span></span><span></span></span>";
      fetch("/api/sor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: q, ctx: ctx() })
      }).then(function (r) {
        return r.json().then(function (j) { return { ok: r.ok, j: j }; });
      }).then(function (res) {
        busy = false;
        if (!res.ok || !res.j.a) {
          out.className = "ask-out err";
          out.textContent = res.j && res.j.error
            ? res.j.error
            : "Cevap alınamadı. İnternet yoksa bu özellik çalışmaz.";
          return;
        }
        out.className = "ask-out";
        out.innerHTML = "<span class='ask-q'>" + q.replace(/</g, "&lt;") + "</span>";
        out.appendChild(document.createTextNode(res.j.a));
      }).catch(function () {
        busy = false;
        out.className = "ask-out err";
        out.textContent = "Bağlanılamadı — internet gerekiyor.";
      });
    }

    $("#askForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value;
      input.value = "";
      input.blur();
      send(q);
    });
    $$("#askChips button").forEach(function (b) {
      b.addEventListener("click", function () {
        var q = b.dataset.q;
        if (q.slice(-2) === ": ") { input.value = q; input.focus(); return; }
        send(q);
      });
    });
  })();

  /* ============================================================
     KONUM
     ============================================================ */
  var pos = null, watch = null, posAt = null, filt = "all";
  try { pos = JSON.parse(sessionStorage.getItem("vn-pos") || "null"); } catch (e) {}
  var ICO = { beach: "🏖️", spot: "📌", food: "🍜", park: "🎢" };

  function hav(a1, o1, a2, o2) {
    var R = 6371, r = Math.PI / 180;
    var dA = (a2 - a1) * r, dO = (o2 - o1) * r;
    var x = Math.sin(dA / 2) * Math.sin(dA / 2) + Math.cos(a1 * r) * Math.cos(a2 * r) * Math.sin(dO / 2) * Math.sin(dO / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)));
  }
  function fD(km) { return km < 0.06 ? "buradasın" : (km < 1 ? Math.round(km * 1000) + " m" : km.toFixed(1).replace(".", ",") + " km"); }
  function fT(km) { return km < 0.06 ? "🎯" : (km < 0.9 ? "yürüme" : "~" + Math.max(2, Math.round(km / 30 * 60)) + " dk"); }

  function drawNear() {
    if (!pos) return;
    var rows = PLACES.map(function (p) { return { p: p, km: hav(pos.la, pos.lo, p.la, p.lo) }; })
      .filter(function (x) { return filt === "all" || x.p.t === filt; })
      .sort(function (a, b) { return a.km - b.km; }).slice(0, 8);
    $("#nearList").innerHTML = rows.map(function (x, i) {
      return "<a class='nrow" + (i === 0 ? " first" : "") + "' href='" + maps(x.p.q) + "' target='_blank' rel='noopener'>" +
        "<span class='ni'>" + ICO[x.p.t] + "</span><span class='nm'><span class='nn'>" + x.p.n + "</span>" +
        "<span class='nd'>" + x.p.d + "</span></span>" +
        "<span class='nx'>" + fD(x.km) + "<small>" + fT(x.km) + "</small></span></a>";
    }).join("");
    $("#nearFilters").hidden = false;
    $("#nearBtn").hidden = true;
    $("#nearHint").hidden = true;
    var st = $("#nearStatus");
    st.innerHTML = "<span class='dot-live'></span>Konum canlı" +
      (posAt ? " · " + pad(posAt.getHours()) + ":" + pad(posAt.getMinutes()) : "");
    st.hidden = false;
  }
  function startWatch() {
    if (watch !== null) return;
    if (!navigator.geolocation) { toast("Bu tarayıcı konum paylaşmıyor."); return; }
    watch = navigator.geolocation.watchPosition(function (p) {
      pos = { la: p.coords.latitude, lo: p.coords.longitude };
      posAt = new Date();
      try { sessionStorage.setItem("vn-pos", JSON.stringify(pos)); } catch (e) {}
      drawNear();
    }, function (err) {
      if (err && err.code === 1) {
        navigator.geolocation.clearWatch(watch); watch = null;
        $("#nearStatus").hidden = true; $("#nearHint").hidden = false;
        $("#nearBtn").hidden = false; $("#nearBtn").textContent = "Konumumu kullan";
        toast("Konum izni kapalı — ayarlardan açabilirsiniz.", 4200);
      } else if (!pos) { $("#nearBtn").textContent = "Konum aranıyor…"; }
    }, { enableHighAccuracy: false, timeout: 25000, maximumAge: 20000 });
  }
  $("#nearBtn").addEventListener("click", function () { $("#nearBtn").textContent = "Konum alınıyor…"; startWatch(); });
  $$("#nearFilters button").forEach(function (b) {
    b.addEventListener("click", function () {
      filt = b.dataset.f;
      $$("#nearFilters button").forEach(function (x) { x.classList.toggle("active", x === b); });
      drawNear();
    });
  });
  if (pos) drawNear();
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: "geolocation" }).then(function (st) {
      if (st.state === "granted") startWatch();
      st.onchange = function () { if (st.state === "granted") startWatch(); };
    }).catch(function () { if (pos) startWatch(); });
  } else if (pos) startWatch();

  /* ---- Phu Quoc / Saigon geçişi ---- */
  $$("#placeTabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("#placeTabs button").forEach(function (x) { x.classList.toggle("active", x === b); });
      $("#pl-pq").hidden = b.dataset.pl !== "pq";
      $("#pl-sg").hidden = b.dataset.pl !== "sg";
    });
  });
  // gezi Saigon bacağındaysa oradan başlat
  (function () {
    var c = legAt(Date.now());
    if (c && (c.l.key === "saigon" || c.l.key === "donus")) {
      var b = $("#placeTabs button[data-pl='sg']");
      if (b) b.click();
    }
  })();

  /* ============================================================
     PARA
     ============================================================ */
  (function money() {
    var RK = "vn-rate", rate = null, at = null, live = false;
    try { var c = JSON.parse(localStorage.getItem(RK) || "null"); if (c && c.r) { rate = c.r; at = c.at; } } catch (e) {}

    $("#anchorList").innerHTML = TRIP.money.anchors.map(function (a) {
      return "<li><span>" + a[0] + "</span><b>" + a[1] + "</b></li>";
    }).join("");
    var tot = TRIP.cash.items.reduce(function (s, x) { return s + x[1]; }, 0);
    $("#cashList").innerHTML = TRIP.cash.items.map(function (a) {
      return "<li><span>" + a[0] + "</span><b>" + a[1].toLocaleString("tr-TR") + " ₫</b></li>";
    }).join("") + "<li class='sum'><span>Yanımızda olsun</span><b>" + tot.toLocaleString("tr-TR") + " ₫</b></li>";

    function note() {
      var el = $("#rateNote");
      if (!rate) { el.textContent = "Kur alınamadı — internet gerekiyor. Çıpalar yine de iş görür."; return; }
      el.textContent = "1 ₺ ≈ " + Math.round(1 / rate).toLocaleString("tr-TR") + " ₫" +
        (live ? " · canlı" : (at ? " · " + new Date(at).toLocaleDateString("tr-TR") : ""));
    }
    function calc(src) {
      if (!rate) return;
      var vi = $("#vndIn"), ti = $("#tryIn");
      if (src === "v") {
        var v = parseFloat(vi.value);
        ti.value = isNaN(v) ? "" : (v * rate).toLocaleString("tr-TR", { maximumFractionDigits: v * rate < 10 ? 2 : 0 });
      } else {
        var t = parseFloat(String(ti.value).replace(/\./g, "").replace(",", "."));
        vi.value = isNaN(t) ? "" : Math.round(t / rate);
      }
    }
    $("#vndIn").addEventListener("input", function () { calc("v"); });
    $("#tryIn").addEventListener("input", function () { calc("t"); });
    note();

    fetch("https://open.er-api.com/v6/latest/VND").then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.rates && d.rates.TRY) {
          rate = d.rates.TRY; live = true; at = Date.now();
          try { localStorage.setItem(RK, JSON.stringify({ r: rate, at: at })); } catch (e) {}
          note(); calc("v");
        }
      }).catch(function () { note(); });
  })();

  /* ============================================================
     DOĞA
     ============================================================ */
  var BINGO = [
    ["🛵", "Bir ışıkta 50 scooter say"], ["🥢", "Çubukla bir öğün bitir"],
    ["🐉", "Üç ejderha bul"], ["🥭", "Hiç yemediğin meyveyi dene"],
    ["👋", "Birine 'Xin chào' de"], ["🧺", "Konik şapka dene"],
    ["🚡", "Teleferikten denizi gör"], ["🦒", "Safaride zürafa besle"],
    ["🐚", "Plajda deniz kabuğu topla"], ["🎭", "Su kuklası izle"],
    ["🌸", "Tết süsü fotoğrafla"], ["💌", "Postaneden kartpostal at"]
  ];
  var BK = "vn-bingo", bs;
  try { bs = JSON.parse(localStorage.getItem(BK) || "[]"); } catch (e) { bs = []; }
  var grid = $("#bingoGrid");
  BINGO.forEach(function (it, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = bs.indexOf(i) > -1 ? "on" : "";
    b.innerHTML = "<span class='e'>" + it[0] + "</span>" + it[1];
    b.addEventListener("click", function () {
      var k = bs.indexOf(i);
      if (k > -1) { bs.splice(k, 1); b.classList.remove("on"); }
      else {
        bs.push(i); b.classList.add("on");
        if (bs.length === BINGO.length) toast("🏆 BİNGO! Doğa şampiyon!", 4000);
        else toast("Damga alındı! " + bs.length + "/" + BINGO.length);
      }
      localStorage.setItem(BK, JSON.stringify(bs));
      bst();
    });
    grid.appendChild(b);
  });
  function bst() {
    $("#bingoStatus").textContent = bs.length === BINGO.length ? "🏆 HEPSİ TAMAM — ŞAMPİYON!" :
      bs.length + " / " + BINGO.length + " görev";
  }
  bst();
  $("#bingoReset").addEventListener("click", function () {
    bs = []; localStorage.setItem(BK, "[]");
    $$("#bingoGrid button").forEach(function (b) { b.classList.remove("on"); });
    bst(); toast("Bingo sıfırlandı.");
  });

  /* ---- sözlük + göster kartı ---- */
  $("#phraseBox").innerHTML = TRIP.phrases.map(function (p, i) {
    return "<div class='ph' data-i='" + i + "'><div><div class='vi'>" + p.vi + "</div>" +
      "<div class='say'>" + p.say + "</div></div><div class='tr'>" + p.tr + "</div></div>";
  }).join("");
  var sheet = $("#sheet");
  function openSheet(html) { $("#sheetBody").innerHTML = html; sheet.hidden = false; }
  $("#sheetX").addEventListener("click", function () { sheet.hidden = true; });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.hidden = true; });
  $$("#phraseBox .ph").forEach(function (el) {
    el.addEventListener("click", function () {
      var p = TRIP.phrases[+el.dataset.i];
      openSheet("<div class='big-vi'>" + p.vi + "</div><div class='big-tr'>" + p.tr + "</div>" +
        "<div class='big-say'>okunuşu: " + p.say + "</div>");
    });
  });

  /* ============================================================
     BAVUL
     ============================================================ */
  var CHECKS = [
    "Pasaportlar (6 ay geçerli, 2 boş sayfa)",
    "Üç e-vize PDF'i yazdırıldı (+ telefonda kopya)",
    "Uçuş biletleri + VietJet PNR 7T9WNA",
    "Otel onayları (6209484640 · 5852558795)",
    "Seyahat sağlık sigortası",
    "eSIM alındı / kuruldu",
    "Grab hesabı açıldı",
    "Nakit ₫ planı hazır (~9 milyon)",
    "Kart yurt dışına açık, banka bilgilendirildi",
    "Priz adaptörü",
    "Güneş kremi 50+ · şapka · rashguard",
    "Sivrisinek kovucu + ısırık kremi",
    "Deniz ayakkabısı",
    "İlk yardım: ateş düşürücü, ishal ilacı, termometre",
    "Uçuş çantası: tablet, kulaklık, boyama, atıştırmalık",
    "Powerbank + kablolar",
    "Aşkabat aktarması için ince kaban"
  ];
  var CK = "vn-check", cs;
  try { cs = JSON.parse(localStorage.getItem(CK) || "[]"); } catch (e) { cs = []; }
  var cl = $("#checklist");
  CHECKS.forEach(function (t, i) {
    var l = document.createElement("label");
    l.className = "chk" + (cs.indexOf(i) > -1 ? " done" : "");
    var b = document.createElement("input");
    b.type = "checkbox"; b.checked = cs.indexOf(i) > -1;
    var s = document.createElement("span"); s.textContent = t;
    l.appendChild(b); l.appendChild(s);
    b.addEventListener("change", function () {
      var k = cs.indexOf(i);
      if (b.checked && k === -1) cs.push(i);
      if (!b.checked && k > -1) cs.splice(k, 1);
      l.classList.toggle("done", b.checked);
      localStorage.setItem(CK, JSON.stringify(cs));
      if (cs.length === CHECKS.length) toast("🧳 Bavullar tamam!");
    });
    cl.appendChild(l);
  });
  $("#checkReset").addEventListener("click", function () {
    cs = []; localStorage.setItem(CK, "[]");
    $$("#checklist input").forEach(function (b) { b.checked = false; });
    $$("#checklist .chk").forEach(function (c) { c.classList.remove("done"); });
    toast("Liste sıfırlandı.");
  });

  /* ============================================================
     SEKMELER
     ============================================================ */
  var mainEl = document.querySelector("main");
  function show(id) {
    $$(".panel").forEach(function (p) { p.classList.toggle("active", p.id === id); });
    $$(".tabbar button").forEach(function (b) { b.classList.toggle("active", b.dataset.panel === id); });

    // Plan sekmesine basınca doğrudan bugünün kartına git
    var target = null;
    if (id === "panel-plan") target = document.getElementById("gun-" + todayIso());
    var top = target
      ? target.getBoundingClientRect().top + window.scrollY - 62
      : mainEl.getBoundingClientRect().top + window.scrollY - 56;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
    if (history.replaceState) history.replaceState(null, "", "#" + id.replace("panel-", ""));
  }
  $$(".tabbar button").forEach(function (b) {
    b.addEventListener("click", function () { show(b.dataset.panel); });
  });
  var h = location.hash.replace("#", "");
  if (h && $("#panel-" + h)) {
    $$(".panel").forEach(function (p) { p.classList.toggle("active", p.id === "panel-" + h); });
    $$(".tabbar button").forEach(function (b) { b.classList.toggle("active", b.dataset.panel === "panel-" + h); });
  }

  /* gizli sürpriz */
  var taps = 0, tt;
  $("#logoTap").addEventListener("click", function () {
    taps++; clearTimeout(tt);
    tt = setTimeout(function () { taps = 0; }, 1600);
    if (taps >= 5) { taps = 0; toast("🤫 Chúc mừng! İlk bánh mì senden 😄", 4000); }
  });

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("/sw.js").catch(function () {});
  }
})();
