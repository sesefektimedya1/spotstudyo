/* Üyelik penceresi: stüdyolarda sayfadan çıkmadan üye ol / giriş yap.
   Kullanım: var o = await uyeKapi('Çalışmanı indirmek için ücretsiz üye ol.'); if (!o) return; */
(function () {
  'use strict';
  function telTemizle(s) { s = (s || '').replace(/[\s()\-]/g, ''); if (!s) return ''; var m = s.match(/^(?:\+90|90|0)?(5\d{9})$/); return m ? ('0' + m[1]) : null; }
  function q(k, e) { return (e || document).querySelector(k); }
  var acik = null;

  window.uyelikAc = function (kayitMu, neden) {
    return new Promise(function (bitir) {
      if (acik) { acik.remove(); acik = null; }
      var kayit = kayitMu !== false;
      var d = document.createElement('div'); d.className = 'uyM'; acik = d;
      d.innerHTML = '<div class="uyK" role="dialog" aria-modal="true"><button type="button" class="uyX" aria-label="Kapat">×</button>' +
        '<h2 class="uyB"></h2><p class="uyA"></p>' +
        '<form autocomplete="on">' +
        '<div class="uyAl" data-k="ad"><label>Ad Soyad</label><input data-i="ad" type="text" autocomplete="name" placeholder="Adınız ve soyadınız"></div>' +
        '<div class="uyAl" data-k="tel"><label>Telefon <span class="uyOp">(isteğe bağlı)</span></label><input data-i="tel" type="tel" autocomplete="tel" placeholder="05XX XXX XX XX"></div>' +
        '<div class="uyAl"><label>E-posta</label><input data-i="eposta" type="email" required autocomplete="email" placeholder="ornek@eposta.com"></div>' +
        '<div class="uyAl"><label>Şifre</label><div class="uyS"><input data-i="sifre" type="password" required minlength="6" placeholder="En az 6 karakter"><button type="button" class="uyG">Göster</button></div></div>' +
        '<div class="uyH"></div><button class="uyGo" type="submit"></button>' +
        '<p class="uyD"></p><p class="uyN">Ücretsiz üyelikte aylık indirme hakkı vardır. Denemeler sınırsızdır. Çalışmanız silinmez, üye olunca kaldığınız yerden devam edersiniz.</p></form></div>';
      document.body.appendChild(d);
      function mod(k) {
        kayit = k;
        q('[data-k=ad]', d).style.display = k ? '' : 'none'; q('[data-k=tel]', d).style.display = k ? '' : 'none';
        q('.uyB', d).textContent = k ? 'Hesabınızı oluşturun' : 'Tekrar hoş geldiniz';
        q('.uyA', d).textContent = k ? (neden || 'Ses ve video üretmeye hemen başlayın.') : 'E-posta ve şifrenizle girin.';
        q('.uyGo', d).textContent = k ? 'Ücretsiz üye ol' : 'Giriş yap';
        q('.uyD', d).innerHTML = k ? 'Zaten üye misiniz? <a href="#">Giriş yapın</a>' : 'Hesabınız yok mu? <a href="#">Ücretsiz üye olun</a>';
        q('[data-i=sifre]', d).autocomplete = k ? 'new-password' : 'current-password';
        q('.uyH', d).textContent = '';
        q('.uyD a', d).onclick = function (e) { e.preventDefault(); mod(!kayit); };
      }
      function kapat(ok) { document.removeEventListener('keydown', kd, true); d.remove(); acik = null; bitir(!!ok); }
      function kd(e) { if (e.key === 'Escape') { e.stopPropagation(); kapat(false); } }
      document.addEventListener('keydown', kd, true);
      mod(kayit);
      q('.uyX', d).onclick = function () { kapat(false); };
      d.addEventListener('mousedown', function (e) { if (e.target === d) kapat(false); });
      q('.uyG', d).onclick = function () { var s = q('[data-i=sifre]', d), g = s.type === 'password'; s.type = g ? 'text' : 'password'; this.textContent = g ? 'Gizle' : 'Göster'; };
      q('form', d).onsubmit = async function (e) {
        e.preventDefault(); var h = q('.uyH', d), b = q('.uyGo', d); h.textContent = ''; b.disabled = true;
        try {
          var tel = telTemizle(q('[data-i=tel]', d).value);
          if (kayit && tel === null) throw new Error('Telefon numarasını 05XX XXX XX XX biçiminde yazın ya da boş bırakın.');
          var em = q('[data-i=eposta]', d).value.trim(), sf = q('[data-i=sifre]', d).value;
          if (kayit) await Veri.kayit(em, sf, q('[data-i=ad]', d).value.trim(), tel || ''); else await Veri.giris(em, sf);
          kapat(true); return;
        } catch (x) { h.textContent = x.message || String(x); }
        b.disabled = false;
      };
      setTimeout(function () { var f = q(kayit ? '[data-i=ad]' : '[data-i=eposta]', d); if (f) f.focus(); }, 60);
    });
  };

  /* Üye değilse pencere açar. Üye olunca oturumu döndürür; vazgeçerse null. */
  window.uyeKapi = async function (neden) {
    var o = null; try { o = await Veri.oturum(); } catch (e) {}
    if (o) return o;
    var ok = await uyelikAc(true, neden);
    if (!ok) return null;
    try { o = await Veri.oturum(); } catch (e) { o = null; }
    if (o && window.uyeOldu) { try { await window.uyeOldu(o); } catch (e) {} }
    return o;
  };
})();
