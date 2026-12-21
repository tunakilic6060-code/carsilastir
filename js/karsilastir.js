/* ==========================================================
   Carşılaştır - Karşılaştırma sayfası
   Araba ve motor sayfalarında ortak çalışır.
   Hangi veriyi kullanacağı <section data-kategori="araba"> ile belirlenir.

   Akış (her iki yuva için ayrı ayrı):
   1. Marka seç  →  2. Model seç  →  3. Seçilen aracın kartı
   İki araç da seçilince altta karşılaştırma tablosu çıkar.
   ========================================================== */

{
  const alan = document.querySelector('[data-kategori]');

  /* Kategori ayarları: her sayfa kendi verisini ve kartta gösterilecek alanları buradan alır.
     liste    → model listesinde adın altında yazan alanlar
     etiketler→ seçilen araç kartındaki küçük etiketler
     ozet     → seçilen araç kartındaki üç büyük kutu */
  const KATEGORILER = {
    araba: {
      markalar: typeof ARABA_MARKALARI !== 'undefined' ? ARABA_MARKALARI : [],
      ozellikler: typeof ARABA_OZELLIKLERI !== 'undefined' ? ARABA_OZELLIKLERI : [],
      klasor: 'img/arabalar/',
      sayfa: 'araba',
      liste: ['kasa', 'yil'],
      etiketler: ['yil', 'kasa', 'yakit'],
      ozet: [
        { anahtar: 'guc', ad: 'Güç', birim: 'hp' },
        { anahtar: 'hizlanma', ad: '0-100', birim: 'sn' },
        /* Elektrikli araçta yakıt tüketimi yoktur: yerine elektrik tüketimi gösterilir */
        { anahtar: 'tuketim', ad: 'Tüketim', birim: 'L', yedek: { anahtar: 'elektrikTuketim', birim: 'kWh' } }
      ]
    },
    motor: {
      markalar: typeof MOTOR_MARKALARI !== 'undefined' ? MOTOR_MARKALARI : [],
      ozellikler: typeof MOTOR_OZELLIKLERI !== 'undefined' ? MOTOR_OZELLIKLERI : [],
      klasor: 'img/motorlar/',
      sayfa: 'motor',
      liste: ['sinif', 'yil'],
      etiketler: ['yil', 'sinif', 'ehliyetYazi'],
      ozet: [
        { anahtar: 'guc', ad: 'Güç', birim: 'hp' },
        { anahtar: 'motorHacmi', ad: 'Motor', birim: 'cc' },
        { anahtar: 'agirlik', ad: 'Ağırlık', birim: 'kg' }
      ]
    }
  };

  const FOTO_KAYNAK = typeof FOTOGRAF_KAYNAKLARI !== 'undefined' ? FOTOGRAF_KAYNAKLARI : {};

  /* ---------- Yardımcı fonksiyonlar ---------- */

  /* Metni HTML içine güvenle koymak için */
  const guvenli = (metin) => String(metin).replace(/[&<>"']/g, (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[k]));

  const sayi = (deger) => Number(deger).toLocaleString('tr-TR');

  /* Değeri olmayan alanlar (ör. elektrikli araçta yakıt tüketimi) */
  const bosMu = (deger) => deger === null || deger === undefined || deger === '';
  const yaz = (deger) => (bosMu(deger) ? '—' : sayi(deger));

  /* 3400000 → "3,4 milyon TL", 750000 → "750 bin TL" */
  const kisaFiyat = (deger) => (deger >= 1000000
    ? `${(deger / 1000000).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} milyon TL`
    : `${Math.round(deger / 1000)} bin TL`);

  const KALP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.1 5.2 3 1.6-1.9 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"/></svg>';
  const GERI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';

  /* Modellere marka adını da içeren tam ad ekle (ör. "BMW 320i") */
  Object.values(KATEGORILER).forEach((ayar) => ayar.markalar.forEach((marka) => marka.modeller.forEach((model) => {
    model.tamAd = `${marka.ad} ${model.ad}`;
    if (model.ehliyet) model.ehliyetYazi = `${model.ehliyet} ehliyet`;
  })));

  /* Ayrı sayfası olan karşılaştırmalar (js/veri-sayfalar.js). Paylaşırken bu adres kullanılır. */
  const STATIK = typeof STATIK_KARSILASTIRMALAR !== 'undefined' ? STATIK_KARSILASTIRMALAR : [];
  function statikAdres(a, b) {
    if (STATIK.includes(`${a.id}-vs-${b.id}`)) return `karsilastir/${a.id}-vs-${b.id}`;
    if (STATIK.includes(`${b.id}-vs-${a.id}`)) return `karsilastir/${b.id}-vs-${a.id}`;
    return '';
  }

  /* İki aracın özellik tablosu: satırlar, puanlar ve plug-in hibrit notu */
  function tabloOlustur(a, b, ayar) {
    let puanA = 0;
    let puanB = 0;
    let phevNotu = false;

    const satirlar = ayar.ozellikler.map((oz) => {
      const degerA = a[oz.anahtar];
      const degerB = b[oz.anahtar];

      /* İki araçta da olmayan özellik (ör. iki benzinli araçta menzil) gösterilmez */
      if (bosMu(degerA) && bosMu(degerB)) return '';

      const birim = oz.birim ? ` <small>${guvenli(oz.birim)}</small>` : '';

      /* Sadece birinde olan sayısal özellik: kazanan seçmeden yan yana göster */
      if (oz.daha && (bosMu(degerA) || bosMu(degerB))) {
        const hucre = (d) => (bosMu(d) ? '<span class="deger yok">—</span>' : `<span class="deger">${sayi(d)}${birim}</span>`);
        return `<tr><th scope="row">${guvenli(oz.ad)}</th><td>${hucre(degerA)}</td><td>${hucre(degerB)}</td></tr>`;
      }

      /* Plug-in hibrit ile normal araç: tüketim değerleri kıyaslanamaz, kazanan seçilmez */
      const kiyaslanamaz = oz.haric && Boolean(a[oz.haric]) !== Boolean(b[oz.haric]);
      if (oz.daha && kiyaslanamaz) {
        phevNotu = true;
        return `<tr><th scope="row">${guvenli(oz.ad)} *</th><td><span class="deger">${sayi(degerA)}${birim}</span></td><td><span class="deger">${sayi(degerB)}${birim}</span></td></tr>`;
      }

      /* Yazı olan özellikler: sadece yan yana göster */
      if (!oz.daha) {
        const yazA = typeof degerA === 'number' && oz.anahtar !== 'yil' ? sayi(degerA) : guvenli(degerA);
        const yazB = typeof degerB === 'number' && oz.anahtar !== 'yil' ? sayi(degerB) : guvenli(degerB);
        return `<tr><th scope="row">${guvenli(oz.ad)}</th><td>${yazA}${birim}</td><td>${yazB}${birim}</td></tr>`;
      }

      /* Sayı olan özellikler: kazananı bul ve çubuk göster */
      let kazanan = '';
      if (degerA !== degerB) {
        const aIyi = oz.daha === 'yuksek' ? degerA > degerB : degerA < degerB;
        kazanan = aIyi ? 'a' : 'b';
        if (aIyi) puanA += 1; else puanB += 1;
      }

      const enBuyuk = Math.max(degerA, degerB);
      const cubuk = (deger) => `<span class="cubuk"><i style="width:${Math.round((deger / enBuyuk) * 100)}%"></i></span>`;

      return `
        <tr>
          <th scope="row">${guvenli(oz.ad)}</th>
          <td class="${kazanan === 'a' ? 'kazanan' : ''}"><span class="deger">${sayi(degerA)}${birim}</span>${cubuk(degerA)}</td>
          <td class="${kazanan === 'b' ? 'kazanan' : ''}"><span class="deger">${sayi(degerB)}${birim}</span>${cubuk(degerB)}</td>
        </tr>`;
    }).join('');

    return { satirlar, puanA, puanB, phevNotu };
  }

  /* Karşılaştırma sonucunun tamamı (başlık, skor, tablo, yakıt hesabı, paylaş).
     statik: ayrı karşılaştırma sayfası için; favori ve yer değiştir yerine "Araçları değiştir" linki çıkar. */
  function sonucHtml(a, b, kategori, statik = false) {
    const ayar = KATEGORILER[kategori];
    const { satirlar, puanA, puanB, phevNotu } = tabloOlustur(a, b, ayar);

    let ozet = 'İki araç eşit sayıda özellikte önde.';
    if (puanA !== puanB) {
      const onde = puanA > puanB ? a : b;
      ozet = `<b>${guvenli(onde.tamAd)}</b> ${Math.max(puanA, puanB)} özellikte önde.`;
    }

    const favAnahtari = `karsilastirma:${kategori}:${a.id}:${b.id}`;
    const favoride = !statik && typeof window !== 'undefined' && window.Favoriler && Favoriler.varMi(favAnahtari);

    return `
      <div class="sonuc-ust">
        <div>
          <h2 id="sonuc-baslik">${guvenli(a.tamAd)} <span class="text-accent">vs</span> ${guvenli(b.tamAd)}</h2>
          <p class="skor-yazi">${ozet}</p>
        </div>
        <div class="sonuc-butonlar">
          ${statik
            ? `<a class="btn btn-primary" href="${ayar.sayfa}?a=${encodeURIComponent(a.id)}&amp;b=${encodeURIComponent(b.id)}">Araçları değiştir</a>`
            : `<button type="button" class="btn btn-ghost" data-islem="yer-degistir">⇄ Yer değiştir</button>
          <button type="button" class="btn ${favoride ? 'btn-ghost' : 'btn-primary'}" data-islem="favori" data-anahtar="${guvenli(favAnahtari)}" aria-pressed="${favoride}">${KALP} ${favoride ? 'Favorilerde' : 'Karşılaştırmayı kaydet'}</button>`}
        </div>
      </div>
      <div class="skor">
        <div class="skor-taraf"><span>${guvenli(a.ad)}</span><b>${puanA}</b></div>
        <div class="skor-cizgi"><i style="width:${puanA + puanB ? Math.round((puanA / (puanA + puanB)) * 100) : 50}%"></i></div>
        <div class="skor-taraf"><b>${puanB}</b><span>${guvenli(b.ad)}</span></div>
      </div>
      <div class="tablo-kutu">
        <table class="tablo">
          <thead><tr><th scope="col">Özellik</th><th scope="col">${guvenli(a.tamAd)}</th><th scope="col">${guvenli(b.tamAd)}</th></tr></thead>
          <tbody>${satirlar}</tbody>
        </table>
      </div>
      ${phevNotu ? '<p class="not">* Plug-in hibrit aracın yakıt tüketimi, bataryası şarjlıyken ölçülen resmi (WLTP) değerdir; normal araçla doğrudan kıyaslanamayacağı için bu satırda kazanan seçilmedi.</p>' : ''}
      <p class="not"><b>Fiyatlar tahminidir</b>; resmi liste fiyatı değildir ve kampanya, kur ve vergilere göre değişir. Teknik değerler yaklaşıktır, model yılına ve donanım paketine göre değişebilir. Yeşil ✓ işaretli değer o özellikte daha iyi olandır.</p>
      ${typeof YakitHesap !== 'undefined' ? YakitHesap.html([a, b]) : ''}
      <div class="paylas" data-paylas data-baslik="${guvenli(`${a.tamAd} vs ${b.tamAd} karşılaştırması`)}" data-url="${statikAdres(a, b)}"></div>`;
  }

  /* Ayrı sayfa üreten betik (araclar/sayfa-uret.js) de bu fonksiyonları kullanır */
  if (typeof window !== 'undefined') window.Karsilastirma = { sonucHtml, tabloOlustur, KATEGORILER };

  if (alan && KATEGORILER[alan.dataset.kategori]) {
    const kategori = alan.dataset.kategori;
    const ayar = KATEGORILER[kategori];
    const sonucAlani = document.getElementById('sonuc');
    const sayfaBasligi = document.title;

    /* Her yuvanın durumu: seçilen marka ve model */
    const durum = {
      a: { marka: null, model: null },
      b: { marka: null, model: null }
    };

    /* Marka id'sinden markayı bulur */
    const markaBul = (markaId) => ayar.markalar.find((m) => m.id === markaId) || null;

    /* Model id'sinden hem modeli hem markasını bulur */
    function modelBul(modelId) {
      for (const marka of ayar.markalar) {
        const model = marka.modeller.find((m) => m.id === modelId);
        if (model) return { marka, model };
      }
      return null;
    }

    /* Fotoğrafı olan modeller için <img> döndürür.
       Fotoğrafı henüz eklenmemiş modelde silüet gösterilir (veri-fotograflar.js'e bakılır). */
    function fotoEtiketi(model, boyut) {
      if (!FOTO_KAYNAK[model.id]) return '';
      const ek = boyut === 'kucuk' ? '-k' : '';
      const [en, boy] = boyut === 'kucuk' ? [400, 225] : [800, 450];
      return `<img src="${ayar.klasor}${guvenli(model.id)}${ek}.webp" alt="${guvenli(model.tamAd)} fotoğrafı" width="${en}" height="${boy}" loading="lazy" decoding="async">`;
    }

    const fotoSinifi = (model) => (FOTO_KAYNAK[model.id] ? 'foto' : 'foto foto-yok');

    /* ---------- Yuva ekranları ---------- */

    /* 1. Marka listesi */
    function markaEkrani() {
      const kartlar = ayar.markalar.map((marka) => `
        <li>
          <button type="button" class="secim-marka" data-islem="marka" data-id="${guvenli(marka.id)}">
            <img src="${guvenli(marka.logo)}" alt="" width="40" height="40">
            <span>${guvenli(marka.ad)}</span>
            <small>${marka.modeller.length} model</small>
          </button>
        </li>`).join('');

      return `<p class="adim"><b>1</b> Marka seç</p><ul class="marka-listesi">${kartlar}</ul>`;
    }

    /* 2. Seçilen markanın modelleri */
    function modelEkrani(marka) {
      const kartlar = marka.modeller.map((model) => `
        <li>
          <button type="button" class="secim-model" data-islem="model" data-id="${guvenli(model.id)}">
            <span class="${fotoSinifi(model)}">${fotoEtiketi(model, 'kucuk')}</span>
            <span class="secim-model-bilgi">
              <strong>${guvenli(model.ad)}</strong>
              <small>${ayar.liste.map((alanAdi) => guvenli(model[alanAdi])).join(' · ')}</small>
              <small class="guc">${sayi(model.guc)} hp · ~${kisaFiyat(model.fiyat ?? model.ikinciEl)}${model.fiyat == null ? ' (2. el)' : ''}</small>
            </span>
          </button>
        </li>`).join('');

      return `
        <div class="yuva-ust">
          <button type="button" class="geri" data-islem="markalara-don">${GERI} Markalar</button>
          <span class="yuva-marka"><img src="${guvenli(marka.logo)}" alt="" width="28" height="28">${guvenli(marka.ad)}</span>
        </div>
        <p class="adim"><b>2</b> Model seç</p>
        <ul class="model-listesi">${kartlar}</ul>`;
    }

    /* 3. Seçilen aracın kartı */
    function secilenEkrani(marka, model) {
      const favAnahtari = `${kategori}:${model.id}`;
      const favoride = window.Favoriler && Favoriler.varMi(favAnahtari);
      const kaynak = FOTO_KAYNAK[model.id];
      const kaynakYazisi = kaynak && kaynak.yazar
        ? `<figcaption>Fotoğraf: <a href="${guvenli(kaynak.link)}" rel="noopener" target="_blank">${guvenli(kaynak.yazar)}</a>, ${guvenli(kaynak.lisans)}</figcaption>`
        : '';

      return `
        <div class="yuva-ust">
          <button type="button" class="geri" data-islem="modellere-don">${GERI} ${guvenli(marka.ad)} modelleri</button>
          <button type="button" class="fav-btn${favoride ? ' aktif' : ''}" data-islem="favori" data-anahtar="${guvenli(favAnahtari)}" aria-pressed="${favoride}" aria-label="${guvenli(model.tamAd)} favorilere ekle">${KALP}</button>
        </div>
        <figure class="secilen-foto ${fotoSinifi(model)}">${fotoEtiketi(model, 'buyuk')}${kaynakYazisi}</figure>
        <div class="secilen-baslik">
          <img src="${guvenli(marka.logo)}" alt="" width="36" height="36">
          <div>
            <h3>${guvenli(model.ad)}</h3>
            <p>${guvenli(marka.ad)} · ${guvenli(model.seri)}</p>
          </div>
        </div>
        <ul class="etiketler">
          ${ayar.etiketler.map((alanAdi) => `<li>${guvenli(model[alanAdi])}</li>`).join('')}
        </ul>
        <dl class="ozet">
          ${ayar.ozet.map((oz) => {
            const kullan = !bosMu(model[oz.anahtar]) || !oz.yedek ? oz : oz.yedek;
            return `<div><dt>${guvenli(oz.ad)}</dt><dd>${yaz(model[kullan.anahtar])} <small>${guvenli(kullan.birim)}</small></dd></div>`;
          }).join('')}
        </dl>
        <dl class="fiyatlar">
          <div><dt>Tahmini sıfır fiyatı</dt><dd>${model.fiyat == null ? 'Satışta değil' : `${sayi(model.fiyat)} TL`}</dd></div>
          <div><dt>Tahmini 2. el fiyatı</dt><dd>${sayi(model.ikinciEl)} TL</dd></div>
        </dl>
        <p class="fiyat-not">Fiyatlar tahminidir, resmi değildir. 2. el fiyatı satıştaki modellerde yaklaşık 3 yaşında, eski modellerde kendi model yılında, ortalama kilometredeki araç içindir.</p>
        <a class="detay-link" href="arac/${encodeURIComponent(model.id)}">Tüm özellikleri gör →</a>`;
    }

    /* Bir yuvayı durumuna göre yeniden çizer */
    function yuvaCiz(yuvaAdi) {
      const govde = alan.querySelector(`[data-yuva="${yuvaAdi}"] .yuva-govde`);
      const { marka, model } = durum[yuvaAdi];

      if (model) govde.innerHTML = secilenEkrani(marka, model);
      else if (marka) govde.innerHTML = modelEkrani(marka);
      else govde.innerHTML = markaEkrani();
    }

    /* ---------- Karşılaştırma sonucu ---------- */

    let sonGonderilen = ''; /* aynı karşılaştırma iki kez sayılmasın */
    function sonucCiz() {
      const a = durum.a.model;
      const b = durum.b.model;

      adresiGuncelle();

      if (!a || !b) {
        sonucAlani.hidden = true;
        document.title = sayfaBasligi;
        return;
      }

      sonucAlani.innerHTML = sonucHtml(a, b, kategori);
      if (window.Paylas) Paylas.doldur(sonucAlani);
      if (window.SonBakilanlar) SonBakilanlar.ekle(`karsilastirma:${kategori}:${a.id}:${b.id}`);
      sonucAlani.hidden = false;
      document.title = `${a.tamAd} vs ${b.tamAd} Karşılaştırma | Carşılaştır`;
      const ikiliAdi = `${a.id}-vs-${b.id}`;
      if (window.olayGonder && sonGonderilen !== ikiliAdi) { sonGonderilen = ikiliAdi; olayGonder('karsilastirma_yapildi', { arac: ikiliAdi, kategori, tur: 'secim' }); }
    }

    /* Seçimleri adres çubuğuna yazar: araba.html?a=bmw-m5&b=audi-rs6
       Böylece karşılaştırma linki paylaşılabilir. */
    function adresiGuncelle() {
      const parametreler = new URLSearchParams();
      if (durum.a.model) parametreler.set('a', durum.a.model.id);
      if (durum.b.model) parametreler.set('b', durum.b.model.id);
      const yeni = parametreler.toString();
      try {
        history.replaceState(null, '', yeni ? `?${yeni}` : location.pathname);
      } catch (hata) {
        /* Bazı ortamlarda adres değiştirilemez, sorun değil */
      }
    }

    /* ---------- Tıklamalar ---------- */

    alan.addEventListener('click', (olay) => {
      const buton = olay.target.closest('[data-islem]');
      if (!buton) return;

      const yuvaKutusu = buton.closest('[data-yuva]');
      const yuvaAdi = yuvaKutusu ? yuvaKutusu.dataset.yuva : null;
      const islem = buton.dataset.islem;

      if (islem === 'marka') {
        durum[yuvaAdi].marka = markaBul(buton.dataset.id);
        durum[yuvaAdi].model = null;
      } else if (islem === 'model') {
        durum[yuvaAdi].model = durum[yuvaAdi].marka.modeller.find((m) => m.id === buton.dataset.id);
      } else if (islem === 'markalara-don') {
        durum[yuvaAdi].marka = null;
        durum[yuvaAdi].model = null;
      } else if (islem === 'modellere-don') {
        durum[yuvaAdi].model = null;
      } else if (islem === 'yer-degistir') {
        [durum.a, durum.b] = [durum.b, durum.a];
        yuvaCiz('a');
        yuvaCiz('b');
        sonucCiz();
        return;
      } else if (islem === 'favori') {
        const eklendi = Favoriler.degistir(buton.dataset.anahtar);
        if (!Favoriler.calisiyor()) bildirimGoster('Tarayıcın favori kaydetmeye izin vermiyor.');
        else if (eklendi) bildirimGoster('Favorilere eklendi.', { adres: 'favoriler', yazi: 'Favorilerime git →' });
        if (eklendi && window.olayGonder) olayGonder('favori_eklendi', { arac: buton.dataset.anahtar });
        else bildirimGoster('Favorilerden çıkarıldı.');
        if (yuvaAdi) yuvaCiz(yuvaAdi);
        sonucCiz();
        return;
      }

      yuvaCiz(yuvaAdi);
      sonucCiz();

      /* Telefonda model seçilince 2. yuvaya ya da sonuca kaydır */
      if (islem === 'model' && window.innerWidth < 760) {
        const hedef = durum.a.model && durum.b.model ? sonucAlani : alan.querySelector(`[data-yuva="${yuvaAdi === 'a' ? 'b' : 'a'}"]`);
        hedef.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    /* ---------- Başlangıç: adresteki seçimleri yükle ---------- */

    const adres = new URLSearchParams(location.search);

    ['a', 'b'].forEach((yuvaAdi) => {
      const bulunan = modelBul(adres.get(yuvaAdi));
      if (bulunan) {
        durum[yuvaAdi].marka = bulunan.marka;
        durum[yuvaAdi].model = bulunan.model;
      }
    });

    /* Ana sayfadaki marka logosuna tıklanınca: araba.html?marka=bmw */
    const adrestekiMarka = markaBul(adres.get('marka'));
    if (adrestekiMarka && !durum.a.marka) durum.a.marka = adrestekiMarka;

    yuvaCiz('a');
    yuvaCiz('b');
    sonucCiz();
    alan.classList.add('hazir');
  }
}
