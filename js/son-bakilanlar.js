/* ==========================================================
   Carşılaştır - Ana sayfa "Son baktıkların" bölümü
   main.js'teki SonBakilanlar listesini kart olarak gösterir.
   Liste boşsa (siteye ilk gelen) bölüm gizli kalır.
   ========================================================== */

{
  const bolum = document.getElementById('son-bakilanlar');
  const liste = document.getElementById('son-liste');

  if (bolum && liste && window.SonBakilanlar && typeof ARABA_MARKALARI !== 'undefined') {
    const KATEGORILER = {
      araba: { markalar: ARABA_MARKALARI, ad: 'Araba', klasor: 'img/arabalar/', sayfa: 'araba.html' },
      motor: { markalar: typeof MOTOR_MARKALARI !== 'undefined' ? MOTOR_MARKALARI : [], ad: 'Motor', klasor: 'img/motorlar/', sayfa: 'motor.html' }
    };
    const FOTO = typeof FOTOGRAF_KAYNAKLARI !== 'undefined' ? FOTOGRAF_KAYNAKLARI : {};
    const STATIK = typeof STATIK_KARSILASTIRMALAR !== 'undefined' ? STATIK_KARSILASTIRMALAR : [];

    const guvenli = (metin) => String(metin).replace(/[&<>"']/g, (h) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[h]));

    /* Kategori ve id'den marka + model */
    function bul(kategori, id) {
      const ayar = KATEGORILER[kategori];
      if (!ayar) return null;
      for (const marka of ayar.markalar) {
        const model = marka.modeller.find((m) => m.id === id);
        if (model) return { marka, model, ayar };
      }
      return null;
    }

    const foto = (x) => (FOTO[x.model.id]
      ? `<img src="${x.ayar.klasor}${guvenli(x.model.id)}-k.webp" alt="" width="400" height="225" loading="lazy" decoding="async">`
      : '');
    const isim = (x) => `${guvenli(x.marka.ad)} ${guvenli(x.model.ad)}`;

    function kart(anahtar) {
      const p = anahtar.split(':');
      if (p[0] === 'karsilastirma') {
        const a = bul(p[1], p[2]);
        const b = bul(p[1], p[3]);
        if (!a || !b) return '';
        const ikili = [`${p[2]}-vs-${p[3]}`, `${p[3]}-vs-${p[2]}`].find((k) => STATIK.includes(k));
        const adres = ikili ? `karsilastir/${ikili}.html` : `${a.ayar.sayfa}?a=${encodeURIComponent(p[2])}&amp;b=${encodeURIComponent(p[3])}`;
        return `<li><a class="son-kart" href="${adres}">
          <span class="son-foto son-ikili">${foto(a)}${foto(b)}<b class="match-vs">VS</b></span>
          <span class="son-ad"><small>${a.ayar.ad} karşılaştırması</small>${isim(a)} <span class="text-accent">vs</span> ${isim(b)}</span>
        </a></li>`;
      }
      const x = bul(p[0], p[1]);
      if (!x) return '';
      return `<li><a class="son-kart" href="arac/${encodeURIComponent(x.model.id)}.html">
          <span class="son-foto">${foto(x)}</span>
          <span class="son-ad"><small>${x.ayar.ad}</small>${isim(x)}</span>
        </a></li>`;
    }

    function ciz() {
      const kartlar = SonBakilanlar.hepsi().map(kart).join('');
      liste.innerHTML = kartlar;
      bolum.hidden = !kartlar;
    }

    bolum.addEventListener('click', (olay) => {
      if (!olay.target.closest('[data-son-temizle]')) return;
      SonBakilanlar.temizle();
      ciz();
    });

    ciz();
  }
}
