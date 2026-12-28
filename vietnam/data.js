/* ============================================================
   VİETNAM 2027 — tüm gezi verisi tek dosyada.
   Bir şey değişirse sadece burayı düzenleyin.
   ============================================================ */

const TRIP = {
  startISO: "2027-01-22T07:20:00+03:00",
  endISO:   "2027-02-05T05:45:00+03:00",
  dates: "22 Ocak – 5 Şubat 2027",
  crew: "Doğan · Gizem · Doğa (8)",

  /* Bacaklar — "bugün neredeyiz" ve sitenin rengi buna bakar */
  legs: [
    { key: "yol", name: "Yol", sub: "İstanbul → Aşkabat → Saigon → Phu Quoc",
      from: "2027-01-22T07:20:00+03:00", to: "2027-01-23T09:00:00+07:00", mood: "night" },
    { key: "phuquoc", name: "Phu Quoc", sub: "Ada günleri · Ong Lang",
      from: "2027-01-23T09:00:00+07:00", to: "2027-01-31T12:00:00+07:00", mood: "island" },
    { key: "saigon", name: "Saigon", sub: "Şehir günleri · District 4",
      from: "2027-01-31T12:00:00+07:00", to: "2027-02-04T16:00:00+07:00", mood: "city" },
    { key: "donus", name: "Dönüş", sub: "Saigon → Aşkabat → İstanbul",
      from: "2027-02-04T16:00:00+07:00", to: "2027-02-05T05:45:00+03:00", mood: "night" }
  ],

  /* Uçuşlar — geri sayımlar bu ISO saatleri kullanır */
  segments: [
    { dir: "out", code: "T5916", line: "Turkmenistan", from: "İstanbul IST", to: "Aşkabat ASB",
      dep: "2027-01-22T07:20:00+03:00", arr: "2027-01-22T13:00:00+05:00", note: "46 kg bagaj" },
    { dir: "out", code: "—", line: "Aktarma", from: "Aşkabat", to: "Aşkabat",
      dep: "2027-01-22T13:00:00+05:00", arr: "2027-01-22T17:20:00+05:00", layover: true,
      note: "4 sa 20 dk bekleme" },
    { dir: "out", code: "T5655", line: "Turkmenistan", from: "Aşkabat ASB", to: "Saigon SGN",
      dep: "2027-01-22T17:20:00+05:00", arr: "2027-01-23T02:40:00+07:00", note: "Gece uçuşu — uyumaya çalışın" },
    { dir: "out", code: "—", line: "Aktarma", from: "Saigon", to: "Saigon", layover: true, tight: true,
      dep: "2027-01-23T02:40:00+07:00", arr: "2027-01-23T06:50:00+07:00",
      note: "DAR: pasaport + bagaj + iç hat terminali, gece 4 saat" },
    { dir: "out", code: "VJ329", line: "VietJet", from: "Saigon SGN", to: "Phu Quoc PQC",
      dep: "2027-01-23T06:50:00+07:00", arr: "2027-01-23T07:55:00+07:00", note: "PNR 7T9WNA · 20 kg" },

    { dir: "back", code: "—", line: "Alınmadı", from: "Phu Quoc PQC", to: "Saigon SGN",
      dep: "2027-01-31T09:00:00+07:00", arr: "2027-01-31T10:05:00+07:00", missing: true,
      note: "Bu uçuş henüz alınmadı" },
    { dir: "back", code: "T5654", line: "Turkmenistan", from: "Saigon SGN", to: "Aşkabat ASB",
      dep: "2027-02-04T19:20:00+07:00", arr: "2027-02-05T01:00:00+05:00", note: "Tết tatilinin ilk günü — erken çıkın" },
    { dir: "back", code: "T5915", line: "Turkmenistan", from: "Aşkabat ASB", to: "İstanbul IST",
      dep: "2027-02-05T03:40:00+05:00", arr: "2027-02-05T05:45:00+03:00", note: "Sabah 05:45'te evdeyiz" }
  ],
  flightNote: "Turkmenistan 46 kg · VietJet 20 kg (+7 kg kabin) · 1.783 $ ödendi",

  stays: [
    {
      key: "phuquoc", name: "Cavella Phu Quoc Resort", area: "Ong Lang, Phu Quoc",
      inISO: "2027-01-23T14:00:00+07:00", outISO: "2027-01-31T11:30:00+07:00",
      inOut: "23 Oca 14:00 → 31 Oca 11:30 · 8 gece",
      room: "Cliff Garden View King Room · kahvaltı dahil",
      ref: "Booking 6209484640 · PIN 1396", phone: "+84 968 189 595",
      maps: "https://maps.google.com/?q=Cavella+Phu+Quoc+Resort+Ong+Lang",
      addrVi: "Cavella Phu Quoc Resort, Đường Lê Thúc Nha, Ấp Ông Lang, Phú Quốc, Kiên Giang",
      notes: [
        "Girişte 2.000.000 ₫ nakit depozito — çıkışta iade",
        "Kahvaltı dahil, ücretsiz otopark ve wifi",
        "Ücretsiz iptal 15 Ocak'a kadar"
      ]
    },
    {
      key: "saigon", name: "OlaStay Serviced Apartments", area: "District 4, Saigon",
      inISO: "2027-01-31T15:00:00+07:00", outISO: "2027-02-04T12:00:00+07:00",
      inOut: "31 Oca 15:00 → 4 Şub 12:00 · 4 gece",
      room: "2 yatak odalı daire · mutfak, çamaşır makinesi, havuz",
      ref: "Booking 5852558795 · PIN 7214", phone: "+84 839 686 811",
      maps: "https://maps.google.com/?q=153+Ben+Van+Don+District+4+Ho+Chi+Minh+City",
      addrVi: "153 Bến Vân Đồn, Phường 6, Quận 4, Thành phố Hồ Chí Minh",
      notes: [
        "⚠️ Ödeme SADECE NAKİT — kart geçmiyor",
        "Kapıda karşılayacaklar · otopark 200.000 ₫/gün",
        "Ücretsiz iptal 29 Ocak'a kadar"
      ]
    }
  ],

  todos: [
    { id: "ucus", t: "Phu Quoc → Saigon uçuşu (31 Ocak) alınmadı",
      d: "Elimizde sadece gidiş var. Otel çıkışı 11:30, Saigon girişi 15:00 — sabah uçuşu ideal.",
      cta: "Uçuş ara", url: "https://www.google.com/travel/flights?q=PQC%20to%20SGN%2031%20January%202027" },
    { id: "vize", t: "Vietnam e-vizesi",
      d: "Türk pasaportu için şart: 90 gün, çok girişli, ~25 $. Birkaç iş günü sürüyor. Resmî portaldan yapın.",
      cta: "Resmî portal", url: "https://evisa.gov.vn/" },
    { id: "nakit", t: "Nakit ₫ planı",
      d: "Saigon dairesi sadece nakit (7.005.566 ₫) + Phu Quoc depozitosu (2.000.000 ₫). Toplam ~9 milyon ₫ hazır olmalı.",
      cta: null, url: null }
  ],

  cash: {
    items: [
      ["OlaStay daire (zorunlu nakit)", 7005566],
      ["Cavella depozito (iade edilir)", 2000000],
      ["Günlük harçlık payı (tahmini)", 6000000]
    ]
  },

  money: {
    anchors: [
      ["Bir kâse phở", "50.000 ₫"],
      ["Bánh mì", "25.000 ₫"],
      ["Buzlu sütlü kahve", "35.000 ₫"],
      ["Şişe su", "10.000 ₫"],
      ["Grab, şehir içi 5 km", "60–90.000 ₫"],
      ["Üç kişilik akşam yemeği", "400–700.000 ₫"]
    ]
  },

  /* Kullanacağımız uygulamalar — yüklüyse uygulamayı açar */
  apps: [
    { n: "Grab", d: "Taksi, motor taksi, yemek", u: "https://www.grab.com/vn/en/", e: "🚗", c: "#00b14f" },
    { n: "Xanh SM", d: "Elektrikli taksi — Grab alternatifi", u: "https://xanhsm.com/", e: "🔋", c: "#1aa36b" },
    { n: "Klook", d: "Park ve tur bileti", u: "https://www.klook.com/", e: "🎟️", c: "#ff5a2d" },
    { n: "Çeviri", d: "Vietnamca paketini önceden indir", u: "https://translate.google.com/?sl=tr&tl=vi", e: "🌐", c: "#4285f4" },
    { n: "Maps", d: "Çevrimdışı harita indir", u: "https://maps.google.com/", e: "🗺️", c: "#34a853" },
    { n: "VietJet", d: "VJ329 check-in · 7T9WNA", u: "https://www.vietjetair.com/en/checkin", e: "✈️", c: "#e4002b" },
    { n: "Booking", d: "Otel onayları", u: "https://www.booking.com/mytrips.html", e: "🏨", c: "#1a4fa0" },
    { n: "Trip.com", d: "İç hat bileti", u: "https://tr.trip.com/", e: "🎫", c: "#287dfa" }
  ],

  phrases: [
    { vi: "Xin chào", say: "sin çao", tr: "Merhaba" },
    { vi: "Cảm ơn", say: "kam ın", tr: "Teşekkürler" },
    { vi: "Không cay", say: "hom kay", tr: "Acısız lütfen 🌶️" },
    { vi: "Bao nhiêu tiền?", say: "bao nyeu tien", tr: "Kaç para?" },
    { vi: "Đắt quá!", say: "dat kua", tr: "Çok pahalı! (pazarlık)" },
    { vi: "Ngon quá!", say: "ngon kua", tr: "Çok lezzetli!" },
    { vi: "Nước", say: "nuık", tr: "Su" },
    { vi: "Tính tiền", say: "tin tien", tr: "Hesap lütfen" },
    { vi: "Tôi không hiểu", say: "toy hom hiu", tr: "Anlamıyorum" },
    { vi: "Tạm biệt", say: "tam biet", tr: "Hoşça kal" }
  ],

  weather: [
    { key: "phuquoc", name: "Phu Quoc", lat: 10.22, lon: 103.96 },
    { key: "saigon",  name: "Saigon",   lat: 10.78, lon: 106.70 }
  ]
};

