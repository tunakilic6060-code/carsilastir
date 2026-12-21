/* ==========================================================
   Carşılaştır - Yakıt maliyeti hesaplayıcı
   Karşılaştırma ve araç sayfalarında "Ayda kaç km gidiyorsun?"
   sorusuyla aylık ve yıllık yakıt/şarj masrafını hesaplar.

   Kullanım: YakitHesap.html([aracA, aracB]) bir kutu döndürür,
   kutuya yazılan değerler bu dosyadaki dinleyiciyle hesaplanır.
   Kullanıcının girdiği km ve fiyatlar tarayıcıda hatırlanır.

   Varsayılan fiyatlar tahminidir (Aralık 2026). Güncellemek için
   aşağıdaki VARSAYILAN değerlerini değiştirmek yeterli.
   ========================================================== */

const YakitHesap = (() => {
  const VARSAYILAN = { km: 1500, benzin: 55, dizel: 57, elektrik: 8 };
  const ANAHTAR = 'carsilastir-yakit';

  const guvenli = (metin) => String(metin).replace(/[&<>"']/g, (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[k]));
  const tl = (deger) => `${Math.round(deger).toLocaleString('tr-TR')} TL`;

  /* Aracın hangi enerjiyle gittiği: elektrik, dizel ya da benzin (hibrit ve motosikletler dahil) */
  function tur(arac) {
    if (arac.yakit === 'Elektrik') return 'elektrik';
    if (arac.yakit === 'Dizel') return 'dizel';
    return 'benzin';
  }

  /* 100 km'deki tüketim: litre veya kWh */
  const tuketim = (arac) => (tur(arac) === 'elektrik' ? arac.elektrikTuketim : arac.tuketim);

  function ayarlariOku() {
    try {
      return { ...VARSAYILAN, ...JSON.parse(localStorage.getItem(ANAHTAR)) };
    } catch (hata) {
      return { ...VARSAYILAN };
    }
  }

  function ayarlariYaz(ayar) {
    try {
      localStorage.setItem(ANAHTAR, JSON.stringify(ayar));
    } catch (hata) {
      /* Gizli sekmede kaydedilemeyebilir, hesap yine çalışır */
    }
  }

  /* Hesaplayıcı kutusu. araclar: 1 veya 2 araç ({ tamAd, yakit, tuketim, elektrikTuketim }) */
  function html(araclar) {
    const gecerli = araclar.filter((a) => typeof tuketim(a) === 'number');
    if (!gecerli.length) return '';

    const turler = new Set(gecerli.map(tur));
    const veri = gecerli.map((a) => ({ ad: a.tamAd, tur: tur(a), tuketim: tuketim(a) }));
    const ayar = ayarlariOku();
    const fiyatAlani = (ad, etiket, birim) => (turler.has(ad) ? `
        <label><span>${etiket} <small>(TL/${birim})</small></span>
          <input type="number" inputmode="decimal" min="0" step="0.5" name="${ad}" value="${ayar[ad]}">
        </label>` : '');

    return `
      <section class="yakit-hesap" data-yakit='${guvenli(JSON.stringify(veri))}' aria-labelledby="yakit-baslik">
        <h2 id="yakit-baslik">Yakıt maliyeti hesapla</h2>
        <div class="yakit-alanlar">
          <label><span>Ayda kaç km gidiyorsun?</span>
            <input type="number" inputmode="numeric" min="0" step="100" name="km" value="${ayar.km}">
          </label>
          ${fiyatAlani('benzin', 'Benzin', 'L')}
          ${fiyatAlani('dizel', 'Dizel', 'L')}
          ${fiyatAlani('elektrik', 'Elektrik', 'kWh')}
        </div>
        <div class="yakit-sonuc" aria-live="polite">${sonucHtml(veri, ayar)}</div>
        <p class="not">Hesap, araçların ortalama tüketim değerine göredir; gerçek tüketim sürüşe, yola ve mevsime göre değişir. Varsayılan fiyatlar tahminidir, kendi fiyatını yazabilirsin.</p>
      </section>`;
  }

  function sonucHtml(veri, ayar) {
    const maliyetler = veri.map((a) => (ayar.km / 100) * a.tuketim * ayar[a.tur]);
    const satirlar = veri.map((a, i) => `
      <div class="yakit-arac">
        <span>${guvenli(a.ad)}</span>
        <b>${tl(maliyetler[i])} <small>/ ay</small></b>
        <small>Yılda ${tl(maliyetler[i] * 12)}</small>
      </div>`).join('');

    let fark = '';
    if (veri.length === 2 && Math.round(maliyetler[0]) !== Math.round(maliyetler[1])) {
      const ucuz = maliyetler[0] < maliyetler[1] ? 0 : 1;
      const aylik = Math.abs(maliyetler[0] - maliyetler[1]);
      fark = `<p class="yakit-fark"><b>${guvenli(veri[ucuz].ad)}</b> ayda <b>${tl(aylik)}</b>, yılda <b>${tl(aylik * 12)}</b> daha az yakıt masrafı çıkarır.</p>`;
    } else if (veri.length === 2) {
      fark = '<p class="yakit-fark">İki aracın yakıt masrafı neredeyse aynı.</p>';
    }
    return `<div class="yakit-araclar">${satirlar}</div>${fark}`;
  }

  /* Kutudaki bir değer değişince yeniden hesapla */
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('input', (olay) => {
      const kutu = olay.target.closest && olay.target.closest('[data-yakit]');
      if (!kutu) return;
      const ayar = ayarlariOku();
      kutu.querySelectorAll('input').forEach((girdi) => {
        const deger = parseFloat(String(girdi.value).replace(',', '.'));
        if (!Number.isNaN(deger) && deger >= 0) ayar[girdi.name] = deger;
      });
      ayarlariYaz(ayar);
      kutu.querySelector('.yakit-sonuc').innerHTML = sonucHtml(JSON.parse(kutu.dataset.yakit), ayar);
      /* Sayfa başına bir kez sayılır (her tuşta değil) */
      if (!kutu.dataset.sayildi && typeof window !== 'undefined' && window.olayGonder) { kutu.dataset.sayildi = '1'; window.olayGonder('yakit_hesaplandi', { sayfa: location.pathname }); }
    });
  }

  return { html };
})();
