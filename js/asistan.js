/* Spot asistanı: ana sayfadaki yapay zeka düğmesinin açtığı pencere.
   İçinde iki bölüm var: "Metin yazdır" (yapay zeka, krediyle) ve "Destek" (hazır cevaplar + isteğe bağlı yapay zeka + müşteri temsilcisi).
   Bu dosya başka hiçbir dosyayı değiştirmez. Yüklenemezse eski düğme davranışı aynen kalır. */
(function () {
  'use strict';
  var dugme = document.getElementById('yzAc');
  if (!dugme || !window.Veri) return;

  var perde = null, kutu = null, govde = null, alt = null, baslikEl = null, geriB = null;
  var ekran = 'menu', AY = null, MAL = { ses: 20, video720: 20, video1080: 30, metin: 5 };
  var mesgul = false, hayirSay = 0, sohbet = [], sonSorular = [];
  var GUNLUK_SORU = 8, ZAMAN_ASIMI = 40000;

  function q(s, k) { return (k || document).querySelector(s); }
  function kac(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function bekle(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function zamanAsimi(ms) { return new Promise(function (_, no) { setTimeout(function () { no(new Error('zaman')); }, ms); }); }
  function telTemizle(s) { s = (s || '').replace(/[\s()\-]/g, ''); if (!s) return ''; var m = s.match(/^(?:\+90|90|0)?(5\d{9})$/); return m ? ('0' + m[1]) : null; }

  async function ayarYukle() {
    try { AY = await Veri.ayarlar(); MAL = Veri.krediMaliyet(AY); } catch (e) {}
  }

  /* ---------- Destek: hazır sorular ve cevaplar (sayılar yönetim panelindeki ayarlardan gelir) ---------- */
  function SSS() {
    var m = MAL;
    return [
      { k: 'Kredi nasıl düşer?', c: 'Ses ve spot indirmede ' + m.ses + ' kredi, 720p video indirmede ' + m.video720 + ' kredi düşer. 1080p videoda satın aldığın kredi yetiyorsa ' + m.video1080 + ' kredi düşer ve videoda yazı çıkmaz. Yetmiyorsa kredi düşmeden iner, köşede küçük bir logo yazısı olur. Yapay zeka ile metin yazdırma ' + m.metin + ' kredidir. Kredi yalnızca indirme anında düşer; denemek ve önizlemek ücretsizdir.' },
      { k: 'Hediye kredi nedir?', c: 'Ücretsiz üyelere hediye kredi yüklenir. Hediye kredi önce kullanılır. Yenileme zamanı gelince hediye kredi yeniden yüklenir, birikmez. Yeni hediye kredinin kaç gün sonra yükleneceğini Panelim sayfasında görürsün.' },
      { k: 'Kredi nasıl satın alırım?', c: 'Fiyatlar sayfasından bir kredi paketi seç. Abonelik yoktur. Ödemeyi kartla ya da havale/EFT ile yapabilirsin. Ödeme onaylanınca kredi hesabına tanımlanır ve Panelim sayfasında görünür. Satın aldığın kredi bitmedikçe silinmez.', link: ['fiyatlar', 'Fiyatlar sayfası'] },
      { k: 'Ödeme yaptım, kredim gelmedi', c: 'Kredi, ödeme onaylanınca tanımlanır. Havale/EFT’de ödemenin hesabımıza geçmesi gerekir. Panelim sayfasında başvurunun durumuna bakabilirsin. Hâlâ görünmüyorsa müşteri temsilcisine bağlan, telefonunu bırak, seni arayalım.', link: ['panel', 'Panelim'] },
      { k: 'Video nasıl hazırlanır?', c: 'Ana sayfada Yeni video’ya bas. Otomatik kurgu’da videolarını ekle, program senin için kurgulasın. Elle kurgu’da kesme, ses ve yazıyı kendin ayarlarsın. Hazır tasarım istersen Şablonlar sayfasından bir şablon seç.', link: ['video#otomatik', 'Otomatik kurgu'] },
      { k: 'Spot ve ses nasıl hazırlanır?', c: 'Hızlı spot ya da Manuel stüdyo’yu aç. Sesini yükle ya da Ses kaydet ile kaydet, müzik ve efekt ekle, sonra indir. Kayıt kötü çıktıysa Otomatik iyileştir’i dene.', link: ['studyo#oto', 'Hızlı spot'] },
      { k: 'İndirme sorunu', c: 'Önce sayfayı yenile. Üstte güncelleme uyarısı çıkarsa Yenile’ye bas. İnternet bağlantını kontrol et; uzun videolar hazırlanırken biraz bekleyebilir. Kredi düştüğü hâlde dosya inmediyse müşteri temsilcisine bağlan, birlikte bakalım.' },
      { k: 'İptal ve iade', c: 'Paketi hesabına tanımlanmadan önce iptal edebilirsin: sesefektimedya@gmail.com adresine başvuru kodunla yaz. Paket tanımlandıktan sonra iade yapılmaz. Ayrıntılar İptal ve İade sayfasında.', link: ['iade', 'İptal ve iade'] }
    ];
  }
  function bilgiMetni() {
    var m = MAL, p = '';
    try { p = Veri.krediPaketleri(AY || {}).map(function (x) { return x.ad + ' ' + x.fy + ' = ' + x.kredi + ' kredi'; }).join('; '); } catch (e) {}
    return 'Sen Spot Stüdyo (sesefekti.com) programının yardım asistanısın. Yalnızca aşağıdaki bilgilere göre, Türkçe, en fazla 3 kısa cümleyle cevap ver. Aşağıda olmayan bir şeyi uydurma. Cevabı bilmiyorsan ya da kişisel hesap, ödeme, şikâyet gibi insanın bakması gereken bir konuysa yalnızca TEMSILCI yaz.\n' +
      'Bilgiler: Program ses ve spot hazırlar (Hızlı spot, Manuel stüdyo, Ses kaydet), video kurar (Otomatik kurgu, Elle kurgu, Otomatik iyileştir, Otomatik jenerik, Şablonlar), video arka planını kaldırır, kamera ile çekim yapar. Abonelik yoktur, kredi ile çalışır. ' +
      'Ses/spot indirme ' + m.ses + ' kredi, 720p video ' + m.video720 + ' kredi, 1080p video ' + m.video1080 + ' kredi (yazısız; satın alınmış kredi yetmezse kredi düşmeden köşede küçük logo yazısıyla iner), yapay zeka metin yazdırma ' + m.metin + ' kredi. Kredi indirme anında düşer, deneme ve önizleme ücretsiz. ' +
      'Ücretsiz üyeye hediye kredi yüklenir, birikmez, yenilenme zamanı Panelim sayfasında yazar. Kredi paketleri: ' + p + '. Satın alınan kredi bitmedikçe silinmez. Ödeme kart ya da havale/EFT; onaylanınca kredi tanımlanır. ' +
      'Paket tanımlanmadan önce iptal edilebilir (sesefektimedya@gmail.com, başvuru koduyla), tanımlandıktan sonra iade yok. İletişim: sesefektimedya@gmail.com.';
  }

  /* ---------- pencere iskeleti ---------- */
  function ac() {
    if (perde) return;
    perde = document.createElement('div'); perde.className = 'asPerde';
    perde.innerHTML = '<div class="asKutu" role="dialog" aria-modal="true" aria-labelledby="asBaslik"><div class="asUst"><button type="button" class="asIk" id="asGeri" aria-label="Geri" hidden>‹</button><b id="asBaslik">Spot asistanı</b><button type="button" class="asIk" id="asKapat" aria-label="Kapat">×</button></div><div class="asGovde" id="asGovde"></div><div class="asAlt" id="asAlt" hidden></div></div>';
    document.body.appendChild(perde); document.documentElement.classList.add('asAcikSayfa');
    kutu = q('.asKutu', perde); govde = q('#asGovde', perde); alt = q('#asAlt', perde); baslikEl = q('#asBaslik', perde); geriB = q('#asGeri', perde);
    q('#asKapat', perde).onclick = kapat; geriB.onclick = function () { menu(); };
    perde.addEventListener('mousedown', function (e) { if (e.target === perde) kapat(); });
    document.addEventListener('keydown', esk);
    menu();
    ayarYukle().then(function () { if (perde && ekran === 'menu') menu(); });
  }
  function esk(e) { if (e.key === 'Escape') kapat(); }
  function kapat() { if (!perde) return; perde.remove(); perde = null; document.documentElement.classList.remove('asAcikSayfa'); document.removeEventListener('keydown', esk); mesgul = false; ekran = 'menu'; sohbet = []; sonSorular = []; hayirSay = 0; }
  function cerceve(baslik, geriVar, sabit) {
    baslikEl.innerHTML = baslik; geriB.hidden = !geriVar; kutu.classList.toggle('asSabit', !!sabit);
    alt.hidden = true; alt.innerHTML = ''; govde.className = 'asGovde'; govde.scrollTop = 0;
  }

  /* ---------- ana menü ---------- */
  function menu() {
    ekran = 'menu'; mesgul = false; cerceve('Spot asistanı<small>Yapay zeka destekli</small>', false, false);
    govde.innerHTML = '<p class="asSel">Merhaba! Ne yapmak istersin?</p>' +
      '<button type="button" class="asKart" data-g="metin"><b>Metin yazdır</b><span>Spot metni, jingle sözü ya da santral anonsu. Her metin ' + MAL.metin + ' kredi.</span></button>' +
      '<button type="button" class="asKart" data-g="destek"><b>Destek</b><span>Sorunu seç ya da yaz, gerekirse müşteri temsilcisi seni arasın.</span></button>';
    govde.querySelectorAll('.asKart').forEach(function (b) { b.onclick = function () { if (b.getAttribute('data-g') === 'metin') metinEkrani(); else destekEkrani(); }; });
  }

  /* ---------- Metin yazdır ---------- */
  function metinEkrani() {
    ekran = 'metin'; cerceve('Metin yazdır', true, false); govde.classList.add('metinEkran');
    var TURLER = [['reklam', 'Spot metni'], ['jingle', 'Jingle sözü'], ['santral', 'Santral anonsu']], SURELER = [15, 20, 30, 45];
    var tur = 'reklam', sure = 30;
    govde.innerHTML = '<div class="asEt">Ne yazdıralım?</div><div class="asCipler" id="asTur"></div>' +
      '<div class="asEt">Süre</div><div class="asCipler" id="asSure"></div>' +
      '<div class="asEt">Anlat</div><textarea id="asKonu" rows="4" maxlength="600" placeholder="Firma adını, ne tanıttığını ve varsa kampanyanı yaz. Örn: Ankara’daki kuaförüm için indirim spotu"></textarea>' +
      '<button type="button" class="asBtn" id="asYaz">Yaz · ' + MAL.metin + ' kredi</button><p class="asBil" id="asBil"></p><div id="asSonuc"></div>';
    function cipCiz() {
      q('#asTur', govde).innerHTML = TURLER.map(function (t) { return '<button type="button" class="asCip" data-t="' + t[0] + '" aria-pressed="' + (t[0] === tur) + '">' + t[1] + '</button>'; }).join('');
      q('#asSure', govde).innerHTML = SURELER.map(function (s) { return '<button type="button" class="asCip" data-s="' + s + '" aria-pressed="' + (s === sure) + '">' + s + ' sn</button>'; }).join('');
      govde.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { tur = b.getAttribute('data-t'); cipCiz(); }; });
      govde.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { sure = +b.getAttribute('data-s'); cipCiz(); }; });
    }
    cipCiz();
    var bil = q('#asBil', govde), btn = q('#asYaz', govde), sonuc = q('#asSonuc', govde);
    function bildir(m, hata) { bil.className = 'asBil' + (hata ? ' hata' : ''); bil.innerHTML = m; }
    Veri.oturum().then(function (o) {
      if (ekran !== 'metin') return;
      if (!o) { bildir('Metin yazdırmak için giriş yapman gerekir. Ücretsiz üye olunca hediye kredin yüklenir.'); return; }
      Veri.krediDurumu().then(function (d) { if (ekran !== 'metin' || !d) return; bildir(d.admin ? 'Yönetici: ücretsiz.' : 'Kredin: ' + ((d.toplam != null ? d.toplam : (d.bakiye || 0) + (d.ucretsiz || 0))) + '. Cevap gelmezse kredin düşmez.'); }, function () {});
    }, function () {});
    btn.onclick = async function () {
      if (mesgul) return;
      var konu = q('#asKonu', govde).value.trim(); sonuc.innerHTML = '';
      if (konu.length < 5) { bildir('Biraz daha ayrıntı yaz: firma adın ve ne tanıttığın yeterli.', true); return; }
      var o = null; try { o = await Veri.oturum(); } catch (e) {}
      if (!o) { bildir('Metin yazdırmak için giriş yapman gerekir. <a href="#giris" id="asGir">Giriş yap</a> · <a href="#kayit" id="asKay">Ücretsiz üye ol</a>', true); girisBagla(); return; }
      mesgul = true; btn.disabled = true; btn.textContent = 'Yazılıyor…'; bildir('');
      var r = null;
      try { r = await Veri.krediHarca('metin', 'Yapay zeka metin'); }
      catch (e) { bildir(kac((e && e.message) || 'Bir sorun oldu, tekrar dene.'), true); bitir(); return; }
      if (!r || !r.ok) {
        bildir('Krediniz yetmiyor. Bu metin ' + (r && r.gerekli || MAL.metin) + ' kredi, hesabında ' + ((r && r.toplam) || 0) + ' kredi var. <a href="fiyatlar">Kredi al</a>', true); bitir(); return;
      }
      var istem = 'Konu: ' + konu + '\nSüre: yaklaşık ' + sure + ' saniyede okunacak uzunlukta.\nYalnızca okunacak metni yaz; başlık, açıklama ya da seçenek ekleme.';
      try {
        var c = await Promise.race([Veri.yzSor([{ role: 'user', content: istem }], tur), zamanAsimi(ZAMAN_ASIMI)]);
        c = String(c || '').trim(); if (!c || c === 'Yanıt alınamadı.') throw new Error('bos');
        sonuc.innerHTML = '<div class="asMetin" id="asMetinKutu">' + kac(c) + '</div><div class="asSatir" style="margin-top:10px"><button type="button" class="asBtn ikinci" id="asKopya">Kopyala</button><button type="button" class="asBtn ikinci" id="asYeni">Yeni metin</button></div>';
        q('#asKopya', govde).onclick = function () { var b = this; try { navigator.clipboard.writeText(c).then(function () { b.textContent = 'Kopyalandı'; }, function () { secKopya(); }); } catch (e) { secKopya(); } };
        function secKopya() { try { var rg = document.createRange(); rg.selectNodeContents(q('#asMetinKutu', govde)); var sl = getSelection(); sl.removeAllRanges(); sl.addRange(rg); document.execCommand('copy'); q('#asKopya', govde).textContent = 'Kopyalandı'; } catch (e) {} }
        q('#asYeni', govde).onclick = function () { metinEkrani(); };
        bildir((r.harcanan ? r.harcanan + ' kredi düştü' + (r.toplam != null ? ' · kalan ' + r.toplam + ' kredi' : '') + '.' : 'Hazır.'));
        try { sonuc.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
      } catch (e) {
        var iade = false; try { if (r.islem) { var ri = await Veri.krediIade(r.islem); iade = !!(ri && ri.ok); } else iade = true; } catch (x) {}
        bildir('Şu an cevap alınamadı. ' + (iade ? 'Kredin düşmedi, ' : 'Kredi düşmüş olabilir; Panelim sayfasında kontrol et, gerekirse müşteri temsilcisine yaz. ') + (iade ? 'biraz sonra tekrar dene.' : ''), true);
      }
      bitir();
      function bitir() { mesgul = false; btn.disabled = false; btn.textContent = 'Yaz · ' + MAL.metin + ' kredi'; }
    };
    function girisBagla() {
      var a = q('#asGir', govde), b = q('#asKay', govde);
      if (a) a.onclick = function (e) { e.preventDefault(); kapat(); if (location.hash === '#giris') location.hash = ''; location.hash = '#giris'; };
      if (b) b.onclick = function (e) { e.preventDefault(); kapat(); if (location.hash === '#kayit') location.hash = ''; location.hash = '#kayit'; };
    }
  }

  /* ---------- Destek ---------- */
  function destekEkrani() {
    ekran = 'destek'; cerceve('Destek', true, true);
    govde.innerHTML = ''; govde.classList.add('asSohbet');
    alt.hidden = false; alt.innerHTML = '<div class="asGirdi"><input type="text" id="asGirdi" maxlength="300" placeholder="Sorunu yaz…" autocomplete="off"><button type="button" id="asGonder">Gönder</button></div>';
    var gi = q('#asGirdi', alt), gb = q('#asGonder', alt);
    gb.onclick = function () { soruGonder(gi.value); };
    gi.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); soruGonder(gi.value); } });
    if (!sohbet.length) { sohbet.push(1); bot('Merhaba, ben Spot asistanı. Aşağıdan bir konu seçebilir ya da sorunu yazabilirsin.'); menuCipleri(false); }
    else { bot('Kaldığımız yerden devam edelim. Bir konu seç ya da sorunu yaz.'); menuCipleri(false); }
  }
  function kaydir() { govde.scrollTop = govde.scrollHeight; }
  function bot(t, link) {
    var d = document.createElement('div'); d.className = 'asBal bot'; d.textContent = t;
    if (link) { var a = document.createElement('a'); a.href = link[0]; a.textContent = link[1]; d.appendChild(document.createElement('br')); d.appendChild(a); }
    govde.appendChild(d); kaydir(); return d;
  }
  function ben(t) { var d = document.createElement('div'); d.className = 'asBal ben'; d.textContent = t; govde.appendChild(d); if (t !== 'Evet' && t !== 'Hayır') { sonSorular.push(t); if (sonSorular.length > 4) sonSorular.shift(); } kaydir(); }
  function yaziyor() { var d = document.createElement('div'); d.className = 'asYaz'; d.setAttribute('aria-label', 'Yazıyor'); d.innerHTML = '<i></i><i></i><i></i>'; govde.appendChild(d); kaydir(); return d; }
  function cipGrubu(liste) {
    var g = document.createElement('div'); g.className = 'asCipler';
    liste.forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.className = 'asCip' + (x.vurgu ? ' vurgu' : ''); b.textContent = x.t; b.onclick = function () { g.remove(); x.f(); }; g.appendChild(b); });
    govde.appendChild(g); kaydir(); return g;
  }
  function menuCipleri(vurguTemsilci) {
    var L = SSS().map(function (s, i) { return { t: s.k, f: function () { sssCevap(i); } }; });
    L.push({ t: 'Müşteri temsilcisine bağlan', vurgu: !!vurguTemsilci, f: temsilciForm });
    cipGrubu(L);
  }
  async function sssCevap(i) {
    var s = SSS()[i]; ben(s.k); var y = yaziyor(); await bekle(650); y.remove(); if (!perde || ekran !== 'destek') return;
    bot(s.c, s.link); yardimciOldu();
  }
  function yardimciOldu() {
    bot('Yardımcı oldu mu?');
    cipGrubu([
      { t: 'Evet', f: function () { ben('Evet'); hayirSay = 0; bot('Sevindim. Başka bir konuda yardımcı olayım mı?'); menuCipleri(false); } },
      { t: 'Hayır', f: function () { ben('Hayır'); hayirSay++; if (hayirSay >= 2) { bot('Anlaşılan ben yetmedim. İstersen müşteri temsilcimiz seni arasın.'); cipGrubu([{ t: 'Müşteri temsilcisine bağlan', vurgu: true, f: temsilciForm }, { t: 'Başka konu seç', f: function () { menuCipleri(false); } }]); } else { bot('Anladım. Başka bir konuya bakalım ya da sorunu kendi cümlenle yaz.'); menuCipleri(true); } } }
      , { t: 'Temsilciye bağlan', f: temsilciForm }
    ]);
  }
  function gunlukSayac(artir) {
    var g = new Date().toISOString().slice(0, 10), d = { g: g, n: 0 };
    try { d = JSON.parse(localStorage.getItem('as_sor') || 'null') || d; if (d.g !== g) d = { g: g, n: 0 }; if (artir) { d.n++; localStorage.setItem('as_sor', JSON.stringify(d)); } } catch (e) {}
    return d.n;
  }
  async function soruGonder(metin) {
    metin = (metin || '').trim(); if (metin.length < 3 || mesgul) return;
    var gi = q('#asGirdi', alt); if (gi) gi.value = '';
    govde.querySelectorAll('.asCipler').forEach(function (n) { if (n.parentNode === govde) n.remove(); });
    ben(metin);
    if (gunlukSayac(false) >= GUNLUK_SORU) { bot('Bugünlük soru hakkın doldu. Müşteri temsilcimiz sana yardımcı olabilir.'); cipGrubu([{ t: 'Müşteri temsilcisine bağlan', vurgu: true, f: temsilciForm }]); return; }
    mesgul = true; var y = yaziyor(), c = '';
    try {
      gunlukSayac(true);
      c = await Promise.race([Veri.yzSor([{ role: 'user', content: bilgiMetni() + '\n\nSoru: ' + metin }], 'genel'), zamanAsimi(ZAMAN_ASIMI)]);
      c = String(c || '').trim();
    } catch (e) { c = ''; }
    mesgul = false; y.remove(); if (!perde || ekran !== 'destek') return;
    if (!c || c === 'Yanıt alınamadı.') { bot('Şu an cevap veremedim. İstersen müşteri temsilcimize bağlanabilir ya da biraz sonra tekrar deneyebilirsin.'); cipGrubu([{ t: 'Müşteri temsilcisine bağlan', vurgu: true, f: temsilciForm }, { t: 'Konu seç', f: function () { menuCipleri(false); } }]); return; }
    if (/TEMSILCI/i.test(c)) { bot('Bu konuda emin değilim, seni müşteri temsilcimize bağlayayım.'); temsilciForm(); return; }
    bot(c); yardimciOldu();
  }

  /* ---------- Müşteri temsilcisi: telefon bırak, yönetim paneline düşer ---------- */
  async function temsilciForm() {
    if (!perde) return; if (q('.asForm', govde)) { kaydir(); return; }
    bot('Adını ve telefon numaranı yaz, seni arayalım.');
    var o = null; try { o = await Veri.oturum(); } catch (e) {}
    var f = document.createElement('form'); f.className = 'asForm'; f.autocomplete = 'on';
    f.innerHTML = '<input type="text" id="asAd" placeholder="Ad soyad" autocomplete="name" maxlength="120" required value="' + kac((o && (o.ad || o.name)) || '') + '">' +
      '<input type="tel" id="asTel" placeholder="05XX XXX XX XX" autocomplete="tel" maxlength="20" required value="' + kac((o && o.telefon) || '') + '">' +
      '<input type="text" id="asBal" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;height:0;opacity:0">' +
      '<label class="onay"><input type="checkbox" id="asKvkk" required><span><a href="kvkk" target="_blank" rel="noopener">Aydınlatma metnini</a> okudum, bilgilerimin bu talep için kullanılmasını kabul ediyorum.</span></label>' +
      '<p class="asBil hata" id="asFHata" role="alert"></p><button class="asBtn" id="asFGonder">Beni arayın</button>';
    govde.appendChild(f); kaydir();
    var ad = q('#asAd', f); if (!ad.value) ad.focus();
    f.onsubmit = async function (e) {
      e.preventDefault(); var h = q('#asFHata', f), b = q('#asFGonder', f); h.textContent = '';
      if (q('#asBal', f).value) { kapat(); return; }
      var tel = telTemizle(q('#asTel', f).value); if (!tel) { h.textContent = 'Telefon numarasını 05XX XXX XX XX biçiminde yaz.'; return; }
      var adi = ad.value.trim(); if (adi.length < 2) { h.textContent = 'Lütfen adını yaz.'; return; }
      b.disabled = true; b.textContent = 'Gönderiliyor…';
      try {
        await Veri.talepGonder({ ad: adi, telefon: tel, eposta: (o && o.email) || null, konu: 'Destek: müşteri temsilcisi aransın', notu: ('Asistanda yazılanlar:\n' + sonSorular.join('\n')).slice(0, 1500), kaynak: 'asistan' });
        f.remove(); bot('Talebin alındı. En kısa sürede ' + tel + ' numarasından seni arayacağız. Teşekkürler.');
      } catch (x) { h.textContent = (x && x.message) || 'Gönderilemedi, biraz sonra tekrar dene.'; b.disabled = false; b.textContent = 'Beni arayın'; }
    };
  }

  /* Düğmeye basınca eski kutu yerine bu pencere açılsın (yakalama aşamasında durdurulur; dosya yüklenmezse eski davranış kalır) */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#yzAc') : null; if (!t) return;
    e.preventDefault(); e.stopPropagation(); ac();
  }, true);
})();
