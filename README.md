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

## Belgeler (şifreli kasa)

Vize, bilet ve rezervasyon belgeleri `/vietnam/` altında **şifreli** duruyor
(AES-256-GCM, anahtar PBKDF2-SHA256 ile paroladan türetiliyor). Site herkese
açık bir adreste olduğu için asılları repoya hiç girmiyor.

Yeni belge eklemek için:

1. Dosyaları bir klasöre koyun (repo dışında; `belgeler-kaynak/` gitignore'da).
   PDF ise ekranda göstermek üzere bir de JPEG üretin:
   `pdftoppm -jpeg -r 200 -jpegopt quality=82 belge.pdf belge`
2. `tools/belgeler.json` dosyasına kaydı ekleyin.
3. Paketleyin: `node tools/belge-paketle.js <kaynak-klasör> tools/belgeler.json '<parola>'`
4. `sw.js` içindeki SHELL listesine yeni `.bin` adlarını ekleyin ve
   `CACHE` sürümünü artırın (çevrimdışı çalışsın diye).

Komut `vietnam/belgeler/*.bin` dosyalarını ve `vietnam/belgeler.js`
listesini baştan üretir; parola hiçbir dosyaya yazılmaz.