/* Phu Quoc gün fikirleri — katı program yok */
const PQ_IDEAS = [
  { e: "🏖️", t: "Plaj günü", d: "Ong Lang kapımızın önünde. Güneye inerseniz Bai Sao bembeyaz ve uzun süre sığ — Doğa için adanın en iyisi." },
  { e: "🎢", t: "VinWonders", d: "Adanın büyük tema parkı. Tam gün sürer; sabah erken girip öğlen gölgeye kaçın." },
  { e: "🦒", t: "Safari + Grand World", d: "Sabah safaride zürafa besleme, akşamüstü Grand World'de gondol ve gösteri. İkisi yan yana." },
  { e: "🚡", t: "Hon Thom teleferiği", d: "Dünyanın en uzun deniz teleferiği. Altınızda balıkçı tekneleri, karşıda su parkı. Ocak'ta deniz durgun." },
  { e: "🌶️", t: "Kuzey keşif", d: "Biber çiftliği, arı çiftliği, inci çiftliği, milli park ormanı. Yarım gün, yol boyunca duraklar." },
  { e: "🦑", t: "Duong Dong akşamı", d: "Dinh Cau Kayası'nda gün batımı, sonra gece pazarında deniz ürünleri." },
  { e: "😴", t: "Hiçbir şey yapmama günü", d: "Havuz, kitap, uzun kahvaltı. 8 günlük adada bu da bir plan — hatta en iyisi." }
];

