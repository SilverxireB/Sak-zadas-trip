/* ============================================================
   VİETNAM 2027 — gezi bilgileri
   Bir şey değişirse yalnızca bu dosyayı düzenleyin.
   ============================================================ */

const TRIP = {
  startISO: "2027-01-22T07:20:00+03:00",   // İstanbul'dan kalkış
  endISO:   "2027-02-05T05:45:00+03:00",   // İstanbul'a iniş
  dates: "22 Ocak – 5 Şubat 2027",
  crew: "Doğan · Gizem · Doğa (8)",

  // Gezi bacakları — "şu an neredeyiz" bunlara bakar (Vietnam saati, +07)
  legs: [
    { key: "yol",     name: "Yol",       sub: "İstanbul → Aşkabat → Saigon → Phu Quoc",
      from: "2027-01-22T07:20:00+03:00", to: "2027-01-23T08:00:00+07:00", tz: "+03:00" },
    { key: "phuquoc", name: "Phu Quoc",  sub: "Ada günleri · Ong Lang",
      from: "2027-01-23T08:00:00+07:00", to: "2027-01-31T12:00:00+07:00", tz: "+07:00" },
    { key: "saigon",  name: "Saigon",    sub: "Şehir günleri · District 4",
      from: "2027-01-31T12:00:00+07:00", to: "2027-02-04T16:00:00+07:00", tz: "+07:00" },
    { key: "donus",   name: "Dönüş",     sub: "Saigon → Aşkabat → İstanbul",
      from: "2027-02-04T16:00:00+07:00", to: "2027-02-05T05:45:00+03:00", tz: "+07:00" }
  ],

  flights: {
    out: [
      { code: "T5916", line: "Turkmenistan", from: "İstanbul (IST)", to: "Aşkabat (ASB)",
        dep: "22 Oca 07:20", arr: "22 Oca 13:00" },
      { code: "T5655", line: "Turkmenistan", from: "Aşkabat (ASB)", to: "Saigon (SGN)",
        dep: "22 Oca 17:20", arr: "23 Oca 02:40" },
      { code: "VJ329", line: "VietJet", from: "Saigon (SGN)", to: "Phu Quoc (PQC)",
        dep: "23 Oca 06:50", arr: "23 Oca 07:55", pnr: "PNR 7T9WNA · 20 kg bagaj" }
    ],
    back: [
      { code: "T5654", line: "Turkmenistan", from: "Saigon (SGN)", to: "Aşkabat (ASB)",
        dep: "4 Şub 19:20", arr: "5 Şub 01:00" },
      { code: "T5915", line: "Turkmenistan", from: "Aşkabat (ASB)", to: "İstanbul (IST)",
        dep: "5 Şub 03:40", arr: "5 Şub 05:45" }
    ],
    baggage: "Turkmenistan: 46 kg · VietJet: 20 kg kabin dışı + 7 kg kabin",
    paid: "1.783 $ (ödendi)"
  },

  stays: [
    {
      key: "phuquoc",
      name: "Cavella Phu Quoc Resort",
      area: "Ong Lang, Phu Quoc",
      addr: "Đường Lê Thúc Nha, Ong Lang Quarter",
      inOut: "23 Oca 14:00 → 31 Oca 11:30 · 8 gece",
      room: "Cliff Garden View King Room · kahvaltı dahil",
      ref: "Booking 6209484640 · PIN 1396",
      phone: "+84 968 189 595",
      maps: "https://maps.google.com/?q=Cavella+Phu+Quoc+Resort+Ong+Lang",
      notes: [
        "Girişte 2.000.000 ₫ nakit depozito — çıkışta iade ediliyor",
        "Ücretsiz otopark + wifi, kahvaltı fiyata dahil",
        "Ücretsiz iptal 15 Ocak 23:59'a kadar"
      ]
    },
    {
      key: "saigon",
      name: "OlaStay Serviced Apartments",
      area: "District 4, Ho Chi Minh City",
      addr: "153 Bến Vân Đồn, District 4",
      inOut: "31 Oca 15:00 → 4 Şub 12:00 · 4 gece",
      room: "2 yatak odalı daire · mutfak, çamaşır makinesi, havuz",
      ref: "Booking 5852558795 · PIN 7214",
      phone: "+84 839 686 811",
      maps: "https://maps.google.com/?q=153+Ben+Van+Don+District+4+Ho+Chi+Minh+City",
      notes: [
        "⚠️ Ödeme SADECE NAKİT — kart geçmiyor, önceden ₫ ayırın",
        "Kapıda karşılayacaklar; otopark 200.000 ₫/gün",
        "Ücretsiz iptal 29 Ocak 23:59'a kadar"
      ]
    }
  ],

  // Siteye kırmızı uyarı olarak düşer
  todos: [
    { t: "Phu Quoc → Saigon uçuşu (31 Ocak) henüz alınmadı",
      d: "Elimizde sadece gidiş var (VJ329). 31 Ocak sabahı Phu Quoc'tan Saigon'a dönüş bileti lazım; otel çıkışı 11:30, Saigon girişi 15:00.",
      cta: "Uçuş ara", url: "https://www.google.com/travel/flights?q=PQC%20to%20SGN%2031%20January%202027" },
    { t: "Vietnam e-vizesi alındı mı?",
      d: "Türk pasaportu için e-vize gerekiyor (90 gün, çok girişli, ~25 $). Başvuru birkaç iş günü sürüyor — resmî portaldan yapın, aracı sitelere dikkat.",
      cta: "Resmî e-vize portalı", url: "https://evisa.gov.vn/" },
    { t: "Tết 6 Şubat — dönüş gününüz tatilin ilk günü",
      d: "Resmî tatil 4–10 Şubat. 4 Şubat'ta Saigon trafiği ve havalimanı yoğun olur; uçuş 19:20 ama yola çok erken çıkın. Öncesinde şehir çiçek ve süslerle dolu olacak.",
      cta: null, url: null }
  ],

  money: {
    // Kur uygulama içinde canlı çekilir; bu yalnızca yedek
    fallbackVndPerTry: 760,
    anchors: [
      ["Bir kâse phở", "50.000 ₫"],
      ["Bánh mì", "25.000 ₫"],
      ["Vietnam kahvesi", "35.000 ₫"],
      ["Şişe su", "10.000 ₫"],
      ["Grab, şehir içi 5 km", "60–90.000 ₫"],
      ["Taverna usulü akşam yemeği (3 kişi)", "400–700.000 ₫"]
    ]
  },

  weather: [
    { key: "phuquoc", name: "Phu Quoc", lat: 10.22, lon: 103.96 },
    { key: "saigon",  name: "Saigon",   lat: 10.78, lon: 106.70 }
  ]
};

