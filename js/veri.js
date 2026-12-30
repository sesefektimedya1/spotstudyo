/* Veri katmanı: Supabase varsa onu, yoksa tarayıcı içi deneme modunu kullanır. */
(function () {
  'use strict';
  var C = window.SPOT_CONFIG || {};
  var canli = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY && window.supabase);
  var sb = canli ? window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY) : null;
  var VARSAYILAN_AYAR = { baslangic_fiyat: '1200', baslangic_limit: '15', standart_fiyat: '2500', standart_limit: '45', sinirsiz_fiyat: '4500', sinirsiz_limit: '0', paket_baslangic_ad: 'Başlangıç', paket_standart_ad: 'Standart', paket_sinirsiz_ad: 'Premium', pay_yuzde: '80', ucretsiz_indirme_limiti: '5', pro_aylik_limit: '25', pro_yillik_limit: '0', pro_aylik_fiyat: '240', pro_yillik_fiyat: '2400', yz_mesaj_limiti: '100', whatsapp: '905331509890', paket_ucretsiz_ad: 'Ücretsiz', paket_aylik_ad: 'Pro Aylık', paket_yillik_ad: 'Pro Yıllık', paket_ucretsiz_md: '', paket_aylik_md: '', paket_yillik_md: '', banka_adi: '', hesap_sahibi: '', iban: '', odeme_notu: '', hizmet_ucreti: '0', kart_odeme: '0', jingle_oto: '0', sirket_adres: '', sirket_vd: '', sirket_vkn: '', kdv_notu: 'Fiyatlara KDV dahildir.', marka: C.marka || 'Spot Stüdyo' };
  /* ---------- KREDİ SİSTEMİ ---------- */
  var KREDI_VARSAYILAN = { ucretsiz_haftalik_kredi: '50', ucretsiz_yenileme_gun: '14', maliyet_ses: '20', maliyet_video720: '20', maliyet_video1080: '30', maliyet_efekt: '2', maliyet_metin: '5',
    kredi_p1_ad: 'Başlangıç', kredi_p1_fiyat: '240', kredi_p1_kredi: '240', kredi_p1_rozet: '',
    kredi_p2_ad: 'Popüler', kredi_p2_fiyat: '720', kredi_p2_kredi: '1000', kredi_p2_rozet: 'En çok tercih edilen',
    kredi_p3_ad: 'Pro', kredi_p3_fiyat: '2400', kredi_p3_kredi: '4000', kredi_p3_rozet: '' };
  Object.assign(VARSAYILAN_AYAR, KREDI_VARSAYILAN);
  function krediMaliyet(a) { return { ses: +a.maliyet_ses || 20, video720: +a.maliyet_video720 || 20, video1080: +a.maliyet_video1080 || 30, efekt: +a.maliyet_efekt || 2, metin: +a.maliyet_metin || 5 }; }
  /* Hediye kredi her N günde bir yenilenir (N panelden ayarlanır, varsayılan 14). Vitrinde "ayda" olarak gösterilir. */
  function yenilemeGun(a) { var n = Math.round(+a.ucretsiz_yenileme_gun || 14); return n < 1 ? 1 : n; }
  function aylikHediye(a) { return Math.round((+a.ucretsiz_haftalik_kredi || 0) * 28 / yenilemeGun(a)); }
  function haftaBasi() { var d = new Date(); var g = (d.getDay() + 6) % 7; var m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - g); return tarihYaz(m); }
  function tlYaz(n) { return Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 0 }) + ' TL'; }
  function krediPaketleri(a) {
    var m = krediMaliyet(a), L = [];
    for (var n = 1; n <= 3; n++) {
      var f = +a['kredi_p' + n + '_fiyat'] || 0, kr = +a['kredi_p' + n + '_kredi'] || 0; if (!f || !kr) continue;
      var video = Math.floor(kr / m.video1080), ses = Math.floor(kr / m.ses), metin = Math.floor(kr / (m.metin || 5)), tlVid = m.video1080 * f / kr;
      L.push({ k: 'kredi' + n, ad: a['kredi_p' + n + '_ad'] || ('Paket ' + n), fy: tlYaz(f), fiyat: f, kredi: kr, rozet: a['kredi_p' + n + '_rozet'] || '', video: video, ses: ses, metin: metin, tlVideo: tlVid,
        md: ['≈ ' + video + ' tane 1080p video', '≈ ' + ses + ' ses / spot indirme', '≈ ' + metin + ' yapay zeka metin yazdırma', '1080p video ≈ ' + tlYaz(tlVid), 'Kredin bitmedikçe hakkın silinmez'] });
    }
    return L;
  }
  /* Kredi harcama kuralı (sunucudaki SQL ile aynı): 720p video ve ses/spot hediye krediden de düşer, 720p videoda yazı çıkmaz.
     1080p: satın alınan kredi yetiyorsa o düşer ve yazı çıkmaz; yetmiyorsa kredi düşmeden, sınırsız, köşede "Spot Stüdyo" yazısıyla iner. */
  function krediHesap(bak, ucr, tur, m, admin) {
    var c = m[tur === 'video720' ? 'video720' : tur === 'video1080' ? 'video1080' : tur === 'efekt' ? 'efekt' : tur === 'metin' ? 'metin' : 'ses'] || (tur === 'metin' ? 5 : 0);
    if (admin) return { ok: true, maliyet: 0, f: 0, p: 0, filigran: false };
    if (tur === 'video1080') {
      if (bak >= c) return { ok: true, maliyet: c, f: 0, p: c, filigran: false };
      return { ok: true, maliyet: 0, f: 0, p: 0, filigran: true };
    }
    var f = Math.min(ucr, c), p = c - f;
    if (p > bak) return { ok: false, gerekli: c, neden: 'yetersiz' };
    return { ok: true, maliyet: c, f: f, p: p, filigran: false };
  }
  var PLAN_AD = { ucretsiz: 'Ücretsiz', baslangic: 'Başlangıç', standart: 'Standart', sinirsiz: 'Premium', pro_aylik: 'Pro Aylık', pro_yillik: 'Pro Yıllık' };
  var YILLIK = { baslangic: 1, standart: 1, sinirsiz: 1, pro_yillik: 1 };
  var ADLAR = Object.assign({}, PLAN_AD);
  function adlariYukle(o) { ADLAR.ucretsiz = o.paket_ucretsiz_ad || PLAN_AD.ucretsiz; ADLAR.pro_aylik = o.paket_aylik_ad || PLAN_AD.pro_aylik; ADLAR.pro_yillik = o.paket_yillik_ad || PLAN_AD.pro_yillik; ADLAR.baslangic = o.paket_baslangic_ad || PLAN_AD.baslangic; ADLAR.standart = o.paket_standart_ad || PLAN_AD.standart; ADLAR.sinirsiz = o.paket_sinirsiz_ad || PLAN_AD.sinirsiz; ADLAR.kredi1 = (o.kredi_p1_ad || 'Başlangıç') + ' paketi'; ADLAR.kredi2 = (o.kredi_p2_ad || 'Popüler') + ' paketi'; ADLAR.kredi3 = (o.kredi_p3_ad || 'Pro') + ' paketi'; return o; }
  function planAdi(p) { return ADLAR[p === 'premium' ? 'pro_aylik' : (p || 'ucretsiz')] || ADLAR.ucretsiz; }
  function planKey(p) { return p === 'premium' ? 'pro_aylik' : (p || 'ucretsiz'); }
  function etkinPlan(p, bitis) { p = planKey(p); if (p !== 'ucretsiz' && bitis && new Date(bitis + 'T23:59:59') < new Date()) return 'ucretsiz'; return p; }
  function limitOf(p, a) { p = planKey(p); var m = { baslangic: a.baslangic_limit, standart: a.standart_limit, sinirsiz: a.sinirsiz_limit, pro_yillik: a.pro_yillik_limit, pro_aylik: a.pro_aylik_limit }; return +(p in m ? m[p] : a.ucretsiz_indirme_limiti); }
  function fiyatOf(p, a) { if (/^kredi[1-3]$/.test(p)) return +a['kredi_p' + p.slice(5) + '_fiyat'] || 0; var m = { baslangic: a.baslangic_fiyat, standart: a.standart_fiyat, sinirsiz: a.sinirsiz_fiyat, pro_yillik: a.pro_yillik_fiyat, pro_aylik: a.pro_aylik_fiyat }; return +(m[p] || 0); }
  /* Satışa açık paketler: yalnız kredi. Ücretsiz kart + 3 kredi paketi. */
  function planListesi(a) {
    function md(m, v) { var L = (m || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); return L.length ? L : v; }
    var h = +a.ucretsiz_haftalik_kredi || 0;
    var L = [{ k: 'ucretsiz', ad: a.paket_ucretsiz_ad || 'Ücretsiz', fy: '0 TL', fiyat: 0, kredi: 0, md: md(a.paket_ucretsiz_md, ['Ayda ' + aylikHediye(a) + ' kredi hediye', '720p video ve ses / spot indirme', 'Yapay zeka ile spot metni yazdırma', '1080p video sınırsız, köşede küçük “Spot Stüdyo” yazısıyla', 'Ses ve video programlarının hepsi']) }];
    return L.concat(krediPaketleri(a));
  }
  function tarihYaz(d) { var z = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
  function bitisHesapla(paket, mevcut) {
    var baz = new Date(); if (mevcut) { var m = new Date(mevcut + 'T00:00:00'); if (m > baz) baz = m; }
    var d = new Date(baz.getFullYear(), baz.getMonth(), baz.getDate()); if (YILLIK[paket]) d.setFullYear(d.getFullYear() + 1); else d.setMonth(d.getMonth() + 1); return tarihYaz(d);
  }
  /* Yöneticiye e-posta (yalnız canlı sitede) */
  function bildir(konu, alanlar) {
    if (!canli) return; try { fetch('https://formsubmit.co/ajax/sesefektimedya@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(Object.assign({ _subject: konu, _template: 'table' }, alanlar)) }).catch(function () {}); } catch (e) {}
  }

  /* ---------- DENEME MODU ---------- */
  var LS = {
    oku: function (k, v) { try { var s = localStorage.getItem('spot_' + k); return s ? JSON.parse(s) : v; } catch (e) { return v; } },
    yaz: function (k, v) { try { localStorage.setItem('spot_' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var bellek = { sesler: [], muzikler: [] }; // yüklenen dosyalar yalnız oturum boyunca
  function uid() { return 'd' + Math.random().toString(36).slice(2, 10); }
  function ayBasi() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1).getTime(); }

  var demo = {
    oturum: async function () {
      var id = LS.oku('aktif', null); if (!id) return null;
      var u = LS.oku('uyeler', []).find(function (x) { return x.id === id; });
      return u ? { id: u.id, email: u.email, ad: u.ad, telefon: u.telefon || '', role: u.role, plan: planKey(u.plan), plan_bitis: u.plan_bitis } : null;
    },
    kayit: async function (email, sifre, ad, telefon) {
      var l = LS.oku('uyeler', []);
      if (l.some(function (x) { return x.email === email; })) throw new Error('Bu e-posta ile zaten kayıt var.');
      var u = { id: uid(), email: email, ad: ad || email.split('@')[0], telefon: telefon || '', role: l.length ? 'uye' : 'admin', plan: 'ucretsiz', plan_bitis: null, odendi: false, odeme_tarihi: null, sifre: sifre, created_at: new Date().toISOString() };
      l.push(u); LS.yaz('uyeler', l); LS.yaz('aktif', u.id); return demo.oturum();
    },
    giris: async function (email, sifre) {
      var u = LS.oku('uyeler', []).find(function (x) { return x.email === email && x.sifre === sifre; });
      if (!u) throw new Error('E-posta veya şifre hatalı.'); LS.yaz('aktif', u.id); return demo.oturum();
    },
    cikis: async function () { LS.yaz('aktif', null); },
    ayarlar: async function () { return adlariYukle(Object.assign({}, VARSAYILAN_AYAR, LS.oku('ayarlar', {}))); },
    ayarKaydet: async function (a, d) { var s = LS.oku('ayarlar', {}); s[a] = String(d); LS.yaz('ayarlar', s); },
    indirmeler: async function (uid_) { return LS.oku('indirmeler', []).filter(function (x) { return x.user_id === uid_; }).reverse(); },
    indirmeYonetim: async function () { var u = LS.oku('uyeler', []); return LS.oku('indirmeler', []).slice().reverse().map(function (x) { var m = u.filter(function (a) { return a.id === x.user_id; })[0] || {}; return { created_at: x.created_at, proje_adi: x.proje_adi, tur: x.tur, ad: m.ad || '', email: m.email || '' }; }); },
    indirmeHakki: async function (proje, tur) {
      var o = await demo.oturum(); if (!o) throw new Error('Giriş yapmalısınız.');
      var a = await demo.ayarlar(), lim = limitOf(etkinPlan(o.plan, o.plan_bitis), a);
      var l = LS.oku('indirmeler', []), buAy = l.filter(function (x) { return x.user_id === o.id && x.t >= ayBasi(); }).length;
      if (lim > 0 && buAy >= lim) return { ok: false, kullanilan: buAy, limit: lim };
      l.push({ id: uid(), user_id: o.id, proje_adi: proje, tur: tur, t: Date.now(), created_at: new Date().toISOString() }); LS.yaz('indirmeler', l);
      return { ok: true, kullanilan: buAy + 1, limit: lim };
    },
    hakDurumu: async function () {
      var o = await demo.oturum(); if (!o) return { kullanilan: 0, limit: 0 };
      var a = await demo.ayarlar(), lim = limitOf(etkinPlan(o.plan, o.plan_bitis), a);
      var buAy = LS.oku('indirmeler', []).filter(function (x) { return x.user_id === o.id && x.t >= ayBasi(); }).length;
      return { kullanilan: buAy, limit: lim };
    },
    krediDurumu: async function () {
      var o = await demo.oturum(); if (!o) return { giris: false, admin: false, bakiye: 0, ucretsiz: 0, toplam: 0, haftalik: 0, maliyet: krediMaliyet(VARSAYILAN_AYAR) };
      var a = await demo.ayarlar(), us = LS.oku('uyeler', []), u = us.find(function (x) { return x.id === o.id; }), gun = yenilemeGun(a), bugun = tarihYaz(new Date());
      var fark = u.ucretsiz_hafta ? Math.round((new Date(bugun + 'T00:00:00') - new Date(u.ucretsiz_hafta + 'T00:00:00')) / 86400000) : 999;
      if (fark >= gun) { u.ucretsiz_hafta = bugun; u.ucretsiz_kredi = +a.ucretsiz_haftalik_kredi || 0; fark = 0; LS.yaz('uyeler', us); }
      return { giris: true, admin: o.role === 'admin', bakiye: u.kredi || 0, ucretsiz: u.ucretsiz_kredi || 0, toplam: (u.kredi || 0) + (u.ucretsiz_kredi || 0), haftalik: +a.ucretsiz_haftalik_kredi || 0, sonraki_gun: Math.max(0, gun - fark), yenileme_gun: gun, maliyet: krediMaliyet(a) };
    },
    krediHarca: async function (tur, ad) {
      var d = await demo.krediDurumu(); if (!d.giris) throw new Error('Giriş yapmalısınız.');
      var k = krediHesap(d.bakiye, d.ucretsiz, tur, d.maliyet, d.admin); if (!k.ok) return { ok: false, gerekli: k.gerekli, neden: k.neden, bakiye: d.bakiye, ucretsiz: d.ucretsiz, toplam: d.toplam };
      var us = LS.oku('uyeler', []), u = us.find(function (x) { return x.id === LS.oku('aktif', null); });
      u.kredi = (u.kredi || 0) - k.p; u.ucretsiz_kredi = (u.ucretsiz_kredi || 0) - k.f; LS.yaz('uyeler', us);
      var is = LS.oku('kredi_islem', []), id = uid(); is.push({ id: id, user_id: u.id, f: k.f, p: k.p, t: Date.now(), iade: false }); LS.yaz('kredi_islem', is);
      var l = LS.oku('indirmeler', []); l.push({ id: uid(), user_id: u.id, proje_adi: ad || '', tur: tur.indexOf('video') === 0 ? 'video' : 'mp3', t: Date.now(), created_at: new Date().toISOString() }); LS.yaz('indirmeler', l);
      return { ok: true, islem: id, filigran: k.filigran, harcanan: k.maliyet, bakiye: u.kredi, ucretsiz: u.ucretsiz_kredi, toplam: u.kredi + u.ucretsiz_kredi };
    },
    krediIade: async function (islem) {
      var is = LS.oku('kredi_islem', []), x = is.find(function (z) { return z.id === islem && !z.iade; }); if (!x) return { ok: false };
      var us = LS.oku('uyeler', []), u = us.find(function (z) { return z.id === x.user_id; }); if (u) { u.kredi = (u.kredi || 0) + x.p; u.ucretsiz_kredi = (u.ucretsiz_kredi || 0) + x.f; LS.yaz('uyeler', us); }
      x.iade = true; LS.yaz('kredi_islem', is); return { ok: true };
    },
    uyeKrediler: async function (ids) { var m = {}; LS.oku('uyeler', []).forEach(function (u) { if (ids.indexOf(u.id) >= 0) m[u.id] = { kredi: u.kredi || 0, ucretsiz_kredi: u.ucretsiz_kredi || 0 }; }); return m; },
    krediEkle: async function (uyeId, miktar) { var us = LS.oku('uyeler', []), u = us.find(function (z) { return z.id === uyeId; }); if (u) { u.kredi = (u.kredi || 0) + (+miktar || 0); LS.yaz('uyeler', us); } },
    basvuruYap: async function (paket, fatura, yeniId) {
      var o = await demo.oturum(); if (!o) throw new Error('Giriş yapmalısınız.'); var a = await demo.ayarlar(), l = LS.oku('basvurular', []);
      if (l.some(function (x) { return x.user_id === o.id && x.durum === 'beklemede'; })) throw new Error('Bekleyen bir başvurunuz zaten var.');
      var k = { id: yeniId || uid(), user_id: o.id, ad: o.ad, eposta: o.email, telefon: o.telefon || '', paket: paket, fiyat_tl: fiyatOf(paket, a), fatura: fatura || null, fatura_kesildi: false, fatura_no: '', durum: 'beklemede', created_at: new Date().toISOString(), islem_tarihi: null };
      l.push(k); LS.yaz('basvurular', l); return k;
    },
    basvurularim: async function () { var o = await demo.oturum(); return LS.oku('basvurular', []).filter(function (x) { return o && x.user_id === o.id; }).reverse(); },
    basvuruTum: async function () { return LS.oku('basvurular', []).slice().reverse(); },
    faturaGuncelle: async function (id, d) { var l = LS.oku('basvurular', []), b = l.find(function (x) { return x.id === id; }); if (b) Object.assign(b, d); LS.yaz('basvurular', l); },
    basvuruKarar: async function (id, onay) {
      var l = LS.oku('basvurular', []), b = l.find(function (x) { return x.id === id && x.durum === 'beklemede'; }); if (!b) throw new Error('Başvuru bulunamadı ya da işlenmiş.');
      if (onay && /^kredi[1-3]$/.test(b.paket)) { var us0 = LS.oku('uyeler', []), u0 = us0.find(function (x) { return x.id === b.user_id; }), a0 = await demo.ayarlar(); if (u0) { u0.kredi = (u0.kredi || 0) + (+a0['kredi_p' + b.paket.slice(5) + '_kredi'] || 0); LS.yaz('uyeler', us0); } }
      else if (onay) { var us = LS.oku('uyeler', []), u = us.find(function (x) { return x.id === b.user_id; }); if (u) { u.plan_bitis = bitisHesapla(b.paket, planKey(u.plan) !== 'ucretsiz' ? u.plan_bitis : null); u.plan = b.paket; u.odendi = true; u.odeme_tarihi = tarihYaz(new Date()); LS.yaz('uyeler', us); } }
      b.durum = onay ? 'onaylandi' : 'reddedildi'; b.islem_tarihi = new Date().toISOString(); LS.yaz('basvurular', l);
    },
    geriBildirim: async function (g) { var o = await demo.oturum(), l = LS.oku('geribildirimler', []); var k = Object.assign({ id: uid(), user_id: o && o.id, eposta: o && o.email, created_at: new Date().toISOString() }, g); l.push(k); LS.yaz('geribildirimler', l); return k; },
    geriBildirimTum: async function () { return LS.oku('geribildirimler', []).reverse(); },
    talepGonder: async function (t) { var o = await demo.oturum(), l = LS.oku('talepler', []); var k = Object.assign({ id: uid(), user_id: o && o.id, durum: 'yeni', created_at: new Date().toISOString() }, t); l.push(k); LS.yaz('talepler', l); bildir('Produksiyon talebi: ' + (t.konu || ''), { Ad: t.ad || '', Telefon: t.telefon || '', Eposta: t.eposta || '', Firma: t.firma || '', Konu: t.konu || '', Not: t.notu || '' }); return k; },
    talepTum: async function () { return LS.oku('talepler', []).reverse(); },
    talepGuncelle: async function (id, d) { var l = LS.oku('talepler', []); var k = l.find(function (x) { return x.id === id; }); if (k) Object.assign(k, d); LS.yaz('talepler', l); },
    yzSor: async function (mesajlar, tur) {
      var son = (mesajlar[mesajlar.length - 1] || {}).content || '', n = '(Örnek metin: yapay zeka bağlanınca burada sizin konunuza göre yazılır.)\n\n';
      if (tur === 'jingle') return n + 'Nakarat:\nSes Efekti, Ses Efekti,\nSesin gücü sende, yayında hemen şimdi!\n\nKıta:\nSpotun hazır, radyon açık,\nHer evde bir melodi, her kalpte bir ses.';
      if (tur === 'santral') return n + 'Merhaba, firmamızı aradığınız için teşekkür ederiz. Yetkili arkadaşlarımız şu anda diğer görüşmelerde. Lütfen hatta kalın, en kısa sürede size dönüş yapacağız.';
      return n + 'Fırsatı kaçırmayın! Seçili ürünlerde yüzde yirmiye varan indirim, sadece bu hafta sonu. Detaylar için mağazamızı ziyaret edin ya da bizi arayın. Sesinizi duyuran marka: Ses Efekti.';
    },
    jingleUret: async function () { throw new Error('Otomatik jingle bu denemede kapalı.'); },
    odemeBaslat: async function () { throw new Error('Kartla ödeme deneme modunda kapalı.'); },
    liste: async function (t) { return bellek[t].filter(function (x) { return x.aktif !== false; }); },
    hepsi: async function (t) { return bellek[t].slice(); },
    ekle: async function (t, meta, dosya) { var k = Object.assign({ id: uid(), aktif: true, url: URL.createObjectURL(dosya) }, meta); bellek[t].push(k); return k; },
    guncelle: async function (t, id, d) { var k = bellek[t].find(function (x) { return x.id === id; }); if (k) Object.assign(k, d); },
    sil: async function (t, id) { bellek[t] = bellek[t].filter(function (x) { return x.id !== id; }); },
    url: async function (k) { return k.url; },
    uyeler: async function (o) {
      var l = LS.oku('uyeler', []), ind = LS.oku('indirmeler', []), q = (o.ara || '').toLowerCase();
      var r = l.filter(function (u) { return (!q || u.email.toLowerCase().indexOf(q) > -1 || (u.ad || '').toLowerCase().indexOf(q) > -1 || (u.telefon || '').indexOf(q) > -1) && (!o.plan || u.plan === o.plan); });
      var top = r.length, bas = (o.sayfa || 0) * o.adet;
      return { toplam: top, satirlar: r.slice(bas, bas + o.adet).map(function (u) { return { id: u.id, email: u.email, ad: u.ad, telefon: u.telefon || '', role: u.role, plan: planKey(u.plan), plan_bitis: u.plan_bitis, odendi: !!u.odendi, odeme_tarihi: u.odeme_tarihi || null, created_at: u.created_at, bu_ay_indirme: ind.filter(function (x) { return x.user_id === u.id && x.t >= ayBasi(); }).length, toplam_indirme: ind.filter(function (x) { return x.user_id === u.id; }).length, fatura_tur: (function () { var b = LS.oku('basvurular', []).filter(function (x) { return x.user_id === u.id && x.fatura; }).pop(); return b ? b.fatura.tur : null; })() }; }) };
    },
    uyeGuncelle: async function (id, d) { var l = LS.oku('uyeler', []); var u = l.find(function (x) { return x.id === id; }); if (u) Object.assign(u, d); LS.yaz('uyeler', l); },
    ozet: async function () {
      var l = LS.oku('uyeler', []), ind = LS.oku('indirmeler', []);
      return { uye: l.length, premium: l.filter(function (u) { return planKey(u.plan) !== 'ucretsiz'; }).length, bekleyen: LS.oku('basvurular', []).filter(function (x) { return x.durum === 'beklemede'; }).length, bu_ay: ind.filter(function (x) { return x.t >= ayBasi(); }).length, ses: bellek.sesler.length, muzik: bellek.muzikler.length };
    }
  };

  /* ---------- SUPABASE ---------- */
  function hata(r) { if (r.error) throw new Error(r.error.message); return r.data; }
  var canliApi = canli ? {
    oturum: async function () {
      var s = (await sb.auth.getSession()).data.session; if (!s) return null;
      var r = await sb.from('profiles').select('*').eq('id', s.user.id).maybeSingle();
      var p = r.data || {}; return { id: s.user.id, email: s.user.email, ad: p.ad, telefon: p.telefon || '', role: p.role || 'uye', plan: planKey(p.plan), plan_bitis: p.plan_bitis };
    },
    kayit: async function (email, sifre, ad, telefon) {
      var r = await sb.auth.signUp({ email: email, password: sifre, options: { data: { ad: ad, telefon: telefon || '' } } }); if (r.error) throw new Error(r.error.message);
      bildir('Yeni üye: ' + (ad || email), { Ad: ad || '', Eposta: email, Telefon: telefon || '(yazmadı)' });
      if (!r.data.session) throw new Error('Kayıt alındı. E-postanıza gelen onay bağlantısına tıklayıp tekrar giriş yapın.');
      return canliApi.oturum();
    },
    giris: async function (email, sifre) { var r = await sb.auth.signInWithPassword({ email: email, password: sifre }); if (r.error) throw new Error('E-posta veya şifre hatalı.'); return canliApi.oturum(); },
    cikis: async function () { await sb.auth.signOut(); },
    ayarlar: async function () { var d = hata(await sb.from('ayarlar').select('*')), o = Object.assign({}, VARSAYILAN_AYAR); d.forEach(function (x) { o[x.anahtar] = x.deger; }); return adlariYukle(o); },
    ayarKaydet: async function (a, d) { hata(await sb.from('ayarlar').upsert({ anahtar: a, deger: String(d) })); },
    indirmeler: async function () { return hata(await sb.from('indirmeler').select('*').order('created_at', { ascending: false }).limit(200)); },
    indirmeYonetim: async function (n) { return hata(await sb.rpc('yonetim_indirmeler', { p_adet: n || 300 })) || []; },
    indirmeHakki: async function (proje, tur) { var r = hata(await sb.rpc('indirme_hakki_al', { p_proje: proje, p_tur: tur })); return r; },
    hakDurumu: async function () { return hata(await sb.rpc('indirme_durumu')); },
    krediDurumu: async function () { var r = hata(await sb.rpc('kredi_durumu')) || {}; if (!r.maliyet) { try { r.maliyet = krediMaliyet(await canliApi.ayarlar()); } catch (e) { r.maliyet = krediMaliyet(VARSAYILAN_AYAR); } } r.toplam = (r.bakiye || 0) + (r.ucretsiz || 0); return r; },
    krediHarca: async function (tur, ad) { var r = hata(await sb.rpc('kredi_harca', { p_tur: tur, p_ad: ad || '' })) || {}; r.toplam = (r.bakiye || 0) + (r.ucretsiz || 0); return r; },
    krediIade: async function (islem) { try { return hata(await sb.rpc('kredi_iade', { p_islem: islem })); } catch (e) { return { ok: false }; } },
    uyeKrediler: async function (ids) { var r = hata(await sb.from('profiles').select('id,kredi,ucretsiz_kredi').in('id', ids)), m = {}; (r || []).forEach(function (x) { m[x.id] = x; }); return m; },
    krediEkle: async function (uyeId, miktar, not) { hata(await sb.rpc('kredi_ekle_yonetici', { p_user: uyeId, p_miktar: +miktar, p_not: not || '' })); },
    basvuruYap: async function (paket, fatura, yeniId) {
      var o = await canliApi.oturum(); if (!o) throw new Error('Giriş yapmalısınız.'); var a = await canliApi.ayarlar();
      var fy = fiyatOf(paket, a);
      var r = await sb.from('paket_basvurulari').insert({ id: (yeniId && /^[0-9a-f-]{36}$/i.test(yeniId)) ? yeniId : undefined, user_id: o.id, ad: o.ad, eposta: o.email, telefon: o.telefon || null, paket: paket, fiyat_tl: fy, fatura: fatura || null }).select().single();
      if (r.error) { if (/duplicate|unique/i.test(r.error.message)) throw new Error('Bekleyen bir başvurunuz zaten var.'); throw new Error(r.error.message); }
      bildir('Paket başvurusu: ' + planAdi(paket), { Ad: o.ad || '', Eposta: o.email, Telefon: o.telefon || '(yok)', Paket: planAdi(paket), Fiyat: fy + ' TL', Fatura: fatura ? (fatura.tur === 'ticari' ? fatura.unvan + ' / VKN ' + fatura.vkn : fatura.ad + ' / TC ' + fatura.tc) : '' });
      return r.data;
    },
    basvurularim: async function () { var o = await canliApi.oturum(); return hata(await sb.from('paket_basvurulari').select('*').eq('user_id', o.id).order('created_at', { ascending: false })); },
    basvuruTum: async function () { return hata(await sb.from('paket_basvurulari').select('*').order('created_at', { ascending: false })); },
    faturaGuncelle: async function (id, d) { hata(await sb.from('paket_basvurulari').update(d).eq('id', id)); },
    basvuruKarar: async function (id, onay) { hata(await sb.rpc('basvuru_karar', { p_id: id, p_onay: onay })); },
    geriBildirim: async function (g) { var o = await canliApi.oturum(); return hata(await sb.from('geri_bildirimler').insert(Object.assign({ user_id: o ? o.id : null, eposta: o ? o.email : null }, g)).select().single()); },
    geriBildirimTum: async function () { return hata(await sb.from('geri_bildirimler').select('*').order('created_at', { ascending: false })); },
    talepGonder: async function (t) {
      var o = await canliApi.oturum();
      var r = await sb.from('produksiyon_talepleri').insert(Object.assign({ user_id: o ? o.id : null }, t)); if (r.error) throw new Error('Talebiniz gönderilemedi. Lütfen biraz sonra tekrar deneyin.');
      bildir('Produksiyon talebi: ' + (t.konu || ''), { Ad: t.ad || '', Telefon: t.telefon || '', Eposta: t.eposta || '', Firma: t.firma || '', Konu: t.konu || '', Not: t.notu || '' });
      return true;
    },
    talepTum: async function () { return hata(await sb.from('produksiyon_talepleri').select('*').order('created_at', { ascending: false })); },
    talepGuncelle: async function (id, d) { hata(await sb.from('produksiyon_talepleri').update(d).eq('id', id)); },
    yzSor: async function (mesajlar, tur) {
      var r = await Promise.race([sb.functions.invoke('swift-service', { body: { mesajlar: mesajlar, tur: tur } }), new Promise(function (_, no) { setTimeout(function () { no(new Error('Yapay zeka çok geç yanıt verdi. Lütfen tekrar deneyin.')); }, 60000); })]);
      if (r.error) throw new Error('Yapay zeka bağlantısı henüz kurulmadı ya da yanıt vermedi.');
      if (r.data && r.data.hata) throw new Error(r.data.hata); return (r.data && r.data.yanit) || 'Yanıt alınamadı.';
    },
    odemeBaslat: async function (basvuruId) {
      var r = await sb.functions.invoke('clever-task', { body: { basvuru_id: basvuruId } });
      if (r.error) throw new Error('Kartla ödeme şu an başlatılamadı. Havale ile ödeyebilirsiniz.');
      if (r.data && r.data.hata) throw new Error(r.data.hata);
      if (!r.data || !r.data.url) throw new Error('Kartla ödeme şu an başlatılamadı.');
      return r.data.url;
    },
    jingleUret: async function (soz) {
      var r = await sb.functions.invoke('swift-service', { body: { islem: 'jingle', soz: soz } });
      if (r.error) throw new Error('Jingle şu an üretilemedi.');
      if (r.data && r.data.hata) throw new Error(r.data.hata);
      if (!r.data || !r.data.ses) throw new Error('Jingle şu an üretilemedi.');
      return 'data:' + (r.data.mime || 'audio/mpeg') + ';base64,' + r.data.ses;
    },
    liste: async function (t) { return hata(await sb.from(t).select('*').eq('aktif', true).order('ad')); },
    hepsi: async function (t) { return hata(await sb.from(t).select('*').order('created_at', { ascending: false })); },
    ekle: async function (t, meta, dosya) {
      var yol = Date.now() + '_' + dosya.name.replace(/[^\w.\-]+/g, '_');
      var u = await sb.storage.from(t).upload(yol, dosya, { contentType: dosya.type }); if (u.error) throw new Error(u.error.message);
      var row = Object.assign({}, meta, { dosya_yolu: yol }); delete row.url;
      return hata(await sb.from(t).insert(row).select().single());
    },
    guncelle: async function (t, id, d) { hata(await sb.from(t).update(d).eq('id', id)); },
    sil: async function (t, id) {
      var r = hata(await sb.from(t).select('dosya_yolu').eq('id', id).maybeSingle());
      if (r && r.dosya_yolu) await sb.storage.from(t).remove([r.dosya_yolu]);
      hata(await sb.from(t).delete().eq('id', id));
    },
    url: async function (k, t) {
      var yol = k.dosya_yolu, r = await sb.storage.from(t).createSignedUrl(yol, 3600);
      if (!r.error && r.data && r.data.signedUrl) return r.data.signedUrl;
      /* 1. yol olmadı: dosyayı doğrudan indirip çal (imzalı bağlantı sorunlarını aşar) */
      var d = await sb.storage.from(t).download(yol);
      if (!d.error && d.data) return URL.createObjectURL(d.data);
      var m1 = (r.error && r.error.message) || '', m2 = (d.error && d.error.message) || '';
      throw new Error('[' + t + '/' + yol + '] ' + (m2 || m1 || 'bilinmeyen hata'));
    },
    uyeler: async function (o) {
      var r = hata(await sb.rpc('uye_listesi', { p_ara: o.ara || '', p_plan: o.plan || '', p_sayfa: o.sayfa || 0, p_adet: o.adet }));
      return r;
    },
    uyeGuncelle: async function (id, d) { hata(await sb.from('profiles').update(d).eq('id', id)); },
    ozet: async function () { return hata(await sb.rpc('yonetim_ozet')); }
  } : null;

  var api = canli ? canliApi : demo;
  window.Veri = Object.assign({ canli: canli, aylikHediye: aylikHediye, tlYaz: tlYaz, krediMaliyet: krediMaliyet, krediHesap: krediHesap, krediPaketleri: krediPaketleri, marka: C.marka || 'Spot Stüdyo', planAd: planAdi, planListesi: planListesi, planFiyat: fiyatOf, planYillik: function (k) { return !!YILLIK[k]; }, basvuruKod: function (b) { return 'SE-' + String(b && b.id || '').replace(/[^a-z0-9]/gi, '').slice(-6).toUpperCase(); }, isPro: function (p) { return planKey(p) !== 'ucretsiz'; }, bildir: bildir }, api);
  var url0 = api.url;
  window.Veri.url = function (k, t) { return url0(k, t); };
})();
