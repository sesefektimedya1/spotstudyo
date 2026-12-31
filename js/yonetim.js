(async function () {
  var o = await korumali('yonetim', true); if (!o) return;
  var ic = $('#icerik'), SAYFA = 25, durum = { sayfa: 0, ara: '', plan: '' };
  $$('#sekme button').forEach(function (b) { b.onclick = function () { $$('#sekme button').forEach(function (x) { x.classList.remove('acik'); }); b.classList.add('acik'); ac(b.dataset.s); }; });
  function ac(s) { try { var p = ({ ozet: ozet, basvuru: basvuru, geri: geri, uyeler: uyeler, kutup: kutupSayfa, ayar: ayar, talep: talepSayfa, indirme: indirme })[s](); if (p && p.catch) p.catch(hataGoster); } catch (e) { hataGoster(e); } }
  function hataGoster(e) { var m = (e && e.message) || String(e); ic.innerHTML = '<div class="kart"><b>Bu sayfa açılamadı.</b><div class="sol" style="margin:.4rem 0">' + esc(/relation|does not exist|schema cache|42P01/i.test(m) ? 'Supabase’de bu bölümün tablosu kurulmamış. İlgili kurulum SQL dosyasını SQL Editor’de çalıştırın.' : m) + '</div><div class="sol" style="font-size:12px">' + esc(m) + '</div></div>'; }

  function tl(n) { return Number(n || 0).toLocaleString('tr-TR') + ' TL'; }
  function tar(t) { return t ? new Date(t).toLocaleString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''; }
  function hc(et, ic) { return '<td data-l="' + et + '">' + ic + '</td>'; }
  function yt(basl, satirlar, bos) {
    if (!satirlar.length) return '<div class="ytBos">' + esc(bos || 'Kayıt yok.') + '</div>';
    return '<div class="ytKap"><table class="yt"><thead><tr>' + basl.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + satirlar.join('') + '</tbody></table></div>';
  }
  function ytBaslik(ad, n, alt) { return '<div class="ytBas"><h3>' + ad + (n != null ? ' <span class="ytSay">' + n + '</span>' : '') + '</h3>' + (alt ? '<div class="sol">' + alt + '</div>' : '') + '</div>'; }
  function git(s) { var b = $('#sekme button[data-s="' + s + '"]'); if (b) b.click(); }
  async function rozet() {
    try {
      var z = await Veri.ozet(), r = $('#bkRozet'); if (r) r.textContent = z.bekleyen > 0 ? z.bekleyen : '';
      try { var t = await Veri.talepTum(), n = t.filter(function (x) { return (x.durum || 'yeni') === 'yeni'; }).length, q = $('#tlRozet'); if (q) q.textContent = n > 0 ? n : ''; } catch (e2) {}
      return z;
    } catch (e) { return null; }
  }
  async function ozet() {
    var z = await Veri.ozet(); rozet();
    var K = [['Toplam üye', z.uye, 'uyeler', 0], ['Pro üye', z.premium, 'uyeler', 0], ['Onay bekleyen başvuru', z.bekleyen || 0, 'basvuru', (z.bekleyen || 0) > 0], ['Bu ay indirme', z.bu_ay, 'indirme', 0], ['Müzik', z.muzik, 'kutup', 0]];
    ic.innerHTML = '<div class="ozK">' + K.map(function (a) { return '<button type="button" class="ozKart' + (a[3] ? ' uyari' : '') + '" data-git="' + a[2] + '"><span class="ozEt">' + a[0] + '</span><span class="ozSy">' + a[1] + '</span></button>'; }).join('') + '</div>';
    $$('.ozKart', ic).forEach(function (b) { b.onclick = function () { git(b.dataset.git); }; });
  }

  function faturaBlok(x) {
    var f = x.fatura; if (!f) return '<span class="sol">Fatura bilgisi girilmemiş (eski başvuru)</span>';
    var s = f.tur === 'ticari' ? ['Ticari', f.unvan, 'V.D.: ' + (f.vd || '—') + ' · VKN: ' + (f.vkn || '—'), f.adres] : ['Bireysel', f.ad, 'TC: ' + (f.tc || '—'), f.adres];
    return '<div style="font-size:13px;line-height:1.5"><span class="etiket">' + s[0] + '</span> <b>' + esc(s[1] || '') + '</b><br>' + esc(s[2]) + '<br>' + esc(s[3] || '') + '</div>';
  }
  function faturaMetin(x) { var f = x.fatura || {}; return f.tur === 'ticari' ? [f.unvan, 'V.D.: ' + f.vd, 'VKN: ' + f.vkn, f.adres, 'Tutar: ' + tl(x.fiyat_tl) + ' (' + Veri.planAd(x.paket) + ')'].join('\n') : [f.ad, 'TC: ' + f.tc, f.adres, 'Tutar: ' + tl(x.fiyat_tl) + ' (' + Veri.planAd(x.paket) + ')'].join('\n'); }
  async function basvuru() {
    var L = await Veri.basvuruTum(), bek = L.filter(function (x) { return x.durum === 'beklemede'; }), gec = L.filter(function (x) { return x.durum !== 'beklemede'; });
    var fat = L.filter(function (x) { return x.durum === 'onaylandi' && !x.fatura_kesildi; }), byId = {};
    L.forEach(function (x) { byId[x.id] = x; });
    var DB = { onaylandi: 'Onaylandı', reddedildi: 'Reddedildi' };
    function ftur(x) { return x.fatura ? (x.fatura.tur === 'ticari' ? 'Ticari' : 'Bireysel') : '—'; }
    function detay(x, kol) {
      return '<tr class="det" hidden><td colspan="' + kol + '"><div class="detay"><div><span>E-posta</span><b>' + esc(x.eposta || '—') + '</b></div><div><span>Telefon</span><b>' + esc(x.telefon || '—') + '</b></div><div><span>Başvuru kodu</span><b>' + esc(Veri.basvuruKod(x)) + '</b></div><div class="gen"><span>Fatura bilgisi</span>' + faturaBlok(x) + '</div></div></td></tr>';
    }
    var bekS = bek.map(function (x) {
      return '<tr class="ana bvSatir" data-id="' + x.id + '">' + hc('Tarih', tar(x.created_at)) + hc('Ad Soyad', '<b>' + esc(x.ad || '') + '</b>') + hc('Paket', '<span class="etiket p">' + esc(Veri.planAd(x.paket)) + '</span>') + hc('Tutar', '<b>' + tl(x.fiyat_tl) + '</b>') + hc('Fatura', ftur(x)) +
        hc('İşlem', '<span class="ytIs"><button class="btn kucuk dt" type="button">Detay</button><button class="btn ana kucuk ok" type="button">Onayla</button><button class="btn kucuk red" type="button">Reddet</button></span>') + '</tr>' + detay(x, 6);
    });
    var fatS = fat.map(function (x) {
      var f = x.fatura || {}, ad = f.tur === 'ticari' ? f.unvan : (f.ad || x.ad);
      return '<tr class="ana ftSatir" data-id="' + x.id + '">' + hc('Ad / Ünvan', '<b>' + esc(ad || x.ad || '') + '</b><div class="sol">' + ftur(x) + '</div>') + hc('Paket', '<span class="etiket p">' + esc(Veri.planAd(x.paket)) + '</span>') + hc('Tutar', '<b>' + tl(x.fiyat_tl) + '</b>') +
        hc('İşlem', '<span class="ytIs"><button class="btn kucuk dt" type="button">Detay</button><button class="btn kucuk kop" type="button">Bilgileri kopyala</button><input class="fno" placeholder="Fatura no (isteğe bağlı)"><button class="btn ana kucuk fk" type="button">Fatura kesildi</button></span>') + '</tr>' + detay(x, 4);
    });
    var gecS = gec.map(function (x) {
      return '<tr class="ana">' + hc('Tarih', tar(x.created_at)) + hc('Ad Soyad', '<b>' + esc(x.ad || '') + '</b>') + hc('Paket', esc(Veri.planAd(x.paket))) + hc('Tutar', tl(x.fiyat_tl)) + hc('Sonuç', '<span class="etiket' + (x.durum === 'onaylandi' ? ' p' : '') + '">' + DB[x.durum] + '</span>') +
        hc('Fatura', x.durum !== 'onaylandi' ? '—' : x.fatura_kesildi ? '<span class="etiket p">Kesildi' + (x.fatura_no ? ' · ' + esc(x.fatura_no) : '') + '</span>' : '<span class="etiket">Bekliyor</span>') + hc('', '<button class="btn kucuk dt" type="button">Detay</button>') + '</tr>' + detay(x, 7);
    });
    ic.innerHTML = '<div class="kart ytKart">' + ytBaslik('Onay bekleyenler', bek.length, 'Ödemeyi gördüğünde "Onayla" de, paket üyeye açılır.') + yt(['Tarih', 'Ad Soyad', 'Paket', 'Tutar', 'Fatura', ''], bekS, 'Bekleyen başvuru yok.') + '</div>' +
      '<div class="kart ytKart">' + ytBaslik('Fatura kesilecekler', fat.length) + yt(['Ad / Ünvan', 'Paket', 'Tutar', ''], fatS, 'Kesilecek fatura yok.') + '</div>' +
      '<div class="kart ytKart">' + ytBaslik('Başvuru geçmişi', gec.length) + yt(['Tarih', 'Ad Soyad', 'Paket', 'Tutar', 'Sonuç', 'Fatura', ''], gecS, 'Henüz işlem yok.') + '</div>';
    $$('.dt', ic).forEach(function (b) { b.onclick = function () { var d = b.closest('tr').nextElementSibling; if (d && d.classList.contains('det')) { d.hidden = !d.hidden; b.textContent = d.hidden ? 'Detay' : 'Kapat'; } }; });
    $$('.ftSatir', ic).forEach(function (tr) {
      var x = byId[tr.dataset.id];
      tr.querySelector('.kop').onclick = function () { try { navigator.clipboard.writeText(faturaMetin(x)); toast('Fatura bilgileri kopyalandı'); } catch (e) { toast('Kopyalanamadı'); } };
      tr.querySelector('.fk').onclick = async function () { try { await Veri.faturaGuncelle(x.id, { fatura_kesildi: true, fatura_no: tr.querySelector('.fno').value.trim() || null, fatura_tarihi: new Date().toISOString() }); toast('Fatura kesildi olarak işaretlendi'); basvuru(); } catch (e) { toast(e.message); } };
    });
    $$('.bvSatir', ic).forEach(function (tr) {
      async function karar(onay) { if (!confirm(onay ? 'Ödeme geldi, paket açılsın mı?' : 'Başvuru reddedilsin mi?')) return; try { await Veri.basvuruKarar(tr.dataset.id, onay); toast(onay ? 'Paket açıldı. Fatura bilgileri "Fatura kesilecekler" listesinde.' : 'Reddedildi'); basvuru(); rozet(); } catch (e) { toast(e.message); } }
      tr.querySelector('.ok').onclick = function () { karar(true); }; tr.querySelector('.red').onclick = function () { karar(false); };
    });
  }

  async function indirme() {
    var L = await Veri.indirmeYonetim(500), f = { ara: '', tur: '' };
    var simdi = new Date(), gunBasi = new Date(simdi.getFullYear(), simdi.getMonth(), simdi.getDate()).getTime(), ayBasi = new Date(simdi.getFullYear(), simdi.getMonth(), 1).getTime();
    var bugun = L.filter(function (x) { return new Date(x.created_at).getTime() >= gunBasi; }).length, buAy = L.filter(function (x) { return new Date(x.created_at).getTime() >= ayBasi; }).length;
    ic.innerHTML = '<div class="ozK kucuk"><div class="ozKart sabit"><span class="ozEt">Bugün</span><span class="ozSy">' + bugun + '</span></div><div class="ozKart sabit"><span class="ozEt">Bu ay</span><span class="ozSy">' + buAy + '</span></div><div class="ozKart sabit"><span class="ozEt">Listelenen</span><span class="ozSy">' + L.length + '</span></div></div>' +
      '<div class="kart ytKart">' + ytBaslik('İndirmeler', null, 'Son 500 indirme, en yeni üstte.') + '<div class="ytAra"><input type="search" id="inAra" placeholder="Üye, e-posta ya da proje adı ara"><select id="inTur"><option value="">Tümü</option><option value="video">Video</option><option value="mp3">Ses (MP3)</option></select></div><div id="inTab"></div></div>';
    function ciz() {
      var q = f.ara.toLowerCase(), S = L.filter(function (x) { return (!f.tur || x.tur === f.tur) && (!q || ((x.ad || '') + ' ' + (x.email || '') + ' ' + (x.proje_adi || '')).toLowerCase().indexOf(q) > -1); });
      $('#inTab').innerHTML = yt(['Tarih', 'Üye', 'Proje', 'Tür'], S.map(function (x) {
        return '<tr class="ana">' + hc('Tarih', tar(x.created_at)) + hc('Üye', '<b>' + esc(x.ad || 'İsimsiz') + '</b><div class="sol">' + esc(x.email || '') + '</div>') + hc('Proje', esc(x.proje_adi || '—')) + hc('Tür', '<span class="etiket' + (x.tur === 'video' ? ' p' : '') + '">' + (x.tur === 'video' ? 'Video' : 'Ses (MP3)') + '</span>') + '</tr>';
      }), 'Kayıt bulunamadı.');
    }
    var zm; $('#inAra').oninput = function () { clearTimeout(zm); zm = setTimeout(function () { f.ara = $('#inAra').value.trim(); ciz(); }, 200); };
    $('#inTur').onchange = function () { f.tur = $('#inTur').value; ciz(); };
    ciz();
  }


  async function talepSayfa() {
    var L = await Veri.talepTum(), DR = { yeni: 'Yeni', arandi: 'Arandı', tamam: 'Tamamlandı', iptal: 'İptal' };
    ic.innerHTML = '<div class="kart"><h3 style="margin-bottom:.8rem">Prodüksiyon talepleri</h3>' + (L.length ? L.map(function (x) {
      return '<div class="tpSatir" data-id="' + esc(x.id) + '" style="padding:.9rem 0;border-bottom:1px solid var(--cizgi)"><div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:baseline"><span class="etiket">' + esc(x.konu || '') + '</span><b>' + esc(x.ad || '') + '</b><a href="tel:' + esc(x.telefon || '') + '">' + esc(x.telefon || '') + '</a>' + (x.eposta ? '<span>' + esc(x.eposta) + '</span>' : '') + (x.firma ? '<span class="sol">' + esc(x.firma) + '</span>' : '') + '<span class="sol">' + new Date(x.created_at).toLocaleString('tr-TR') + ' · ' + esc(x.kaynak || '') + '</span></div>' +
        (x.notu ? '<div style="margin-top:.35rem;white-space:pre-wrap">' + esc(x.notu) + '</div>' : '') +
        '<div style="display:flex;gap:.6rem;margin-top:.6rem;flex-wrap:wrap;align-items:center"><select class="tpDurum" style="max-width:160px">' + Object.keys(DR).map(function (k) { return '<option value="' + k + '"' + ((x.durum || 'yeni') === k ? ' selected' : '') + '>' + DR[k] + '</option>'; }).join('') + '</select><input type="text" class="tpNot" placeholder="Not" value="' + esc(x.yonetici_notu || '') + '" style="flex:1;min-width:180px"><button class="btn kucuk tpKaydet">Kaydet</button></div></div>';
    }).join('') : '<span class="sol">Henüz talep yok.</span>') + '</div>';
    $$('.tpSatir').forEach(function (r) {
      r.querySelector('.tpKaydet').onclick = async function () {
        try { await Veri.talepGuncelle(r.dataset.id, { durum: r.querySelector('.tpDurum').value, yonetici_notu: r.querySelector('.tpNot').value.trim() || null }); toast('Kaydedildi'); rozet(); } catch (e) { toast(e.message); }
      };
    });
  }
  async function geri() {
    var L = await Veri.geriBildirimTum();
    ic.innerHTML = '<div class="kart">' + (L.length ? L.map(function (x) {
      return '<div style="padding:.8rem 0;border-bottom:1px solid var(--cizgi)"><div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:baseline"><span class="etiket">' + esc(x.tur || '') + '</span><b>' + esc(x.eposta || 'Üye değil') + '</b><span class="sol">' + new Date(x.created_at).toLocaleString('tr-TR') + ' · ' + esc(x.sayfa || '') + '</span></div><div style="margin-top:.35rem;white-space:pre-wrap">' + esc(x.mesaj || '') + '</div></div>';
    }).join('') : '<span class="sol">Henüz geri bildirim yok.</span>') + '</div>';
  }

  async function uyeler() {
    ic.innerHTML = '<div class="kart"><div style="display:flex;gap:.6rem;margin-bottom:1rem;flex-wrap:wrap"><input type="search" id="ara" placeholder="Ad, e-posta ya da telefon ara" style="max-width:300px" value="' + esc(durum.ara) + '"><select id="pf" style="max-width:180px"><option value="">Tüm paketler</option><option value="ucretsiz">Ücretsiz</option><option value="baslangic">Başlangıç</option><option value="standart">Standart</option><option value="sinirsiz">Premium</option><option value="pro_aylik">Pro Aylık</option><option value="pro_yillik">Pro Yıllık</option></select></div><div id="tab"></div></div>';
    $('#pf').value = durum.plan;
    var zm; $('#ara').oninput = function () { clearTimeout(zm); zm = setTimeout(function () { durum.ara = $('#ara').value.trim(); durum.sayfa = 0; yukle(); }, 300); };
    $('#pf').onchange = function () { durum.plan = $('#pf').value; durum.sayfa = 0; yukle(); };
    yukle();
  }
  function kalan(b) { if (!b) return ''; var g = Math.ceil((new Date(b + 'T23:59:59') - new Date()) / 86400000); return g < 0 ? '<span style="color:#ff8f7e">Süresi bitti</span>' : g + ' gün'; }
  async function yukle() {
    var r = await Veri.uyeler({ ara: durum.ara, plan: durum.plan, sayfa: durum.sayfa, adet: SAYFA }), top = Math.max(1, Math.ceil(r.toplam / SAYFA));
    $('#tab').innerHTML = '<div style="overflow-x:auto"><table><tr><th>Ad Soyad</th><th>Telefon</th><th>E-posta</th><th>Üyelik tarihi</th><th>Paket</th><th>Ödeme</th><th>Bitiş tarihi</th><th>Kalan</th><th>Bu ay</th><th>Toplam indirme</th><th>Tür</th><th>Rol</th><th>Kredi</th></tr>' + r.satirlar.map(function (u) {
      return '<tr data-id="' + u.id + '"><td>' + esc(u.ad) + '</td><td>' + esc(u.telefon || '—') + '</td><td>' + esc(u.email) + '</td><td>' + new Date(u.created_at).toLocaleDateString('tr-TR') + '</td>' +
        '<td><select class="pl"><option value="ucretsiz">Ücretsiz</option><option value="baslangic">Başlangıç</option><option value="standart">Standart</option><option value="sinirsiz">Premium</option><option value="pro_aylik">Pro Aylık</option><option value="pro_yillik">Pro Yıllık</option></select></td>' +
        '<td class="odc"><label style="display:flex;gap:.35rem;align-items:center;margin:0;white-space:nowrap"><input type="checkbox" class="od" ' + (u.odendi ? 'checked' : '') + ' style="width:auto"><span class="odm">' + (u.odendi ? 'Ödendi' : 'Bekliyor') + '</span></label></td>' +
        '<td><input type="date" class="bt" value="' + (u.plan_bitis || '') + '" style="width:140px"></td><td class="kl">' + kalan(u.plan === 'ucretsiz' ? '' : u.plan_bitis) + '</td><td>' + u.bu_ay_indirme + '</td><td>' + (u.toplam_indirme || 0) + '</td><td>' + (u.role === 'seslendirmen' ? 'Seslendirmen' : u.fatura_tur === 'ticari' ? 'Ticari' : u.fatura_tur === 'bireysel' ? 'Bireysel' : '—') + '</td>' +
        '<td><select class="rol"><option value="uye">Üye</option><option value="seslendirmen">Seslendirmen</option><option value="admin">Yönetici</option></select></td><td style="white-space:nowrap"><span class="krd">…</span> <button class="btn kucuk kre" type="button">Kredi ekle</button></td></tr>';
    }).join('') + '</table></div><div style="display:flex;gap:.8rem;align-items:center;margin-top:1rem"><button class="btn kucuk" id="on" ' + (durum.sayfa === 0 ? 'disabled' : '') + '>Önceki</button><span class="sol">' + r.toplam + ' üye · sayfa ' + (durum.sayfa + 1) + ' / ' + top + '</span><button class="btn kucuk" id="sn" ' + (durum.sayfa + 1 >= top ? 'disabled' : '') + '>Sonraki</button></div>';
    $$('#tab tr[data-id]').forEach(function (tr, i) {
      var u = r.satirlar[i]; tr.querySelector('.rol').value = u.role; tr.querySelector('.pl').value = (u.plan === 'premium' ? 'pro_aylik' : u.plan);
      async function kaydet() {
        var od = tr.querySelector('.od').checked;
        try {
          await Veri.uyeGuncelle(u.id, { role: tr.querySelector('.rol').value, plan: tr.querySelector('.pl').value, plan_bitis: tr.querySelector('.bt').value || null, odendi: od, odeme_tarihi: od ? (u.odeme_tarihi || new Date().toISOString().slice(0, 10)) : null });
          tr.querySelector('.odm').textContent = od ? 'Ödendi' : 'Bekliyor'; tr.querySelector('.kl').innerHTML = kalan(tr.querySelector('.pl').value === 'ucretsiz' ? '' : tr.querySelector('.bt').value); toast('Kaydedildi');
        } catch (e) { toast(e.message); }
      }
      $$('select,input', tr).forEach(function (x) { x.onchange = kaydet; });
    });
    function krediYaz() { Veri.uyeKrediler(r.satirlar.map(function (u) { return u.id; })).then(function (m) { $$('#tab tr[data-id]').forEach(function (tr) { var k = m[tr.dataset.id]; tr.querySelector('.krd').textContent = k ? (k.kredi || 0) + ' + ' + (k.ucretsiz_kredi || 0) + ' hediye' : '—'; }); }, function () {}); }
    krediYaz();
    $$('#tab tr[data-id]').forEach(function (tr, i) { tr.querySelector('.kre').onclick = async function () { var u = r.satirlar[i], v = prompt((u.ad || u.email) + ' için kaç kredi eklensin? (Düşürmek için eksi yazın)', '100'); if (v === null) return; var n = parseInt(v, 10); if (!n) return toast('Geçerli bir sayı yazın'); try { await Veri.krediEkle(u.id, n, 'Yönetici'); toast('Kredi güncellendi'); krediYaz(); } catch (e) { toast(e.message); } }; });
    $('#on').onclick = function () { durum.sayfa--; yukle(); }; $('#sn').onclick = function () { durum.sayfa++; yukle(); };
  }

  async function kutupSayfa() {
    await kutuphane('muzikler');
  }

  var SEKTORLER = ['Genel', 'Emlak', 'Düğün / Gelinlik', 'Otomotiv', 'Sürücü kursu', 'Eğitim / Kurs', 'Güzellik / Kuaför', 'Sağlık', 'Restoran / Kafe', 'Market / Perakende', 'Turizm / Otel', 'İnşaat / Sanayi', 'Tekstil / Moda', 'Radyo / TV'];
  var SURELER = ['0-30 sn', '30 sn - 2 dk', '2 - 4 dk', '4 - 8 dk', '8 dk ve üzeri'];
  function sureAra(sn) { return sn < 30 ? SURELER[0] : sn < 120 ? SURELER[1] : sn < 240 ? SURELER[2] : sn < 480 ? SURELER[3] : SURELER[4]; }
  var KATEGORILER = ['Radyo spotu', 'Şiir', 'Fon müziği', 'Dini / Ramazan', 'Kampanya / İndirim', 'Santral müziği', 'Reklam müziği', 'Reklam filmi müziği', 'Duygusal', 'Romantik', 'Tanıtım filmi', 'Jingle', 'Anons', 'Haber', 'Özel gün', 'Eğlenceli', 'Kurumsal', 'Modern', 'Klasik', 'Türkü / Halk', 'Pop', 'Elektronik', 'Dramatik', 'Yavaş', 'Hareketli', 'Enerjik', 'Sakin', 'Neşeli'].concat(['Kurgu müziği'], SEKTORLER, SURELER);
  /* Çoklu kategori: birden çok kutu işaretlenir, "Duygusal, Fon müziği" gibi tek satır olarak saklanır */
  function katCok(id, deger) {
    var cur = String(deger || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean), all = KATEGORILER.slice(); cur.forEach(function (c) { if (all.indexOf(c) < 0) all.push(c); });
    return '<details class="katCok"' + (id ? ' id="' + id + '"' : '') + '><summary>' + esc(cur.join(', ') || '(Kategorisiz)') + '</summary><div class="katKutu">' + all.map(function (k) { return '<label><input type="checkbox" value="' + esc(k) + '"' + (cur.indexOf(k) > -1 ? ' checked' : '') + '> ' + esc(k) + '</label>'; }).join('') + '</div></details>';
  }
  function katOku(d) { return Array.prototype.map.call(d.querySelectorAll('input:checked'), function (x) { return x.value; }).join(', '); }
  function katYaz(d) { var v = katOku(d); d.querySelector('summary').textContent = v || '(Kategorisiz)'; return v; }
  if (!document.getElementById('katStil')) { var ks = document.createElement('style'); ks.id = 'katStil'; ks.textContent = '.katCok{position:relative}.katCok summary{cursor:pointer;padding:.5rem .7rem;border:1px solid var(--cizgi,#333);border-radius:8px;font-size:14px;list-style:none;max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.katCok summary::-webkit-details-marker{display:none}.katKutu{position:absolute;z-index:20;background:var(--y2,#1c2026);border:1px solid var(--cizgi,#333);border-radius:10px;padding:.6rem .8rem;display:grid;gap:.35rem;max-height:280px;overflow:auto;min-width:230px;box-shadow:0 8px 24px rgba(0,0,0,.4)}.katKutu label{display:flex;gap:.5rem;align-items:center;margin:0;font-size:14px;cursor:pointer}.katKutu input{width:auto;margin:0}'; document.head.appendChild(ks); document.addEventListener('toggle', function (e) { var d = e.target; if (!d || !d.classList || !d.classList.contains('katCok') || !d.open) return; var k = d.querySelector('.katKutu'); if (!k) return; k.style.bottom = ''; k.style.top = ''; k.style.maxHeight = ''; var r = d.getBoundingClientRect(), alt = window.innerHeight - r.bottom - 12, ust = r.top - 12; if (alt >= 280 || alt >= ust) { k.style.maxHeight = Math.max(140, Math.min(280, alt)) + 'px'; } else { k.style.bottom = '100%'; k.style.top = 'auto'; k.style.maxHeight = Math.max(140, Math.min(280, ust)) + 'px'; } }, true); document.addEventListener('play', function (e) { document.querySelectorAll('audio').forEach(function (a) { if (a !== e.target && !a.paused) a.pause(); }); }, true); document.addEventListener('click', function (e) { document.querySelectorAll('.katCok[open]').forEach(function (d) { if (!d.contains(e.target)) d.open = false; }); }); }
  async function kutuphane(t) {
    var ses = false, L = await Veri.hepsi(t);
    var KUL = ['Radyo spotu', 'TV spotu', 'Santral anonsu', 'Reklam', 'Jingle', 'Videolu anlatım', 'Sesli kitap', 'Dublaj', 'Diğer'];
    function opt(liste, sec) { return liste.map(function (x) { return '<option value="' + x[0] + '"' + (String(sec == null ? '' : sec) === String(x[0]) ? ' selected' : '') + '>' + x[1] + '</option>'; }).join(''); }
    var OCINS = [['', '— seçin —'], ['erkek', 'Erkek'], ['kadin', 'Kadın']], OYAS = [['', '— seçin —'], ['genc', 'Genç'], ['orta', 'Orta yaş'], ['olgun', 'Olgun']], OTES = [['', '— seçin —'], ['1', '1 saat içinde (acil)'], ['24', '24 saat içinde'], ['72', '3 gün içinde'], ['168', '7 gün içinde']];
    function kulKutu(sec, ek) { var s = String(sec || '').split(',').map(function (x) { return x.trim(); }); return '<div class="kuls"' + (ek || '') + ' style="display:flex;gap:.3rem .9rem;flex-wrap:wrap">' + KUL.map(function (k) { return '<label style="margin:0;font-size:13px"><input type="checkbox" value="' + k + '"' + (s.indexOf(k) > -1 ? ' checked' : '') + '> ' + k + '</label>'; }).join('') + '</div>'; }
    function kulOku(kap) { return $$('input:checked', kap).map(function (x) { return x.value; }).join(','); }
    ic.innerHTML = '<div class="kart" style="margin-bottom:1rem"><h3 style="font-size:1.3rem;margin-bottom:.7rem">' + (ses ? 'Yeni seslendirmen örneği' : 'Yeni müzik') + '</h3><div class="izgara g3"><div><label>Ad' + (ses ? '' : ' (boş bırakırsanız dosya adı kullanılır)') + '</label><input type="text" id="k-ad" placeholder="' + (ses ? 'Seslendirmen adı' : 'Müzik adı') + '"></div><div><label>' + (ses ? 'Açıklama (ör. sıcak erkek sesi)' : 'Kategori (isteğe bağlı)') + '</label>' + (ses ? '<input type="text" id="k-ac">' : katCok('k-ac', '')) + '</div>' + (ses ? '<div><label>Fiyat (TL, isteğe bağlı)</label><input type="number" id="k-fy" min="0"></div>' : '') + (ses ? '' : '<div><label>Sektör</label><select id="k-sek">' + SEKTORLER.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div>') + '<div><label>Ses dosyası' + (ses ? '' : ' <span class="sol">(birden fazla seçebilirsiniz)</span>') + '</label><input type="file" id="k-dosya" accept="audio/*"' + (ses ? '' : ' multiple') + '></div></div>' + (ses ? '<div class="izgara g3" style="margin-top:.8rem"><div><label>Cinsiyet</label><select id="k-cins">' + opt(OCINS, '') + '</select></div><div><label>Yaş aralığı</label><select id="k-yas">' + opt(OYAS, '') + '</select></div><div><label>Teslim süresi</label><select id="k-tes">' + opt(OTES, '') + '</select></div><div><label>Dil (virgülle)</label><input type="text" id="k-dil" value="Türkçe"></div><div style="grid-column:span 2"><label>Kullanım alanları</label>' + kulKutu('', ' id="k-kul"') + '</div><div><label style="margin:0"><input type="checkbox" id="k-one"> Ana sayfada öne çıksın</label></div></div>' : '') + (ses ? '' : '<div style="margin-top:.8rem"><label>Süre aralığı <span class="sol" id="k-sd">(dosyayı seçince otomatik işaretlenir)</span></label><div id="k-sure" style="display:flex;gap:.4rem;flex-wrap:wrap">' + SURELER.map(function (x) { return '<button type="button" class="btn kucuk" data-sure="' + x + '">' + x + '</button>'; }).join('') + '</div></div>') + '<div style="margin-top:.8rem"><button class="btn ana" id="k-yukle">Yükle</button> <span class="sol" id="k-dur"></span></div></div><div class="kart"><div id="k-liste"></div></div>';
    var tu = $('#k-liste'); if (!ses) $('#k-ac').addEventListener('change', function () { katYaz($('#k-ac')); });
    var KS = { sure: '', fR: '', fS: '' };
    function etkAl() { var l = katOku($('#k-ac')).split(',').map(function (x) { return x.trim(); }).filter(Boolean); var sk = $('#k-sek') && $('#k-sek').value; if (sk && l.indexOf(sk) < 0) l.push(sk); if (KS.sure && l.indexOf(KS.sure) < 0) l.push(KS.sure); return l.join(', '); }
    function sureBoya() { $$('#k-sure [data-sure]').forEach(function (b) { b.classList.toggle('ana', b.dataset.sure === KS.sure); }); }
    if (!ses) {
      $$('#k-sure [data-sure]').forEach(function (b) { b.onclick = function () { KS.sure = KS.sure === b.dataset.sure ? '' : b.dataset.sure; sureBoya(); }; });
      $('#k-dosya').addEventListener('change', function () { var f = this.files[0]; if (!f) return; if (this.files.length > 1) { KS.sure = ''; sureBoya(); $('#k-sd').textContent = '(' + this.files.length + ' dosya seçildi: her birinin süresi otomatik yazılır, hepsi aynı kategoriyle yüklenir)'; return; } var a = new Audio(), u = URL.createObjectURL(f); a.preload = 'metadata'; a.onloadedmetadata = function () { var sn = a.duration; URL.revokeObjectURL(u); if (!isFinite(sn)) return; KS.sure = sureAra(sn); sureBoya(); $('#k-sd').textContent = '(süre ' + Math.floor(sn / 60) + ':' + ('0' + Math.round(sn % 60)).slice(-2) + ', otomatik işaretlendi; istersen değiştir)'; }; a.src = u; });
      var fl = document.createElement('div'); fl.id = 'k-fl'; fl.style.cssText = 'display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-bottom:.8rem';
      fl.innerHTML = '<button type="button" class="btn kucuk ana" data-fr="">Hepsi</button>' + SURELER.map(function (x) { return '<button type="button" class="btn kucuk" data-fr="' + x + '">' + x + '</button>'; }).join('') + '<select id="k-fs" style="width:auto"><option value="">Tüm sektörler</option>' + SEKTORLER.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select><span class="sol" id="k-say"></span>';
      tu.parentNode.insertBefore(fl, tu);
      fl.onclick = function (e) { var b = e.target.closest('[data-fr]'); if (!b) return; KS.fR = b.dataset.fr; $$('[data-fr]', fl).forEach(function (x) { x.classList.toggle('ana', x === b); }); ciz(); };
      $('#k-fs').onchange = function () { KS.fS = this.value; ciz(); };
    }
    async function ciz() {
      L = await Veri.hepsi(t); var h = '', yok = 0; if (!ses && (KS.fR || KS.fS)) L = L.filter(function (x) { var e = String(x.etiket || '').split(',').map(function (y) { return y.trim(); }); return (!KS.fR || e.indexOf(KS.fR) > -1) && (!KS.fS || e.indexOf(KS.fS) > -1); });
      for (var i = 0; i < L.length; i++) { var u = '', ye = ''; try { u = await Veri.url(L[i], t); } catch (er) { ye = (er && er.message) || 'hata'; yok++; } h += '<div style="display:flex;gap:1rem;align-items:center;padding:.5rem 0;border-bottom:1px solid var(--cizgi);flex-wrap:wrap">' + (ses ? '<div style="min-width:180px"><b>' + esc(L[i].ad) + '</b><div class="sol" style="font-size:13px">' + esc(L[i].aciklama || '') + '</div></div>' : '<div style="min-width:220px;display:grid;gap:.3rem"><input type="text" data-ad="' + L[i].id + '" value="' + esc(L[i].ad) + '" aria-label="Müzik adı" style="font-weight:600">' + katCok('', L[i].etiket || '').replace('<details class="katCok"', '<details class="katCok" data-kat="' + L[i].id + '"') + '</div>') + (ye ? '<span class="mzYok" style="color:#e5483b;font-weight:600;min-width:240px">Dosya depoda bulunamadı (' + esc(ye) + '). Silip yeniden yükle.</span>' : '<audio controls controlsList="nodownload noplaybackrate" preload="metadata" src="' + esc(u) + '" style="height:34px" onerror="var s=document.createElement(\'span\');s.className=\'mzYok\';s.style.cssText=\'color:#e5483b;font-weight:600;min-width:240px\';s.textContent=\'Dosya depoda yok. Silip yeniden yükle.\';this.replaceWith(s);document.dispatchEvent(new Event(\'muzikYok\'))"></audio>') + '<label style="margin:0"><input type="checkbox" data-a="' + L[i].id + '" ' + (L[i].aktif ? 'checked' : '') + '> Yayında</label><button class="btn kucuk" data-sil="' + L[i].id + '">Sil</button>' + (ses ? '<div style="flex-basis:100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.5rem;padding:.4rem 0 .2rem"><div><label>Açıklama</label><input type="text" data-f="aciklama" data-id="' + L[i].id + '" value="' + esc(L[i].aciklama || '') + '"></div><div><label>Fiyat (TL)</label><input type="number" min="0" data-f="fiyat_tl" data-id="' + L[i].id + '" value="' + (L[i].fiyat_tl == null ? '' : L[i].fiyat_tl) + '"></div><div><label>Cinsiyet</label><select data-f="cinsiyet" data-id="' + L[i].id + '">' + opt(OCINS, L[i].cinsiyet) + '</select></div><div><label>Yaş aralığı</label><select data-f="yas" data-id="' + L[i].id + '">' + opt(OYAS, L[i].yas) + '</select></div><div><label>Teslim süresi</label><select data-f="teslim_saat" data-id="' + L[i].id + '">' + opt(OTES, L[i].teslim_saat) + '</select></div><div><label>Dil (virgülle)</label><input type="text" data-f="dil" data-id="' + L[i].id + '" value="' + esc(L[i].dil || '') + '"></div><div style="grid-column:1/-1"><label>Kullanım alanları</label>' + kulKutu(L[i].kullanim, ' data-kul="' + L[i].id + '"') + '</div><div><label style="margin:0"><input type="checkbox" data-f="one_cikan" data-id="' + L[i].id + '"' + (L[i].one_cikan ? ' checked' : '') + '> Ana sayfada öne çıksın</label></div></div>' : '') + '</div>'; }
      tu.innerHTML = h || '<span class="sol">Henüz kayıt yok.</span>';
      var sy = $('#k-say'); if (sy) { var say0 = L.length, say = function () { var n = tu.querySelectorAll('span.mzYok').length + yok; sy.textContent = say0 + ' müzik' + (n ? ' · ' + n + ' tanesinin dosyası depoda yok (kırmızı yazılılar)' : ''); }; say(); window._mzSay = say; if (!document._mzY) { document._mzY = 1; document.addEventListener('muzikYok', function () { if (window._mzSay) setTimeout(window._mzSay, 60); }); } }
      $$('[data-ad]', tu).forEach(function (c) { c.onchange = async function () { var v = c.value.trim(); if (!v) { toast('Ad boş olamaz'); ciz(); return; } await Veri.guncelle(t, c.dataset.ad, { ad: v }); toast('Ad kaydedildi'); }; });
      $$('[data-kat]', tu).forEach(function (c) { c.addEventListener('change', async function () { var v = katYaz(c); await Veri.guncelle(t, c.dataset.kat, { etiket: v || null }); toast(v ? 'Kategori: ' + v : 'Kategori kaldırıldı'); }); });
      $$('[data-a]', tu).forEach(function (c) { c.onchange = async function () { await Veri.guncelle(t, c.dataset.a, { aktif: c.checked }); toast('Kaydedildi'); }; });
      $$('[data-f]', tu).forEach(function (c) { c.onchange = async function () {
        var f = c.dataset.f, v = c.type === 'checkbox' ? c.checked : c.value.trim(); if (f === 'fiyat_tl' || f === 'teslim_saat') v = +v || null; else if (v === '') v = null;
        try { var d = {}; d[f] = v; await Veri.guncelle(t, c.dataset.id, d); toast('Kaydedildi'); } catch (e) { toast('Kaydedilemedi: ' + e.message + ' (V91 SQL dosyası çalıştırıldı mı?)'); }
      }; });
      $$('[data-kul]', tu).forEach(function (kk) { kk.addEventListener('change', async function () { try { await Veri.guncelle(t, kk.dataset.kul, { kullanim: kulOku(kk) || null }); toast('Kaydedildi'); } catch (e) { toast('Kaydedilemedi: ' + e.message + ' (V91 SQL dosyası çalıştırıldı mı?)'); } }); });
      $$('[data-sil]', tu).forEach(function (b) { b.onclick = async function () { if (confirm('Silinsin mi?')) { await Veri.sil(t, b.dataset.sil); ciz(); } }; });
    }
    $('#k-yukle').onclick = async function () {
      var FL = $('#k-dosya').files;
      if (!ses && FL.length > 1) {
        var BTN = $('#k-yukle'); BTN.disabled = true; var ok = 0, hh = [];
        var sureOku = function (ff) { return new Promise(function (res) { var a = new Audio(), u = URL.createObjectURL(ff), bit = false, son = function (v) { if (bit) return; bit = true; try { URL.revokeObjectURL(u); } catch (e) {} res(v); }; a.preload = 'metadata'; a.onloadedmetadata = function () { son(isFinite(a.duration) ? a.duration : 0); }; a.onerror = function () { son(0); }; setTimeout(function () { son(0); }, 8000); a.src = u; }); };
        var kt = katOku($('#k-ac')).split(',').map(function (x) { return x.trim(); }).filter(Boolean), sk0 = $('#k-sek') && $('#k-sek').value;
        for (var bi = 0; bi < FL.length; bi++) {
          var ff = FL[bi]; $('#k-dur').textContent = 'Yükleniyor ' + (bi + 1) + ' / ' + FL.length + ' …';
          try { var sn = await sureOku(ff), et = kt.slice(); if (sk0 && et.indexOf(sk0) < 0) et.push(sk0); if (sn > 0) { var sa = sureAra(sn); if (sa && et.indexOf(sa) < 0) et.push(sa); }
            await Veri.ekle(t, { ad: ff.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').trim(), etiket: et.join(', ') || null }, ff); ok++; }
          catch (e) { hh.push(ff.name + ': ' + e.message); }
        }
        BTN.disabled = false; $('#k-dosya').value = ''; $$('#k-ac input').forEach(function (x) { x.checked = false; }); katYaz($('#k-ac')); KS.sure = ''; sureBoya(); $('#k-sd').textContent = '(dosyayı seçince otomatik işaretlenir)';
        $('#k-dur').textContent = ok + ' müzik yüklendi' + (hh.length ? ', ' + hh.length + ' tanesi yüklenemedi: ' + hh.join(' | ') : '.'); toast(ok + ' müzik yüklendi'); ciz(); return;
      }
      var f = $('#k-dosya').files[0], ad = $('#k-ad').value.trim(); if (!ad && f && !ses) ad = f.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').trim(); if (!ad || !f) { toast(ses ? 'Ad ve dosya gerekli' : 'Dosya seçin'); return; }
      $('#k-dur').textContent = 'Yükleniyor…';
      try {
        var meta = ses ? { ad: ad, aciklama: $('#k-ac').value.trim(), fiyat_tl: +($('#k-fy').value) || null } : { ad: ad, etiket: etkAl() || null };
        if (ses) { var ek = { cinsiyet: $('#k-cins').value || null, yas: $('#k-yas').value || null, teslim_saat: +($('#k-tes').value) || null, dil: $('#k-dil').value.trim() || null, kullanim: kulOku($('#k-kul')) || null, one_cikan: $('#k-one').checked };
          try { await Veri.ekle(t, Object.assign({}, meta, ek), f); toast('Yüklendi'); }
          catch (e1) { if (/column|schema/i.test(String(e1.message))) { await Veri.ekle(t, meta, f); toast('Yüklendi, ama yeni alanlar kaydedilmedi: önce V91 SQL dosyasını çalıştırın'); } else throw e1; }
        } else { await Veri.ekle(t, meta, f); toast('Yüklendi'); } $('#k-ad').value = ''; if (ses) $('#k-ac').value = ''; else { $$('#k-ac input').forEach(function (x) { x.checked = false; }); katYaz($('#k-ac')); } $('#k-dosya').value = ''; $('#k-dur').textContent = ''; KS.sure = ''; if (!ses) { sureBoya(); $('#k-sd').textContent = '(dosyayı seçince otomatik işaretlenir)'; } ciz();
      } catch (e) { $('#k-dur').textContent = e.message; }
    };
    ciz();
  }

  async function ayar() {
    var a = await Veri.ayarlar();
    function inp(id, et, d, tip) { return '<div style="margin-bottom:.7rem"><label>' + et + '</label><input type="' + (tip || 'text') + '" id="' + id + '"' + (tip === 'number' ? ' min="0"' : '') + ' value="' + esc(d) + '"></div>'; }
    function ta(id, et, d, ek) { return '<div style="margin-bottom:.7rem"><label>' + et + '</label><textarea id="' + id + '" rows="4" placeholder="' + esc(ek || '') + '" style="width:100%">' + esc(d) + '</textarea></div>'; }
    function pk(n) { return '<div class="kart"><h4 style="margin-bottom:.7rem">' + n + '. Kredi paketi</h4>' + inp('kp' + n + '_ad', 'Paket adı', a['kredi_p' + n + '_ad']) + inp('kp' + n + '_fy', 'Fiyat (TL)', a['kredi_p' + n + '_fiyat'], 'number') + inp('kp' + n + '_kr', 'İçindeki kredi', a['kredi_p' + n + '_kredi'], 'number') + inp('kp' + n + '_rz', 'Rozet yazısı (boş bırakabilirsiniz)', a['kredi_p' + n + '_rozet']) + '</div>'; }
    ic.innerHTML = '<div class="kart"><h3 style="font-size:1.3rem;margin-bottom:.3rem">Kredi paketleri</h3><div class="sol" style="margin-bottom:1rem">Burada yazdıklarınız Fiyatlar sayfasında ve üyelerin Panelim sayfasındaki paket kartlarında görünür. Fiyatı boş ya da 0 bırakılan paket gösterilmez. Müşteri ödeme yaparken fiyat sunucuda bu ayarlardan okunur.</div>' +
      '<div class="izgara g3" style="gap:1.2rem;align-items:start">' + pk(1) + pk(2) + pk(3) + '</div></div>' +
      '<div class="kart" style="margin-top:1rem"><h3 style="font-size:1.3rem;margin-bottom:.3rem">Neye kaç kredi düşer</h3><div class="sol" style="margin-bottom:1rem">İndirme anında düşer. Değiştirince hemen herkes için geçerli olur.</div><div class="izgara g3" style="gap:1rem">' + inp('m_ses', 'Ses / spot indirme', a.maliyet_ses, 'number') + inp('m_720', 'Video indirme 720p', a.maliyet_video720, 'number') + inp('m_1080', 'Video indirme 1080p', a.maliyet_video1080, 'number') + inp('m_efekt', 'Ses efekti indirme', a.maliyet_efekt, 'number') + inp('m_metin', 'Yapay zeka metin yazdırma', a.maliyet_metin || 5, 'number') + inp('m_hf', 'Ücretsiz üyeye her yenilemede hediye kredi', a.ucretsiz_haftalik_kredi, 'number') + inp('m_gun', 'Hediye kredi kaç günde bir yenilensin', a.ucretsiz_yenileme_gun || 14, 'number') + '</div></div>' +
      '<div class="kart" style="margin-top:1rem"><div style="max-width:300px">' + inp('a6', 'Yapay zeka: kredi almış üyeye ayda mesaj', a.yz_mesaj_limiti, 'number') + '</div></div>' +
      '<div class="kart" style="margin-top:1rem"><h3 style="font-size:1.3rem;margin-bottom:.3rem">Ödeme bilgileri (IBAN)</h3><div class="sol" style="margin-bottom:1rem">Müşteri kredi siparişi verince bu bilgileri görür ve başvuru koduyla birlikte havale yapar. Boş bırakırsanız “WhatsApp’tan yazın” çıkar.</div>' +
      '<div class="izgara g3" style="gap:1rem">' + inp('o_banka', 'Banka adı', a.banka_adi) + inp('o_sahip', 'Hesap sahibi (ad / unvan)', a.hesap_sahibi) + inp('o_iban', 'IBAN', a.iban) + '</div>' +
      ta('o_not', 'Müşteriye ek not (isteğe bağlı)', a.odeme_notu, 'Örn: Havale açıklamasına başvuru kodunu yazmayı unutmayın.') + inp('o_wa', 'WhatsApp numarası (90 ile, boşluksuz)', a.whatsapp) + '</div>' +
      '<div class="kart" style="margin-top:1rem"><h3 style="font-size:1.3rem;margin-bottom:.3rem">Yapay zeka jingle ve şirket bilgileri</h3><div class="sol" style="margin-bottom:1rem">Şirket bilgileri Mesafeli satış sözleşmesi ve İptal-iade sayfalarında görünür.</div><div class="izgara g3" style="gap:1rem">' + inp('j_oto', 'Yapay zeka otomatik jingle (1 = açık, 0 = kapalı)', a.jingle_oto, 'number') + inp('k_adr', 'Şirket adresi', a.sirket_adres) + inp('k_vd', 'Vergi dairesi', a.sirket_vd) + inp('k_vkn', 'Vergi numarası', a.sirket_vkn) + '</div></div>' +
      '<button class="btn ana" id="a-k" style="margin-top:1.2rem">Hepsini kaydet</button>';
    $('#a-k').onclick = async function () {
      var M = { kp1_ad: 'kredi_p1_ad', kp1_fy: 'kredi_p1_fiyat', kp1_kr: 'kredi_p1_kredi', kp1_rz: 'kredi_p1_rozet', kp2_ad: 'kredi_p2_ad', kp2_fy: 'kredi_p2_fiyat', kp2_kr: 'kredi_p2_kredi', kp2_rz: 'kredi_p2_rozet', kp3_ad: 'kredi_p3_ad', kp3_fy: 'kredi_p3_fiyat', kp3_kr: 'kredi_p3_kredi', kp3_rz: 'kredi_p3_rozet', m_ses: 'maliyet_ses', m_720: 'maliyet_video720', m_1080: 'maliyet_video1080', m_efekt: 'maliyet_efekt', m_metin: 'maliyet_metin', m_hf: 'ucretsiz_haftalik_kredi', m_gun: 'ucretsiz_yenileme_gun', a6: 'yz_mesaj_limiti', o_banka: 'banka_adi', o_sahip: 'hesap_sahibi', o_iban: 'iban', o_not: 'odeme_notu', o_wa: 'whatsapp', j_oto: 'jingle_oto', k_adr: 'sirket_adres', k_vd: 'sirket_vd', k_vkn: 'sirket_vkn' };
      var sayi = { j_oto: 1, kp1_fy: 1, kp1_kr: 1, kp2_fy: 1, kp2_kr: 1, kp3_fy: 1, kp3_kr: 1, m_ses: 1, m_720: 1, m_1080: 1, m_efekt: 1, m_metin: 1, m_hf: 1, m_gun: 1, a6: 1 };
      try { for (var k in M) { var d = $('#' + k).value; await Veri.ayarKaydet(M[k], sayi[k] ? (d || 0) : d.trim()); } toast('Kaydedildi'); } catch (e) { toast(e.message); }
    };
  }
  ozet();
})();