/* Saigon günleri — tarihli */
const SG_DAYS = [
  { d: "2027-01-31", t: "Saigon'a geçiş", n: "Daireye 15:00'te giriş. Akşam Nguyen Hue yaya caddesinde ilk tur ve nehir kenarı." },
  { d: "2027-02-01", t: "Şehir klasikleri", n: "Merkez Postane → Bağımsızlık Sarayı → Ben Thanh Pazarı. Akşam su kuklası gösterisi." },
  { d: "2027-02-02", t: "Tam gün: Mekong ya da Cu Chi", n: "İkisini aynı güne sıkıştırmayın. Mekong çocukla daha eğlenceli, Cu Chi daha tarihî." },
  { d: "2027-02-03", t: "Doğa günü + Tết hazırlığı", n: "Sabah Dam Sen su parkı ya da hayvanat bahçesi. Akşam şehir Tết süsleriyle dolu." },
  { d: "2027-02-04", t: "Son gün · havalimanı", n: "Daire çıkışı 12:00, uçuş 19:20. Tết tatilinin ilk günü — en geç 15:30'da yola çıkın.", hot: true }
];

/* Yanımda ne var? — tip: beach | spot | food | park */
const PLACES = [
  { n: "Cavella Resort", t: "spot", la: 10.2560, lo: 103.9220, q: "Cavella Phu Quoc Resort Ong Lang", d: "Evimiz · Ong Lang" },
  { n: "Ong Lang Plajı", t: "beach", la: 10.2520, lo: 103.9180, q: "Ong Lang Beach Phu Quoc", d: "Sakin, gün batımı 5/5" },
  { n: "Bai Sao", t: "beach", la: 10.0430, lo: 104.0300, q: "Sao Beach Phu Quoc", d: "Beyaz kum, çok sığ" },
  { n: "Bai Khem", t: "beach", la: 10.0330, lo: 104.0180, q: "Khem Beach Phu Quoc", d: "Yumuşak kum, dalgasız" },
  { n: "Long Beach", t: "beach", la: 10.1800, lo: 103.9700, q: "Long Beach Phu Quoc", d: "Uzun kumsal, kafeler" },
  { n: "VinWonders", t: "park", la: 10.3340, lo: 103.8560, q: "VinWonders Phu Quoc", d: "Tema parkı · tam gün" },
  { n: "Vinpearl Safari", t: "park", la: 10.3420, lo: 103.8780, q: "Vinpearl Safari Phu Quoc", d: "Zürafa besleme" },
  { n: "Grand World", t: "park", la: 10.3330, lo: 103.8580, q: "Grand World Phu Quoc", d: "Gondol, gece gösterisi" },
  { n: "Hon Thom teleferik", t: "park", la: 10.0330, lo: 104.0100, q: "Sun World Hon Thom Phu Quoc", d: "8 km deniz üstü" },
  { n: "Dinh Cau Kayası", t: "spot", la: 10.2133, lo: 103.9553, q: "Dinh Cau Rock Phu Quoc", d: "Tapınak + gün batımı" },
  { n: "Gece Pazarı", t: "food", la: 10.2170, lo: 103.9600, q: "Phu Quoc Night Market Duong Dong", d: "Deniz ürünleri · 17:00–23:00" },
  { n: "Ham Ninh köyü", t: "spot", la: 10.1920, lo: 104.0290, q: "Ham Ninh Fishing Village Phu Quoc", d: "İskele, yengeç" },
  { n: "Phu Quoc Havalimanı", t: "spot", la: 10.1700, lo: 103.9930, q: "Phu Quoc International Airport", d: "PQC" },

  { n: "OlaStay (dairemiz)", t: "spot", la: 10.7610, lo: 106.7010, q: "153 Ben Van Don District 4 Ho Chi Minh City", d: "District 4 · havuzlu" },
  { n: "Nguyen Hue caddesi", t: "spot", la: 10.7740, lo: 106.7040, q: "Nguyen Hue Walking Street", d: "Tết'te çiçek sokağı 🌸" },
  { n: "Ben Thanh Pazarı", t: "spot", la: 10.7725, lo: 106.6980, q: "Ben Thanh Market", d: "Çarşı · pazarlık şart" },
  { n: "Merkez Postane", t: "spot", la: 10.7797, lo: 106.6990, q: "Saigon Central Post Office", d: "Kartpostal fikri 💌" },
  { n: "Bağımsızlık Sarayı", t: "spot", la: 10.7772, lo: 106.6955, q: "Independence Palace Ho Chi Minh City", d: "60'lardan zaman kapsülü" },
  { n: "Su kuklası tiyatrosu", t: "spot", la: 10.7790, lo: 106.6900, q: "Golden Dragon Water Puppet Theatre", d: "~50 dk · çocuk favorisi" },
  { n: "Saigon Hayvanat Bahçesi", t: "park", la: 10.7880, lo: 106.7050, q: "Saigon Zoo and Botanical Gardens", d: "Şehir içi, gölgeli" },
  { n: "Dam Sen Su Parkı", t: "park", la: 10.7660, lo: 106.6350, q: "Dam Sen Water Park", d: "Kaydıraklar · yarım gün" },
  { n: "Cu Chi Tünelleri", t: "spot", la: 11.1430, lo: 106.4640, q: "Cu Chi Tunnels", d: "~2 saat yol · tam gün" },
  { n: "Tan Son Nhat Havalimanı", t: "spot", la: 10.8188, lo: 106.6520, q: "Tan Son Nhat International Airport", d: "SGN" }
];
