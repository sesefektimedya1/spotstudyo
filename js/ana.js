/* Ses Efekti ana ekran: ne yapmak istiyorsun? */
(async function () {
  'use strict';
  var o = await korumali('ana'); if (!o) return;
  setTimeout(function () { requestAnimationFrame(function () { document.documentElement.classList.add('hazir'); }); }, 250);
  var IK = {
    bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    cut: '<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5L20 18M8 15.5L20 6"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>'
  };
  var K = [
    { id: 'hizli', grup: 'Ses', ad: 'Hızlı spot', ik: 'bolt', renk: '#e03a2c', ozet: 'Sesini kaydet ya da yükle, müziği seç. Tek tuşla radyoya hazır çıkar.', et: ['Kaydet', 'Müzik seç', 'Radyoya hazır'], git: 'studyo#oto', talep: 'Radyo spotu',
      ozBaslik: 'Hızlı spot', ozAlt: 'Radyo spotu, televizyon spotu ve santral anonsu hazırlamak isteyenler için.',
      oz: ['Sesini mikrofonla kaydet ya da dosya olarak yükle', 'Gürültüyü temizler, sesi dengeler', 'Müziği kütüphaneden seç ya da kendi müziğini yükle, sesin altına kendiliğinden oturur', 'Radyo, televizyon ya da santral için doğru ses seviyesinde çıkarır', 'Beğenmezsen “Başka bir tarz dene” ile yeni bir karışım üretir'] },
    { id: 'manuel', grup: 'Ses', ad: 'Manuel stüdyo', ik: 'sliders', renk: '#7a1d57', ozet: 'Kırp, gürültüyü temizle, efekt ve ses ayarlarını kendin yap.', et: ['Kırp', 'Gürültü temizle', 'Efektler'], git: 'studyo#manuel', talep: 'Radyo spotu',
      ozBaslik: 'Manuel stüdyo', ozAlt: 'Sesin üzerinde adım adım kendin çalışmak isteyenler için.',
      oz: ['Dalga formu üzerinde kayıt, kırpma ve birleştirme', 'Gürültü azaltma, ton ayarı, kompresör ve çok sayıda ses efekti', 'Müzik karışımı ve ses seviyesi ayarı', 'Türkçe menüler', 'MP3, WAV ya da santral dosyası olarak dışa aktarma'] },
    { id: 'otomatik', grup: 'Video', ad: 'Otomatik kurgu', ik: 'bolt', renk: '#f26b1d', ozet: 'Videolarını yükle, efekt ve müzikle hazır kurgulansın.', et: ['Yükle', 'Müzik', 'Hazır şablonlar'], git: 'video#otomatik', talep: 'Tanıtım videosu',
      ozBaslik: 'Otomatik kurgu', ozAlt: 'Telefonunda ya da bilgisayarında video hazırlamak isteyenler için. Videolar cihazından çıkmaz.',
      oz: ['Telefonundan videolarını seç, gerisini Kolay kurgu yapsın', 'Müzik ve başlık ekler, süreyi ayarlar', 'Dikey (Reels, Shorts), yatay ve kare boyutlar', 'MP4 olarak indirilir'] },
    { id: 'jenerik', grup: 'Video', ad: 'Otomatik jenerik', ik: 'bolt', renk: '#c9301c', ozet: 'Videolarından hızlı kesmeli, efektli açılış jeneriği hazırla.', et: ['Işık parlaması', 'Duman', 'Kıvılcım'], git: 'video#jenerik', talep: 'Jenerik videosu',
      ozBaslik: 'Otomatik jenerik', ozAlt: 'Videolarından ya da fotoğraflarından hızlı, efektli bir açılış jeneriği isteyenler için.',
      oz: ['Videolarını seç, jenerik kendiliğinden kurulur', 'Işık parlaması, duman geçişi, kıvılcım ve savrulma efektleri', 'Her seferinde farklı bir jenerik çıkar, beğenmezsen yeniden yaptır', 'Hazır jeneriği ana kurguya atıp devam edebilir ya da indirebilirsin'] },
    { id: 'elle', grup: 'Video', ad: 'Elle kurgu', ik: 'cut', renk: '#5a2a0a', ozet: 'Efekt, geçiş, yazı ve renkle kendin kurgula.', et: ['Efekt', 'Geçiş', 'Yazı', 'Renk'], git: 'video#elle', talep: 'Tanıtım videosu',
      ozBaslik: 'Elle kurgu', ozAlt: 'Telefonunda ya da bilgisayarında video hazırlamak isteyenler için. Videolar cihazından çıkmaz.',
      oz: ['Videolarını zaman çizelgesinde kesip birleştir, yazı ekle', 'Efekt, geçiş ve renk ayarları', 'Logonu videoya ekle', 'Dikey, yatay ve kare boyutlar, MP4 indirme'] }
  ];
  var KM = Veri.krediMaliyet(await Veri.ayarlar().catch(function () { return {}; }));
  function fiyatMetin(k) { return k.grup === 'Video' ? '<b>Video</b><span class="gr"> · 720p ' + KM.video720 + ' · 1080p ' + KM.video1080 + ' kredi</span>' : '<b>Ses</b><span class="gr"> · indirme ' + KM.ses + ' kredi</span>'; }
  function kartHtml(k) {
    return '<div class="aKart" data-k="' + k.id + '" style="--ac:' + k.renk + '">' + kartGorsel(k.grup === 'Video' ? 'video' : 'ses') + '<div class="aUst"><div class="aIk" style="background:' + k.renk + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + IK[k.ik] + '</svg></div><div><h3>' + esc(k.ad) + (k.yakinda ? '<span class="aYak">Yakında</span>' : '') + '</h3></div></div>' +
      '<p>' + esc(k.ozet) + '</p><div class="aEt">' + k.et.map(function (e) { return '<span>' + esc(e) + '</span>'; }).join('') + '</div>' +
      '<div class="aAlt"><div class="aS1">' + fiyatMetin + '<button type="button" class="aOz" data-oz="' + k.id + '">Özellikler</button></div>' +
      '<div class="aS2">' + (k.grup === 'Video' ? '<a class="aTl" href="tasarla" style="text-decoration:none;display:inline-flex;align-items:center">Şablon tasarla</a>' : '') + '<button type="button" class="aTl" data-tl="' + k.id + '">Bizden talep et</button><a class="aAc" href="' + k.git + '">Aç ›</a></div></div></div>';
  }
  var grup = function (ad) { return '<section class="anaGrup"><h2>' + (ad === 'Ses' ? 'Ses ve Spot Yap' : ad === 'Video' ? 'Video Yap' : ad) + '</h2><div class="anaUc">' + K.filter(function (k) { return k.grup === ad; }).map(kartHtml).join('') + '</div></section>'; };
  $('#kartlar').innerHTML = grup('Ses') + grup('Video');
  $('#kartlar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-oz],[data-tl]'); if (!b) return;
    if (b.dataset.tl) { var k = K.filter(function (x) { return x.id === b.dataset.tl; })[0]; return talepAc(k.talep, 'ana-' + k.id); }
    var z = K.filter(function (x) { return x.id === b.dataset.oz; })[0], p = document.createElement('div'); p.className = 'mdlPerde';
    p.innerHTML = '<div class="mdl" role="dialog" aria-modal="true"><button type="button" class="mdlKapat" aria-label="Kapat">×</button><h3>' + esc(z.ozBaslik) + '</h3><p class="mdlAlt">' + esc(z.ozAlt) + '</p><ul class="ozListe">' + z.oz.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="mdlEylem"><button type="button" class="btn" data-t="1">Bizden talep et</button>' + (z.yakinda ? '' : '<a class="btn ana" href="' + z.git + '" style="text-decoration:none">Aç</a>') + '</div></div>';
    document.body.appendChild(p); document.body.classList.add('mdlAcik');
    function kapat() { p.remove(); document.body.classList.remove('mdlAcik'); }
    p.querySelector('.mdlKapat').onclick = kapat; p.addEventListener('mousedown', function (ev) { if (ev.target === p) kapat(); });
    p.querySelector('[data-t]').onclick = function () { kapat(); talepAc(z.talep, 'ana-' + z.id); };
  });
  /* Projelerim: bu tarayıcıda kayıtlı çalışmalar */
  var SR = 44100;
  var UKk = String((o && o.id) || 'yerel');
  var BOSKAPAK = '<svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9ecf3"/><stop offset="1" stop-color="#dfe3ec"/></linearGradient></defs><rect width="120" height="80" fill="url(#pg)"/><rect x="38" y="24" width="44" height="32" rx="6" fill="none" stroke="#c3c9d6" stroke-width="2"/><path d="M55 33v14l12-7z" fill="#c3c9d6"/></svg>';
  function sureMetin(sn) { sn = Math.round(sn); return Math.floor(sn / 60) + ':' + ('0' + (sn % 60)).slice(-2); }
  function dalga(c, L) {
    var w = c.width = 300, h = c.height = 104, g = c.getContext('2d'), n = 60, adim = Math.max(1, Math.floor(L.length / n)); g.fillStyle = 'rgba(255,255,255,.85)';
    for (var i = 0; i < n; i++) { var mx = 0; for (var j = i * adim; j < Math.min(L.length, (i + 1) * adim); j += 40) { var a = Math.abs(L[j]); if (a > mx) mx = a; } var bh = Math.max(3, Math.min(h * .7, mx * h * 1.1)); g.fillRect(8 + i * 4.8, (h - bh) / 2, 3, bh); }
  }
  function idbAl(ad, ver, depo, kur) {
    return new Promise(function (res) { try { var r = indexedDB.open(ad, ver); r.onupgradeneeded = function () { try { kur(r.result); } catch (e) {} }; r.onsuccess = function () { try { var q = r.result.transaction(depo, 'readonly').objectStore(depo).getAll(); q.onsuccess = function () { r.result.close(); res(q.result || []); }; q.onerror = function () { res([]); }; } catch (e) { res([]); } }; r.onerror = function () { res([]); }; } catch (e) { res([]); } });
  }
  var ses = await idbAl('spotstudyo', 1, 'calisma', function (d) { d.createObjectStore('calisma', { keyPath: 'ad' }); });
  var film = (await idbAl('spotfilm_db', 1, 'proje', function (d) { d.createObjectStore('proje', { keyPath: 'id' }); d.createObjectStore('dosya'); })).filter(function (r) { return r.uid === UKk; });
  var PL = [];
  ses.forEach(function (z) { PL.push({ t: z.t, k: 'ses', z: z }); });
  film.forEach(function (z) { PL.push({ t: z.t, k: 'film', z: z }); });
  PL.sort(function (a, b) { return b.t - a.t; });
  var h = '';
  PL.forEach(function (x, i) {
    var z = x.z, tarih = new Date(z.t).toLocaleDateString('tr-TR');
    if (x.k === 'ses') h += '<button type="button" class="proj" data-i="' + i + '"><div class="th"><canvas></canvas><em>' + sureMetin(z.L.length / SR) + '</em></div><div class="tx"><b>' + esc(z.ad) + '</b><small>Ses · ' + tarih + '</small></div></button>';
    else { var m0 = (z.media || []).filter(function (m) { return m.thumb; })[0]; h += '<button type="button" class="proj" data-i="' + i + '"><div class="th" style="background:#14161c">' + (m0 ? '<img src="' + m0.thumb + '" alt="">' : '') + '<em>' + sureMetin(z.total || 0) + '</em></div><div class="tx"><b>' + esc(z.ad || 'Film') + '</b><small>Video · ' + tarih + '</small></div></button>'; }
  });
  for (var e = PL.length; e < 4; e++) h += '<div class="proj bos" aria-hidden="true"><div class="th">' + BOSKAPAK + '</div><div class="tx"><b>Proje</b><small>Kaydettiğin çalışma burada görünür</small></div></div>';
  $('#projeler').innerHTML = '<div class="projSira">' + h + '</div>';
  $$('#projeler .proj[data-i]').forEach(function (b) {
    var x = PL[+b.dataset.i]; if (x.k === 'ses') dalga(b.querySelector('canvas'), x.z.L);
    b.onclick = function () { try { if (x.k === 'ses') { sessionStorage.setItem('projeAc', x.z.ad); location.href = 'studyo#manuel'; } else { sessionStorage.setItem('filmAc', String(x.z.id)); location.href = 'video'; } } catch (er) {} };
  });
  var tl = ['Prodüksiyoncu ve seslendirmen', 'Radyocu', 'YouTuber ve influencer', 'İşletmeler'];
  $('#kimler').innerHTML = tl.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
})();
