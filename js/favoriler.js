/* ==========================================================
   Carşılaştır - Favorilerim sayfası
   Favoriler main.js içindeki window.Favoriler ile okunur/silinir.
   Favori çeşitleri:
     "araba:bmw-m5"                              → tek araba
     "motor:yamaha-mt07"                         → tek motor
     "karsilastirma:araba:bmw-m5:mercedes-c200"  → kayıtlı karşılaştırma
   ========================================================== */

{
  const alan = document.getElementById('favori-alani');

  if (alan && window.Favoriler) {
    const KATEGORILER = {
      araba: { markalar: typeof ARABA_MARKALARI !== 'undefined' ? ARABA_MARKALARI : [], sayfa: 'araba.html', klasor: 'img/arabalar/', ad: 'Araba' },
      motor: { markalar: typeof MOTOR_MARKALARI !== 'undefined' ? MOTOR_MARKALARI : [], sayfa: 'motor.html', klasor: 'img/motorlar/', ad: 'Motor' }
    };
    const FOTO_KAYNAK = typeof FOTOGRAF_KAYNAKLARI !== 'undefined' ? FOTOGRAF_KAYNAKLARI : {};

    let filtre = 'hepsi';
    let temizlemeOnayi = false;

    /* ---------- Yardımcılar ---------- */
    const guvenli = (metin) => String(metin).replace(/[&<>"']/g, (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[k]));
    const sayi = (deger) => Number(deger).toLocaleString('tr-TR');

    function aracBul(kategori, id) {
      const ayar = KATEGORILER[kategori];
      if (!ayar) return null;
      for (const marka of ayar.markalar) {
        const model = marka.modeller.find((m) => m.id === id);
        if (model) return { marka, model, ayar, kategori };
      }
      return null;
    }

    /* Kayıtlı metni anlaşılır bir nesneye çevirir */
    function favoriCoz(anahtar) {
      const parca = anahtar.split(':');
      if (parca[0] === 'karsilastirma') {
        const a = aracBul(parca[1], parca[2]);
        const b = aracBul(parca[1], parca[3]);
        return a && b ? { tur: 'karsilastirma', kategori: parca[1], a, b, anahtar } : null;
      }
      const arac = aracBul(parca[0], parca[1]);
      return arac ? { tur: 'arac', kategori: parca[0], arac, anahtar } : null;
    }

    function foto(arac) {
      if (!FOTO_KAYNAK[arac.model.id]) return `<span class="foto foto-yok" data-tur="${arac.kategori}"></span>`;
      return `<span class="foto"><img src="${arac.ayar.klasor}${guvenli(arac.model.id)}-k.webp" alt="${guvenli(arac.marka.ad)} ${guvenli(arac.model.ad)}" width="400" height="225" loading="lazy"></span>`;
    }

    const SIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';

    /* ---------- Kartlar ---------- */
    function aracKarti(f) {
      const { marka, model, ayar, kategori } = f.arac;
      return `
        <li class="fav-kart">
          ${foto(f.arac)}
          <div class="fav-icerik">
            <span class="fav-tur">${guvenli(ayar.ad)}</span>
            <h2><a class="kart-link" href="arac/${encodeURIComponent(model.id)}.html"><img src="${guvenli(marka.logo)}" alt="" width="24" height="24">${guvenli(marka.ad)} ${guvenli(model.ad)}</a></h2>
            <p class="fav-bilgi">${sayi(model.guc)} hp · ${guvenli(model.yil)} · ${guvenli(model.kasa || model.sinif)}</p>
            <p class="fav-fiyat">${model.fiyat == null ? 'Tahmini 2. el' : 'Tahmini sıfır'}: <b>${sayi(model.fiyat ?? model.ikinciEl)} TL</b></p>
            <div class="fav-butonlar">
              <a class="btn btn-primary" href="${ayar.sayfa}?a=${encodeURIComponent(model.id)}">Karşılaştır</a>
              <button type="button" class="btn btn-ghost sil" data-sil="${guvenli(f.anahtar)}" aria-label="${guvenli(marka.ad)} ${guvenli(model.ad)} favorilerden kaldır">${SIL} Kaldır</button>
            </div>
          </div>
        </li>`;
    }

    function karsilastirmaKarti(f) {
      const { a, b } = f;
      const ayar = KATEGORILER[f.kategori];
      const taraf = (x) => `<div class="fav-taraf"><img src="${guvenli(x.marka.logo)}" alt="" width="32" height="32"><div><b>${guvenli(x.marka.ad)}</b><small>${guvenli(x.model.ad)}</small></div></div>`;
      return `
        <li class="fav-kart fav-kart-vs">
          <div class="fav-icerik">
            <span class="fav-tur">${guvenli(ayar.ad)} karşılaştırması</span>
            <div class="fav-vs">${taraf(a)}<span class="match-vs">VS</span>${taraf(b)}</div>
            <table class="fav-mini">
              <tr><th scope="row">Güç</th><td>${sayi(a.model.guc)} hp</td><td>${sayi(b.model.guc)} hp</td></tr>
              <tr><th scope="row">Tork</th><td>${sayi(a.model.tork)} Nm</td><td>${sayi(b.model.tork)} Nm</td></tr>
              <tr><th scope="row">Tahmini fiyat</th><td>${sayi(a.model.fiyat ?? a.model.ikinciEl)} TL</td><td>${sayi(b.model.fiyat ?? b.model.ikinciEl)} TL</td></tr>
            </table>
            <div class="fav-butonlar">
              <a class="btn btn-primary kart-link" href="${ayar.sayfa}?a=${encodeURIComponent(a.model.id)}&amp;b=${encodeURIComponent(b.model.id)}">Karşılaştırmayı aç</a>
              <button type="button" class="btn btn-ghost sil" data-sil="${guvenli(f.anahtar)}" aria-label="Bu karşılaştırmayı favorilerden kaldır">${SIL} Kaldır</button>
            </div>
          </div>
        </li>`;
    }

    /* ---------- Sayfayı çiz ---------- */
    function ciz() {
      const hepsi = Favoriler.hepsi().map(favoriCoz).filter(Boolean);

      if (!Favoriler.calisiyor()) {
        alan.innerHTML = '<div class="bos"><h2>Favoriler kaydedilemiyor</h2><p>Tarayıcınız bu sitede veri saklamaya izin vermiyor (gizli sekme veya kısıtlı ayar olabilir).</p></div>';
        return;
      }

      if (hepsi.length === 0) {
        alan.innerHTML = `
          <div class="bos">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.1 5.2 3 1.6-1.9 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"/></svg>
            <h2>Henüz favorin yok</h2>
            <p>Araba veya motor seçerken kalp butonuna bas ya da bir karşılaştırmayı kaydet. Burada listelenecekler.</p>
            <div class="hero-actions"><a class="btn btn-primary" href="araba.html">Araba seç</a><a class="btn btn-ghost" href="motor.html">Motor seç</a></div>
          </div>`;
        return;
      }

      const sayilar = {
        hepsi: hepsi.length,
        araba: hepsi.filter((f) => f.tur === 'arac' && f.kategori === 'araba').length,
        motor: hepsi.filter((f) => f.tur === 'arac' && f.kategori === 'motor').length,
        karsilastirma: hepsi.filter((f) => f.tur === 'karsilastirma').length
      };
      const sekmeler = [['hepsi', 'Tümü'], ['araba', 'Arabalar'], ['motor', 'Motorlar'], ['karsilastirma', 'Karşılaştırmalar']];

      const gorunen = hepsi.filter((f) => {
        if (filtre === 'hepsi') return true;
        if (filtre === 'karsilastirma') return f.tur === 'karsilastirma';
        return f.tur === 'arac' && f.kategori === filtre;
      });

      alan.innerHTML = `
        <div class="fav-ust">
          <div class="sekmeler" role="group" aria-label="Favorileri filtrele">
            ${sekmeler.map(([id, ad]) => `<button type="button" class="sekme" data-filtre="${id}" aria-pressed="${filtre === id}">${ad} <span>${sayilar[id]}</span></button>`).join('')}
          </div>
          <button type="button" class="btn btn-ghost temizle" data-temizle>${temizlemeOnayi ? 'Emin misin? Tekrar bas' : 'Tümünü temizle'}</button>
        </div>
        ${gorunen.length
          ? `<ul class="fav-liste">${gorunen.map((f) => (f.tur === 'arac' ? aracKarti(f) : karsilastirmaKarti(f))).join('')}</ul>`
          : '<p class="bos-kucuk">Bu bölümde favori yok.</p>'}`;
    }

    /* ---------- Tıklamalar ---------- */
    alan.addEventListener('click', (olay) => {
      const sekme = olay.target.closest('[data-filtre]');
      const sil = olay.target.closest('[data-sil]');
      const temizle = olay.target.closest('[data-temizle]');

      if (sekme) {
        filtre = sekme.dataset.filtre;
      } else if (sil) {
        Favoriler.degistir(sil.dataset.sil);
      } else if (temizle) {
        if (temizlemeOnayi) {
          Favoriler.kaydet([]);
          temizlemeOnayi = false;
        } else {
          temizlemeOnayi = true;
          setTimeout(() => { temizlemeOnayi = false; ciz(); }, 4000);
        }
      } else {
        return;
      }
      ciz();
    });

    ciz();
    alan.classList.add('hazir');
  }
}
