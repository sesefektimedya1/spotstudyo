(async function () {
  var o = await korumali('panel'); if (!o) return;
  var AY = await Veri.ayarlar(), K = await Veri.krediDurumu();
  var harf = ((o.ad || o.email || '?').trim()[0] || '?').toUpperCase(), hk = K.haftalik || +AY.ucretsiz_haftalik_kredi || 0, hy = hk > 0 ? Math.min(100, Math.round((K.ucretsiz || 0) / hk * 100)) : 0, M = K.maliyet || Veri.krediMaliyet(AY);
  $('#ozet').innerHTML =
    '<div class="kart prfK"><div class="prfAv">' + esc(harf) + '</div><div class="prfBil"><b class="prfAd">' + esc(o.ad || 'Adınızı ekleyin') + '</b><span class="sol">' + esc(o.email) + '</span></div></div>' +
    '<div class="kart prfK2"><div class="sol">Kredin</div><div class="sayi" style="font-size:1.8rem">' + (K.admin ? 'Sınırsız' : (K.toplam || 0) + ' kredi') + '</div>' + (K.admin ? '<div class="sol">Yönetici hesabı</div>' : '<div class="sol">' + (K.bakiye || 0) + ' satın alınan + ' + (K.ucretsiz || 0) + ' hediye</div>') + '<a class="btn ana kucuk" href="#paketler" style="margin-top:.6rem;display:inline-block">Kredi yükle</a></div>' +
    '<div class="kart prfK2"><div class="sol">Hediye kredin</div><div class="sayi">' + (K.ucretsiz || 0) + ' / ' + hk + '</div><div class="prfCub"><i style="width:' + hy + '%"></i></div><div class="sol">' + (K.sonraki_gun == null ? 'Düzenli olarak yenilenir.' : (K.sonraki_gun <= 0 ? 'Yeni hediye kredin bugün yükleniyor.' : 'Yeni hediye kredin ' + K.sonraki_gun + ' gün sonra yüklenecek.')) + ' Ses ' + M.ses + ', video 720p ' + M.video720 + ', video 1080p ' + M.video1080 + ', metin yazdırma ' + (M.metin || 5) + ' kredi.</div></div>';

  /* Paketler ve başvuru */
  var tl = function (n) { return Number(n).toLocaleString('tr-TR') + ' TL'; };
  function maddeler(md, varsayilan) { var L = (md || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); return L.length ? L : varsayilan; }
  var PK = Veri.planListesi(AY);
  var DB = { beklemede: 'Onay bekliyor', onaylandi: 'Onaylandı', reddedildi: 'Reddedildi' };
  function odemeKutusu(b) {
    var kod = Veri.basvuruKod(b), banka = AY.banka_adi, iban = AY.iban, sahip = AY.hesap_sahibi;
    var wa = 'https://wa.me/' + (AY.whatsapp || '905331509890') + '?text=' + encodeURIComponent('Merhaba, ' + Veri.planAd(b.paket) + ' için ödeme yaptım. Başvuru kodum: ' + kod + ' (' + o.email + ')');
    var bilgi = (banka || iban) ? '<table class="odT"><tr><td class="sol">Tutar</td><td><b>' + tl(b.fiyat_tl) + '</b></td></tr><tr><td class="sol">Banka</td><td>' + esc(banka || '—') + '</td></tr><tr><td class="sol">Hesap sahibi</td><td>' + esc(sahip || '—') + '</td></tr><tr><td class="sol">IBAN</td><td><b id="ibanMetin">' + esc(iban || '—') + '</b> <button class="btn kucuk" id="ibanKopya">Kopyala</button></td></tr><tr><td class="sol">Havale açıklaması</td><td><b>' + kod + '</b> <span class="sol">(bu kodu açıklamaya yazın)</span></td></tr></table>' : '<div class="sol" style="margin:.5rem 0">Ödeme bilgileri için WhatsApp’tan bize yazın. Başvuru kodunuz: <b>' + kod + '</b></div>';
    return '<div class="pkNot"><b>Siparişiniz alındı: ' + esc(Veri.planAd(b.paket)) + '</b>' + bilgi + window.odemeSeridi(true) + (AY.odeme_notu ? '<div class="sol" style="margin:.4rem 0">' + esc(AY.odeme_notu) + '</div>' : '') + (AY.kart_odeme === '1' ? '<div style="margin:.6rem 0"><button class="btn ana kartOde" data-id="' + esc(b.id) + '">Kartla öde</button> <span class="sol">ya da havale/EFT ile ödeyin</span></div>' : '') + '<div class="sol" style="margin:.4rem 0">Ödemeyi yaptıktan sonra aşağıdaki düğmeyle bize haber verin. Ödemeyi gördüğümüzde kredin hesabına eklenir.</div><a class="btn ana kucuk" target="_blank" rel="noopener" href="' + wa + '">Ödemeyi yaptım, WhatsApp’tan haber ver</a></div>';
  }
  function tcGecerli(t) {
    if (!/^[1-9][0-9]{10}$/.test(t)) return false; var d = t.split('').map(Number);
    var a = (d[0] + d[2] + d[4] + d[6] + d[8]) * 7 - (d[1] + d[3] + d[5] + d[7]); if (((a % 10) + 10) % 10 !== d[9]) return false;
    return d.slice(0, 10).reduce(function (s, x) { return s + x; }, 0) % 10 === d[10];
  }
  function faturaFormu(pk, B) {
    var son = (B.filter(function (x) { return x.fatura; })[0] || {}).fatura || {}, tur = son.tur || 'bireysel';
    var f = function (id, et, d, ek) { return '<div style="margin-bottom:.6rem"><label>' + et + '</label><input id="' + id + '" value="' + esc(d || '') + '" ' + (ek || '') + '></div>'; };
    var yeniId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : ('d' + Math.random().toString(36).slice(2, 10)), fiyat = Veri.planFiyat(pk, AY), kod = Veri.basvuruKod({ id: yeniId });
    var wa = 'https://wa.me/' + (AY.whatsapp || '905331509890') + '?text=' + encodeURIComponent('Merhaba, ' + Veri.planAd(pk) + ' için ödeme yaptım. Başvuru kodum: ' + kod + ' (' + o.email + ')');
    var odeme = ((AY.banka_adi || AY.iban) ? '<table class="odT"><tr><td class="sol">Tutar</td><td><b style="font-size:1.3rem">' + tl(fiyat) + '</b></td></tr><tr><td class="sol">Banka</td><td>' + esc(AY.banka_adi || '—') + '</td></tr><tr><td class="sol">Hesap sahibi</td><td>' + esc(AY.hesap_sahibi || '—') + '</td></tr><tr><td class="sol">IBAN</td><td><b id="ibanMetin3">' + esc(AY.iban || '—') + '</b> <button class="btn kucuk" id="ibanKopya3">Kopyala</button></td></tr><tr><td class="sol">Havale açıklaması</td><td><b>' + kod + '</b> <span class="sol">(bu kodu açıklamaya yazın)</span></td></tr></table>' : '<div style="margin:.3rem 0"><div class="sol">Tutar</div><b style="font-size:1.3rem">' + tl(fiyat) + '</b><div class="sol" style="margin-top:.5rem">Ödeme bilgileri için WhatsApp’tan bize yazın. Başvuru kodunuz: <b>' + kod + '</b></div></div>') + (AY.odeme_notu ? '<div class="sol" style="margin:.4rem 0">' + esc(AY.odeme_notu) + '</div>' : '');
    $('#pkMesaj').innerHTML = '<div class="pkNot"><div class="sol" style="margin-bottom:.5rem"><b style="color:var(--pirinc,#c9a24a)">1. Ödeme</b> &nbsp;›&nbsp; 2. Fatura/firma bilgisi &nbsp;›&nbsp; 3. Başvuruyu tamamla</div><h2 style="font-size:1.5rem;margin-bottom:.3rem">' + esc(Veri.planAd(pk)) + ' için ödeme</h2><div style="background:rgba(224,58,44,.12);border:1px solid #e03a2c;border-radius:8px;padding:.6rem .8rem;margin:.5rem 0 .9rem"><b>Krediniz, ödeme onaylanınca hesabınıza eklenir.</b><div class="sol">Aşağıdaki hesaba havale/EFT yapın ya da kartla ödeyin. Bilgilerinizi doldurup ilgili düğmeye basın.</div></div>' + odeme + window.odemeSeridi(true) + '<h3 style="font-size:1.2rem;margin:1.1rem 0 .3rem">Fatura / firma bilgileri</h3><div class="sol" style="margin:0 0 .8rem">Faturanız bu bilgilere göre kesilir. Bilgileri sadece biz görürüz.</div>' +
      '<div style="display:flex;gap:1.2rem;margin-bottom:.8rem"><label style="display:flex;gap:.4rem;align-items:center;margin:0"><input type="radio" name="ftur" value="bireysel" style="width:auto"' + (tur === 'bireysel' ? ' checked' : '') + '> Bireysel</label><label style="display:flex;gap:.4rem;align-items:center;margin:0"><input type="radio" name="ftur" value="ticari" style="width:auto"' + (tur === 'ticari' ? ' checked' : '') + '> Şirket (ticari)</label></div>' +
      '<div id="fBir">' + f('f_ad', 'Ad Soyad', son.ad || o.ad) + f('f_tc', 'TC kimlik no', son.tc, 'inputmode="numeric" maxlength="11"') + '</div>' +
      '<div id="fTic">' + f('f_unvan', 'Ticari unvan', son.unvan) + f('f_vd', 'Vergi dairesi', son.vd) + f('f_vkn', 'Vergi numarası', son.vkn, 'inputmode="numeric" maxlength="10"') + '</div>' +
      '<div style="margin-bottom:.6rem"><label>Fatura adresi</label><textarea id="f_adres" rows="3" style="width:100%">' + esc(son.adres || '') + '</textarea></div>' +
      '<label style="display:flex;gap:.5rem;align-items:flex-start;margin:.4rem 0 .8rem;font-size:13px;font-weight:400"><input type="checkbox" id="f_kvkk" style="width:auto;margin-top:3px"> Kimlik/vergi bilgilerimin yalnızca fatura düzenlemek amacıyla işlenmesini kabul ediyorum. <a href="kvkk" target="_blank" rel="noopener">Aydınlatma metni</a></label>' +
      '' + (AY.kart_odeme === '1' ? '<button class="btn ana" id="fKart">Kartla öde</button> <button class="btn" id="fGonder">Havale ile tamamla</button>' : '<button class="btn ana" id="fGonder">Başvuruyu tamamla</button>') + ' <button class="btn" id="fIptal">Vazgeç</button></div>';
    var ov = document.createElement('div'); ov.id = 'odemeEkr'; ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.72);overflow:auto;padding:3vh 12px;display:flex;align-items:flex-start;justify-content:center';
    var kutu = document.createElement('div'); kutu.style.cssText = 'background:var(--y2,#1c2026);border:1px solid var(--cizgi,#333);border-radius:14px;max-width:680px;width:100%;padding:1.2rem'; kutu.appendChild($('#pkMesaj').firstElementChild); ov.appendChild(kutu); document.body.appendChild(ov);
    var kk = $('#ibanKopya3'); if (kk) kk.onclick = function () { try { navigator.clipboard.writeText($('#ibanMetin3').textContent.replace(/\s/g, '')); toast('IBAN kopyalandı'); } catch (x) { toast('Kopyalanamadı'); } };
    function goster() { var t = document.querySelector('input[name=ftur]:checked').value; $('#fBir').style.display = t === 'bireysel' ? '' : 'none'; $('#fTic').style.display = t === 'ticari' ? '' : 'none'; }
    $$('input[name=ftur]').forEach(function (r) { r.onchange = goster; }); goster();
    $('#fIptal').onclick = function () { ov.remove(); paketCiz(); };
    async function gonderIs(btn, kart) {
      var t = document.querySelector('input[name=ftur]:checked').value, v = function (i) { return $('#' + i).value.trim(); }, fa = { tur: t, adres: v('f_adres') };
      if (t === 'bireysel') { fa.ad = v('f_ad'); fa.tc = v('f_tc').replace(/\s/g, ''); if (fa.ad.length < 3) return toast('Ad soyad yazın.'); if (!tcGecerli(fa.tc)) return toast('TC kimlik numarası geçersiz (11 hane).'); }
      else { fa.unvan = v('f_unvan'); fa.vd = v('f_vd'); fa.vkn = v('f_vkn').replace(/\s/g, ''); if (fa.unvan.length < 3) return toast('Ticari unvanı yazın.'); if (!fa.vd) return toast('Vergi dairesini yazın.'); if (!/^[0-9]{10}$/.test(fa.vkn)) return toast('Vergi numarası 10 haneli olmalı.'); }
      if (fa.adres.length < 10) return toast('Fatura adresini tam yazın.');
      if (!$('#f_kvkk').checked) return toast('KVKK onayını işaretleyin.');
      btn.disabled = true;
      try { var bs = await Veri.basvuruYap(pk, fa, yeniId); if (kart) { try { location.href = await Veri.odemeBaslat(bs.id); return; } catch (e2) { ov.remove(); await paketCiz(); return toast(e2.message || 'Kartla ödeme başlatılamadı; havale ile ödeyebilirsiniz.'); } } kutu.innerHTML = '<h2 style="font-size:1.5rem;margin-bottom:.4rem">Siparişiniz alındı ✓</h2><div class="sol" style="margin-bottom:.8rem">Kodunuz: <b>' + kod + '</b>. Havaleyi henüz yapmadıysanız yukarıdaki hesaba yapın. Ödemeyi gördüğümüzde kredin hesabına eklenir.</div><a class="btn ana" target="_blank" rel="noopener" href="' + wa + '">Ödemeyi yaptım, WhatsApp’tan haber ver</a> <button class="btn" id="odemeKapat">Kapat</button>'; $('#odemeKapat').onclick = function () { ov.remove(); }; await paketCiz(); } catch (e) { toast(e.message); btn.disabled = false; }
    }
    var gb = $('#fGonder'); if (gb) gb.onclick = function () { gonderIs(gb, false); };
    var kb2 = $('#fKart'); if (kb2) kb2.onclick = function () { gonderIs(kb2, true); };
  }
  function kartBagla() { $$('.kartOde').forEach(function (b) { b.onclick = async function () { b.disabled = true; try { location.href = await Veri.odemeBaslat(b.dataset.id); } catch (e) { b.disabled = false; toast(e.message || 'Ödeme başlatılamadı'); } }; }); }
  function odemeEkrani(b) {
    var e = document.createElement('div'); e.id = 'odemeEkr'; e.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.72);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:4vh 12px';
    var h = odemeKutusu(b).replace(/ibanMetin/g, 'ibanMetin2').replace(/ibanKopya/g, 'ibanKopya2');
    e.innerHTML = '<div style="background:var(--y2,#1c2026);border:1px solid var(--cizgi,#333);border-radius:14px;max-width:640px;width:100%;padding:1.4rem 1.4rem 1.2rem"><div class="sol" style="margin-bottom:.6rem">1. Fatura bilgisi ✓ &nbsp;›&nbsp; <b style="color:var(--pirinc,#c9a24a)">2. Ödeme</b> &nbsp;›&nbsp; 3. Krediniz yüklenir</div><h2 style="font-size:1.6rem;margin-bottom:.3rem">Şimdi ödemeyi yapın</h2><div class="sol" style="margin-bottom:.8rem">Aşağıdaki hesaba, açıklamaya kodunuzu yazarak havale/EFT yapın. Sonra “Ödemeyi yaptım” düğmesiyle bize haber verin. Ödemeyi gördüğümüzde kredin hesabına eklenir.</div>' + h + '<div style="margin-top:1rem;text-align:right"><button class="btn" id="odemeKapat">Kapat</button></div></div>';
    document.body.appendChild(e); kartBagla();
    $('#odemeKapat').onclick = function () { e.remove(); };
    var k2 = $('#ibanKopya2'); if (k2) k2.onclick = function () { try { navigator.clipboard.writeText($('#ibanMetin2').textContent.replace(/\s/g, '')); toast('IBAN kopyalandı'); } catch (x) { toast('Kopyalanamadı'); } };
  }
  var SEPET = null;
  function sepetCiz(B, bekleyen) {
    var kap = $('#sepetKap'); if (kap) kap.remove();
    if (!SEPET || bekleyen) return;
    var x = PK.filter(function (z) { return z.k === SEPET; })[0]; if (!x) { SEPET = null; return; }
    kap = document.createElement('div'); kap.id = 'sepetKap'; kap.className = 'sepetK';
    kap.innerHTML = '<div class="sepetIc"><div class="sepetBil"><span class="sepetEt">Sepetin</span><b>' + esc(x.ad) + ' · ' + x.kredi + ' kredi</b></div><div class="sepetTop">' + tl(x.fiyat) + '</div><button class="btn ana" id="spOde">Ödemeye geç</button><button class="btn" id="spKal" aria-label="Sepeti boşalt">Kaldır</button></div>';
    document.body.appendChild(kap);
    $('#spOde').onclick = function () { faturaFormu(SEPET, B); };
    $('#spKal').onclick = function () { SEPET = null; paketCiz(); };
  }
  async function paketCiz(goster) {
    var B = await Veri.basvurularim().catch(function () { return []; }), bekleyen = B.filter(function (x) { return x.durum === 'beklemede'; })[0];
    $('#paketler').innerHTML = PK.filter(function (x) { return x.k !== 'ucretsiz'; }).map(function (x) {
      var sec = SEPET === x.k;
      return '<div class="pk krPk' + (x.rozet ? ' krOn' : '') + (sec ? ' mevcut' : '') + '">' + (x.rozet ? '<span class="krRz">' + esc(x.rozet) + '</span>' : '') + '<h3>' + esc(x.ad) + '</h3><div class="fy">' + x.fy + '</div><div class="krKr"><b>' + x.kredi + '</b> kredi</div><ul>' + x.md.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul><button class="btn ana" data-sp="' + x.k + '"' + (bekleyen ? ' disabled' : '') + '>' + (sec ? 'Sepette ✓' : 'Sepete ekle') + '</button></div>';
    }).join('');
    $('#pkMesaj').innerHTML = bekleyen ? '<div class="sol" style="margin:.4rem 0">Ödeme bekleyen siparişiniz var: ödeme bilgileri aşağıda.</div>' + odemeKutusu(bekleyen) : '';
    kartBagla();
    var kb = $('#ibanKopya'); if (kb) kb.onclick = function () { try { navigator.clipboard.writeText($('#ibanMetin').textContent.replace(/\s/g, '')); toast('IBAN kopyalandı'); } catch (e) { toast('Kopyalanamadı'); } };
    $('#basvurular').innerHTML = B.length ? '<h3 style="font-size:1.15rem;margin:1rem 0 .4rem">Siparişlerim</h3><div style="overflow-x:auto"><table><tr><th>Sipariş tarihi</th><th>Kod</th><th>Paket</th><th>Tutar</th><th>Durum</th></tr>' + B.map(function (x) { return '<tr><td>' + new Date(x.created_at).toLocaleString('tr-TR') + '</td><td>' + Veri.basvuruKod(x) + '</td><td>' + esc(Veri.planAd(x.paket)) + '</td><td>' + tl(x.fiyat_tl) + '</td><td><span class="etiket' + (x.durum === 'onaylandi' ? ' p' : '') + '">' + (DB[x.durum] || '') + '</span></td></tr>'; }).join('') + '</table></div>' : '';
    $$('[data-sp]').forEach(function (b) { b.onclick = function () { SEPET = b.dataset.sp; paketCiz(); setTimeout(function () { var k = $('#sepetKap'); if (k) k.classList.add('ac'); }, 20); }; });
    sepetCiz(B, bekleyen);
  }
  paketCiz();
  var l = await Veri.indirmeler(o.id);
  var ayAd = function (iso) { return new Date(iso).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' }); };
  var ayBasi = new Date(); ayBasi.setDate(1); ayBasi.setHours(0, 0, 0, 0);
  var buAyN = l.filter(function (x) { return new Date(x.created_at) >= ayBasi; }).length;
  if (!l.length) { $('#liste').innerHTML = '<div class="bosK">Henüz indirme yok. Bir film ya da spot hazırlayıp indirdiğinde burada görünür.</div>'; }
  else {
    var h2 = '<div class="indOz"><div><b>' + l.length + '</b><span>Toplam indirme</span></div><div><b>' + buAyN + '</b><span>Bu ay</span></div></div>', son = '';
    l.forEach(function (x) {
      var ay = ayAd(x.created_at); if (ay !== son) { h2 += '<h3 class="indAy">' + esc(ay) + '</h3>'; son = ay; }
      var t = new Date(x.created_at);
      h2 += '<div class="indSat"><div class="indIk">' + (/video|film|mp4/i.test(x.tur || '') ? '&#9654;' : '&#9835;') + '</div><div class="indBil"><b>' + esc(x.proje_adi || 'Adsız proje') + '</b><span>' + t.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }) + ' · ' + t.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + '</span></div><span class="etiket">' + esc(x.tur || '') + '</span></div>';
    });
    $('#liste').innerHTML = h2;
  }
  var od = new URLSearchParams(location.search).get('odeme'); if (od) { toast(od === 'ok' ? 'Ödemeniz alındı, teşekkürler. Krediniz hesabınıza eklendi.' : 'Ödeme tamamlanamadı. Tekrar deneyebilir ya da havale ile ödeyebilirsiniz.'); try { history.replaceState(null, '', location.pathname); } catch (e) {} }
})();
