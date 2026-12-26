/* Yeni sürüm uyarısı (ortak.js yüklemeyen sayfalar için) */
    (function () {
      var SURUM = 279, gosterildi = false, ilkKontrol = true; window.SPOT_SURUM = SURUM;
      try { var ym = sessionStorage.getItem('spotYenilendi'); if (ym) { sessionStorage.removeItem('spotYenilendi'); setTimeout(function () { var t = document.createElement('div'); t.textContent = 'Güncellendi · Sürüm ' + SURUM; t.style.cssText = 'position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:99999;background:#12a594;color:#fff;font:600 14px/1.2 system-ui,sans-serif;padding:10px 16px;border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.35)'; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3500); }, 600); } } catch (e) {}
      async function yenile() {
        try { if (window.caches) { var ks = await caches.keys(); await Promise.all(ks.map(function (k) { return caches.delete(k); })); } } catch (e) {}
        try { if (navigator.serviceWorker) { var rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(function (r) { return r.update(); })); } } catch (e) {}
        var u = new URL(location.href); u.searchParams.set('y', Date.now()); location.replace(u.toString());
      }
      try { var u0 = new URL(location.href); if (u0.searchParams.has('y')) { u0.searchParams.delete('y'); history.replaceState(null, '', u0.pathname + (u0.search || '') + u0.hash); } } catch (e) {}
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
          serit();
        }).catch(function () {});
      }
      kontrol(); setInterval(kontrol, 120000);
      document.addEventListener('visibilitychange', function () { if (!document.hidden) kontrol(); });
    })();
