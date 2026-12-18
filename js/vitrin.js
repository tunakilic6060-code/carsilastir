/* ==========================================================
   Carşılaştır - Ana sayfa vitrini
   Girişteki "VS" kutusuna her açılışta rastgele iki araba koyar.
   - Elektrikli araba elektrikliyle, yakıtlı araba yakıtlıyla eşleşir
   - İki araba farklı markadan seçilir
   - Sadece fotoğrafı olan arabalar seçilir (veri-fotograflar.js); yeni fotoğraf eklendikçe liste büyür
   - Arabanın kutusuna basınca arac.html (özellikler) açılır
   - Ortadaki VS rozeti iki arabayı karşılaştırma sayfasında açar
   JavaScript çalışmazsa HTML'deki BMW 320i - Mercedes C 200 görünür.
   ========================================================== */

{
  const kartlar = document.querySelectorAll('.versus .vs-card');
  const rozet = document.querySelector('.versus .vs-badge');

  if (kartlar.length === 2 && typeof ARABA_MARKALARI !== 'undefined') {
    const FOTO = typeof FOTOGRAF_KAYNAKLARI !== 'undefined' ? FOTOGRAF_KAYNAKLARI : {};

    /* Fotoğrafı olan arabaları tek listeye topla (plug-in hibritler tüketimde yanıltıcı olduğu için hariç) */
    const arabalar = [];
    ARABA_MARKALARI.forEach((marka) => marka.modeller.forEach((model) => {
      if (!model.phev && FOTO[model.id]) arabalar.push({ marka, model, elektrikli: model.tuketim === null });
    }));

    const rastgele = (liste) => liste[Math.floor(Math.random() * liste.length)];
    const sayi = (deger) => Number(deger).toLocaleString('tr-TR');
    const ondalik = (deger) => Number(deger).toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

    const a = rastgele(arabalar);
    const b = a && rastgele(arabalar.filter((x) => x.elektrikli === a.elektrikli && x.marka !== a.marka));

    if (b) {
      const tuketim = (x) => (x.elektrikli ? x.model.elektrikTuketim : x.model.tuketim);
      const birim = a.elektrikli ? 'kWh' : 'L';

      /* Çubuk boyu: daha iyi olan %90, diğeri ona oranla */
      const yuksekIyi = (x, y) => Math.round((x / Math.max(x, y)) * 90);
      const dusukIyi = (x, y) => Math.round((Math.min(x, y) / x) * 90);

      [[a, b], [b, a]].forEach(([bu, diger], sira) => {
        const kart = kartlar[sira];
        const degerler = [
          { yazi: `${sayi(bu.model.guc)} hp`, boy: yuksekIyi(bu.model.guc, diger.model.guc) },
          { yazi: `${ondalik(bu.model.hizlanma)} sn`, boy: dusukIyi(bu.model.hizlanma, diger.model.hizlanma) },
          { yazi: `${ondalik(tuketim(bu))} ${birim}`, boy: dusukIyi(tuketim(bu), tuketim(diger)) }
        ];

        kart.href = `arac.html?id=${encodeURIComponent(bu.model.id)}`;
        kart.setAttribute('aria-label', `${bu.marka.ad} ${bu.model.ad} özelliklerini gör`);
        kart.querySelector('.vs-marka').textContent = bu.marka.ad;
        kart.querySelector('.vs-model').textContent = bu.model.ad;
        kart.querySelector('.vs-model').title = bu.model.ad;
        /* Silüetin yerine fotoğraf (başkasına aitse sahibi de yazılır) */
        const foto = FOTO[bu.model.id];
        const kutu = kart.querySelector('.vs-foto');
        const resim = document.createElement('img');
        resim.src = `img/arabalar/${bu.model.id}-k.webp`;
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

        kart.querySelectorAll('.stat').forEach((stat, i) => {
          stat.querySelector('b').textContent = degerler[i].yazi;
          stat.querySelector('i').style.width = `${degerler[i].boy}%`;
        });
      });

      rozet.href = `araba.html?a=${encodeURIComponent(a.model.id)}&b=${encodeURIComponent(b.model.id)}`;
    }
  }
}
