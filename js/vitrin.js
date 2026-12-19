/* ==========================================================
   Carşılaştır - Ana sayfa vitrini
   Girişteki "VS" kutusuna her açılışta rastgele iki araç koyar.
   - Yarı yarıya ihtimalle araba VS araba veya motor VS motor gelir
   - Arabada: elektrikli elektrikliyle, yakıtlı yakıtlıyla eşleşir
   - Motorda: scooter scooterla, diğerleri kendi aralarında eşleşir
   - İki araç farklı markadan seçilir
   - Sadece fotoğrafı olan araçlar seçilir (veri-fotograflar.js); yeni fotoğraf eklendikçe liste büyür
   - Aracın kutusuna basınca arac.html (özellikler) açılır
   - Ortadaki VS rozeti iki aracı karşılaştırma sayfasında açar (ayrı sayfası varsa orada)
   JavaScript çalışmazsa HTML'deki BMW 320i - Mercedes C 200 görünür.
   ========================================================== */

{
  const kartlar = document.querySelectorAll('.versus .vs-card');
  const rozet = document.querySelector('.versus .vs-badge');

  if (kartlar.length === 2 && typeof ARABA_MARKALARI !== 'undefined') {
    const FOTO = typeof FOTOGRAF_KAYNAKLARI !== 'undefined' ? FOTOGRAF_KAYNAKLARI : {};
    const MOTORLAR = typeof MOTOR_MARKALARI !== 'undefined' ? MOTOR_MARKALARI : [];

    const rastgele = (liste) => liste[Math.floor(Math.random() * liste.length)];
    const sayi = (deger) => Number(deger).toLocaleString('tr-TR');
    const ondalik = (deger) => Number(deger).toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

    /* Çubuk boyu: daha iyi olan %90, diğeri ona oranla */
    const yuksekIyi = (x, y) => Math.round((x / Math.max(x, y)) * 90);
    const dusukIyi = (x, y) => Math.round((Math.min(x, y) / x) * 90);

    /* Her kategori: araç listesi, eşleşme grubu, kutuda gösterilecek 3 özellik */
    const KATEGORILER = {
      araba: {
        markalar: ARABA_MARKALARI,
        sayfa: 'araba.html',
        klasor: 'img/arabalar/',
        /* Plug-in hibritler tüketimde yanıltıcı olduğu için hariç */
        uygun: (m) => !m.phev,
        grup: (m) => m.tuketim === null, /* elektrikli mi? */
        ozellikler: (a) => {
          const elektrikli = a.tuketim === null;
          return [
            { ad: 'Güç', deger: (m) => m.guc, yazi: (v) => `${sayi(v)} hp`, iyi: yuksekIyi },
            { ad: 'Hızlanma', deger: (m) => m.hizlanma, yazi: (v) => `${ondalik(v)} sn`, iyi: dusukIyi },
            { ad: 'Tüketim', deger: (m) => (elektrikli ? m.elektrikTuketim : m.tuketim), yazi: (v) => `${ondalik(v)} ${elektrikli ? 'kWh' : 'L'}`, iyi: dusukIyi }
          ];
        }
      },
      motor: {
        markalar: MOTORLAR,
        sayfa: 'motor.html',
        klasor: 'img/motorlar/',
        uygun: () => true,
        grup: (m) => m.sinif === 'Scooter',
        ozellikler: () => [
          { ad: 'Güç', deger: (m) => m.guc, yazi: (v) => `${sayi(v)} hp`, iyi: yuksekIyi },
          { ad: 'Ağırlık', deger: (m) => m.agirlik, yazi: (v) => `${sayi(v)} kg`, iyi: dusukIyi },
          { ad: 'Tüketim', deger: (m) => m.tuketim, yazi: (v) => `${ondalik(v)} L`, iyi: dusukIyi }
        ]
      }
    };

    /* Fotoğrafı olan araçları tek listeye topla */
    function liste(ayar) {
      const sonuc = [];
      ayar.markalar.forEach((marka) => marka.modeller.forEach((model) => {
        if (ayar.uygun(model) && FOTO[model.id]) sonuc.push({ marka, model });
      }));
      return sonuc;
    }

    /* İki aracı seç; o kategoride uygun çift yoksa null */
    /* Ayrı sayfası olan ikililer (betikler/sayfa-uret.js üretir) */
    const STATIK = typeof STATIK_KARSILASTIRMALAR !== 'undefined' ? STATIK_KARSILASTIRMALAR : [];
    const statikIkili = (x, y) => [`${x.model.id}-vs-${y.model.id}`, `${y.model.id}-vs-${x.model.id}`].find((k) => STATIK.includes(k));

    /* İki aracı seç; o kategoride uygun çift yoksa null.
       Rakip önce ayrı sayfası olan (fiyatı ve kasası yakın) araçlardan seçilir; yoksa rastgele. */
    function ciftSec(ayar) {
      const araclar = liste(ayar);
      const a = rastgele(araclar);
      if (!a) return null;
      const adaylar = araclar.filter((x) => ayar.grup(x.model) === ayar.grup(a.model) && x.marka !== a.marka);
      const b = rastgele(adaylar.filter((x) => statikIkili(a, x))) || rastgele(adaylar);
      return b ? [a, b] : null;
    }

    /* Yazı turası: araba mı motor mu? Seçilende çift çıkmazsa diğeri denenir */
    const sira = Math.random() < 0.5 ? ['araba', 'motor'] : ['motor', 'araba'];
    let ayar = null;
    let cift = null;
    for (const kategori of sira) {
      cift = ciftSec(KATEGORILER[kategori]);
      if (cift) { ayar = KATEGORILER[kategori]; break; }
    }

    if (cift) {
      const [a, b] = cift;
      const ozellikler = ayar.ozellikler(a.model);

      [[a, b], [b, a]].forEach(([bu, diger], i) => {
        const kart = kartlar[i];

        kart.href = `arac/${encodeURIComponent(bu.model.id)}.html`;
        kart.setAttribute('aria-label', `${bu.marka.ad} ${bu.model.ad} özelliklerini gör`);
        kart.querySelector('.vs-marka').textContent = bu.marka.ad;
        kart.querySelector('.vs-model').textContent = bu.model.ad;
        kart.querySelector('.vs-model').title = bu.model.ad;

        /* Silüetin yerine fotoğraf (başkasına aitse sahibi de yazılır) */
        const foto = FOTO[bu.model.id];
        const kutu = kart.querySelector('.vs-foto');
        const resim = document.createElement('img');
        resim.src = `${ayar.klasor}${bu.model.id}-k.webp`;
        resim.alt = '';
        resim.width = 400;
        resim.height = 225;
        resim.decoding = 'async';
        kutu.replaceChildren(resim);
        if (foto.yazar) {
          const kaynak = document.createElement('span');
          kaynak.className = 'vs-kaynak';
          kaynak.textContent = `Foto: ${foto.yazar}, ${foto.lisans}`;
          kutu.append(kaynak);
        }

        /* Özellik satırları: başlık, değer ve çubuk */
        kart.querySelectorAll('.stat').forEach((stat, j) => {
          const oz = ozellikler[j];
          const satir = stat.querySelector('.stat-row');
          const x = oz.deger(bu.model);
          const y = oz.deger(diger.model);
          satir.firstChild.textContent = `${oz.ad} `;
          stat.querySelector('b').textContent = oz.yazi(x);
          stat.querySelector('i').style.width = `${oz.iyi(x, y)}%`;
        });
      });

      /* Bu ikilinin ayrı sayfası varsa (karsilastir/<a>-vs-<b>.html) oraya, yoksa dinamik sayfaya gider */
      const ikili = statikIkili(a, b);
      rozet.href = ikili
        ? `karsilastir/${ikili}.html`
        : `${ayar.sayfa}?a=${encodeURIComponent(a.model.id)}&b=${encodeURIComponent(b.model.id)}`;
      rozet.setAttribute('aria-label', `Bu iki ${ayar === KATEGORILER.motor ? 'motoru' : 'arabayı'} karşılaştır`);
    }
  }
}
