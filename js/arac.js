/* ==========================================================
   Carşılaştır - Araç detay sayfası (arac.html)
   Adresteki ?id= değerine göre bir arabanın veya motorun
   fotoğrafını, fiyatlarını ve tüm teknik özelliklerini gösterir.
   Örnek: arac.html?id=bmw-320i  ·  arac.html?id=yamaha-mt07
   Her aracın ayrı sayfası da vardır (arac/bmw-320i.html). O sayfalar
   araclar/sayfa-uret.js ile bu dosyadaki çizimden üretilir; id'yi
   <section id="arac-alani" data-id="..."> içinden okur.
   ========================================================== */

{
  const alan = document.getElementById('arac-alani');

  if (alan) {
    const KATEGORILER = {
      araba: {
        markalar: typeof ARABA_MARKALARI !== 'undefined' ? ARABA_MARKALARI : [],
        ozellikler: typeof ARABA_OZELLIKLERI !== 'undefined' ? ARABA_OZELLIKLERI : [],
        klasor: 'img/arabalar/',
        sayfa: 'araba',
        ad: 'Araba',
        etiketler: ['yil', 'kasa', 'yakit']
      },
      motor: {
        markalar: typeof MOTOR_MARKALARI !== 'undefined' ? MOTOR_MARKALARI : [],
        ozellikler: typeof MOTOR_OZELLIKLERI !== 'undefined' ? MOTOR_OZELLIKLERI : [],
        klasor: 'img/motorlar/',
        sayfa: 'motor',
        ad: 'Motor',
        etiketler: ['yil', 'sinif', 'ehliyet']
      }
    };
    const FOTO_KAYNAK = typeof FOTOGRAF_KAYNAKLARI !== 'undefined' ? FOTOGRAF_KAYNAKLARI : {};

    /* ---------- Yardımcılar ---------- */
    const guvenli = (metin) => String(metin).replace(/[&<>"']/g, (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[k]));
    const sayi = (deger) => Number(deger).toLocaleString('tr-TR');
    const bosMu = (deger) => deger === null || deger === undefined || deger === '';
    const KALP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.1 5.2 3 1.6-1.9 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"/></svg>';

    /* Model id'sinden aracı, markasını ve kategorisini bulur */
    function aracBul(id) {
      for (const [kategori, ayar] of Object.entries(KATEGORILER)) {
        for (const marka of ayar.markalar) {
          const model = marka.modeller.find((m) => m.id === id);
          if (model) return { kategori, ayar, marka, model };
        }
      }
      return null;
    }

    /* Özellik tablosundaki bir değeri yazıya çevirir */
    function degerYazisi(oz, deger) {
      if (bosMu(deger)) return '';
      const birim = oz.birim ? ` <small>${guvenli(oz.birim)}</small>` : '';
      const metin = typeof deger === 'number' && oz.anahtar !== 'yil' ? sayi(deger) : guvenli(deger);
      return `${metin}${birim}`;
    }

    /* Fotoğraf: varsa resim ve sahibi, yoksa silüet */
    function fotoAlani(arac) {
      const { model, ayar, kategori } = arac;
      const kaynak = FOTO_KAYNAK[model.id];
      if (!kaynak) return `<figure class="secilen-foto foto foto-yok" data-tur="${kategori}"></figure>`;
      return `
        <figure class="secilen-foto foto">
          <img src="${ayar.klasor}${guvenli(model.id)}.webp" alt="${guvenli(arac.tamAd)} fotoğrafı" width="800" height="450" decoding="async">
          <figcaption>${kaynak.yazar ? `Fotoğraf: <a href="${guvenli(kaynak.link)}" rel="noopener" target="_blank">${guvenli(kaynak.yazar)}</a>, ${guvenli(kaynak.lisans)}` : 'Görsel temsilidir.'}</figcaption>
        </figure>`;
    }

    /* ---------- Sayfayı çiz ---------- */
    function ciz() {
      const arac = aracBul(new URLSearchParams(location.search).get('id') || alan.dataset.id);

      if (!arac) {
        alan.innerHTML = `
          <div class="bos">
            <h1>Araç bulunamadı</h1>
            <p>Aradığın araç listemizde yok ya da adres hatalı.</p>
            <div class="hero-actions"><a class="btn btn-primary" href="araba">Arabalara bak</a><a class="btn btn-ghost" href="motor">Motorlara bak</a></div>
          </div>`;
        return;
      }

      const { kategori, ayar, marka, model } = arac;
      arac.tamAd = `${marka.ad} ${model.ad}`;
      const favAnahtari = `${kategori}:${model.id}`;
      const favoride = Boolean(window.Favoriler && Favoriler.varMi(favAnahtari));

      const satirlar = ayar.ozellikler
        .filter((oz) => !bosMu(model[oz.anahtar]))
        .map((oz) => `<tr><th scope="row">${guvenli(oz.ad)}</th><td>${degerYazisi(oz, model[oz.anahtar])}</td></tr>`)
        .join('');

      alan.innerHTML = `
        <nav class="yol" aria-label="Sayfa yolu">
          <a href="./">Ana Sayfa</a> <span aria-hidden="true">›</span>
          <a href="${ayar.sayfa}">${ayar.ad}</a> <span aria-hidden="true">›</span>
          <span>${guvenli(arac.tamAd)}</span>
        </nav>

        <div class="detay-ust">
          <div class="detay-sol">
            ${fotoAlani(arac)}
          </div>

          <div class="detay-sag">
            <div class="secilen-baslik">
              <img src="${guvenli(marka.logo)}" alt="" width="44" height="44">
              <div>
                <h1>${guvenli(arac.tamAd)}</h1>
                <p>${guvenli(marka.ad)} · ${guvenli(model.seri)}</p>
              </div>
            </div>
            <ul class="etiketler">
              ${ayar.etiketler.filter((a) => !bosMu(model[a])).map((a) => `<li>${guvenli(model[a])}${a === 'ehliyet' ? ' ehliyet' : ''}</li>`).join('')}
            </ul>
            <dl class="fiyatlar">
              <div><dt>Tahmini sıfır fiyatı</dt><dd>${model.fiyat == null ? 'Satışta değil' : `${sayi(model.fiyat)} TL`}</dd></div>
              <div><dt>Tahmini 2. el fiyatı</dt><dd>${sayi(model.ikinciEl)} TL</dd></div>
            </dl>
            <p class="fiyat-not">Fiyatlar tahminidir, resmi değildir. 2. el fiyatı satıştaki modellerde yaklaşık 3 yaşında, eski modellerde kendi model yılında, ortalama kilometredeki araç içindir.</p>
            <div class="detay-butonlar">
              <a class="btn btn-primary" href="${ayar.sayfa}?a=${encodeURIComponent(model.id)}">Başka bir araçla karşılaştır</a>
              <button type="button" class="btn btn-ghost" data-favori="${guvenli(favAnahtari)}" aria-pressed="${favoride}">${KALP} ${favoride ? 'Favorilerde' : 'Favorilere ekle'}</button>
            </div>
          </div>
        </div>

        <h2 class="detay-baslik">Teknik özellikler</h2>
        <div class="tablo-kutu">
          <table class="tablo tablo-tek">
            <tbody>${satirlar}</tbody>
          </table>
        </div>
        <p class="not">Teknik değerler yaklaşıktır, model yılına ve donanım paketine göre değişebilir.</p>
        ${typeof YakitHesap !== 'undefined' ? YakitHesap.html([{ ...model, tamAd: arac.tamAd }]) : ''}
        <div class="paylas" data-paylas data-baslik="${guvenli(`${arac.tamAd} özellikleri ve fiyatı`)}" data-url="arac/${encodeURIComponent(model.id)}"></div>`;

      document.title = `${arac.tamAd} Özellikleri ve Fiyatı | Carşılaştır`;
      const aciklama = document.querySelector('meta[name="description"]');
      const kanonik = document.querySelector('link[rel="canonical"]');
      if (kanonik && kanonik.href && typeof URL !== 'undefined') kanonik.href = new URL(`arac/${model.id}`, kanonik.href.replace(/arac(\/[^/]*|\.html)$/, '')).href;
      if (window.Paylas) Paylas.doldur(alan);
      if (window.SonBakilanlar) SonBakilanlar.ekle(favAnahtari);
      if (aciklama) aciklama.content = `${arac.tamAd}: ${sayi(model.guc)} hp güç, ${sayi(model.tork)} Nm tork, ${model.fiyat == null ? 'tahmini 2. el fiyatı' : 'tahmini fiyat'} ${sayi(model.fiyat ?? model.ikinciEl)} TL. Tüm teknik özellikler.`;
    }

    /* Favori butonu */
    alan.addEventListener('click', (olay) => {
      const buton = olay.target.closest('[data-favori]');
      if (!buton) return;
      const eklendi = Favoriler.degistir(buton.dataset.favori);
      if (!Favoriler.calisiyor()) bildirimGoster('Tarayıcın favori kaydetmeye izin vermiyor.');
      else if (eklendi) bildirimGoster('Favorilere eklendi.', { adres: 'favoriler', yazi: 'Favorilerime git →' });
      if (eklendi && window.olayGonder) olayGonder('favori_eklendi', { arac: buton.dataset.favori });
      else bildirimGoster('Favorilerden çıkarıldı.');
      ciz();
    });

    ciz();
    alan.classList.add('hazir');
  }
}
