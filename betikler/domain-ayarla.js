/* ==========================================================
   Carşılaştır - Domain ayarlama betiği (Node, bağımlılık yok)

   Kullanım (proje klasöründe):
     node betikler/domain-ayarla.js carsilastir.com

   Yaptıkları:
   1. Tüm sayfalarda, robots.txt'de ve sayfa-uret.js'te site adresini
      (canonical, og:url, og:image, schema.org) https://<domain>/ yapar.
   2. 404.html'deki /carsilastir/... yollarını /... yapar
      (kendi domaininde site kök klasörde çalışır).
   3. GitHub Pages için CNAME dosyasını yazar.
   4. sayfa-uret.js'i çalıştırır: araç/karşılaştırma sayfaları ve
      sitemap.xml yeni adresle baştan üretilir.

   Tekrar çalıştırılabilir: domain değişirse yenisiyle yeniden çalıştır.
   ========================================================== */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const KOK = path.join(__dirname, '..');
const oku = (dosya) => fs.readFileSync(path.join(KOK, dosya), 'utf8');
const yaz = (dosya, icerik) => fs.writeFileSync(path.join(KOK, dosya), icerik);

/* 1. Domain'i al ve temizle: "https://www.Ornek.com/" → "www.ornek.com".
   Türkçe harfli domainler (ör. carşılaştır.com) internette "xn--..." biçimiyle (punycode)
   çalışır; adreslerde ve CNAME'de bu biçim kullanılır, tarayıcı kullanıcıya Türkçe gösterir. */
const yazilan = (process.argv[2] || '').trim().toLowerCase()
  .replace(/^https?:\/\//, '')
  .replace(/\/.*$/, '');
const girilen = require('url').domainToASCII(yazilan);

if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(girilen)) {
  console.error('Domain yazılmadı veya geçersiz.\nÖrnek: node betikler/domain-ayarla.js carsilastir.com');
  process.exit(1);
}
if (girilen !== yazilan) console.log(`${yazilan} → ${girilen} (Türkçe harfli domainin internetteki yazılışı)`);

const YENI = `https://${girilen}/`;

/* Şu anki adres sayfa-uret.js'teki SITE sabitinden okunur (ilk seferde kullaniciadi.github.io) */
const ureticiKodu = oku('betikler/sayfa-uret.js');
const ESKI = ureticiKodu.match(/const SITE = '([^']+)';/)[1];

/* 2. Elle yazılmış sayfalar + robots.txt + üretici */
const dosyalar = [
  ...fs.readdirSync(KOK).filter((f) => f.endsWith('.html')),
  'robots.txt',
  'betikler/sayfa-uret.js'
];

let degisen = 0;
for (const dosya of dosyalar) {
  const once = oku(dosya);
  let sonra = once.split(ESKI).join(YENI);
  /* 404.html başka klasörlerde de açılabildiği için mutlak yol kullanır */
  if (dosya === '404.html') sonra = sonra.replace(/(["'(])\/carsilastir\//g, '$1/');
  if (sonra !== once) {
    yaz(dosya, sonra);
    degisen++;
  }
}

/* 3. GitHub Pages özel domain dosyası */
yaz('CNAME', `${girilen}\n`);

/* 4. Üretilen sayfaları ve sitemap'i yeni adresle baştan yaz */
execFileSync(process.execPath, [path.join(__dirname, 'sayfa-uret.js')], { stdio: 'inherit' });

console.log(`Adres: ${ESKI} → ${YENI}`);
console.log(`${degisen} dosya güncellendi, CNAME yazıldı (${girilen}).`);
