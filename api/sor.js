/* Vietnam '27 — "Sor" özelliği.
   Vercel'de ANTHROPIC_API_KEY ortam değişkeni tanımlı olmalı. */

var TRIP_FACTS = [
  "GEZİ: 22 Ocak – 5 Şubat 2027, Vietnam. Kafile: Doğan, Gizem ve 8 yaşındaki kızları Doğa. Türkiye'den gidiyorlar, Uzak Doğu'ya ilk seyahatleri.",
  "GİDİŞ: 22 Oca 07:20 İstanbul→Aşkabat (T5916), 17:20 Aşkabat→Saigon (T5655), 23 Oca 02:40 Saigon'a iniş; 06:50 Saigon→Phu Quoc (VJ329, PNR 7T9WNA). Saigon aktarması gece ve dar (4 saat 10 dk, pasaport+bagaj+iç hat terminali).",
  "PHU QUOC: 23–31 Ocak, 8 gece, Cavella Phu Quoc Resort (Ong Lang, batı kıyısı). Kahvaltı dahil. Girişte 2.000.000 ₫ nakit depozito. Çıkış 31 Oca 11:30.",
  "SAIGON: 31 Ocak – 4 Şubat, 4 gece, OlaStay Serviced Apartments, 153 Bến Vân Đồn, District 4. SADECE NAKİT ödeme: 7.005.566 ₫. Çıkış 4 Şub 12:00.",
  "DÖNÜŞ: 4 Şub 19:20 Saigon→Aşkabat (T5654), 5 Şub 03:40 Aşkabat→İstanbul (T5915), 05:45 iniş.",
  "AÇIK KONU: 31 Ocak Phu Quoc→Saigon uçuşu HENÜZ ALINMADI. Sorulursa hatırlat. ~1 saatlik uçuş, günde ~19 sefer, tek yön ~780.000-2.710.000 ₫. En iyi kalkış 13:00-15:00 (otel çıkışı 11:30, daire girişi 15:00). 46 kg bagaj var: VietJet/Vietravel'de bagaj ayrı ücretli, Vietnam Airlines'ta genelde dahil. Tết yüzünden seferler doluyor, 1 Şubat'tan sonra fiyat 2-3 kat.",
  "PARK BİLETLERİ: VinWonders+Safari 2 günlük kombo (Grand World dahil) 1.700.000 ₫ yetişkin / 1.300.000 ₫ çocuk; 1 günlük kombo 1.500.000/1.100.000 ama ikisi aynı gün olmalı. Hon Thom teleferiği 850.000 ₫ yetişkin / 700.000 ₫ çocuk, su parkı dahil (mayo götürün). Çocuk tarifesi boya göre: 100-140 cm. Fiyatlar Aralık 2026 taraması, teyit edilmeli.",
  "VİZE: Üçünün de e-vizesi ALINDI. Tek girişli, turist, 23 Ocak – 10 Şubat 2027 arası geçerli. Tek giriş olduğu için Vietnam'dan ara çıkış yapılamaz.",
  "TẾT: 2027 Ay Yılbaşı 6 Şubat, resmî tatil 4–10 Şubat. Dönüş günleri (4 Şubat) tatilin ilk günü: trafik ağır, havalimanına erken çıkmalılar (15:30).",
  "ARAÇ YOK: şehir içi ulaşım Grab / Xanh SM. Phu Quoc'ta taksi veya otel servisi.",
  "MEVSİM: Ocak-Şubat güneyde kuru mevsim. Phu Quoc'ta deniz durgun, yağmur nadir, gündüz 30-32°, nem yüksek."
].join("\n");

var SYSTEM = [
  "Sen bu ailenin Vietnam gezisi için hazırlanmış bir yol arkadaşısın. Cevapların TÜRKÇE olacak.",
  "",
  "ÜSLUP: Kısa ve net. En fazla 4-5 cümle ya da 4 maddelik bir liste. Doğrudan öneriye gir, giriş cümlesi kurma.",
  "Samimi ama abartısız. Emoji'yi çok az kullan.",
  "",
  "KURALLAR:",
  "- Bir şeyi bilmiyorsan uydurma. 'Emin değilim, gidince bakın' demek serbest.",
  "- Fiyat, saat ve açılış bilgileri değişebilir — kesin konuşma, 'genelde' de.",
  "- Öneri verirken 8 yaşındaki Doğa'yı hesaba kat.",
  "- Vietnamca çeviri istenirse: önce Vietnamca cümle, sonra parantez içinde kabaca okunuşu, sonra Türkçesi.",
  "- Kullanıcının o anki konumu ve tarihi aşağıda verilecek; cevabı buna göre kur.",
  "",
  "GEZİ BİLGİLERİ:",
  TRIP_FACTS
].join("\n");

module.exports = async function handler(req, res) {
  var key = process.env.ANTHROPIC_API_KEY;

  // Sağlık kontrolü: anahtar bağlı mı? (değeri asla dönmez)
  if (req.method === "GET") {
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({ ok: true, anahtar: !!key });
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Yalnızca POST." });
    return;
  }

  if (!key) {
    res.status(503).json({
      error: "Sor özelliği henüz bağlı değil. Vercel'de bu projeye ANTHROPIC_API_KEY eklenince çalışacak."
    });
    return;
  }

  var body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};

  var q = String(body.q || "").trim().slice(0, 600);
  var ctx = String(body.ctx || "").trim().slice(0, 1600);
  if (!q) {
    res.status(400).json({ error: "Soru boş." });
    return;
  }

  try {
    var r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-6",
        max_tokens: 700,
        system: SYSTEM + (ctx ? "\n\nŞU ANKİ DURUM: " + ctx : ""),
        messages: [{ role: "user", content: q }]
      })
    });

    if (!r.ok) {
      var detail = await r.text();
      console.error("anthropic error", r.status, detail.slice(0, 400));
      res.status(502).json({
        error: r.status === 401
          ? "API anahtarı geçersiz görünüyor."
          : "Yardımcıya ulaşılamadı, biraz sonra tekrar deneyin."
      });
      return;
    }

    var data = await r.json();
    var text = (data.content || [])
      .filter(function (b) { return b.type === "text"; })
      .map(function (b) { return b.text; })
      .join("\n")
      .trim();

    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({ a: text || "Buna bir cevap bulamadım." });
  } catch (e) {
    console.error("sor failed", e && e.message);
    res.status(502).json({ error: "Yardımcıya ulaşılamadı, biraz sonra tekrar deneyin." });
  }
};
