/* Şablonlar sayfası: video şablonları (js/tpl.js) listeden okunur */
window.SABLONLAR=(window.TPL&&window.TPL.liste?window.TPL.liste:[]).map(function(t){var p=(t.pal&&t.pal[0]&&t.pal[0][1])||{ba:'#10214A',ac:'#D8B36A',tx:'#fff'};
 return {id:t.id,ad:t.ad,kat:t.kat,g:'linear-gradient(160deg,'+p.ba+' 55%,'+p.ac+')',pal:t.pal||[]};});
