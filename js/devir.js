/* Sayfalar arası dosya aktarımı: galeriden seçilen ya da kamerada çekilen videoları Otomatik kurguya taşır. Dosyalar cihazda kalır. */
(function (g) {
  function ac() { return new Promise(function (res, rej) { var r = indexedDB.open('spot_devir', 1); r.onupgradeneeded = function () { r.result.createObjectStore('f', { autoIncrement: true }); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }
  g.Devir = {
    koy: function (dosyalar) {
      return ac().then(function (d) { return new Promise(function (res, rej) {
        var t = d.transaction('f', 'readwrite'), s = t.objectStore('f'); s.clear();
        Array.prototype.forEach.call(dosyalar, function (f) { s.add(f); });
        t.oncomplete = function () { d.close(); res(true); }; t.onerror = function () { rej(t.error); };
      }); });
    },
    al: function () {
      return ac().then(function (d) { return new Promise(function (res) {
        var t = d.transaction('f', 'readwrite'), s = t.objectStore('f'), out = [];
        var q = s.getAll(); q.onsuccess = function () { out = q.result || []; s.clear(); };
        t.oncomplete = function () { d.close(); res(out); }; t.onerror = function () { res([]); };
      }); }).catch(function () { return []; });
    },
    sec: function (bitince) {
      var i = document.createElement('input'); i.type = 'file'; i.multiple = true; i.accept = 'video/*'; i.style.display = 'none';
      i.onchange = function () { var fs = Array.prototype.slice.call(i.files || []); i.remove(); if (fs.length) bitince(fs); };
      document.body.appendChild(i); i.click();
    }
  };
})(window);
