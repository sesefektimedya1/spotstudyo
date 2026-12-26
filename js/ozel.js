/* Spot Stüdyo — kullanıcının kendi şablonları (tasarım aracında yaptıkları ve yükledikleri PNG'ler).
   Bu cihazın tarayıcısında (IndexedDB) saklanır. Video düzenleyici bu şablonları hazır şablonlar gibi kullanır. */
(function(){
'use strict';
var DB='spot_ozel_db', ST='sab', YK='yuk', dbP=null;
function ac(){ if(dbP) return dbP; dbP=new Promise(function(res,rej){ try{ var r=indexedDB.open(DB,1); r.onupgradeneeded=function(){ var d=r.result; if(!d.objectStoreNames.contains(ST)) d.createObjectStore(ST,{keyPath:'id'}); if(!d.objectStoreNames.contains(YK)) d.createObjectStore(YK,{keyPath:'id'}); }; r.onsuccess=function(){ res(r.result); }; r.onerror=function(){ rej(r.error); }; }catch(e){ rej(e); } }); return dbP; }
function islem(st,mod,fn){ return ac().then(function(d){ return new Promise(function(res,rej){ var tx=d.transaction(st,mod), s=tx.objectStore(st), r=fn(s); tx.oncomplete=function(){ res(r&&r.result); }; tx.onerror=function(){ rej(tx.error); }; }); }); }
function hepsi(st){ return islem(st,'readonly',function(s){ return s.getAll(); }).then(function(a){ return a||[]; }).catch(function(){ return []; }); }
function koy(st,o){ return islem(st,'readwrite',function(s){ return s.put(o); }); }
function sil(st,id){ return islem(st,'readwrite',function(s){ return s.delete(id); }); }
var IMG={};
function resim(src){ var c=IMG[src]; if(!c){ c=IMG[src]=new Image(); c.onload=function(){ c._ok=1; try{ if(window.OZEL.onResim) window.OZEL.onResim(); }catch(_){} }; c.src=src; } return c; }

/* tasarımın yazı katmanlarından düzenlenebilir alanlar çıkarır */
function alanlar(list){ var a=[], n=0; list.forEach(function(o){ if(o.k==='text'){ o.fid='t'+(n++); var ad=String(o.text||'').replace(/\n/g,' ').slice(0,22); a.push([o.fid,'Yazı '+n+': '+ad,o.text||'']); } }); return a; }
/* başka yönde (dikey↔yatay) kullanılırken tuvale sığdırır */
function uyarla(list,tf0,D){ var W0=tf0==='d'?1080:1920, H0=tf0==='d'?1920:1080, W1=D?1080:1920, H1=D?1920:1080;
  if((tf0==='d')===D) return list.map(function(o){ return Object.assign({},o); });
  var s=Math.min(W1/W0,H1/H0), ox=(W1-W0*s)/2, oy=(H1-H0*s)/2;
  return list.map(function(o){ var n=Object.assign({},o); if(o.k==='grad') return n;
    n.x=(ox+o.x*W0*s)/W1; n.y=(oy+o.y*H0*s)/H1; if(o.w!=null) n.w=o.w*W0*s/W1; if(o.h!=null) n.h=o.h*W0*s/W1;
    if(o.size) n.size=o.size*s; if(o.r) n.r=o.r*s; if(o.lw) n.lw=o.lw*s; if(o.sw&&o.k==='icon') n.sw=o.sw; return n; }); }
function kaydet(o){ return koy(ST,o).then(function(){ return kayitTPL(o); }); }
function kayitTPL(o){ if(!window.TPL||!o||!o.list) return; var L=window.TPL.liste, i=L.findIndex(function(t){ return t.id===o.id; }); var list=JSON.parse(JSON.stringify(o.list)).filter(function(x){ return !x.hid; }); var alan=alanlar(list);
  var T={id:o.id,kat:'benim',ozel:true,ad:o.ad||'Şablonum',tf0:o.tf,thumb:o.thumb,pal:[['Kendi renklerim',{ba:'#222222',ac:'#FFFFFF',tx:'#FFFFFF'}]],alan:alan,
    build:function(F,D){ var l=uyarla(list,o.tf,D).map(function(x){ var n=Object.assign({},x); if(n.k==='text'&&n.fid&&F&&F[n.fid]!=null) n.text=F[n.fid]; if(n.k==='img'&&n.sid){ n.src=n.src; } return n; }); return l; }};
  if(i>=0) L[i]=T; else L.push(T); list.forEach(function(x){ if(x.k==='img'&&x.src) resim(x.src); }); }
var hazir=null;
function yukle(){ if(hazir) return hazir; hazir=hepsi(ST).then(function(a){ a.filter(function(o){ return String(o.id).charAt(0)!=='_'; }).sort(function(x,y){ return (x.t||0)-(y.t||0); }).forEach(kayitTPL); return a; }); return hazir; }
function kaldirTPL(id){ if(!window.TPL) return; var L=window.TPL.liste, i=L.findIndex(function(t){ return t.id===id; }); if(i>=0) L.splice(i,1); }
/* şeffaf PNG'yi (ya da herhangi bir görseli) tam ekran şablon olarak kaydeder */
function pngSablon(dosya,ad){ return new Promise(function(res,rej){ var fr=new FileReader(); fr.onerror=function(){ rej(new Error('Dosya okunamadı')); }; fr.onload=function(){ var im=new Image(); im.onerror=function(){ rej(new Error('Görsel açılamadı')); }; im.onload=function(){
  var tf=im.width>im.height*1.05?'y':'d', W0=tf==='d'?1080:1920, H0=tf==='d'?1920:1080, mx=tf==='d'?1080:1920, sc=Math.min(1,mx/im.width), c=document.createElement('canvas'); c.width=Math.round(im.width*sc); c.height=Math.round(im.height*sc); c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  var src=c.toDataURL('image/png'); var th=document.createElement('canvas'); th.width=tf==='d'?108:192; th.height=tf==='d'?192:108; var g=th.getContext('2d'); g.fillStyle='#8aa0b8'; g.fillRect(0,0,th.width,th.height); g.drawImage(im,0,0,th.width,th.height);
  var o={id:'o_'+Date.now().toString(36),ad:(ad||dosya.name.replace(/\.[^.]+$/,'')||'PNG şablonum').slice(0,40),tf:tf,t:Date.now(),png:true,thumb:th.toDataURL('image/jpeg',.7),list:[{k:'img',src:src,x:.5,y:.5,w:1,h:H0/W0,ow:c.width,oh:c.height,cz:1,cx:0,cy:0,anim:'yok',d:0,op:1}]};
  kaydet(o).then(function(){ res(o); },rej); }; im.src=fr.result; }; fr.readAsDataURL(dosya); }); }
window.OZEL={hazir:null,yukle:yukle,liste:function(){ return hepsi(ST).then(function(a){ return a.filter(function(o){ return String(o.id).charAt(0)!=='_'; }).sort(function(x,y){ return (y.t||0)-(x.t||0); }); }); },
  al:function(id){ return islem(ST,'readonly',function(s){ return s.get(id); }); },kaydet:kaydet,sil:function(id){ kaldirTPL(id); return sil(ST,id); },
  yuklemeler:function(){ return hepsi(YK).then(function(a){ return a.sort(function(x,y){ return (y.t||0)-(x.t||0); }); }); },yuklemeEkle:function(o){ return koy(YK,o); },yuklemeSil:function(id){ return sil(YK,id); },
  taslakYaz:function(o){ return koy(ST,Object.assign({id:'_taslak'},o)); },taslakSil:function(){ return sil(ST,'_taslak'); },resim:resim,uyarla:uyarla,pngSablon:pngSablon,onResim:null};
window.OZEL.hazir=yukle();
})();
