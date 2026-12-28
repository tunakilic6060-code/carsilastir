/* ==========================================================
   Carşılaştır - Araç Bul sayfası (ara.html)
   1. Tüm araba ve motorları tek listede toplar
   2. Formdaki arama ve filtrelere göre süzer, sıralar
   3. Filtreler adres çubuğuna yazılır (ara?q=golf&fiyat=2000000)
      böylece arama sonuçları paylaşılabilir
   4. Aynı kategoriden iki araç seçilince karşılaştırma linki açılır
   ========================================================== */

{
  const form = document.getElementById('filtre-formu');
  const liste = document.getElementById('sonuclar');

  if (form && liste) {
    const KATEGORILER = {
      araba: { markalar: typeof ARABA_MARKALARI !== 'undefined' ? ARABA_MARKALARI : [], sayfa: 'araba', klasor: 'img/arabalar/', ad: 'Araba' },
      motor: { markalar: typeof MOTOR_MARKALARI !== 'undefined' ? MOTOR_MARKALARI : [], sayfa: 'motor', klasor: 'img/motorlar/', ad: 'Motor' }
    };
    const FOTO_KAYNAK = typeof FOTOGRAF_KAYNAKLARI !== 'undefined' ? FOTOGRAF_KAYNAKLARI : {};
    const ALANLAR = ['q', 'kategori', 'marka', 'kasa', 'yakit', 'ehliyet', 'fiyat', 'sirala'];

    const sayac = document.getElementById('sonuc-sayisi');
    const cubuk = document.getElementById('secim-cubugu');
    const cubukMetni = document.getElementById('secim-metni');
    const cubukLink = document.getElementById('secim-git');

    /* ---------- Yardımcılar ---------- */
    const guvenli = (metin) => String(metin).replace(/[&<>"']/g, (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[k]));
    const sayi = (deger) => Number(deger).toLocaleString('tr-TR');
    /* Satılmayan eski modellerde sıfır fiyatı yoktur; bütçe ve sıralamada 2. el fiyatı kullanılır */
    const fiyatOf = (model) => model.fiyat ?? model.ikinciEl;

    /* Aramada Türkçe harf ve büyük/küçük harf farkını yok sayar: "Doblò", "doblo", "DOBLO" aynıdır */
    const sade = (metin) => String(metin || '')
      .toLocaleLowerCase('tr')
      .replace(/[ıİ]/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ö/g, 'o').replace(/ü/g, 'u')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '');

    /* Yakıt filtresi: veri dosyasındaki yakıt metnini gruba çevirir */
    function yakitGrubu(model) {
      if (model.phev) return 'phev';
      const y = sade(model.yakit);
      if (y.startsWith('elektrik')) return 'elektrik';
      if (y.startsWith('dizel')) return 'dizel';
      if (y === 'hibrit') return 'hibrit';
      return 'benzin'; /* "Benzin" ve "Benzin (hafif hibrit)" */
    }

    /* Ehliyet filtresi: A1 seçilirse sadece A1, A2 seçilirse A1 + A2 + kısıtlanabilenler */
    function ehliyetUygun(model, secim) {
      const e = sade(model.ehliyet);
      const a1 = e.startsWith('a1') || e.startsWith('m'); /* 50 cc (M) motorlar A1 ile de sürülür */
      if (secim === 'a1') return a1;
      if (secim === 'a2') return a1 || e === 'a2' || e.includes('a2kisitli');
      return true;
    }

    /* ---------- 1. Tüm araçlar tek listede ---------- */
    const araclar = [];
    Object.entries(KATEGORILER).forEach(([kategori, ayar]) => {
      ayar.markalar.forEach((marka) => {
        marka.modeller.forEach((model) => {
          araclar.push({
            kategori, ayar, marka, model,
            kasa: model.kasa || model.sinif || '',
            metin: sade([marka.ad, marka.id, model.ad, model.seri, model.kasa, model.sinif, model.yakit, model.motor].join(' '))
          });
        });
      });
    });

    /* ---------- Seçim kutularını doldur ---------- */
    const markaKutusu = form.elements.marka;
    const kasaKutusu = form.elements.kasa;

    /* Seçili kategoriye göre marka ve kasa/sınıf seçeneklerini yeniden yazar */
    function secenekleriDoldur() {
      const kategori = form.elements.kategori.value;
      const eskiMarka = markaKutusu.value;
      const eskiKasa = kasaKutusu.value;

      const gruplar = Object.entries(KATEGORILER).filter(([id]) => !kategori || id === kategori);
      const grupla = (icerik) => (gruplar.length > 1
        ? gruplar.map(([id, ayar]) => `<optgroup label="${ayar.ad}">${icerik(id, ayar)}</optgroup>`).join('')
        : gruplar.map(([id, ayar]) => icerik(id, ayar)).join(''));

      markaKutusu.innerHTML = '<option value="">Tümü</option>' + grupla((id, ayar) =>
        ayar.markalar.map((m) => `<option value="${guvenli(m.id)}">${guvenli(m.ad)}</option>`).join(''));

      kasaKutusu.innerHTML = '<option value="">Tümü</option>' + grupla((id) =>
        [...new Set(araclar.filter((a) => a.kategori === id).map((a) => a.kasa))]
          .map((k) => `<option value="${guvenli(k)}">${guvenli(k)}</option>`).join(''));

      /* Önceki seçim yeni listede de varsa koru */
      markaKutusu.value = eskiMarka;
      if (markaKutusu.value !== eskiMarka) markaKutusu.value = '';
      kasaKutusu.value = eskiKasa;
      if (kasaKutusu.value !== eskiKasa) kasaKutusu.value = '';

      /* Yakıt sadece arabada, ehliyet sadece motorda anlamlı */
      form.querySelectorAll('[data-sadece]').forEach((alan) => {
        alan.hidden = kategori !== '' && alan.dataset.sadece !== kategori;
      });
    }

    /* ---------- 2. Süz ve sırala ---------- */
    let aramaSayaci; let sonArama = ''; /* arama_yapildi etkinliği için */

    function filtreleriOku() {
      const f = {};
      ALANLAR.forEach((ad) => { f[ad] = form.elements[ad].value.trim(); });
      /* Gizli alanın değeri dikkate alınmaz */
      if (f.kategori === 'motor') f.yakit = '';
      if (f.kategori === 'araba') f.ehliyet = '';
      return f;
    }

    function suz(f) {
      const kelimeler = f.q.split(/\s+/).map(sade).filter(Boolean);
      const butce = Number(f.fiyat) || Infinity;

      return araclar.filter((a) =>
        (!f.kategori || a.kategori === f.kategori) &&
        (!f.marka || a.marka.id === f.marka) &&
        (!f.kasa || a.kasa === f.kasa) &&
        (!f.yakit || (a.kategori === 'araba' && yakitGrubu(a.model) === f.yakit)) &&
        (!f.ehliyet || (a.kategori === 'motor' && ehliyetUygun(a.model, f.ehliyet))) &&
        fiyatOf(a.model) <= butce &&
        kelimeler.every((k) => a.metin.includes(k)));
    }

    /* Değeri olmayan araçlar (ör. elektrikli arabada yakıt tüketimi) listenin sonuna gider */
    function sirala(sonuc, tur) {
      const kural = {
        'fiyat-artan': ['fiyat', 1],
        'fiyat-azalan': ['fiyat', -1],
        guc: ['guc', -1],
        tuketim: ['tuketim', 1],
        yil: ['yil', -1]
      }[tur];
      if (!kural) return sonuc;
      const [alan, yon] = kural;
      /* PHEV'in WLTP tüketimi (ör. 1,7 L) gerçekçi değildir, tüketim sıralamasında sona konur */
      const deger = (arac) => {
        if (alan === 'tuketim' && arac.model.phev) return null;
        if (alan === 'fiyat') return fiyatOf(arac.model);
        return arac.model[alan];
      };
      return [...sonuc].sort((x, y) => {
        const a = deger(x);
        const b = deger(y);
        const aYok = a == null;
        const bYok = b == null;
        if (aYok || bYok) return aYok - bYok;
        return (a - b) * yon;
      });
    }

    /* ---------- Kartlar ---------- */
    function foto(a) {
      if (!FOTO_KAYNAK[a.model.id]) return `<span class="foto foto-yok" data-tur="${a.kategori}"></span>`;
      return `<span class="foto"><img src="${a.ayar.klasor}${guvenli(a.model.id)}-k.webp" alt="${guvenli(a.marka.ad)} ${guvenli(a.model.ad)}" width="400" height="225" loading="lazy" decoding="async"></span>`;
    }

    function bilgi(a) {
      const m = a.model;
      const parca = [`${sayi(m.guc)} hp`, m.yil, a.kasa];
      if (a.kategori === 'araba') parca.push(m.yakit);
      else parca.push(`${m.ehliyet} ehliyet`);
      return parca.map(guvenli).join(' · ');
    }

    function kart(a) {
      const ad = `${a.marka.ad} ${a.model.ad}`;
      const secili = secim.includes(a);
      return `
        <li class="fav-kart">
          ${foto(a)}
          <div class="fav-icerik">
            <span class="fav-tur">${guvenli(a.ayar.ad)}</span>
            <h2><a class="kart-link" href="arac/${encodeURIComponent(a.model.id)}"><img src="${guvenli(a.marka.logo)}" alt="" width="24" height="24">${guvenli(ad)}</a></h2>
            <p class="fav-bilgi">${bilgi(a)}</p>
            <p class="fav-fiyat">${a.model.fiyat == null ? 'Tahmini 2. el' : 'Tahmini sıfır'}: <b>${sayi(a.model.fiyat ?? a.model.ikinciEl)} TL</b></p>
            <div class="fav-butonlar">
              <a class="btn btn-ghost" href="arac/${encodeURIComponent(a.model.id)}">Özellikler</a>
              <button type="button" class="btn btn-ghost sec-btn" data-sec="${guvenli(a.model.id)}" aria-pressed="${secili}" aria-label="${guvenli(ad)} karşılaştırmaya ${secili ? 'eklendi' : 'ekle'}">${secili ? '✓ Seçildi' : '+ Karşılaştır'}</button>
            </div>
          </div>
        </li>`;
    }

    /* ---------- Sayfayı çiz ---------- */
    function ciz() {
      const f = filtreleriOku();
      const sonuc = sirala(suz(f), f.sirala);

      sayac.textContent = sonuc.length ? `${sonuc.length} araç bulundu` : '';
      liste.innerHTML = sonuc.length
        ? sonuc.map(kart).join('')
        : '<li class="bos sonuc-yok"><h2>Sonuç bulunamadı</h2><p>Aramayı kısaltmayı veya bazı filtreleri kaldırmayı dene.</p></li>';

      /* 3. Adres çubuğunu güncelle (boş filtreler yazılmaz) */
      const parametre = new URLSearchParams();
      ALANLAR.forEach((ad) => { if (f[ad]) parametre.set(ad, f[ad]); });
      const yeni = parametre.toString();
      history.replaceState(null, '', yeni ? `?${yeni}` : location.pathname);

      /* Yazmayı bitirince (1,5 sn bekleyip) bir kez sayılır */
      clearTimeout(aramaSayaci);
      if (yeni && window.olayGonder) aramaSayaci = setTimeout(() => {
        if (yeni !== sonArama) { sonArama = yeni; olayGonder('arama_yapildi', { arama: (f.q || '').slice(0, 100), filtre: yeni.slice(0, 100), sonuc: sonuc.length }); }
      }, 1500);
    }

    /* ---------- 4. Karşılaştırma seçimi ---------- */
    let secim = [];

    function cubuguGuncelle() {
      cubuk.hidden = secim.length === 0;
      document.body.classList.toggle('cubuk-acik', secim.length > 0);
      if (secim.length === 0) return;

      const adlar = secim.map((a) => `${a.marka.ad} ${a.model.ad}`);
      if (secim.length === 1) {
        cubukMetni.textContent = `${adlar[0]} seçildi. Karşılaştırmak için bir ${secim[0].ayar.ad.toLocaleLowerCase('tr')} daha seç.`;
        cubukLink.setAttribute('aria-disabled', 'true');
        cubukLink.href = `${secim[0].ayar.sayfa}?a=${encodeURIComponent(secim[0].model.id)}`;
      } else {
        cubukMetni.textContent = `${adlar[0]} – ${adlar[1]}`;
        cubukLink.removeAttribute('aria-disabled');
        cubukLink.href = `${secim[0].ayar.sayfa}?a=${encodeURIComponent(secim[0].model.id)}&b=${encodeURIComponent(secim[1].model.id)}`;
      }
    }

    /* Seçim değişince listeyi baştan çizmek yerine sadece butonları günceller
       (kartlar yeniden animasyon yapmaz, sayfa kaymaz) */
    function butonlariGuncelle() {
      liste.querySelectorAll('[data-sec]').forEach((buton) => {
        const arac = araclar.find((a) => a.model.id === buton.dataset.sec);
        const secili = secim.includes(arac);
        const ad = `${arac.marka.ad} ${arac.model.ad}`;
        buton.setAttribute('aria-pressed', String(secili));
        buton.setAttribute('aria-label', `${ad} karşılaştırmaya ${secili ? 'eklendi' : 'ekle'}`);
        buton.textContent = secili ? '✓ Seçildi' : '+ Karşılaştır';
      });
    }

    function secimiDegistir(id) {
      const arac = araclar.find((a) => a.model.id === id);
      if (!arac) return;

      if (secim.includes(arac)) {
        secim = secim.filter((a) => a !== arac);
      } else if (secim.length && secim[0].kategori !== arac.kategori) {
        bildirimGoster('Araba ile motor karşılaştırılamaz. Aynı kategoriden seç.');
        return;
      } else if (secim.length === 2) {
        bildirimGoster('En fazla 2 araç seçebilirsin.');
        return;
      } else {
        secim.push(arac);
      }
      cubuguGuncelle();
      butonlariGuncelle();
    }

    /* ---------- Olaylar ---------- */
    liste.addEventListener('click', (olay) => {
      const buton = olay.target.closest('[data-sec]');
      if (buton) secimiDegistir(buton.dataset.sec);
    });

    document.getElementById('secim-temizle').addEventListener('click', () => {
      secim = [];
      cubuguGuncelle();
      butonlariGuncelle();
    });

    /* Tek araç seçiliyken karşılaştırma butonu çalışmaz */
    cubukLink.addEventListener('click', (olay) => {
      if (cubukLink.getAttribute('aria-disabled') === 'true') olay.preventDefault();
    });

    /* Yazarken bekletmeli (her harfte değil, yazma durunca) arama */
    let yazmaZamani;
    form.elements.q.addEventListener('input', () => {
      clearTimeout(yazmaZamani);
      yazmaZamani = setTimeout(ciz, 200);
    });

    form.addEventListener('change', (olay) => {
      if (olay.target.name === 'kategori') secenekleriDoldur();
      if (olay.target.name !== 'q') ciz();
    });

    form.addEventListener('submit', (olay) => {
      olay.preventDefault();
      ciz();
      /* Telefonda klavyeyi kapat, sonuçlar görünsün */
      form.elements.q.blur();
    });

    form.addEventListener('reset', () => {
      /* Tarayıcı formu sıfırladıktan sonra çalışır */
      setTimeout(() => { secenekleriDoldur(); ciz(); });
    });

    /* ---------- Başlangıç: adresteki filtreleri forma yaz ---------- */
    const adres = new URLSearchParams(location.search);
    form.elements.q.value = adres.get('q') || '';
    form.elements.kategori.value = adres.get('kategori') || '';
    if (form.elements.kategori.value !== (adres.get('kategori') || '')) form.elements.kategori.value = '';
    secenekleriDoldur();
    ['marka', 'kasa', 'yakit', 'ehliyet', 'fiyat', 'sirala'].forEach((ad) => {
      const deger = adres.get(ad) || '';
      form.elements[ad].value = deger;
      if (form.elements[ad].value !== deger) form.elements[ad].value = '';
    });

    ciz();
    liste.classList.add('hazir');
  }
}
