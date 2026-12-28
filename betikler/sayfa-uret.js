/* ==========================================================
   Carşılaştır - Ayrı sayfa üretici
   Her araç ve seçilmiş karşılaştırmalar için hazır HTML sayfaları üretir.
   Böylece Google "BMW 320i özellikleri" veya "Egea vs Corolla" aramalarında
   sayfaları bulabilir ve WhatsApp'ta paylaşınca önizleme (başlık, foto) görünür.

   Çalıştırmak için (Node.js 18+ yeterli, ek paket gerekmez):
     node betikler/sayfa-uret.js

   Üretilenler (her çalıştırmada silinip baştan yazılır):
     arac/<id>.html                  → her model için 1 sayfa
     karsilastir/<a>-vs-<b>.html     → seçilen karşılaştırmalar
     js/veri-sayfalar.js             → hangi karşılaştırmanın sayfası var (paylaş butonu için)
     sitemap.xml                     → tüm sayfalar

   Veri (veri-arabalar.js, veri-motorlar.js, veri-fotograflar.js) değişince yeniden çalıştırın.
   Domain alınınca SITE değerini değiştirip yeniden çalıştırın.
   ========================================================== */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SITE = 'https://xn--carlatr-tfbd96bd.com/';
const BUGUN = new Date().toISOString().slice(0, 10);
const KOK = path.join(__dirname, '..');
const oku = (dosya) => fs.readFileSync(path.join(KOK, dosya), 'utf8');
const yaz = (dosya, icerik) => {
  fs.mkdirSync(path.dirname(path.join(KOK, dosya)), { recursive: true });
  fs.writeFileSync(path.join(KOK, dosya), icerik);
};
const guvenli = (metin) => String(metin).replace(/[&<>"']/g, (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[k]));
const sayi = (deger) => Number(deger).toLocaleString('tr-TR');

/* ---------- 1. Site dosyalarını tarayıcı yokmuş gibi çalıştır ---------- */
/* Sayfadaki çizim kodu (arac.js, karsilastir.js) burada da aynen kullanılır,
   böylece ayrı sayfalar sitedeki görünümle birebir aynı olur. */
const alan = { innerHTML: '', dataset: {}, classList: { add() {} }, addEventListener() {} };
const meta = { content: '' };
const baglam = {
  window: {},
  URL,
  URLSearchParams,
  location: { search: '' },
  document: {
    title: '',
    getElementById: (id) => (id === 'arac-alani' ? alan : null),
    querySelector: (secici) => (secici.startsWith('meta') ? meta : null),
    addEventListener() {}
  }
};
vm.createContext(baglam);
['js/veri-arabalar.js', 'js/veri-motorlar.js', 'js/veri-fotograflar.js', 'js/yakit.js', 'js/karsilastir.js']
  .forEach((dosya) => vm.runInContext(oku(dosya), baglam, { filename: dosya }));

const { ARABA_MARKALARI, MOTOR_MARKALARI, FOTOGRAF_KAYNAKLARI } = vm.runInContext('({ ARABA_MARKALARI, MOTOR_MARKALARI, FOTOGRAF_KAYNAKLARI })', baglam);
const { sonucHtml, KATEGORILER } = baglam.window.Karsilastirma;
const aracKodu = new vm.Script(oku('js/arac.js'), { filename: 'js/arac.js' });

/* Tüm modeller tek listede: { kategori, marka, model } */
const HEPSI = [];
[['araba', ARABA_MARKALARI], ['motor', MOTOR_MARKALARI]].forEach(([kategori, markalar]) => {
  markalar.forEach((marka) => marka.modeller.forEach((model) => HEPSI.push({ kategori, marka, model })));
});
const bul = (id) => HEPSI.find((x) => x.model.id === id);

/* ---------- 2. Hangi karşılaştırmaların sayfası olacak ---------- */
/* Her model için: aynı kategoride, başka markadan, aynı kasa/sınıfta,
   fiyatı en yakın 2 rakip (eski modelle yeni model, elektrikliyle benzinli zor eşleşir). Ana sayfadaki popüler karşılaştırmalar da eklenir. */
const fiyatOf = (m) => m.fiyat ?? m.ikinciEl;
const ciftler = [];
const ciftVar = (a, b) => ciftler.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const ciftEkle = (a, b) => { if (a !== b && !ciftVar(a, b)) ciftler.push([a, b]); };

const anaSayfa = oku('index.html');
for (const [, a, b] of anaSayfa.matchAll(/href="karsilastir\/([a-z0-9-]+?)-vs-([a-z0-9-]+)"/g)) ciftEkle(a, b);

/* Daha önce yayımlanan karşılaştırmalar da korunur: yeni model eklenince rakip seçimi değişse bile
   Google'daki ve paylaşılmış bağlantılar kırılmaz. */
const eskiKlasor = path.join(KOK, 'karsilastir');
if (fs.existsSync(eskiKlasor)) {
  fs.readdirSync(eskiKlasor).sort().forEach((dosya) => {
    const [a, b] = dosya.replace(/\.html$/, '').split('-vs-');
    if (HEPSI.some((x) => x.model.id === a) && HEPSI.some((x) => x.model.id === b)) ciftEkle(a, b);
  });
}

HEPSI.forEach(({ kategori, marka, model }) => {
  const grup = (m) => (kategori === 'araba' ? m.kasa : m.sinif);
  const elektrik = (m) => m.yakit === 'Elektrik';
  let adaylar = HEPSI.filter((x) => x.kategori === kategori && x.marka.id !== marka.id && grup(x.model) === grup(model));
  if (adaylar.length < 2) adaylar = HEPSI.filter((x) => x.kategori === kategori && x.marka.id !== marka.id);
  adaylar
    .map((x) => ({ x, puan: Math.abs(Math.log(fiyatOf(x.model) / fiyatOf(model))) + (elektrik(x.model) !== elektrik(model) ? 0.5 : 0) + ((x.model.fiyat == null) !== (model.fiyat == null) ? 0.7 : 0) }))
    .sort((p, q) => p.puan - q.puan)
    .slice(0, 2)
    .forEach(({ x }) => ciftEkle(model.id, x.model.id));
});
const slug = (a, b) => `${a}-vs-${b}`;

/* ---------- 3. Sayfa kalıbı ---------- */
/* arac.html kalıp olarak kullanılır: üst menü, alt bilgi ve stiller aynı kalır.
   Sayfalar alt klasörde olduğu için <base href="../"> ile tüm bağlantılar kök klasöre göre çalışır. */
const kalip = oku('arac.html');

/* Google için sayfa yolu (BreadcrumbList): arama sonucunda "Carşılaştır › Araba › BMW 320i" görünür.
   yol: [[ad, adres], ...]; son öğe sayfanın kendisidir. */
function yolBilgisi(yol) {
  const veri = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: yol.map(([isim, adres], i) => ({ '@type': 'ListItem', position: i + 1, name: isim, item: `${SITE}${adres}` }))
  };
  /* "<" kaçırılır ki metin </script> ile etiketi kapatamasın */
  return `  <script type="application/ld+json">${JSON.stringify(veri).replace(/</g, '\\u003c')}</script>\n`;
}

/* Paylaşım görseli (og:image) her sayfada kare logo: WhatsApp onu yazının yanında küçük gösterir */
function sayfaYap({ klasor, ad, baslik, aciklama, yol, yolAdi, main, scriptler }) {
  const adres = `${SITE}${klasor}/${ad}`;
  let html = kalip
    .replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n  <base href="../">')
    .replace(/<title>[^<]*<\/title>/, `<title>${guvenli(baslik)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${guvenli(aciklama)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${adres}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${guvenli(baslik)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${guvenli(aciklama)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${adres}">`)
    .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${SITE}img/paylas-logo.jpg">`)
    .replace('href="#icerik"', `href="${klasor}/${ad}#icerik"`)
    .replace('</head>', `${yolBilgisi([...yol, [yolAdi, `${klasor}/${ad}`]])}</head>`)
    .replace(/<main id="icerik">[\s\S]*<\/main>/, `<main id="icerik">\n${main}\n  </main>`);
  html = html.replace(/  <!-- Sayfa sonunda yüklenir[\s\S]*<\/body>/, `  <!-- Sayfa sonunda yüklenir: içerik ekran ilk çizilmeden hazır olur -->\n${scriptler.map((s) => `  <script src="${s}"></script>`).join('\n')}\n</body>`);
  return `<!-- Bu sayfa betikler/sayfa-uret.js ile üretildi. Elle düzenlemeyin; veriyi değiştirip betiği yeniden çalıştırın. -->\n${html}`;
}

const karsilastirmaLinkleri = (liste, baslik) => (liste.length ? `
    <section class="container diger-karsilastirmalar">
      <h2>${baslik}</h2>
      <ul>
        ${liste.map(([a, b]) => `<li><a href="karsilastir/${slug(a, b)}">${guvenli(bul(a).model.tamAd)} <span class="text-accent">vs</span> ${guvenli(bul(b).model.tamAd)}</a></li>`).join('\n        ')}
      </ul>
    </section>` : '');

/* ---------- 4. Araç sayfaları ---------- */
fs.rmSync(path.join(KOK, 'arac'), { recursive: true, force: true });
fs.rmSync(path.join(KOK, 'karsilastir'), { recursive: true, force: true });

HEPSI.forEach(({ kategori, model }) => {
  baglam.location.search = `?id=${model.id}`;
  alan.innerHTML = '';
  aracKodu.runInContext(baglam);

  const ilgili = ciftler.filter(([a, b]) => a === model.id || b === model.id);
  const main = `
    <section class="container arac-detay hazir" id="arac-alani" data-id="${guvenli(model.id)}" aria-live="polite">${alan.innerHTML}
    </section>${karsilastirmaLinkleri(ilgili, `${guvenli(model.tamAd)} karşılaştırmaları`)}`;

  yaz(`arac/${model.id}.html`, sayfaYap({
    klasor: 'arac',
    ad: model.id,
    baslik: baglam.document.title,
    aciklama: meta.content,
    yol: [['Ana Sayfa', ''], [kategori === 'araba' ? 'Araba' : 'Motor', KATEGORILER[kategori].sayfa]],
    yolAdi: model.tamAd,
    main,
    scriptler: ['js/main.js', 'js/veri-arabalar.js', 'js/veri-motorlar.js', 'js/veri-fotograflar.js', 'js/yakit.js', 'js/arac.js']
  }));
});

/* ---------- 5. Karşılaştırma sayfaları ---------- */
function aracKarti(x) {
  const { kategori, marka, model } = x;
  const ayar = KATEGORILER[kategori];
  const foto = FOTOGRAF_KAYNAKLARI[model.id]
    ? `<figure class="secilen-foto foto"><img src="${ayar.klasor}${model.id}.webp" alt="${guvenli(model.tamAd)} fotoğrafı" width="800" height="450" decoding="async"><figcaption>Görsel temsilidir.</figcaption></figure>`
    : `<figure class="secilen-foto foto foto-yok" data-tur="${kategori}"></figure>`;
  return `
          <div class="yuva-govde">
            ${foto}
            <div class="secilen-baslik">
              <img src="${guvenli(marka.logo)}" alt="" width="36" height="36">
              <div>
                <h2>${guvenli(model.ad)}</h2>
                <p>${guvenli(marka.ad)} · ${guvenli(model.seri)}</p>
              </div>
            </div>
            <ul class="etiketler">${ayar.etiketler.filter((a) => model[a]).map((a) => `<li>${guvenli(model[a])}</li>`).join('')}</ul>
            <dl class="fiyatlar">
              <div><dt>Tahmini sıfır fiyatı</dt><dd>${model.fiyat == null ? 'Satışta değil' : `${sayi(model.fiyat)} TL`}</dd></div>
              <div><dt>Tahmini 2. el fiyatı</dt><dd>${sayi(model.ikinciEl)} TL</dd></div>
            </dl>
            <a class="detay-link" href="arac/${model.id}">Tüm özellikleri gör →</a>
          </div>`;
}

ciftler.forEach(([idA, idB]) => {
  const A = bul(idA);
  const B = bul(idB);
  const { kategori } = A;
  const ayar = KATEGORILER[kategori];
  const ad = `${A.model.tamAd} vs ${B.model.tamAd}`;
  const ozellikYazisi = kategori === 'araba'
    ? 'güç, tork, 0-100 hızlanma, yakıt tüketimi, bagaj hacmi'
    : 'güç, tork, motor hacmi, ağırlık, sele yüksekliği, ehliyet sınıfı';
  const digerleri = ciftler.filter(([a, b]) => !(a === idA && b === idB) && [a, b].some((id) => id === idA || id === idB)).slice(0, 8);

  const main = `
    <section class="page-hero container">
      <nav class="yol" aria-label="Sayfa yolu">
        <a href="./">Ana Sayfa</a> <span aria-hidden="true">›</span>
        <a href="${ayar.sayfa}">${kategori === 'araba' ? 'Araba' : 'Motor'} karşılaştır</a> <span aria-hidden="true">›</span>
        <span>${guvenli(ad)}</span>
      </nav>
      <h1>${guvenli(A.model.tamAd)} <span class="text-accent">vs</span> ${guvenli(B.model.tamAd)}</h1>
      <p>${guvenli(A.model.tamAd)} ve ${guvenli(B.model.tamAd)} karşılaştırması: ${ozellikYazisi} ve tahmini fiyatlar yan yana. Aylık yakıt masrafını da hesaplayabilirsin.</p>
    </section>

    <section class="container karsilastir hazir" aria-label="${guvenli(ad)}" data-son-bakilan="karsilastirma:${kategori}:${idA}:${idB}">
      <div class="yuvalar">
        <div class="yuva">${aracKarti(A)}
        </div>
        <div class="yuva-vs" aria-hidden="true">VS</div>
        <div class="yuva">${aracKarti(B)}
        </div>
      </div>
      <section class="sonuc" aria-labelledby="sonuc-baslik">${sonucHtml(A.model, B.model, kategori, true)}
      </section>
    </section>${karsilastirmaLinkleri(digerleri, 'Diğer karşılaştırmalar')}`;

  yaz(`karsilastir/${slug(idA, idB)}.html`, sayfaYap({
    klasor: 'karsilastir',
    ad: slug(idA, idB),
    baslik: `${ad} Karşılaştırma | Carşılaştır`,
    aciklama: `${ad}: güç (${sayi(A.model.guc)} hp - ${sayi(B.model.guc)} hp), tork, ${kategori === 'araba' ? 'hızlanma, yakıt tüketimi' : 'ağırlık, ehliyet'} ve tahmini fiyatlar yan yana. Hangisi daha iyi?`,
    yol: [['Ana Sayfa', ''], [`${kategori === 'araba' ? 'Araba' : 'Motor'} karşılaştır`, ayar.sayfa]],
    yolAdi: ad,
    main,
    scriptler: ['js/main.js', 'js/yakit.js']
  }));
});

/* ---------- 6. Paylaş butonu listesi ve site haritası ---------- */
yaz('js/veri-sayfalar.js', `/* Bu dosya betikler/sayfa-uret.js ile üretildi, elle düzenlemeyin.
   Ayrı sayfası olan karşılaştırmalar: karsilastir/<a>-vs-<b>.html */
const STATIK_KARSILASTIRMALAR = ${JSON.stringify(ciftler.map(([a, b]) => slug(a, b)))};
`);

const sabitSayfalar = [['', '1.0'], ['araba', '0.9'], ['motor', '0.9'], ['ara', '0.8'], ['hakkinda', '0.5']];
const satir = (yol, oncelik) => `  <url><loc>${SITE}${yol}</loc><lastmod>${BUGUN}</lastmod><priority>${oncelik}</priority></url>`;
yaz('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<!-- Bu dosya betikler/sayfa-uret.js ile üretildi. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
  ...sabitSayfalar.map(([yol, o]) => satir(yol, o)),
  ...HEPSI.map(({ model }) => satir(`arac/${model.id}`, '0.7')),
  ...ciftler.map(([a, b]) => satir(`karsilastir/${slug(a, b)}`, '0.6'))
].join('\n')}
</urlset>
`);

console.log(`${HEPSI.length} araç sayfası, ${ciftler.length} karşılaştırma sayfası üretildi.`);

/* ---------- Sitede ve README'de yazan sayılar ---------- */
{
  const say = (markalar) => markalar.reduce((toplam, m) => toplam + m.modeller.length, 0);
  const araba = [ARABA_MARKALARI.length, say(ARABA_MARKALARI)];
  const motor = [MOTOR_MARKALARI.length, say(MOTOR_MARKALARI)];
  const degistir = (dosya, kurallar) => {
    const yol = path.join(KOK, dosya);
    let metin = fs.readFileSync(yol, 'utf8');
    kurallar.forEach(([bul, yaz]) => {
      if (!bul.test(metin)) throw new Error(`${dosya}: sayı yeri bulunamadı (${bul})`);
      metin = metin.replace(bul, yaz);
    });
    fs.writeFileSync(yol, metin);
  };
  degistir('index.html', [
    [/<strong>\d+<\/strong><span>Model/, `<strong>${araba[1] + motor[1]}</strong><span>Model`],
    [/<strong>\d+<\/strong><span>Marka/, `<strong>${araba[0] + motor[0]}</strong><span>Marka`]
  ]);
  degistir('hakkinda.html', [
    [/\d+ markadan \d+ otomobili/, `${araba[0]} markadan ${araba[1]} otomobili`],
    [/\d+ markadan \d+ motosikleti/, `${motor[0]} markadan ${motor[1]} motosikleti`]
  ]);
  degistir('README.md', [
    [/\d+ markadan \d+ araba/, `${araba[0]} markadan ${araba[1]} araba`],
    [/\d+ markadan \d+ motosiklet/, `${motor[0]} markadan ${motor[1]} motosiklet`],
    [/\d+ araç ve \d+ karşılaştırma/, `${araba[1] + motor[1]} araç ve ${ciftler.length} karşılaştırma`]
  ]);
}
