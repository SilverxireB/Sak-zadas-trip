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
      from: "2027-01-23T09:00:00+07:00", to: "2027-01-31T18:00:00+07:00", mood: "island" },
    { key: "saigon", name: "Saigon", sub: "Şehir günleri · District 4",
      from: "2027-01-31T18:00:00+07:00", to: "2027-02-04T16:00:00+07:00", mood: "city" },
    { key: "donus", name: "Dönüş", sub: "Saigon → Aşkabat → İstanbul",
      from: "2027-02-04T16:00:00+07:00", to: "2027-02-05T05:45:00+03:00", mood: "night" }
  ],

  /* Uçuşlar — saatler her havalimanının YEREL saati */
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

    { dir: "back", code: "VJ332", line: "VietJet", from: "Phu Quoc PQC", to: "Saigon SGN T1",
      dep: "2027-01-31T18:00:00+07:00", arr: "2027-01-31T19:05:00+07:00",
      note: "Trip.com 1653720097641437 · 20 kg × 3 · iç hat T1" },
    { dir: "back", code: "T5654", line: "Turkmenistan", from: "Saigon SGN", to: "Aşkabat ASB",
      dep: "2027-02-04T19:20:00+07:00", arr: "2027-02-05T01:00:00+05:00", note: "Tết tatilinin ilk günü — erken çıkın" },
    { dir: "back", code: "T5915", line: "Turkmenistan", from: "Aşkabat ASB", to: "İstanbul IST",
      dep: "2027-02-05T03:40:00+05:00", arr: "2027-02-05T05:45:00+03:00", note: "Sabah 05:45'te evdeyiz" }
  ],
  flightNote: "Turkmenistan 46 kg · VietJet 20 kg kişi başı (+7 kg kabin) · 1.783 $ + 8.509 ₺ ödendi. Tüm biletler alındı.",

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

  /* E-vizeler alındı — 26 Aralık 2026 */
  visas: {
    validFrom: "23 Ocak 2027", validTo: "10 Şubat 2027",
    entries: "TEK GİRİŞ", purpose: "Turist",
    people: [
      { who: "Doğan", no: "110470534/EV", code: "E261224TURU2635608544" },
      { who: "Gizem", no: "110470781/EV", code: "E261224TURU3224879604" },
      { who: "Doğa",  no: "110470674/EV", code: "E261224TURU4246699744" }
    ],
    notes: [
      "Vizeler <b>tek girişli</b>: Vietnam'dan bir kez çıkılır, geri girilmez. Bizim rotada sorun yok — Phu Quoc ↔ Saigon iç hat.",
      "Geçerlilik <b>23 Ocak'ta başlıyor</b>, uçağımız Saigon'a 23 Ocak 02:40'ta iniyor. Uyuyor ama payı yok; uçuş bir gün öne alınırsa vize geçersiz olur.",
      "10 Şubat'a kadar geçerli, biz 4 Şubat'ta çıkıyoruz — 6 gün pay var.",
      "Üç PDF'i de <b>yazdırıp</b> yanınızda bulundurun. Telefonda da olsun ama kâğıt isteyebiliyorlar."
    ]
  },

  todos: [
    { id: "nakit", t: "Nakit ₫ planı",
      d: "Saigon dairesi sadece nakit (7.005.566 ₫) + Phu Quoc depozitosu (2.000.000 ₫). Toplam ~9 milyon ₫ hazır olmalı.",
      cta: null, url: null },
    { id: "gecvaris", t: "OlaStay'e geç varışı haber verin",
      d: "Daire girişi 15:00 yazıyor ama uçuş 19:05'te iniyor; apartmana ~20:00'de varacaksınız. Karşılayan kimse olmazsa kapıda kalırsınız.",
      cta: "Ara", url: "tel:+84839686811" }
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

  /* Uygulamalar — Android'de yüklüyse uygulamayı açar (pkg), değilse siteye düşer */
  apps: [
    /* Android'de önce uygulamanın kendi şeması denenir (scheme), açılmazsa
       store:true olanlar Play Store kartına düşer — orada "Aç" tuşu var.
       Böylece en kötü ihtimalde tek dokunuş fazladan, işe yaramaz bir
       tanıtım sayfası değil. uri verilenler doğrudan o şemayla açılır. */
    { n: "Grab", d: "Taksi, motor taksi, yemek", u: "https://www.grab.com/vn/en/",
      /* grab://open tek başına yönlendiriciyi açıp kapanıyor; screenType şart.
         BOOKING değeri Grab'ın kendi kampanya bağlantılarında geçiyor. */
      e: "🚗", c: "#00b14f", pkg: "com.grabtaxi.passenger",
      scheme: "grab://open?screenType=BOOKING", store: true },
    { n: "Klook", d: "Park ve tur bileti", u: "https://www.klook.com/",
      e: "🎟️", c: "#ff5a2d", pkg: "com.klook", scheme: "klook://home", store: true },
    { n: "Maps", d: "Çevrimdışı harita indir", u: "https://maps.google.com/",
      e: "🗺️", c: "#34a853", uri: "geo:10.2270,103.9570?z=10" },
    { n: "Çeviri", d: "Vietnamca paketini önceden indir", u: "https://translate.google.com/?sl=tr&tl=vi",
      e: "🌐", c: "#4285f4", pkg: "com.google.android.apps.translate", store: true },
    { n: "Booking", d: "Otel onayları", u: "https://www.booking.com/mytrips.html",
      e: "🏨", c: "#1a4fa0", pkg: "com.booking", scheme: "booking://mytrips" },
    { n: "Trip.com", d: "İç hat bileti", u: "https://tr.trip.com/",
      e: "🎫", c: "#287dfa", pkg: "ctrip.english", store: true },
    { n: "Xanh SM", d: "Elektrikli taksi — Grab alternatifi", u: "https://xanhsm.com/",
      e: "🔋", c: "#1aa36b" },
    { n: "VietJet", d: "VJ329 check-in · 7T9WNA", u: "https://www.vietjetair.com/en/checkin",
      e: "✈️", c: "#e4002b" }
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

/* ============================================================
   14 GÜNLÜK PLAN — her gün sabah / öğleden sonra / akşam
   "swap" = o gün canınız istemezse alternatifi
   ============================================================ */
const DAYS = [
  {
    d: "2027-01-22", leg: "yol", t: "Yola çıkıyoruz", e: "🛫",
    b: [
      ["Sabah", "07:20 İstanbul kalkış. Havalimanında <b>en geç 05:00</b>'te olun — 3 kişi, 46 kg bagaj, dış hat."],
      ["Öğleden sonra", "13:00 Aşkabat. 4 sa 20 dk bekleme. Terminal küçük ve sakin; Doğa'nın tableti ve atıştırmalığı el çantasında olsun."],
      ["Akşam", "17:20 Aşkabat kalkış, 9 saatlik gece uçuşu. Yemekten sonra ışıkları kapatıp uyumaya çalışın."]
    ],
    tip: "Vietnam Türkiye'den <b>4 saat ileri</b>. Uçakta Vietnam saatine göre uyursanız ilk gün çok daha rahat geçer."
  },
  {
    d: "2027-01-23", leg: "phuquoc", t: "Varış — hiçbir şey yapmama günü", e: "🌴",
    b: [
      ["Gece", "02:40 Saigon. Pasaport kontrolü (e-vize çıktıları elde), bagaj, sonra iç hat terminaline geçiş. Acele etmeyin ama oyalanmayın da — 4 saatiniz var."],
      ["Sabah", "06:50 VJ329 → 07:55 Phu Quoc. Otele ~25 dk. Oda 14:00'te hazır; bagajı bırakıp kahvaltıya oturun."],
      ["Öğleden sonra", "Havuz, deniz, kısa bir uyku. 24 saattir yoldasınız — bugüne program koymayın."],
      ["Akşam", "Otelde erken yemek, 21:00'de yatak."]
    ],
    tip: "Girişte <b>2.000.000 ₫ nakit depozito</b> isteyecekler. Çıkışta geri alıyorsunuz, makbuzu saklayın."
  },
  {
    d: "2027-01-24", leg: "phuquoc", t: "Adaya ısınma", e: "🏖️",
    b: [
      ["Sabah", "Uzun kahvaltı, sonra kapının önündeki <b>Ong Lang plajı</b>. Sakin, ağaç gölgeli, deniz sığ."],
      ["Öğleden sonra", "Havuz ve gölge. eSIM/SIM ve Grab hesabını burada test edin, şehre inmeden önce çalıştığından emin olun."],
      ["Akşam", "Ong Lang'daki plaj lokantalarından birinde gün batımı yemeği — batı kıyısı, güneş denize iniyor."]
    ],
    tip: "Güneş 10:00–15:00 arası çok sert. Doğa'ya rashguard, hepinize 50+ krem.",
    swap: "Hâlâ yorgunsanız bugünü de tamamen otelde geçirin — program kaçmaz, 8 gününüz var."
  },
  {
    d: "2027-01-25", leg: "phuquoc", t: "VinWonders — tam gün", e: "🎢",
    b: [
      ["Sabah", "09:00'da kapıda olun, sabah kuyruk yok. Önce su parkı bölümü, serinken."],
      ["Öğleden sonra", "En sıcak saatlerde akvaryum ve kapalı alanlar. Öğle yemeği park içinde."],
      ["Akşam", "Gösteri varsa kalın, yoksa otele dönüp erken yemek — gün yorucu geçecek."]
    ],
    tip: "Mayo, yedek kıyafet, havlu, su ayakkabısı. Bileti <b>Klook'tan önceden</b> alın, kapıdan ucuza geliyor. Bazı oyunlarda boy sınırı var, girişte panoya bakın."
  },
  {
    d: "2027-01-26", leg: "phuquoc", t: "Yavaş gün + Duong Dong akşamı", e: "🦑",
    b: [
      ["Sabah", "Plaj ve havuz. Dünkü parktan sonra herkesin buna ihtiyacı olacak."],
      ["Öğleden sonra", "Duong Dong'a inin. Balık sosu fabrikası ya da inci çiftliği — ikisi de kısa durak, yarım saatlik."],
      ["Akşam", "<b>Dinh Cau kayasında gün batımı</b>, sonra yürüme mesafesindeki gece pazarında deniz ürünleri."]
    ],
    tip: "Gece pazarında canlı seçip tarttırıyorsunuz: <b>kilo fiyatını tartıdan önce sorun ve teyit edin.</b> En sık yaşanan sürpriz bu."
  },
  {
    d: "2027-01-27", leg: "phuquoc", t: "Güney: Bai Sao + teleferik", e: "🚡",
    b: [
      ["Sabah", "08:30'da çıkın. <b>Bai Sao</b>'ya ~45 dk. Un gibi beyaz kum, uzun süre sığ turkuaz su — Doğa için adanın en iyi plajı. Tur otobüsleri öğleden sonra geliyor, erken olun."],
      ["Öğleden sonra", "Hon Thom teleferiği, Bai Sao'ya yakın. 8 km deniz üstünde; altınızda balıkçı tekneleri, karşıda su parkı."],
      ["Akşam", "Dönüş yolunda An Thoi'de balık, sonra otele."]
    ],
    tip: "Ocak'ta deniz durgun, şnorkel için en iyi dönem.",
    swap: "Teleferik rüzgârda kapanabiliyor — çıkmadan önce açık mı diye sorun. Kapalıysa <b>Bai Khem</b>'e geçin, 10 dakika uzakta ve dalgasız."
  },
  {
    d: "2027-01-28", leg: "phuquoc", t: "Safari + Grand World", e: "🦒",
    b: [
      ["Sabah", "Vinpearl Safari açılışta (09:00) — otobüsle hayvanların arasından geçiyorsunuz, zürafa besleme bölümü çocukların favorisi. Yarım gün yeter."],
      ["Öğleden sonra", "Otele dönün, havuz, en sıcak saatleri geçirin."],
      ["Akşam", "Grand World — kanalda gondol, bambu müzesi, açık hava gösterisi. Gündüz boş, akşam canlanıyor."]
    ],
    tip: "Safari ve Grand World yan yana ama aralarında otele dönüp duş almak günü çok daha rahat kılıyor."
  },
  {
    d: "2027-01-29", leg: "phuquoc", t: "Kuzey keşfi", e: "🌶️",
    b: [
      ["Sabah", "Kuzeye doğru: biber çiftliği ve arı çiftliği. Yol boyunca duraklar, hepsi kısa."],
      ["Öğleden sonra", "Ganh Dau / Vung Bau tarafında sakin bir plajda öğle yemeği ve yüzme."],
      ["Akşam", "Otelde yemek, erken yatış."]
    ],
    tip: "Phu Quoc biberi ve kaju iyi hediyelik — çiftlikten almak pazardan hem ucuz hem taze.",
    swap: "Canınız yol istemiyorsa bugünü tamamen plaj günü yapın; kuzey kaçmaz."
  },
  {
    d: "2027-01-30", leg: "phuquoc", t: "Adaya veda", e: "🐚",
    b: [
      ["Sabah", "Ham Ninh balıkçı köyü — ahşap iskele, buharda yengeç, sakin bir sabah."],
      ["Öğleden sonra", "Son plaj ve havuz. Dönüşte bavulları toplayın."],
      ["Akşam", "Bu 8 günde sevdiğiniz yerde son akşam yemeği."]
    ],
    tip: "Yarın akşam uçuş var ama gün adada geçecek. Yine de bavulları bu akşam toplayın: <b>2.000.000 ₫ depozitoyu çıkışta geri almayı unutmayın</b> ve nakitleri Saigon için ayırın."
  },
  {
    d: "2027-01-31", leg: "saigon", t: "Adada son gün, akşam Saigon", e: "🛫",
    b: [
      ["Sabah", "Son kahvaltı, son deniz. Odadan 11:30'da çıkıyoruz ama <b>otelde kalabiliriz</b> — bavulları resepsiyona bırakıp havuzu ve sahili kullanın."],
      ["Öğleden sonra", "Acelesiz bir öğle yemeği. <b>16:30 gibi havalimanına</b> doğru yola çıkın: ~35 dk yol, iç hatta 45 dk önce olmak yeter. Duş imkânı varsa uçuştan önce kullanın."],
      ["Akşam", "<b>VJ332 · 18:00 → 19:05</b>, Tan Son Nhat <b>T1 (iç hat)</b>. Grab'i terminalden çağırın, District 4'e ~30-40 dk. Daireye ~20:00'de varırsınız — <b>7.005.566 ₫ nakit</b> elinizde hazır olsun, kart geçmiyor."]
    ],
    tip: "Geç varış: OlaStay'e önceden haber verin (girişi 15:00 yazıyor, biz 20:00'de geleceğiz). Doğa uçakta acıkır — havalimanında bir şeyler atıştırın, Saigon'da yemek arayışı 21:00'i bulur.",
    swap: "Yorgunsanız ilk akşam dışarı çıkmayın. Nguyen Hue yaya caddesi yarın da orada; daireye yerleşip erken yatmak kötü bir plan değil."
  },
  {
    d: "2027-02-01", leg: "saigon", t: "Şehir klasikleri", e: "💌",
    b: [
      ["Sabah", "Merkez Postane ve karşısındaki Notre Dame. <b>Doğa buradan eve kartpostal atsın</b> — gezinin en güzel hatırası olabilir."],
      ["Öğleden sonra", "Bağımsızlık Sarayı. 1960'larda donmuş bir bina; bodrumdaki komuta merkezi ve çatıdaki helikopter çocuk için en iyi kısmı."],
      ["Akşam", "Su kuklası gösterisi (~50 dk, dil gerekmiyor), sonra Ben Thanh çevresinde sokak yemeği."]
    ],
    tip: "Öğle sıcağında kapalı mekânlarda olun. Su kuklası biletini sabahtan alın, akşam seansları doluyor."
  },
  {
    d: "2027-02-02", leg: "saigon", t: "Mekong Deltası — tam gün", e: "🛶",
    b: [
      ["Sabah", "08:00 civarı tur kalkışı, şehirden ~2 saat yol."],
      ["Öğleden sonra", "Sampan kayıkla hindistancevizi kanalları, meyve bahçesi, şeker atölyesi, bal çayı."],
      ["Akşam", "~18:00 şehre dönüş. Daire yakınında hafif bir yemek, erken yatış."]
    ],
    tip: "Şapka, güneş kremi, sivrisinek kovucu. Tur almak en pratiği — kendi başınıza gitmek yarım gün daha sürer.",
    swap: "Tarih ağır bassın derseniz <b>Cu Chi Tünelleri</b>. Ama ikisi aynı güne sığmaz, araları 4 saat. Doğa için Mekong daha eğlenceli."
  },
  {
    d: "2027-02-03", leg: "saigon", t: "Doğa günü + Tết havası", e: "🌸",
    b: [
      ["Sabah", "Dam Sen su parkı (kaydıraklar) ya da Saigon Hayvanat Bahçesi (şehir içi, gölgeli). Doğa seçsin."],
      ["Öğleden sonra", "Dinlenme ve hediyelik alışverişi. Ben Thanh'ta pazarlık: ilk fiyatın üçte birinden başlayıp yarısında anlaşın."],
      ["Akşam", "<b>Şehir Tết süslerinde.</b> Nguyen Hue çiçek sokağı kuruluyor, her yerde kumquat ağaçları ve kırmızı fenerler. Gezinin en güzel fotoğraf gecesi."]
    ],
    tip: "Bavulu <b>bu akşam</b> toplayın. Yarın vakit olmayacak."
  },
  {
    d: "2027-02-04", leg: "saigon", t: "Son gün — havalimanı", e: "🚕", hot: true,
    b: [
      ["Sabah", "Daire çıkışı 12:00. Bagajı resepsiyonda bırakıp son bir tur atın."],
      ["Öğleden sonra", "Son yemek, kalan ₫'u harcayın. <b>15:30'da havalimanı yolunda olun.</b>"],
      ["Akşam", "19:20 T5654 kalkış. Aşkabat'ta 01:00'de iniş."]
    ],
    tip: "⚠️ Bugün <b>Tết tatilinin ilk günü</b> — herkes memleketine gidiyor, trafik ağır ve havalimanı yoğun. 15:30 pazarlık konusu değil."
  },
  {
    d: "2027-02-05", leg: "donus", t: "Eve dönüş", e: "🏠",
    b: [
      ["Gece", "01:00 Aşkabat, 03:40 kalkış."],
      ["Sabah", "05:45 İstanbul. Hoş geldiniz — 14 gün, iki ada iki şehir, bir sürü phở."]
    ],
    tip: "Aşkabat aktarmasında soğuk olabiliyor, ince kaban el çantasında kalsın."
  }
];

/* Plan tutmazsa diye yedek fikirler */
const SPARE = [
  { e: "😴", t: "Hiçbir şey yapmama", d: "Havuz, kitap, uzun kahvaltı. 8 günlük adada bu da bir plan — hatta çoğu zaman en iyisi." },
  { e: "🏖️", t: "Bai Khem", d: "Güneyin diğer yıldızı: yumuşak kum, dalgasız deniz. Teleferiğe yakın." },
  { e: "🌊", t: "Long Beach", d: "Uzun kumsal, sıra sıra kafe ve şezlong. Duong Dong'a yürüme mesafesi." },
  { e: "🐠", t: "Şnorkel turu", d: "An Thoi takımadaları. Ocak'ta deniz en durgun dönemde." },
  { e: "🌳", t: "Milli park ormanı", d: "Adanın kuzeyi, serin ve gölgeli. Kısa yürüyüş parkurları." },
  { e: "🏛️", t: "Savaş Kalıntıları Müzesi", d: "Saigon'un en önemli durağı ama 8 yaş için ağır. Bahçedeki uçak ve tankları gezip üst katları atlayın." }
];

/* ------------------------------------------------------------------
   ALINACAK BİLETLER — araştırmayla doldurulmuş karar kartları.
   Fiyatlar Aralık 2026 taramasıdır ve kaynaklar arasında oynuyor;
   her kartta "almadan önce teyit et" notu var. Uydurma yok: emin
   olmadığım yerde soru olarak bırakıldı.
   ------------------------------------------------------------------ */
const TICKETS = [
  {
    id: "ucus",
    e: "✅",
    t: "Phu Quoc → Saigon · alındı",
    badge: "TAMAM",
    good: true,
    lede: "Gezinin bütün biletleri artık elimizde.",
    rows: [
      ["Uçuş", "VietJet <b>VJ332</b> · 31 Ocak 18:00 → 19:05"],
      ["Terminal", "Phú Quốc → Tân Sơn Nhất <b>T1 (iç hat)</b>"],
      ["Bagaj", "Kişi başı <b>20 kg</b> + 7 kg kabin → toplam 60 kg"],
      ["Kayıt", "Trip.com 1653720097641437 · 8.508,86 ₺ (3 kişi)"]
    ],
    best: "Bagaj yettiği için doğru tercih",
    why: "Yanınızda 46 kg var, hak 60 kg — ek bagaj ücreti ödemeyeceksiniz. Akşam uçuşu " +
      "adada tam bir gün daha kazandırıyor: oda 11:30'da boşalsa da otelde kalıp havuzu ve " +
      "sahili kullanabilirsiniz. Karşılığında ilk Saigon akşamı gidiyor — daireye ~20:00'de " +
      "varacaksınız, o akşamı yolculuk akşamı sayın.",
    notes: [
      "<b>Daireye geç varış:</b> OlaStay girişi 15:00 yazıyor, siz 20:00'de geleceksiniz. " +
      "Önceden haber verin ve <b>7.005.566 ₫ nakdi</b> ayrı bir zarfta hazır tutun — " +
      "kart geçmiyor, gece saatinde bankamatik aramak istemezsiniz.",
      "<b>Havalimanında yiyin:</b> 19:05 inişten sonra bavul, Grab ve yol derken daire 20:00'yi " +
      "bulur. Doğa için PQC'de bir şeyler atıştırmak, Saigon'da 21:00'de yemek aramaktan iyi."
    ],
    cta: { l: "Rezervasyonu aç", u: "https://tr.trip.com/flightsorder/vieworder?orderid=1653720097641437" }
  },
  {
    id: "parklar",
    e: "🎢",
    t: "VinWonders · Safari · Grand World",
    lede: "Planda 25 Ocak VinWonders, 28 Ocak Safari + Grand World var.",
    rows: [
      ["2 günlük kombo", "1.700.000 ₫ yetişkin · 1.300.000 ₫ çocuk — Grand World dahil"],
      ["1 günlük kombo", "1.500.000 ₫ · 1.100.000 ₫ — ama ikisi aynı gün olmalı"],
      ["Tek tek", "VinWonders ~1.050.000 ₫ · Safari 850.000 – 950.000 ₫"]
    ],
    best: "2 günlük kombo planımıza birebir oturuyor",
    why: "Parkları iki ayrı güne yaydığımız için 1 günlük kombo işimize yaramaz. 2 günlük kombo " +
      "hem Grand World'ü kapsıyor (zaten 28'inde oraya gidiyoruz) hem de tek tek almaktan ucuz.",
    notes: [
      "<b>Satın almadan şunu sorun:</b> 2 günlük kombonun iki günü <b>ardışık</b> olmak zorunda mı? " +
      "Planda 25 ile 28 arasında üç gün var. Zorunluysa ya günleri yan yana getiririz ya tek tek alırız.",
      "<b>Çocuk fiyatı yaşa değil boya göre:</b> 100–140 cm arası çocuk tarifesi. Doğa 8 yaşında, " +
      "muhtemelen bu aralıkta — gitmeden boyunu ölçün, kasada tartışma çıkmasın."
    ],
    cta: { l: "VinWonders resmî site", u: "https://vinwonders.com/en/" }
  },
  {
    id: "teleferik",
    e: "🚡",
    t: "Hon Thom teleferiği",
    lede: "27 Ocak planında, Bai Sao'dan sonra.",
    rows: [
      ["Fiyat", "850.000 ₫ yetişkin · 700.000 ₫ çocuk (1 – 1,4 m)"],
      ["Dahil", "Gidiş-dönüş teleferik + Aquatopia su parkı + Exotica"],
      ["Uzunluk", "Dünyanın en uzun deniz üstü teleferiği, ~8 km"]
    ],
    notes: [
      "Bilet su parkını da kapsıyor — <b>mayo ve havlu götürün</b>, yoksa yarısını boşa harcarız.",
      "<b>Çalışma saatleri kaynaklara göre değişiyor</b> (bazıları 09:00–17:00 diyor, bazıları " +
      "aralıklı seanslar). Gitmeden önce o günün saatini doğrulayın; sabah gidip kapalı bulmayalım."
    ],
    cta: null
  }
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