/* "Yanımda ne var?" — tip: beach | spot | food | park */
const PLACES = [
  /* --- Phu Quoc --- */
  { n: "Cavella Resort",        t: "spot",  la: 10.2560, lo: 103.9220, q: "Cavella Phu Quoc Resort Ong Lang", d: "Evimiz · Ong Lang" },
  { n: "Ong Lang Plajı",        t: "beach", la: 10.2520, lo: 103.9180, q: "Ong Lang Beach Phu Quoc",   d: "Sakin, gün batımı 5/5" },
  { n: "Bai Sao (Sao Beach)",   t: "beach", la: 10.0430, lo: 104.0300, q: "Sao Beach Phu Quoc",        d: "Beyaz kum, sığ · adanın yıldızı" },
  { n: "Bai Khem (Kem Beach)",  t: "beach", la: 10.0330, lo: 104.0180, q: "Khem Beach Phu Quoc",       d: "Yumuşak kum, dalgasız" },
  { n: "Long Beach",            t: "beach", la: 10.1800, lo: 103.9700, q: "Long Beach Phu Quoc",       d: "Uzun kumsal, kafeler" },
  { n: "VinWonders Phu Quoc",   t: "park",  la: 10.3340, lo: 103.8560, q: "VinWonders Phu Quoc",       d: "Tema parkı · tam gün" },
  { n: "Vinpearl Safari",       t: "park",  la: 10.3420, lo: 103.8780, q: "Vinpearl Safari Phu Quoc",  d: "Açık safari · zürafa besleme" },
  { n: "Grand World",           t: "park",  la: 10.3330, lo: 103.8580, q: "Grand World Phu Quoc",      d: "Gondol, gece gösterisi" },
  { n: "Hon Thom teleferik",    t: "park",  la: 10.0330, lo: 104.0100, q: "Sun World Hon Thom Phu Quoc", d: "Dünyanın en uzun deniz teleferiği" },
  { n: "Dinh Cau Kayası",       t: "spot",  la: 10.2133, lo: 103.9553, q: "Dinh Cau Rock Phu Quoc",    d: "Tapınak + gün batımı" },
  { n: "Gece Pazarı (Duong Dong)", t: "food", la: 10.2170, lo: 103.9600, q: "Phu Quoc Night Market Duong Dong", d: "Deniz ürünleri · 17:00–23:00" },
  { n: "Ham Ninh balıkçı köyü", t: "spot",  la: 10.1920, lo: 104.0290, q: "Ham Ninh Fishing Village Phu Quoc", d: "İskele, yengeç" },
  { n: "Sunset Sanato",         t: "food",  la: 10.1540, lo: 103.9650, q: "Sunset Sanato Beach Club Phu Quoc", d: "Heykelli plaj kulübü" },
  { n: "Phu Quoc Havalimanı",   t: "spot",  la: 10.1700, lo: 103.9930, q: "Phu Quoc International Airport", d: "PQC" },

  /* --- Saigon --- */
  { n: "OlaStay (dairemiz)",    t: "spot",  la: 10.7610, lo: 106.7010, q: "153 Ben Van Don District 4 Ho Chi Minh City", d: "District 4 · havuzlu" },
  { n: "Nguyen Hue yaya caddesi", t: "spot", la: 10.7740, lo: 106.7040, q: "Nguyen Hue Walking Street", d: "Tết'te çiçek sokağı 🌸" },
  { n: "Ben Thanh Pazarı",      t: "spot",  la: 10.7725, lo: 106.6980, q: "Ben Thanh Market",           d: "Çarşı · pazarlık şart" },
  { n: "Merkez Postane",        t: "spot",  la: 10.7797, lo: 106.6990, q: "Saigon Central Post Office", d: "Eiffel dokunuşlu klasik" },
  { n: "Bağımsızlık Sarayı",    t: "spot",  la: 10.7772, lo: 106.6955, q: "Independence Palace Ho Chi Minh City", d: "60'lardan kalma zaman kapsülü" },
  { n: "Savaş Kalıntıları Müzesi", t: "spot", la: 10.7797, lo: 106.6922, q: "War Remnants Museum", d: "Ağır içerik — 8 yaşa dikkat" },
  { n: "Bitexco Skydeck",       t: "spot",  la: 10.7717, lo: 106.7044, q: "Bitexco Financial Tower Saigon Skydeck", d: "49. kat manzara" },
  { n: "Su kuklası tiyatrosu",  t: "spot",  la: 10.7790, lo: 106.6900, q: "Golden Dragon Water Puppet Theatre", d: "~50 dk gösteri · çocuk favorisi" },
  { n: "Saigon Hayvanat Bahçesi", t: "park", la: 10.7880, lo: 106.7050, q: "Saigon Zoo and Botanical Gardens", d: "Şehir içi, gölgeli" },
  { n: "Dam Sen Su Parkı",      t: "park",  la: 10.7660, lo: 106.6350, q: "Dam Sen Water Park",         d: "Kaydıraklar · yarım gün" },
  { n: "Cu Chi Tünelleri",      t: "spot",  la: 11.1430, lo: 106.4640, q: "Cu Chi Tunnels",             d: "~2 saat yol · tam gün" },
  { n: "Tan Son Nhat Havalimanı", t: "spot", la: 10.8188, lo: 106.6520, q: "Tan Son Nhat International Airport", d: "SGN" }
];
