/* Belgeleri şifreleyip siteye paketler.
   Site herkese açık bir adreste duruyor; vize ve bilet belgelerinde
   pasaport numarası, doğum tarihi ve fotoğraf var. Bu yüzden dosyalar
   repoya ŞİFRELİ giriyor, parolayı sadece aile biliyor.

   AES-256-GCM. Anahtar PBKDF2-SHA256 (200.000 tur) ile paroladan
   türetiliyor; aynı türetme tarayıcıda WebCrypto ile yapılıyor.

   Kullanım:
     node tools/belge-paketle.js <kaynak-klasör> <liste.json> <parola>

   Kaynak dosyalar repoya ASLA girmemeli (.gitignore'da belgeler-kaynak/).
*/
"use strict";
var fs = require("fs"), path = require("path"), crypto = require("crypto");

var ITER = 200000, KEYLEN = 32;
var srcDir = process.argv[2], listFile = process.argv[3], pass = process.argv[4];
if (!srcDir || !listFile || !pass) {
  console.error("Kullanım: node tools/belge-paketle.js <kaynak> <liste.json> <parola>");
  process.exit(1);
}

var repo = path.resolve(__dirname, "..");
var outDir = path.join(repo, "vietnam", "belgeler");
fs.mkdirSync(outDir, { recursive: true });

// Her paketlemede yeni tuz: parola değişmese de dosyalar yeniden şifrelenir
var salt = crypto.randomBytes(16);
var key = crypto.pbkdf2Sync(pass, salt, ITER, KEYLEN, "sha256");

function seal(buf) {
  var iv = crypto.randomBytes(12);
  var c = crypto.createCipheriv("aes-256-gcm", key, iv);
  var ct = Buffer.concat([c.update(buf), c.final(), c.getAuthTag()]);
  return { iv: iv.toString("base64"), data: ct };
}

var MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".pdf": "application/pdf" };

// Eski paketten kalan .bin'leri temizle ki silinen belge sitede kalmasın
fs.readdirSync(outDir).filter(function (f) { return /\.bin$/.test(f); })
  .forEach(function (f) { fs.unlinkSync(path.join(outDir, f)); });

var list = JSON.parse(fs.readFileSync(listFile, "utf8"));
var items = list.map(function (it) {
  var parts = it.parts.map(function (p, i) {
    var src = path.join(srcDir, p.src);
    var buf = fs.readFileSync(src);
    var sealed = seal(buf);
    var name = it.id + "-" + i + ".bin";
    fs.writeFileSync(path.join(outDir, name), sealed.data);
    return {
      name: p.name,
      k: MIME[path.extname(src).toLowerCase()] || "application/octet-stream",
      f: "belgeler/" + name,
      iv: sealed.iv,
      n: buf.length
    };
  });
  return { id: it.id, t: it.t, g: it.g, note: it.note || "", parts: parts };
});

// Parola doğru mu diye koca dosya indirmeden bakabilmek için küçük bir mühür
var check = seal(Buffer.from("belgeler-tamam", "utf8"));

var out =
  "/* OTOMATİK ÜRETİLDİ — tools/belge-paketle.js\n" +
  "   Belge listesi ve şifre çözme bilgileri. Parola BURADA DEĞİL. */\n" +
  "const DOCS = " + JSON.stringify({
    kdf: { salt: salt.toString("base64"), iters: ITER },
    check: { iv: check.iv, data: check.data.toString("base64") },
    items: items
  }, null, 2) + ";\n";

fs.writeFileSync(path.join(repo, "vietnam", "belgeler.js"), out);

var total = items.reduce(function (s, i) {
  return s + i.parts.reduce(function (t, p) { return t + p.n; }, 0);
}, 0);
console.log(items.length + " belge, " + items.reduce(function (s, i) { return s + i.parts.length; }, 0) +
  " dosya, " + Math.round(total / 1024) + " KB şifrelendi.");
items.forEach(function (i) { console.log("  " + i.id + " — " + i.t); });
