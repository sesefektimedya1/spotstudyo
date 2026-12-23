/* Bizden talep et: prodüksiyon talep formu (ana ekran ve ana sayfada ortak) */
(function () {
  'use strict';
  var KONULAR = ['Radyo spotu', 'TV spotu', 'Santral anonsu', 'Jingle', 'Tanıtım videosu', 'Sosyal medya videosu', 'Diğer'];
  function telTemizle(s) { s = (s || '').replace(/[\s()\-]/g, ''); if (!s) return ''; var m = s.match(/^(?:\+90|90|0)?(5\d{9})$/); return m ? ('0' + m[1]) : null; }
  window.talepAc = function (konu, kaynak) {
    var p = document.createElement('div'); p.className = 'mdlPerde';
    var opt = KONULAR.map(function (k) { return '<option' + (k === konu ? ' selected' : '') + '>' + k + '</option>'; }).join('');
    p.innerHTML = '<div class="mdl" role="dialog" aria-modal="true" aria-labelledby="tpBaslik"><button type="button" class="mdlKapat" aria-label="Kapat">×</button>' +
      '<h3 id="tpBaslik">Bizden talep et</h3><p class="mdlAlt">Spotunuzu ya da videonuzu biz hazırlayalım. Bilgilerinizi bırakın, en kısa sürede size döneriz.</p>' +
      '<form id="tpForm" autocomplete="on"><div class="tpIki"><div class="alan"><label for="tpAd">Ad soyad</label><input id="tpAd" type="text" required autocomplete="name" maxlength="120"></div>' +
      '<div class="alan"><label for="tpTel">Telefon</label><input id="tpTel" type="tel" required autocomplete="tel" placeholder="05XX XXX XX XX" maxlength="20"></div></div>' +
      '<div class="tpIki"><div class="alan"><label for="tpFirma">Firma <span class="ops">(isteğe bağlı)</span></label><input id="tpFirma" type="text" autocomplete="organization" maxlength="120"></div>' +
      '<div class="alan"><label for="tpEposta">E-posta <span class="ops">(isteğe bağlı)</span></label><input id="tpEposta" type="email" autocomplete="email" maxlength="160"></div></div>' +
      '<div class="alan"><label for="tpKonu">Ne istiyorsunuz?</label><select id="tpKonu">' + opt + '</select></div>' +
      '<div class="alan"><label for="tpNot">Notunuz</label><textarea id="tpNot" rows="4" maxlength="2000" placeholder="Firmanızı, kampanyanızı, süreyi ve varsa yazacağınız metni kısaca yazın."></textarea></div>' +
      '<input type="text" id="tpBal" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;height:0;opacity:0">' +
      '<label class="tpOnay"><input type="checkbox" id="tpKvkk" required> <span><a href="kvkk" target="_blank" rel="noopener">Aydınlatma metnini</a> okudum, bilgilerimin bu talep için kullanılmasını kabul ediyorum.</span></label>' +
      '<div class="hata" id="tpHata"></div><div class="mdlEylem"><button type="button" class="btn" id="tpVazgec">Vazgeç</button><button class="btn ana" id="tpGonder">Talebi gönder</button></div></form></div>';
    document.body.appendChild(p); document.body.classList.add('mdlAcik');
    function kapat() { p.remove(); document.body.classList.remove('mdlAcik'); document.removeEventListener('keydown', esk); }
    function esk(e) { if (e.key === 'Escape') kapat(); }
    document.addEventListener('keydown', esk);
    p.querySelector('.mdlKapat').onclick = kapat; p.querySelector('#tpVazgec').onclick = kapat;
    p.addEventListener('mousedown', function (e) { if (e.target === p) kapat(); });
    setTimeout(function () { var f = p.querySelector('#tpAd'); if (f) f.focus(); }, 50);
    p.querySelector('#tpForm').onsubmit = async function (e) {
      e.preventDefault(); var h = p.querySelector('#tpHata'), b = p.querySelector('#tpGonder'); h.textContent = '';
      if (p.querySelector('#tpBal').value) { kapat(); return; }
      var tel = telTemizle(p.querySelector('#tpTel').value); if (!tel) { h.textContent = 'Telefon numarasını 05XX XXX XX XX biçiminde yazın.'; return; }
      var ad = p.querySelector('#tpAd').value.trim(); if (ad.length < 2) { h.textContent = 'Lütfen adınızı yazın.'; return; }
      b.disabled = true; b.textContent = 'Gönderiliyor…';
      try {
        await Veri.talepGonder({ ad: ad, telefon: tel, eposta: p.querySelector('#tpEposta').value.trim() || null, firma: p.querySelector('#tpFirma').value.trim() || null, konu: p.querySelector('#tpKonu').value, notu: p.querySelector('#tpNot').value.trim() || null, kaynak: kaynak || (location.pathname.split('/').pop() || 'ana-sayfa') });
        p.querySelector('.mdl').innerHTML = '<button type="button" class="mdlKapat" aria-label="Kapat">×</button><h3>Talebiniz alındı</h3><p class="mdlAlt">Teşekkürler. En kısa sürede ' + esc(tel) + ' numarasından size dönüş yapacağız.</p><div class="mdlEylem"><button class="btn ana" id="tpTamam">Tamam</button></div>';
        p.querySelector('.mdlKapat').onclick = kapat; p.querySelector('#tpTamam').onclick = kapat;
      } catch (x) { h.textContent = x.message || 'Gönderilemedi.'; b.disabled = false; b.textContent = 'Talebi gönder'; }
    };
  };
})();
