/* Ortak: üst çubuk, uyarı, oturum koruması */
(function () {
  'use strict';
  /* Anonim ziyaret ölçümü: çerez yok, kimlik bilgisi yok. Kendi cihazınızı saymamak için bir kez sesefekti.com/?takipyok=1 açın (geri almak için ?takipyok=0). */
  (function () {
    try {
      var C = window.SPOT_CONFIG || {};
      if (location.protocol === 'file:' || !C.SUPABASE_URL) return;
      var host = location.hostname; if (host !== 'sesefekti.com' && host !== 'www.sesefekti.com') return;
      var q = new URLSearchParams(location.search);
      try { if (q.get('takipyok') === '1') localStorage.setItem('takip_yok', '1'); if (q.get('takipyok') === '0') localStorage.removeItem('takip_yok'); } catch (e) {}
      try { if (localStorage.getItem('takip_yok') === '1') return; } catch (e) {}
      var sayfa = (location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/').slice(0, 100);
      if (sayfa.indexOf('yonetim') > -1) return;
      var oturum = '', kaynak = '', ortam = '', kampanya = '';
      try { oturum = sessionStorage.getItem('t_o') || ''; kaynak = sessionStorage.getItem('t_k') || ''; ortam = sessionStorage.getItem('t_m') || ''; kampanya = sessionStorage.getItem('t_c') || ''; } catch (e) {}
      if (!oturum) oturum = Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4);
      if (!kaynak) {
        var rh = ''; try { rh = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) {}
        if (rh === 'sesefekti.com') rh = '';
        kaynak = String(q.get('utm_source') || rh || 'dogrudan').toLowerCase().slice(0, 60);
        ortam = String(q.get('utm_medium') || '').toLowerCase().slice(0, 40);
        kampanya = String(q.get('utm_campaign') || '').toLowerCase().slice(0, 60);
        try { sessionStorage.setItem('t_k', kaynak); sessionStorage.setItem('t_m', ortam); sessionStorage.setItem('t_c', kampanya); } catch (e) {}
      }
      try { sessionStorage.setItem('t_o', oturum); } catch (e) {}
      var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
      fetch(C.SUPABASE_URL + '/rest/v1/ziyaretler', {
        method: 'POST', keepalive: true,
        headers: { apikey: C.SUPABASE_ANON_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ oturum: oturum, sayfa: sayfa, kaynak: kaynak, ortam: ortam || null, kampanya: kampanya || null, dil: window.DIL || null, tarayici_dil: String(navigator.language || '').slice(0, 12) || null, saat_dilimi: tz.slice(0, 60) || null, cihaz: (window.innerWidth || 1000) < 820 ? 'mobil' : 'masaustu' })
      }).catch(function () {});
    } catch (e) {}
  })();
  window.$ = function (s, k) { return (k || document).querySelector(s); };
  window.$$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };
  window.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  window.toast = function (m) {
    var t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
    t.textContent = m; t.classList.add('goster'); clearTimeout(t._z); t._z = setTimeout(function () { t.classList.remove('goster'); }, 3200);
  };
  window.geriBildirimAc = function (sayfa) {
    if (!$('#gbStil')) { var st = document.createElement('style'); st.id = 'gbStil'; st.textContent = '.gbPerde{position:fixed;inset:0;background:rgba(20,25,35,.5);display:flex;align-items:center;justify-content:center;z-index:2000;padding:1rem}.gbKutu{background:#fff;color:#1d2430;border-radius:12px;width:min(520px,100%);box-shadow:0 20px 60px rgba(0,0,0,.4);overflow:hidden;font:15px/1.5 "Open Sans",Barlow,system-ui,sans-serif}.gbKutu h3{padding:1rem 1.2rem .2rem;font-size:1.4rem;font-family:inherit;font-weight:700}.gbKutu p{padding:0 1.2rem;color:#5d6673}.gbKutu .gv{padding:.9rem 1.2rem;display:grid;gap:.6rem}.gbKutu textarea,.gbKutu select{width:100%;background:#fff;color:#1d2430;border:1px solid #bcc3cc;border-radius:8px;padding:.6rem .7rem;font:inherit}.gbKutu textarea{min-height:140px;resize:vertical}.gbKutu .ga{display:flex;gap:.5rem;justify-content:flex-end;padding:.8rem 1.2rem;background:#f3f4f6;border-top:1px solid #dde1e6}.gbKutu .ga button{border:1px solid #bcc3cc;background:#fff;color:#1d2430;border-radius:8px;padding:.5rem 1rem;cursor:pointer;font:inherit}.gbKutu .ga button.gp{background:linear-gradient(180deg,#ff7a2e,#e0452f);border-color:#b9301d;color:#fff;font-weight:700}'; document.head.appendChild(st); }
    var p = document.createElement('div'); p.className = 'gbPerde';
    p.innerHTML = '<div class="gbKutu" role="dialog" aria-modal="true"><h3>Sizi önemsiyoruz</h3><p>Programla ilgili görüşlerinizi, yapamadığınız ya da sizi rahatsız eden şeyleri bize yazın. Her mesajı okuyoruz.</p><div class="gv"><select id="gbTur"><option>Bir sorunla karşılaştım</option><option>Yapamadığım bir şey var</option><option>Önerim var</option><option>Beğendiğim bir şey var</option></select><textarea id="gbMesaj" placeholder="Mesajınızı buraya yazın…"></textarea></div><div class="ga"><button id="gbIptal">Vazgeç</button><button class="gp" id="gbGonder">Gönder</button></div></div>';
    document.body.appendChild(p); $('#gbMesaj', p).focus();
    $('#gbIptal', p).onclick = function () { p.remove(); };
    p.addEventListener('mousedown', function (e) { if (e.target === p) p.remove(); });
    $('#gbGonder', p).onclick = async function () {
      var m = $('#gbMesaj', p).value.trim(); if (m.length < 3) return toast('Lütfen bir mesaj yazın');
      var b = $('#gbGonder', p); b.disabled = true; b.textContent = 'Gönderiliyor…';
      var kayit = { tur: $('#gbTur', p).value, mesaj: m, sayfa: sayfa || location.pathname.split('/').pop() };
      try {
        await Veri.geriBildirim(kayit);
        try { fetch('https://formsubmit.co/ajax/sesefektimedya@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify({ _subject: 'Geri bildirim: ' + kayit.tur, _template: 'table', Tur: kayit.tur, Mesaj: m, Sayfa: kayit.sayfa }) }).catch(function () {}); } catch (x) {}
        p.remove(); toast('Teşekkürler, mesajınız bize ulaştı');
      } catch (e) { b.disabled = false; b.textContent = 'Gönder'; toast(e.message || 'Gönderilemedi'); }
    };
  };

  /* Telefona kurulum: yalnızca dar ekranda ve uygulama olarak açılmamışsa görünür */
  (function () {
    /* Yeni sürüm kontrolü: sunucudaki surum.json bu sayfanın sürümünden yeniyse "Yenile" şeridi çıkar */
    (function () {
      var SURUM = 127, gosterildi = false, ilkKontrol = true;
      async function yenile() {
        try { if (window.caches) { var ks = await caches.keys(); await Promise.all(ks.map(function (k) { return caches.delete(k); })); } } catch (e) {}
        try { if (navigator.serviceWorker) { var rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(function (r) { return r.update(); })); } } catch (e) {}
        var u = new URL(location.href); u.searchParams.set('y', Date.now()); location.replace(u.toString());
      }
      try { var u0 = new URL(location.href); if (u0.searchParams.has('y')) { u0.searchParams.delete('y'); history.replaceState(null, '', u0.pathname + (u0.search || '') + u0.hash); } } catch (e) {} /* yenileme sonrası adres çubuğundaki ?y=… temizlenir */
      function serit() {
        if (gosterildi || document.getElementById('yeniSurum')) return; gosterildi = true;
        var d = document.createElement('div'); d.id = 'yeniSurum';
        d.style.cssText = 'position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:99999;background:#e03a2c;color:#fff;font:600 15px/1.2 system-ui,sans-serif;padding:11px 16px;border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer;max-width:92vw;text-align:center';
        d.textContent = 'Yeni sürüm hazır. Yenilemek için dokunun';
        d.onclick = function () { d.textContent = 'Yenileniyor…'; yenile(); };
        document.body.appendChild(d);
      }
      function kontrol() {
        if (location.protocol === 'file:') return;
        var ilk = ilkKontrol; ilkKontrol = false;
        fetch('surum.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
          if (!j || !(+j.v > SURUM)) return;
          /* Sayfa ilk açıldığında eski kalmışsa kendini bir kez sessizce yeniler (çalışma yokken); sonraki kontrollerde yalnızca şerit çıkar */
          if (ilk) {
            var an = 'yenilendi_' + j.v + '_' + location.pathname, yapildi = false;
            try { yapildi = sessionStorage.getItem(an) === '1'; sessionStorage.setItem(an, '1'); } catch (e) { yapildi = true; }
            if (!yapildi) { yenile(); return; }
          }
          serit();
        }).catch(function () {});
      }
      kontrol(); setInterval(kontrol, 120000);
      document.addEventListener('visibilitychange', function () { if (!document.hidden) kontrol(); });
    })();
    try { if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {}
    var kurulu = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone;
    var dar = window.matchMedia && window.matchMedia('(max-width:820px)').matches;
    if (kurulu || !dar) return;
    var kapali = false; try { kapali = localStorage.getItem('kurulumKapali') === '1'; } catch (e) {}
    if (kapali) return;
    var olay = null, ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
    function bandCiz(mesaj, dugme) {
      if ($('#kurBand')) return;
      var b = document.createElement('div'); b.id = 'kurBand';
      b.innerHTML = '<span>' + mesaj + '</span>' + (dugme ? '<button class="btn ana kucuk" id="kurEvet">Yükle</button>' : '') + '<button class="btn kucuk" id="kurKapat" aria-label="Kapat">✕</button>';
      document.body.appendChild(b);
      $('#kurKapat').onclick = function () { b.remove(); try { localStorage.setItem('kurulumKapali', '1'); } catch (e) {} };
      if (dugme) $('#kurEvet').onclick = async function () { if (olay) { olay.prompt(); try { await olay.userChoice; } catch (e) {} } b.remove(); };
    }
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); olay = e; bandCiz('Spot Stüdyo’yu telefonuna uygulama gibi ekle', true); });
    if (ios) setTimeout(function () { bandCiz('iPhone’da: Safari’de <b>Paylaş</b> düğmesine, sonra <b>Ana Ekrana Ekle</b>’ye bas.', false); }, 2500);
  })();

  window.ustCubuk = async function (aktif, oturum) {
    var eski = document.getElementById('ustKab'); if (eski) eski.remove();
    try { await Veri.ayarlar(); } catch (e) {}
    if (!Veri.isPro) Veri.isPro = function (p) { return !!p && p !== 'ucretsiz'; };
    if (!Veri.planAd) Veri.planAd = function (p) { return ({ ucretsiz: 'Ücretsiz plan', pro_aylik: 'Pro Aylık', pro_yillik: 'Pro Yıllık', premium: 'Pro Aylık' })[p] || 'Ücretsiz plan'; };
    var h = '';
    if (!Veri.canli) h += '<div class="deneme">Deneme modu: kayıtlar yalnız bu tarayıcıda durur. Canlı yayın için Supabase bilgilerini js/config.js dosyasına yazın.</div>';
    h += '<header class="ust"><a class="logo" href="./" title="Spot Stüdyo"><svg class="logoIk" viewBox="0 0 40 40" width="26" height="26" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#e03a2c"/><g fill="#fff"><rect x="8" y="16.5" width="2.6" height="7" rx="1.3"/><rect x="12.6" y="12" width="2.6" height="16" rx="1.3"/><rect x="17.2" y="8.5" width="2.6" height="23" rx="1.3"/><rect x="21.8" y="14" width="2.6" height="12" rx="1.3"/><rect x="26.4" y="10.5" width="2.6" height="19" rx="1.3"/><rect x="31" y="16" width="2.6" height="8" rx="1.3"/></g></svg><b>sesefekti.com</b><span>/spot-stüdyo</span></a><nav>';
    if (aktif === 'studyo') {
      h += '<span class="stBas">' + ((location.hash || '') === '#manuel' ? 'Manuel stüdyo' : 'Hızlı spot') + '</span>';
    } else {
      var yol = function (k, u, ad) { return '<a href="' + u + '"' + (aktif === k ? ' class="acik"' : '') + '>' + ad + '</a>'; };
      h += yol('', './', 'Ana Sayfa') + (oturum ? yol('ana', 'ana', 'Ana ekran') : '') + yol('ses', './#ses', 'Ses').replace('<a ', '<a data-mega="ses" ') + yol('video', './#video', 'Video').replace('<a ', '<a data-mega="video" ') + yol('fiyatlar', 'fiyatlar', 'Fiyatlar') + (oturum ? yol('panel', 'panel', 'Panelim') : '');
    }
    h += '</nav><div class="sag">';
    h += '<div class="dilSec" role="group" aria-label="Dil / Language"><button data-dil="tr" class="' + (window.DIL !== 'en' ? 'acik' : '') + '">TR</button><button data-dil="en" class="' + (window.DIL === 'en' ? 'acik' : '') + '">EN</button></div>';
    if (aktif === 'studyo') h += '<button class="ustDisa" id="ustDisa" title="MP3, WAV ya da santral dosyası olarak dışa aktar (Ctrl+E)"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 3v11M7.5 9.5 12 14l4.5-4.5M4 17v3h16v-3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Dışa aktar</button>';
    if (oturum) {
      var d = await Veri.hakDurumu(), lim = d.limit > 0 ? d.limit : '∞';
      h += '<a class="plan' + (Veri.isPro(oturum.plan) ? ' pr' : '') + '" href="fiyatlar" title="Fiyatları gör" style="text-decoration:none">' + (Veri.isPro(oturum.plan) ? Veri.planAd(oturum.plan) : Veri.planAd('ucretsiz') + ' plan') + '</a>';
      h += '<span class="kota" title="Bu ayki MP3 indirme hakkınız">Bu ay ' + d.kullanilan + ' / ' + lim + ' indirme</span>';
      h += '<button class="gbBtn" id="gbBtn" title="Bize görüşlerinizi yazın">Geri bildirim</button>';
      h += '<span>' + esc(oturum.ad || oturum.email) + '</span><button class="btn kucuk" id="cikisBtn">Çıkış</button>';
    } else if (aktif === 'studyo') h += '<button type="button" class="btn kucuk" id="uGiris">Giriş yap</button><button type="button" class="btn kucuk ana" id="uKayit">Ücretsiz üye ol</button>';
    else h += '<a class="btn kucuk" href="./#giris">Giriş yap</a><a class="btn kucuk ana" href="./#kayit">Ücretsiz üye ol</a>';
    h += '</div>';
    if (aktif !== 'studyo') h += '<div class="mega" id="mega">' +
      '<div class="megaIc" data-m="ses"><div class="megaK"><small>Ses stüdyosu</small><a class="mB" href="studyo#oto">Hızlı spot</a><a class="mB" href="studyo#manuel">Manuel stüdyo</a></div><div class="megaK"><small>Daha fazla</small><a class="mK" href="fiyatlar">Fiyatlar</a><a class="mK" href="#" data-mtalep>Bizden talep et</a></div></div>' +
      '<div class="megaIc" data-m="video"><div class="megaK"><small>Video stüdyosu</small><a class="mB" href="video#otomatik">Otomatik kurgu</a><a class="mB" href="video#elle">Elle kurgu</a></div><div class="megaK"><small>Daha fazla</small><a class="mK" href="fiyatlar">Fiyatlar</a><a class="mK" href="#" data-mtalep>Bizden talep et</a></div></div></div>';
    if (aktif !== 'studyo') h += '<button type="button" class="hamb" id="hamb" aria-label="Menü" aria-expanded="false"><span></span><span></span><span></span></button>';
    h += '</header>';
    var kab = document.createElement('div'); kab.id = 'ustKab'; kab.innerHTML = h; document.body.insertBefore(kab, document.body.firstChild);
    (function () {
      var mg = kab.querySelector('#mega'); if (!mg) return;
      var hd = kab.querySelector('.ust'), zm = null;
      function goster(k) { clearTimeout(zm); $$('.megaIc', mg).forEach(function (x) { x.classList.toggle('ac', x.dataset.m === k); }); mg.classList.add('ac'); }
      function gizle() { zm = setTimeout(function () { mg.classList.remove('ac'); $$('.megaIc', mg).forEach(function (x) { x.classList.remove('ac'); }); }, 120); }
      $$('[data-mega]', kab).forEach(function (a) { a.addEventListener('mouseenter', function () { goster(a.dataset.mega); }); a.addEventListener('focus', function () { goster(a.dataset.mega); }); });
      hd.addEventListener('mouseleave', gizle); mg.addEventListener('mouseenter', function () { clearTimeout(zm); }); mg.addEventListener('mouseleave', gizle);
      $$('nav a:not([data-mega])', hd).forEach(function (a) { a.addEventListener('mouseenter', gizle); });
      $$('[data-mtalep]', mg).forEach(function (a) { a.onclick = function (e) { e.preventDefault(); if (window.talepAc) talepAc('Diğer', 'menu'); }; });
    })();
    $$('[data-dil]', kab).forEach(function (b) { b.onclick = function () { if (b.dataset.dil !== window.DIL) dilSec(b.dataset.dil); }; });
    if (aktif !== 'studyo' && document.body.classList.contains('acikSayfa') && !$('.altMenu')) {
      var ik = {
        ev: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>', ses: '<path d="M12 3v18M7 8v8M17 7v10M3 11v2M21 11v2"/>',
        vid: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>', fyt: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
        kul: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'
      };
      var tb = function (k, u, ad, i, on) { return '<a href="' + u + '"' + (on ? ' class="on"' : '') + '><svg viewBox="0 0 24 24">' + ik[i] + '</svg>' + ad + '</a>'; };
      var nv = document.createElement('nav'); nv.className = 'altMenu'; nv.setAttribute('aria-label', 'Ana menü');
      nv.innerHTML = tb('ev', oturum ? 'ana' : './', oturum ? 'Ana ekran' : 'Ana sayfa', 'ev', aktif === '' || aktif === 'ana') + tb('ses', 'studyo#oto', 'Ses', 'ses', false) + tb('vid', 'video#otomatik', 'Video', 'vid', false) + tb('fyt', 'fiyatlar', 'Fiyatlar', 'fyt', aktif === 'fiyatlar') + (oturum ? tb('kul', 'panel', 'Panelim', 'kul', aktif === 'panel') : tb('kul', './#giris', 'Giriş', 'kul', false));
      document.body.appendChild(nv);
    }
    if (aktif !== 'studyo' && !$('#altBilgi')) {
      var ab = document.createElement('footer'); ab.id = 'altBilgi';
      var tam = ['', 'ana', 'fiyatlar', 'hakkimizda', 'kvkk', 'sozlesme', 'iade'].indexOf(aktif) >= 0;
      if (tam) {
        ab.className = 'ftr';
        ab.innerHTML = '<div class="ftrUstK"><div class="ftrBand"><div class="ftrIc ftrBandIc"><h2>Ses ve video üret</h2><div class="ftrBt"><button type="button" class="ftrB" id="ftrTalep">Bizden talep et</button><a class="ftrB kara" href="studyo">Ücretsiz dene</a></div></div></div>' +
          '<div class="ftrIc ftrGovIc"><div class="ftrSol"><a class="ftrLogo" href="./">sesefekti.com</a></div><div class="ftrKol">' +
          '<div><h3>Ses</h3><a href="studyo#oto">Hızlı spot</a><a href="studyo#manuel">Manuel stüdyo</a></div>' +
          '<div><h3>Video</h3><a href="video#otomatik">Otomatik kurgu</a><a href="video#elle">Elle kurgu</a></div>' +
          '<div><h3>Şirket</h3><a href="fiyatlar">Fiyatlar</a><a href="hakkimizda">Hakkımızda</a><a href="#iletisim" data-ilt="1">İletişim</a></div>' +
          '<div><h3>Sosyal medya</h3><a href="https://www.instagram.com/sesefekti/" target="_blank" rel="noopener">Instagram</a><a href="https://www.youtube.com/@sesefektiproduksiyon" target="_blank" rel="noopener">YouTube</a></div>' +
          '<div><h3>Yasal</h3><a href="kvkk">Gizlilik ve KVKK</a><a href="sozlesme">Mesafeli satış sözleşmesi</a><a href="iade">Teslimat ve iade şartları</a></div>' +
          '</div></div>' +
          '</div>' +
          '<div class="ftrAlt"><div class="ftrIc ftrAltIc">' + window.odemeSeridi() + '<span>© 2026 sesefekti.com · Tüm hakları saklıdır.</span></div></div>' +
          '<div class="ftrM"><a href="kvkk">Gizlilik ve KVKK</a><a href="sozlesme">Mesafeli satış sözleşmesi</a><a href="iade">Teslimat ve iade</a><a href="hakkimizda">Hakkımızda</a><a href="#iletisim" data-ilt="1">İletişim</a><span class="ftrDilM"><a href="#" data-d2="tr">TR</a> · <a href="#" data-d2="en">EN</a></span></div>' +
          '<div class="ftrCp">© 2026 sesefekti.com · Tüm hakları saklıdır.</div>';
      } else ab.innerHTML = window.odemeSeridi() + '© 2026 sesefekti.com · Tüm hakları saklıdır.';
      document.body.appendChild(ab);
      $$('[data-ilt]', ab).forEach(function (x) { x.onclick = function (e) { e.preventDefault(); iletisimAc(); }; });
      $$('[data-d2]', ab).forEach(function (x) { x.onclick = function (e) { e.preventDefault(); if (x.dataset.d2 !== window.DIL) dilSec(x.dataset.d2); }; });
      var ft = $('#ftrTalep'); if (ft) ft.onclick = function () { if (window.talepAc) talepAc('Diğer', 'altmenu'); else location.href = './'; };
    }
    var hb = $('#hamb'); if (hb) { var us = $('.ust', kab); hb.onclick = function () { var a = us.classList.toggle('ac'); hb.setAttribute('aria-expanded', a ? 'true' : 'false'); }; $$('.ust nav a', kab).forEach(function (a) { a.addEventListener('click', function () { us.classList.remove('ac'); }); }); }
    var gb = $('#gbBtn'); if (gb) gb.onclick = function () { geriBildirimAc(aktif); };
    [['uGiris', false], ['uKayit', true]].forEach(function (x) { var b = $('#' + x[0], kab); if (b) b.onclick = async function () { if (!window.uyelikAc) return; var ok = await uyelikAc(x[1]); if (!ok) return; var o2 = await Veri.oturum(); if (window.uyeOldu) await window.uyeOldu(o2); else location.reload(); }; });
    var c = $('#cikisBtn'); if (c) c.onclick = async function () { await Veri.cikis(); location.href = './'; };
  };
  /* Ödeme şeridi: iyzico ile Öde + Mastercard, Visa, American Express, Troy (iyzico'nun resmî logo bandı). Koyu zeminde okunsun diye beyaz kutu içinde. */
  window.odemeSeridi = function (kucuk) {
    return '<div class="odS' + (kucuk ? ' ic' : '') + '"><img src="img/odeme-bandi.svg?v=127" width="429" height="32" alt="iyzico ile Öde, Mastercard, Visa, American Express, Troy ile güvenli ödeme" loading="lazy"></div>';
  };

  /* Kartların üstündeki küçük resim: ses için dalga, video için kare dizisi */
  window.kartGorsel = function (tur) {
    var h = '';
    if (tur === 'ses') {
      var n = 72, i, x, y, v;
      h = '<svg viewBox="0 0 720 60" preserveAspectRatio="none" aria-hidden="true"><g fill="currentColor">';
      for (i = 0; i < n; i++) { v = Math.abs(Math.sin(i * 0.43) * 0.55 + Math.sin(i * 1.17 + 1) * 0.3 + Math.sin(i * 0.11) * 0.15); y = 5 + v * 38; x = 10 + i * 9.8; h += '<rect x="' + x.toFixed(1) + '" y="' + (30 - y / 2).toFixed(1) + '" width="2.6" height="' + y.toFixed(1) + '" rx="1.3" opacity="' + (i > 38 && i < 50 ? '.8' : '.35') + '"/>'; }
      h += '</g></svg>';
    } else {
      h = '<svg viewBox="0 0 720 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="currentColor">';
      for (var k = 0; k < 9; k++) h += '<rect x="' + (14 + k * 78) + '" y="10" width="62" height="34" rx="6" opacity="' + (k === 4 ? '.75' : '.22') + '"/>';
      h += '<path d="M351 20v14l11-7z" fill="#fff"/><rect x="14" y="51" width="692" height="3" rx="1.5" opacity=".15"/><rect x="14" y="51" width="380" height="3" rx="1.5" opacity=".6"/></g></svg>';
    }
    return '<div class="aGor">' + h + '</div>';
  };

  /* İletişim penceresi: e-posta programı olmasa da numara ve adres görünür, kopyalanır */
  window.iletisimAc = function () {
    if (document.getElementById('iltM')) return;
    var EP = 'sesefektimedya@gmail.com';
    var d = document.createElement('div'); d.id = 'iltM'; d.className = 'iltM';
    d.innerHTML = '<div class="iltK" role="dialog" aria-modal="true"><button type="button" class="iltX" aria-label="Kapat">×</button><h2>İletişim</h2><p>Bize ulaşın, en kısa sürede dönelim.</p>' +
      '<div class="iltS"><div><small>E-posta</small><b>' + EP + '</b></div><div class="iltB"><a class="iltBt kara" href="mailto:' + EP + '">E-posta yaz</a><button type="button" class="iltBt" data-k="' + EP + '">Kopyala</button></div></div>' +
      '<div class="iltS"><div><small>Instagram</small><b>@sesefekti</b></div><div class="iltB"><a class="iltBt kara" href="https://www.instagram.com/sesefekti/" target="_blank" rel="noopener">Aç</a></div></div>' +
      '<div class="iltS"><div><small>YouTube</small><b>@sesefektiproduksiyon</b></div><div class="iltB"><a class="iltBt kara" href="https://www.youtube.com/@sesefektiproduksiyon" target="_blank" rel="noopener">Aç</a></div></div></div>';
    document.body.appendChild(d);
    function kapat() { d.remove(); document.removeEventListener('keydown', kd, true); }
    function kd(e) { if (e.key === 'Escape') kapat(); }
    document.addEventListener('keydown', kd, true);
    d.addEventListener('mousedown', function (e) { if (e.target === d) kapat(); });
    d.querySelector('.iltX').onclick = kapat;
    $$('[data-k]', d).forEach(function (b) {
      b.onclick = function () {
        var v = b.getAttribute('data-k'), ok = function () { b.textContent = 'Kopyalandı'; setTimeout(function () { b.textContent = 'Kopyala'; }, 1600); };
        try { navigator.clipboard.writeText(v).then(ok, function () { sec(v); }); } catch (e) { sec(v); }
        function sec(t) { var r = document.createRange(), el = b.parentNode.previousSibling.querySelector('b'); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      };
    });
  };
  window.korumali = async function (aktif, yonetici) {
    var o = await Veri.oturum();
    if (!o) { location.href = './#giris'; return null; }
    if (yonetici && o.role !== 'admin') { location.href = 'panel'; return null; }
    await ustCubuk(aktif, o); return o;
  };
})();
