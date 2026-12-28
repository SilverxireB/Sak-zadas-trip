# Seyahatler 🧳

Baharözü ailesinin gezi siteleri. Kök dizin bir giriş sayfası; her seyahatin kendi
klasörü, kendi rengi ve kendi uygulaması var.

```
/                 Seyahatler — giriş sayfası (hub.css, hub.js)
/sakiz/           Sakız Adası, 26–28 Temmuz 2026 (tamamlandı)
/vietnam/         Vietnam, 22 Ocak – 5 Şubat 2027 (yaklaşıyor)
/sw.js            Tüm siteler için tek servis çalışanı (çevrimdışı destek)
/manifest.webmanifest
```

## Ortak özellikler

Her gezi sitesi aynı iskeleti paylaşır:

- **Canlı panel** — gezi öncesi geri sayım, gezi sırasında saat + "şu an neredeyiz"
- **Yanımda ne var?** — konum sürekli izlenir, yerler en yakından uzağa sıralanır (internet gerekmez)
- **Şimdi ne yapsak?** — saate, havaya ve konuma bakıp tek öneri verir
- **Hava durumu** — Open-Meteo, önbellekli
- **Bingo** — çocuklar için görev kartları, telefonda kayıtlı kalır
- **Bavul listesi** — işaretler localStorage'da durur
- **Çevrimdışı** — "Ana ekrana ekle" deyince internetsiz de açılır

## Bilgileri güncelleme

Her gezinin tüm rezervasyon bilgisi kendi `data.js` dosyasında. Saat, telefon, otel
değişirse sadece o dosyayı düzenleyin.

Yeni gezi eklemek için: `/<gezi>/` klasörü açın, `hub.js` içindeki `TRIPS` dizisine
bir satır ekleyin, `index.html`'e kartını koyun, `sw.js`'teki `SHELL` listesini genişletin.

## Deploy

Statik site, derleme yok. Vercel'de `main` dalı production'a bağlı.

## Yerelde çalıştırma

```bash
python3 -m http.server 8000
# http://localhost:8000
```
