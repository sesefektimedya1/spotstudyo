/* Spot Stüdyo — şablon çizici (şablonlar sayfası için). Şablonu bir tuvale çizer ve oynatır.
   Video düzenleyicideki çizimle aynı kuralları kullanır. */
(function(){
'use strict';
var ikP={};
function ikon(n){ if(ikP[n]===undefined){ try{ ikP[n]=(window.TPL&&TPL.ikon[n])?new Path2D(TPL.ikon[n]):null; }catch(e){ ikP[n]=null; } } return ikP[n]; }
function fontOf(o,k){ return (o.it?'italic ':'')+(o.weight||800)+' '+Math.round(o.size*k)+'px '+(o.fam?'"'+o.fam+'", ':'')+'Montserrat, system-ui, sans-serif'; }
function wrap(g,text,maxW){ var out=[]; String(text).split('\n').forEach(function(par){ var ws=par.split(/\s+/).filter(Boolean); if(!ws.length){ out.push(''); return; } var cur=''; ws.forEach(function(w){ var t=cur?cur+' '+w:w; if(g.measureText(t).width<=maxW||!cur) cur=t; else{ out.push(cur); cur=w; } }); if(cur) out.push(cur); }); return out; }
function kutu(g,o,W,H){ var k=Math.min(W,H)/1080;
  if(o.k==='grad') return {x:0,y:0,w:W,h:H};
  if(o.k==='icon'||o.k==='shape'){ var w=o.w*W, hh=(o.h!=null&&o.k==='shape')?o.h*W:w; return {x:o.x*W-w/2,y:o.y*H-hh/2,w:w,h:hh}; }
  if(o.k==='text'){ g.font=fontOf(o,k); var L=wrap(g,o.text||'',o.w*W), lh=o.size*k*1.18, h=L.length*lh; return {L:L,lh:lh,x:o.x*W-o.w*W/2,y:o.y*H-h/2,w:o.w*W,h:h}; }
  var w2=o.w*W, h2=(o.k==='circle'?o.w:o.h)*W; /* rect, img */ return {x:o.x*W-w2/2,y:o.y*H-h2/2,w:w2,h:h2}; }
function grad(g,o,W,H,t){ var p=Math.min(1,(t-o.start)/.5), a=Math.max(0,p); if(a<=0) return; var hx=String(o.color||'#000000').replace('#',''), rgb=[0,2,4].map(function(i){ return parseInt(hx.substr(i,2),16)||0; }).join(','); g.save(); g.globalAlpha=a; var gr=o.dir==='h'?g.createLinearGradient(o.a*W,0,o.b*W,0):g.createLinearGradient(0,o.a*H,0,o.b*H); gr.addColorStop(0,'rgba('+rgb+',0)'); gr.addColorStop(1,'rgba('+rgb+','+o.op+')'); g.fillStyle=gr; g.fillRect(0,0,W,H); g.restore(); }
function ciz1(g,o,W,H,t){ if(t<o.start) return; if(o.k==='grad'){ grad(g,o,W,H,t); return; } if(o.k==='blur'||o.k==='logo') return;
  var k=Math.min(W,H)/1080, b=kutu(g,o,W,H), a=1, sc=1, p=Math.min(1,(t-o.start)/.4);
  if(o.anim==='pop'){ sc=.6+.4*(1-Math.pow(1-p,3)); a=p; } else if(o.anim==='belir'){ a=p; }
  g.save(); g.globalAlpha=Math.max(0,a)*(o.op==null?1:o.op); var cx=b.x+b.w/2, cy=b.y+b.h/2; g.translate(cx,cy); g.scale(sc,sc); if(o.anim==='kay') g.translate(-(1-p)*W*.25,0); if(o.rot) g.rotate(o.rot*Math.PI/180); g.translate(-cx,-cy);
  if(o.gol){ g.shadowColor='rgba(0,0,0,.55)'; g.shadowBlur=14*k; g.shadowOffsetY=5*k; }
  if(o.k==='text'){ if(o.bg){ var pad=22*k; g.fillStyle=o.bgc||'rgba(0,0,0,.55)'; g.beginPath(); if(g.roundRect) g.roundRect(b.x-pad,b.y-pad*.6,b.w+2*pad,b.h+pad*1.2,18*k); else g.rect(b.x-pad,b.y-pad*.6,b.w+2*pad,b.h+pad*1.2); g.fill(); }
    g.fillStyle=o.color; g.textBaseline='middle'; g.textAlign=o.align==='left'?'left':o.align==='right'?'right':'center'; g.font=fontOf(o,k);
    var tx=o.align==='left'?b.x:o.align==='right'?b.x+b.w:b.x+b.w/2; b.L.forEach(function(l,i){ g.fillText(l,tx,b.y+i*b.lh+b.lh/2); }); }
  else if(o.k==='circle'){ g.fillStyle=o.color; g.beginPath(); g.arc(cx,cy,b.w/2,0,7); g.fill(); }
  else if(o.k==='img'||o.k==='shape'){ ozelCiz(g,o,b,k); }
  else if(o.k==='icon'){ var P=ikon(o.ic); if(P){ g.translate(b.x,b.y); g.scale(b.w/24,b.w/24); g.lineWidth=o.sw||1.8; g.lineCap='round'; g.lineJoin='round'; g.strokeStyle=o.color; g.stroke(P); } }
  else{ g.beginPath(); if(g.roundRect) g.roundRect(b.x,b.y,b.w,b.h,(o.r||0)*k); else g.rect(b.x,b.y,b.w,b.h); if(o.st){ if(o.fc){ g.fillStyle=o.fc; g.fill(); } g.strokeStyle=o.color; g.lineWidth=(o.lw||3)*k; g.stroke(); } else{ g.fillStyle=o.color; g.fill(); } }
  g.restore(); }

/* tasarım aracında yapılan görsel ve şekiller */
var sP={};
function sekil(pd){ if(sP[pd]===undefined){ try{ sP[pd]=new Path2D(pd); }catch(e){ sP[pd]=null; } } return sP[pd]; }
function ozelCiz(g,o,b,k){
  if(o.k==='shape'){ var P=sekil(o.pd); if(!P) return; g.save(); g.translate(b.x,b.y); g.scale(b.w/24,b.h/24); if(o.fl!==false){ g.fillStyle=o.color; g.fill(P); } if(o.sw){ g.lineWidth=o.sw; g.lineJoin='round'; g.lineCap='round'; g.strokeStyle=o.sc||o.color; g.stroke(P); } g.restore(); return; }
  var im=window.OZEL?OZEL.resim(o.src):null; if(!im||!im._ok){ g.fillStyle='rgba(255,255,255,.15)'; g.fillRect(b.x,b.y,b.w,b.h); return; }
  var ow=im.naturalWidth, oh=im.naturalHeight, cz=Math.max(1,o.cz||1), s=Math.max(b.w/ow,b.h/oh)*cz, dw=ow*s, dh=oh*s, dx=b.x+(b.w-dw)/2+(o.cx||0)*(dw-b.w)/2, dy=b.y+(b.h-dh)/2+(o.cy||0)*(dh-b.h)/2;
  g.save(); g.beginPath(); if(g.roundRect) g.roundRect(b.x,b.y,b.w,b.h,(o.r||0)*k); else g.rect(b.x,b.y,b.w,b.h); g.clip(); if(o.flip){ g.translate(b.x*2+b.w,0); g.scale(-1,1); } g.drawImage(im,dx,dy,dw,dh); g.restore();
  if(o.st){ g.beginPath(); if(g.roundRect) g.roundRect(b.x,b.y,b.w,b.h,(o.r||0)*k); else g.rect(b.x,b.y,b.w,b.h); g.strokeStyle=o.sc||'#fff'; g.lineWidth=(o.lw||4)*k; g.stroke(); } }
var ZM={emlak:['#2F86F0','#0B3F9A'],gelinlik:['#D9789A','#7A2F55'],dugun:['#3FA98A','#145846'],guzellik:['#A855C7','#4F1E73'],egitim:['#F59A2B','#B8480F'],surucu:['#3C8CF2','#0D3F94'],otomotiv:['#E5483A','#7A1410'],mobilya:['#C28B52','#5A3519'],ozelgun:['#D8344A','#6D0F23'],benim:['#6C7FA6','#2B3558']};
/* önizleme zemini: kategoriye göre canlı düz renk geçişi (video yerine) */
function zemin(g,W,H,kat){ var c=ZM[kat]||ZM.emlak; g.clearRect(0,0,W,H); var gr=g.createLinearGradient(0,0,W*.5,H); gr.addColorStop(0,c[0]); gr.addColorStop(1,c[1]); g.fillStyle=gr; g.fillRect(0,0,W,H); var rg=g.createRadialGradient(W*.25,H*.2,0,W*.25,H*.2,Math.max(W,H)*.7); rg.addColorStop(0,'rgba(255,255,255,.22)'); rg.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=rg; g.fillRect(0,0,W,H); }
function arka(g,W,H,kat){ zemin(g,W,H,kat); return; /* eski bina çizimi kaldırıldı */ g.clearRect(0,0,W,H); var gr=g.createLinearGradient(0,0,W*.4,H); gr.addColorStop(0,'#7C9BBE'); gr.addColorStop(.5,'#B7C4D0'); gr.addColorStop(1,'#56626F'); g.fillStyle=gr; g.fillRect(0,0,W,H);
  g.fillStyle='rgba(40,52,66,.55)'; var bw=W*.16, i, j; for(i=0;i<6;i++){ var bh=H*(.35+((i*37)%30)/100); g.fillRect(W*.04+i*W*.165,H-bh,bw,bh); } g.fillStyle='rgba(255,236,170,.5)'; for(i=0;i<6;i++) for(j=0;j<7;j++){ if(((i*7+j)*5)%3) g.fillRect(W*.06+i*W*.165,H*.55+j*H*.06,bw*.35,H*.025); } }
/* şablonun katmanlarını hazırlar: F = yazılar, pi = renk sırası, tf = 'd' dikey / 'y' yatay */
function yap(T,F,pi,tf){ var C=T.pal[pi||0][1]; return T.build(F,tf==='d').map(function(sp){ var o=Object.assign({},sp); o.start=sp.d||0; o.dur=99; if(o.rl) o.color=TPL.rol(o.rl,C); if(o.rf) o.fc=TPL.rol(o.rf,C); if(o.k==='text'&&!o.color) o.color='#FFFFFF'; return o; }); }
function ciz(cn,list,t,kat,seffaf){ var g=cn.getContext('2d'), W=cn.width, H=cn.height; if(seffaf) g.clearRect(0,0,W,H); else arka(g,W,H,kat); list.forEach(function(o){ ciz1(g,o,W,H,t); }); }
function fontlar(){ if(!document.fonts) return Promise.resolve(); var Lf=['600 24px Poppins','700 24px Poppins','700 24px "Playfair Display"','italic 700 24px "Playfair Display"','400 24px "Bebas Neue"','700 24px "Dancing Script"']; return Promise.all(Lf.map(function(f){ return document.fonts.load(f,'ŞşĞğİıçöü0123456789'); })).catch(function(){}); }
window.TPLCIZ={yap:yap,ciz:ciz,fontlar:fontlar,kutu:kutu,ciz1:ciz1,zemin:zemin,ozelCiz:ozelCiz,wrap:wrap,fontOf:fontOf,ikon:ikon};
})();
