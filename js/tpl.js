/* Spot Stüdyo — hazır video şablonları (videonun üstüne binen yazı, şekil ve simge katmanları)
   Her şablonun dikey (9:16, 1080x1920) ve yatay (16:9, 1920x1080) ayrı düzeni vardır.
   Hepsi bize ait özgün tasarımdır. Müşteri yazıları, rengi ve yerleşimi değiştirir. */
(function(){
'use strict';
var IK={
 ev:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
 agac:'M12 21v-5.5M12 15.5c-3.6 0-6-2.6-5-5.6C4.800 8.800 5 4.800 8 4.300 9.200 1.800 14.800 1.800 16 4.300c3 .5 3.200 4.500 1 5.600 1 3-1.400 5.600-5 5.600z',
 araba:'M4.500 15l1.600-5a2 2 0 011.900-1.400h8a2 2 0 011.900 1.400l1.600 5M3 15h18v3.500H3zM6.500 18.500V20.500M17.500 18.500V20.500M7 12.200h.01M17 12.200h.01',
 kalkan:'M12 3l8 3v5.500c0 4.800-3.400 8.200-8 9.500-4.600-1.300-8-4.700-8-9.500V6zM8.500 12l2.600 2.600 4.600-5',
 halter:'M6.500 6.500v11M17.500 6.500v11M3.500 9.500v5M20.500 9.500v5M6.500 12h11',
 yatak:'M3 19V6M3 15h18v4M21 15v-3a3 3 0 00-3-3h-8v6M6.500 12.200h.01',
 havuz:'M8 12V6a2 2 0 014 0M14 12V6a2 2 0 014 0M8 9h6M3 15c1.500 0 1.500 1 3 1s1.500-1 3-1 1.500 1 3 1 1.500-1 3-1 1.500 1 3 1 1.500-1 3-1M3 19.500c1.500 0 1.500 1 3 1s1.500-1 3-1 1.500 1 3 1 1.500-1 3-1 1.500 1 3 1 1.500-1 3-1',
 konum:'M12 21s7-6.200 7-11.500a7 7 0 10-14 0C5 14.800 12 21 12 21zM12 12.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z',
 telefon:'M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
 ok:'M5 12h14M13 6l6 6-6 6',
 bina:'M5 21V4h10v17M15 9h4v12M3 21h18M8 8h2M8 12h2M8 16h2',
 anahtar:'M15 8a4 4 0 11-1 2.600L4 20.500v-3l2-2v-2l2-1 5.500-5.500',
 wifi:'M2 9a15 15 0 0120 0M5.500 12.500a10 10 0 0113 0M9 16a5 5 0 016 0M12 19.500h.01',
 yildiz:'M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z',
 tamam:'M5 12.500l4.500 4.500L19 7',
 tren:'M7 3h10a2 2 0 012 2v10a3 3 0 01-3 3H8a3 3 0 01-3-3V5a2 2 0 012-2zM5 11h14M8 21l2-3M16 21l-2-3M8.500 14.500h.01M15.500 14.500h.01',
 ucak:'M3 13l18-8-5 14-4-5-4 2zM12 14l9-9',
 balkon:'M4 20V9h16v11M4 13h16M8 9V5h8v4M8 13v7M12 13v7M16 13v7',
 asansor:'M5 3h14v18H5zM12 3v18M9 9l-1.500 2L9 13M15 9l1.500 2L15 13',
 kalp:'M12 20s-7.500-4.600-7.500-10A4.200 4.200 0 0112 7.500 4.200 4.200 0 0119.500 10c0 5.400-7.500 10-7.500 10z',
 takvim:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2',
 halka:'M8.500 20a5 5 0 100-10 5 5 0 000 10zM15.500 14a5 5 0 100-10 5 5 0 000 10z',
 kadeh:'M8 3h8l-1 7a3 3 0 01-6 0zM12 13v7M8.500 20h7',
 cicek:'M12 13.500a1.500 1.500 0 100-3 1.500 1.500 0 000 3zM12 10.500C10.500 8 10.500 5.500 12 3c1.500 2.500 1.500 5 0 7.500zM12 13.500c1.500 2.500 1.500 5 0 7.500-1.500-2.500-1.500-5 0-7.500zM10.500 12C8 10.500 5.500 10.500 3 12c2.500 1.500 5 1.500 7.500 0zM13.500 12c2.500 1.500 5 1.500 7.500 0-2.500-1.500-5-1.500-7.500 0z',
 elbise:'M9.500 3l2.500 2.500L14.500 3l1 6-2 3 4.500 9H6l4.500-9-2-3z'
};

function mk(W0,H0){
 var nx=function(x){return x/W0;}, ny=function(y){return y/H0;};
 function T(fid,text,cx,y,w,size,o){ return Object.assign({k:'text',fid:fid||undefined,text:text,x:nx(cx),y:ny(y),w:w/W0,size:size,weight:700,align:'center',fam:'Poppins',anim:'belir',d:0},o||{}); }
 function TL(fid,text,left,y,w,size,o){ return T(fid,text,left+w/2,y,w,size,Object.assign({align:'left'},o||{})); }
 function R(cx,cy,w,h,o){ return Object.assign({k:'rect',x:nx(cx),y:ny(cy),w:w/W0,h:h/W0,r:0,anim:'yok',kilit:true,d:0},o||{}); }
 function C(cx,cy,d,o){ return Object.assign({k:'circle',x:nx(cx),y:ny(cy),w:d/W0,anim:'yok',kilit:true,d:0},o||{}); }
 function I(name,cx,cy,size,o){ return Object.assign({k:'icon',ic:name,x:nx(cx),y:ny(cy),w:size/W0,sw:1.8,anim:'belir',d:0},o||{}); }
 function G(dir,a,b,op,o){ return Object.assign({k:'grad',dir:dir,a:a,b:b,op:op,color:'#000000',kilit:true,anim:'yok',d:0},o||{}); }
 return {T:T,TL:TL,R:R,C:C,I:I,G:G};
}
function H(D){ return D?mk(1080,1920):mk(1920,1080); }
function dl(a,s,g){ return a.map(function(o,i){ o.d=(o.d||0)+(g==null?.12:g)*i*0+0; return o; }); }

var L=[];

/* 1 — Konut Projesi: sol panel, oda tipleri, özellik simgeleri */
L.push({id:'konut',kat:'emlak',ad:'Konut Projesi',
 pal:[['Altın ve lacivert',{ba:'#10214A',ac:'#D8B36A',tx:'#F6F0E2'}],['Zümrüt',{ba:'#0F3B33',ac:'#E2C27A',tx:'#F3F1E7'}],['Bordo',{ba:'#4B1020',ac:'#E9C9A0',tx:'#FBF3EA'}],['Siyah ve altın',{ba:'#14151A',ac:'#D4A650',tx:'#F5F1E8'}]],
 alan:[['firma','Firma adı','FİRMA ADI'],['oda1','1. oda tipi','1+1'],['oda2','2. oda tipi','2+1'],['oda3','3. oda tipi','3+1'],['alt1','Alt başlık 1','MODERN MİMARİ'],['alt2','Alt başlık 2','KONFORLU YAŞAM ALANLARI'],['o0','Özellik 1','YEŞİL ALANLAR'],['o1','Özellik 2','KAPALI OTOPARK'],['o2','Özellik 3','7/24 GÜVENLİK'],['o3','Özellik 4','SPOR SALONU'],['btn','Düğme yazısı','ÖN TALEP TOPLANIYOR'],['not','Not','Fiyat bilgisi için iletişime geçin.'],['tel','Telefon','0 212 000 00 00']],
 build:function(F,D){ var h=H(D),T=h.T,R=h.R,I=h.I,o=[],ik=['agac','araba','kalkan','halter'],i;
  if(D){
   o.push(R(280,960,560,1920,{rl:'ba',op:.88,anim:'kay'}));
   o.push(I('ev',280,175,84,{rl:'ac'})); o.push(T('firma',F.firma,280,265,480,38,{rl:'ac',weight:600,d:.1}));
   [470,700,930].forEach(function(y,j){ o.push(T('oda'+(j+1),F['oda'+(j+1)],280,y,500,190,{rl:'tx',d:.2+j*.12})); });
   o.push(R(280,585,420,3,{rl:'ac'})); o.push(R(280,815,420,3,{rl:'ac'}));
   o.push(T('alt1',F.alt1,280,1090,500,38,{rl:'ac',weight:600,d:.6})); o.push(T('alt2',F.alt2,280,1143,500,28,{rl:'tx',weight:600,op:.85,d:.6}));
   [100,220,340,460].forEach(function(cx,j){ o.push(I(ik[j],cx,1290,66,{rl:'ac',d:.7+j*.08})); o.push(T('o'+j,F['o'+j],cx,1385,116,21,{rl:'tx',weight:600,d:.7+j*.08})); });
   o.push(R(280,1530,470,84,{rl:'ac',st:true,lw:3,r:42})); o.push(T('btn',F.btn,280,1530,440,27,{rl:'tx',weight:600,d:1}));
   o.push(T('not',F.not,280,1650,500,25,{rl:'tx',weight:600,op:.9,d:1.1})); o.push(T('tel',F.tel,280,1712,500,42,{rl:'ac',d:1.1}));
  } else {
   o.push(R(380,540,760,1080,{rl:'ba',op:.88,anim:'kay'}));
   o.push(I('ev',380,62,60,{rl:'ac'})); o.push(T('firma',F.firma,380,122,600,32,{rl:'ac',weight:600,d:.1}));
   [250,395,540].forEach(function(y,j){ o.push(T('oda'+(j+1),F['oda'+(j+1)],380,y,500,118,{rl:'tx',d:.2+j*.12})); });
   o.push(R(380,322,400,3,{rl:'ac'})); o.push(R(380,467,400,3,{rl:'ac'}));
   o.push(T('alt1',F.alt1,380,630,640,30,{rl:'ac',weight:600,d:.6})); o.push(T('alt2',F.alt2,380,670,640,24,{rl:'tx',weight:600,op:.85,d:.6}));
   [125,295,465,635].forEach(function(cx,j){ o.push(I(ik[j],cx,765,52,{rl:'ac',d:.7+j*.08})); o.push(T('o'+j,F['o'+j],cx,825,160,18,{rl:'tx',weight:600,d:.7+j*.08})); });
   o.push(R(380,905,520,62,{rl:'ac',st:true,lw:3,r:31})); o.push(T('btn',F.btn,380,905,490,23,{rl:'tx',weight:600,d:1}));
   o.push(T('not',F.not,380,972,640,21,{rl:'tx',weight:600,op:.9,d:1.1})); o.push(T('tel',F.tel,380,1030,500,36,{rl:'ac',d:1.1}));
  } return o; }});

/* 2 — Lüks Villa: alt gölge, başlık plakası, üç özellik kartı */
L.push({id:'villa',kat:'emlak',ad:'Lüks Villa',
 pal:[['Kahve',{ba:'#161616',ac:'#7A5428',tx:'#F4E9D6'}],['Zümrüt',{ba:'#0E2A25',ac:'#1E6B58',tx:'#EAF3EE'}],['Lacivert',{ba:'#0F1D3A',ac:'#2D5BA8',tx:'#EAF0FA'}],['Bordo',{ba:'#2A0D14',ac:'#8C2B3F',tx:'#FBEDEF'}]],
 alan:[['firma','Firma adı','FİRMA ADI'],['ust','Üst yazı','HAYALİNİZDEKİ'],['baslik','Başlık','VİLLA'],['k0','Özellik 1','Şık ve ferah salon'],['k1','Özellik 2','Özel sinema odası'],['k2','Özellik 3','Konforlu yatak odası'],['not','Not','DETAYLI BİLGİ İÇİN ARAYIN'],['tel','Telefon','0 212 000 00 00']],
 build:function(F,D){ var h=H(D),T=h.T,R=h.R,I=h.I,G=h.G,o=[],ik=['bina','havuz','yatak'];
  if(D){
   o.push(G('v',.4,1,.88));
   o.push(I('ev',540,105,58,{rl:'tx'})); o.push(T('firma',F.firma,540,178,700,40,{rl:'tx',weight:600}));
   o.push(R(540,860,780,240,{rl:'ac',op:.96,r:120,anim:'pop',d:.15}));
   o.push(T('ust',F.ust,540,805,700,40,{rl:'wh',weight:600,d:.3})); o.push(T('baslik',F.baslik,540,925,720,150,{rl:'wh',fam:'Playfair Display',weight:700,d:.4}));
   [190,540,890].forEach(function(cx,j){ o.push(R(cx,1290,300,420,{rl:'wh',op:.14,r:50,anim:'belir',d:.6+j*.15})); o.push(I(ik[j],cx,1170,92,{rl:'tx',d:.7+j*.15})); o.push(T('k'+j,F['k'+j],cx,1335,250,31,{rl:'tx',weight:600,d:.7+j*.15})); });
   o.push(T('not',F.not,540,1558,800,30,{rl:'tx',weight:600,op:.9,d:1.2})); o.push(R(540,1660,840,96,{rl:'ac',op:.96,r:48,anim:'belir',d:1.2})); o.push(T('tel',F.tel,540,1660,780,50,{rl:'wh',d:1.3}));
  } else {
   o.push(G('v',.35,1,.88));
   o.push(I('ev',1550,90,52,{rl:'tx'})); o.push(T('firma',F.firma,1730,90,300,32,{rl:'tx',weight:600}));
   o.push(R(960,330,760,200,{rl:'ac',op:.96,r:100,anim:'pop',d:.15}));
   o.push(T('ust',F.ust,960,285,700,36,{rl:'wh',weight:600,d:.3})); o.push(T('baslik',F.baslik,960,372,720,120,{rl:'wh',fam:'Playfair Display',weight:700,d:.4}));
   [540,960,1380].forEach(function(cx,j){ o.push(R(cx,790,380,250,{rl:'wh',op:.14,r:44,anim:'belir',d:.6+j*.15})); o.push(I(ik[j],cx,715,76,{rl:'tx',d:.7+j*.15})); o.push(T('k'+j,F['k'+j],cx,825,330,27,{rl:'tx',weight:600,d:.7+j*.15})); });
   o.push(T('not',F.not,960,950,800,24,{rl:'tx',weight:600,op:.9,d:1.2})); o.push(R(960,1012,900,76,{rl:'ac',op:.96,r:38,anim:'belir',d:1.2})); o.push(T('tel',F.tel,960,1012,860,40,{rl:'wh',d:1.3}));
  } return o; }});

/* 3 — Satılık Daire: sol üstte etiket ve başlık, alt kısımda bilgi hapları ve fiyat */
L.push({id:'satilik',kat:'emlak',ad:'Satılık Daire',
 pal:[['Altın',{ba:'#14213D',ac:'#E8B84A',tx:'#FFFFFF'}],['Turkuaz',{ba:'#0B2F3A',ac:'#5CCBD0',tx:'#FFFFFF'}],['Mercan',{ba:'#2B0B0F',ac:'#FF6A55',tx:'#FFFFFF'}]],
 alan:[['etiket','Etiket','SATILIK'],['baslik','Başlık','4+1 Daire'],['alt','Alt yazı','Merkezi konum, site içerisinde'],['c0','Bilgi 1','145 m²'],['c1','Bilgi 2','2 Banyo'],['c2','Bilgi 3','3. Kat'],['c3','Bilgi 4','Otopark'],['fl','Fiyat etiketi','SATIŞ FİYATI'],['fiyat','Fiyat','12.500.000 ₺'],['yer','Konum','Çankaya / Ankara'],['tel','Telefon','0 212 000 00 00'],['firma','Firma adı','Firma Adı Emlak']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[];
  if(D){
   o.push(G('v',.36,0,.6)); o.push(G('v',.5,1,.9));
   o.push(R(230,330,340,100,{rl:'ac',r:50,anim:'pop'})); o.push(T('etiket',F.etiket,230,330,320,50,{rl:'ba',d:.1}));
   o.push(TL('baslik',F.baslik,80,480,920,130,{rl:'wh',fam:'Playfair Display',weight:700,d:.2})); o.push(TL('alt',F.alt,80,610,920,38,{rl:'tx',weight:500,op:.9,d:.3}));
   [165,415,665,915].forEach(function(cx,j){ o.push(R(cx,1230,230,92,{rl:'wh',op:.16,r:46,anim:'belir',d:.5+j*.1})); o.push(T('c'+j,F['c'+j],cx,1230,210,30,{rl:'wh',weight:600,d:.5+j*.1})); });
   o.push(TL('fl',F.fl,80,1345,700,28,{rl:'tx',weight:600,op:.85,d:.9})); o.push(TL('fiyat',F.fiyat,80,1435,920,100,{rl:'ac',d:.9}));
   o.push(I('konum',108,1545,52,{rl:'ac',d:1.1})); o.push(TL('yer',F.yer,150,1545,800,40,{rl:'wh',weight:600,d:1.1}));
   o.push(TL('tel',F.tel,80,1640,900,60,{rl:'wh',d:1.2})); o.push(TL('firma',F.firma,80,1712,900,32,{rl:'tx',weight:600,op:.9,d:1.2}));
  } else {
   o.push(G('h',.62,0,.8)); o.push(G('v',.62,1,.6));
   o.push(R(250,150,340,96,{rl:'ac',r:48,anim:'pop'})); o.push(T('etiket',F.etiket,250,150,320,48,{rl:'ba',d:.1}));
   o.push(TL('baslik',F.baslik,80,300,1000,130,{rl:'wh',fam:'Playfair Display',weight:700,d:.2})); o.push(TL('alt',F.alt,80,425,1000,36,{rl:'tx',weight:500,op:.9,d:.3}));
   [205,485,765,1045].forEach(function(cx,j){ o.push(R(cx,590,250,88,{rl:'wh',op:.16,r:44,anim:'belir',d:.5+j*.1})); o.push(T('c'+j,F['c'+j],cx,590,230,28,{rl:'wh',weight:600,d:.5+j*.1})); });
   o.push(TL('fl',F.fl,80,725,700,26,{rl:'tx',weight:600,op:.85,d:.9})); o.push(TL('fiyat',F.fiyat,80,810,1000,96,{rl:'ac',d:.9}));
   o.push(I('konum',108,925,48,{rl:'ac',d:1.1})); o.push(TL('yer',F.yer,150,925,800,38,{rl:'wh',weight:600,d:1.1}));
   o.push(TL('tel',F.tel,1200,925,640,54,{rl:'wh',d:1.2})); o.push(TL('firma',F.firma,1200,988,640,30,{rl:'tx',weight:600,op:.9,d:1.2}));
  } return o; }});

/* 4 — Kiralık Kampanya: renkli blok, iri başlık, fiyat rozeti */
L.push({id:'kiralik',kat:'emlak',ad:'Kiralık Daire',
 pal:[['Kırmızı',{ba:'#C8321E',ac:'#FFFFFF',tx:'#FFFFFF'}],['Turuncu',{ba:'#E2672A',ac:'#FFFFFF',tx:'#FFFFFF'}],['Lacivert',{ba:'#1B3A8C',ac:'#FFFFFF',tx:'#FFFFFF'}],['Sarı',{ba:'#F2C230',ac:'#1B1B1B',tx:'#1B1B1B'}]],
 alan:[['fiyat','Fiyat','45.000'],['para','Birim','TL / AY'],['baslik','Başlık','KİRALIK'],['oda','Daire bilgisi','3+1  120 m²  DAİRE'],['alt','Açıklama','MERKEZİ KONUMDA · GÜVENLİKLİ SİTE İÇERİSİNDE'],['btn','Telefon satırı','Detaylı bilgi için arayın: 0 212 000 00 00'],['firma','Firma adı','FİRMA ADI']],
 build:function(F,D){ var h=H(D),T=h.T,R=h.R,C=h.C,o=[];
  if(D){
   o.push(R(540,1560,1080,720,{rl:'ba',op:.95,anim:'kay'}));
   o.push(C(880,330,300,{rl:'wh',op:.97,anim:'pop',d:.2})); o.push(T('fiyat',F.fiyat,880,322,270,72,{rl:'ba',d:.3})); o.push(T('para',F.para,880,395,260,34,{rl:'ba',weight:600,d:.3}));
   o.push(T('baslik',F.baslik,540,1375,1000,300,{rl:'tx',fam:'Bebas Neue',weight:400,d:.2}));
   o.push(T('oda',F.oda,540,1535,1000,78,{rl:'tx',d:.35})); o.push(T('alt',F.alt,540,1618,980,26,{rl:'tx',weight:600,op:.92,d:.45}));
   o.push(R(540,1708,840,80,{rl:'bk',op:.78,r:40,anim:'belir',d:.5})); o.push(T('btn',F.btn,540,1708,800,28,{rl:'wh',weight:600,d:.55})); o.push(T('firma',F.firma,540,1815,900,44,{rl:'tx',d:.65}));
  } else {
   o.push(R(430,540,860,1080,{rl:'ba',op:.95,anim:'kay'}));
   o.push(C(1700,235,300,{rl:'wh',op:.97,anim:'pop',d:.2})); o.push(T('fiyat',F.fiyat,1700,227,270,72,{rl:'ba',d:.3})); o.push(T('para',F.para,1700,300,260,34,{rl:'ba',weight:600,d:.3}));
   o.push(T('baslik',F.baslik,430,290,800,270,{rl:'tx',fam:'Bebas Neue',weight:400,d:.2}));
   o.push(T('oda',F.oda,430,470,800,62,{rl:'tx',d:.35})); o.push(T('alt',F.alt,430,545,780,24,{rl:'tx',weight:600,op:.92,d:.45}));
   o.push(R(430,655,780,72,{rl:'bk',op:.78,r:36,anim:'belir',d:.5})); o.push(T('btn',F.btn,430,655,750,26,{rl:'wh',weight:600,d:.55})); o.push(T('firma',F.firma,430,790,780,40,{rl:'tx',d:.65}));
  } return o; }});

/* 5 — Yeni Yaşam: üstte başlık, altta koyu bilgi şeridi (simgeler, fiyat, telefon) */
L.push({id:'yasam',kat:'emlak',ad:'Yeni Yaşam',
 pal:[['Orman yeşili',{ba:'#10342A',ac:'#D8B56A',tx:'#F5F1E4'}],['Lacivert',{ba:'#10214A',ac:'#E2B866',tx:'#FFFFFF'}],['Antrasit',{ba:'#1D2025',ac:'#F0C04A',tx:'#FFFFFF'}]],
 alan:[['ust','Üst yazı','Geleceğinize Değer Katan'],['baslik','Başlık','Yeni Bir Yaşam'],['tipler','Daire tipleri','2+1  ·  3+1  ·  4+1'],['i0','Özellik 1','7/24 Güvenlik'],['i1','Özellik 2','Yeşil Alan'],['i2','Özellik 3','Ortak Havuz'],['i3','Özellik 4','Kapalı Otopark'],['fiyat','Fiyat','3.990.000 ₺'],['fs','Fiyat notu','den başlayan fiyatlar'],['not','Telefon notu','Detaylı bilgi için'],['tel','Telefon','0 212 000 00 00']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[],ik=['kalkan','agac','havuz','araba'];
  if(D){
   o.push(G('v',.32,0,.62));
   o.push(TL('ust',F.ust,70,250,940,48,{rl:'wh',weight:600})); o.push(TL('baslik',F.baslik,70,368,940,100,{rl:'ac',d:.15})); o.push(TL('tipler',F.tipler,70,490,940,62,{rl:'wh',d:.3}));
   o.push(R(540,1710,1080,420,{rl:'ba',op:.93,anim:'kay',d:.3}));
   [135,405,675,945].forEach(function(cx,j){ o.push(I(ik[j],cx,1575,60,{rl:'ac',d:.6+j*.1})); o.push(T('i'+j,F['i'+j],cx,1648,250,24,{rl:'tx',weight:600,d:.6+j*.1})); });
   o.push(TL('fiyat',F.fiyat,70,1745,560,68,{rl:'ac',d:1})); o.push(TL('fs',F.fs,70,1805,560,24,{rl:'tx',weight:500,op:.85,d:1}));
   o.push(TL('not',F.not,640,1712,420,22,{rl:'tx',weight:500,op:.8,d:1.1})); o.push(I('telefon',668,1768,50,{rl:'ac',d:1.1})); o.push(TL('tel',F.tel,712,1768,340,36,{rl:'tx',d:1.1}));
  } else {
   o.push(G('v',.36,0,.6));
   o.push(TL('ust',F.ust,100,105,1300,44,{rl:'wh',weight:600})); o.push(TL('baslik',F.baslik,100,225,1300,110,{rl:'ac',d:.15})); o.push(TL('tipler',F.tipler,100,345,1000,58,{rl:'wh',d:.3}));
   o.push(R(960,975,1920,210,{rl:'ba',op:.93,anim:'kay',d:.3}));
   [260,520,780,1040].forEach(function(cx,j){ o.push(I(ik[j],cx,925,54,{rl:'ac',d:.6+j*.1})); o.push(T('i'+j,F['i'+j],cx,992,240,22,{rl:'tx',weight:600,d:.6+j*.1})); });
   o.push(TL('fiyat',F.fiyat,1330,925,560,62,{rl:'ac',d:1})); o.push(TL('fs',F.fs,1330,978,560,22,{rl:'tx',weight:500,op:.85,d:1}));
   o.push(I('telefon',1352,1035,38,{rl:'ac',d:1.1})); o.push(TL('tel',F.tel,1396,1035,460,34,{rl:'tx',d:1.1}));
  } return o; }});

/* 6 — Sinematik: sol altta zarif başlık, ince düğme */
L.push({id:'sinema',kat:'emlak',ad:'Sinematik Tanıtım',
 pal:[['Altın',{ba:'#000000',ac:'#E7C98B',tx:'#F3EEE4'}],['Gül',{ba:'#000000',ac:'#F2B8A8',tx:'#FBEFEA'}],['Buz mavisi',{ba:'#000000',ac:'#9CD3F2',tx:'#EAF4FB'}]],
 alan:[['firma','Firma adı','Firma Adı'],['baslik','Başlık','Hayalinizdeki Eve'],['baslik2','Başlık 2','Bir Adım Kaldı'],['aciklama','Açıklama','Sizin için seçtiğimiz portföyü birlikte gezelim.'],['btn','Düğme yazısı','Randevu için arayın'],['tel','Telefon','0 212 000 00 00']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[];
  if(D){
   o.push(G('v',.45,1,.86)); o.push(G('h',.7,0,.5));
   o.push(I('ev',110,200,56,{rl:'wh'})); o.push(TL('firma',F.firma,170,200,600,36,{rl:'wh',weight:600}));
   o.push(TL('baslik',F.baslik,80,1180,920,90,{rl:'wh',fam:'Playfair Display',weight:700,d:.2})); o.push(TL('baslik2',F.baslik2,80,1290,920,90,{rl:'ac',fam:'Playfair Display',weight:700,it:true,d:.4}));
   o.push(TL('aciklama',F.aciklama,80,1430,780,32,{rl:'tx',weight:500,op:.88,d:.7}));
   o.push(R(140,1610,110,110,{rl:'ac',st:true,lw:3,r:55,anim:'pop',d:.9})); o.push(I('ok',140,1610,52,{rl:'ac',d:1})); o.push(TL('btn',F.btn,230,1595,640,36,{rl:'wh',weight:600,d:1})); o.push(TL('tel',F.tel,230,1650,640,44,{rl:'ac',d:1}));
  } else {
   o.push(G('h',.62,0,.82)); o.push(G('v',.72,1,.4));
   o.push(I('ev',130,110,52,{rl:'wh'})); o.push(TL('firma',F.firma,190,110,600,34,{rl:'wh',weight:600}));
   o.push(TL('baslik',F.baslik,110,380,1000,100,{rl:'wh',fam:'Playfair Display',weight:700,d:.2})); o.push(TL('baslik2',F.baslik2,110,500,1000,100,{rl:'ac',fam:'Playfair Display',weight:700,it:true,d:.4}));
   o.push(TL('aciklama',F.aciklama,110,625,760,30,{rl:'tx',weight:500,op:.88,d:.7}));
   o.push(R(165,810,104,104,{rl:'ac',st:true,lw:3,r:52,anim:'pop',d:.9})); o.push(I('ok',165,810,50,{rl:'ac',d:1})); o.push(TL('btn',F.btn,245,795,700,34,{rl:'wh',weight:600,d:1})); o.push(TL('tel',F.tel,245,850,700,42,{rl:'ac',d:1}));
  } return o; }});

/* 7 — Üç Özellik Kartı: başlık ve üç kutu, altta beyaz bilgi şeridi */
L.push({id:'kart3',kat:'emlak',ad:'Üç Özellik Kartı',
 pal:[['Mor',{ba:'#4A2A82',ac:'#E8D7FF',tx:'#FFFFFF'}],['Lacivert',{ba:'#14306E',ac:'#8FC3FF',tx:'#FFFFFF'}],['Zümrüt',{ba:'#0F4A3A',ac:'#9FE3C4',tx:'#FFFFFF'}],['Bordo',{ba:'#6B1428',ac:'#FFC8B8',tx:'#FFFFFF'}]],
 alan:[['baslik','Başlık','Doğru Yerde,'],['baslik2','Başlık 2','Doğru Yatırım'],['alt','Alt yazı','Doğru lokasyonda, güven veren bir yaşam fırsatı.'],['f0','Kutu 1','Değer kazanan lokasyon'],['f1','Kutu 2','Güvenli ve kalıcı yatırım'],['f2','Kutu 3','Yüksek kira potansiyeli'],['tel','Telefon','0 212 000 00 00'],['yer','Konum','Örnek Şehir']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[],ik=['konum','kalkan','anahtar'];
  if(D){
   o.push(G('v',.5,0,.68)); o.push(G('v',.72,1,.7));
   o.push(TL('baslik',F.baslik,70,255,940,88,{rl:'wh'})); o.push(TL('baslik2',F.baslik2,70,360,940,88,{rl:'ac',d:.15})); o.push(TL('alt',F.alt,70,475,860,32,{rl:'tx',weight:500,op:.92,d:.3}));
   [760,930,1100].forEach(function(y,j){ o.push(R(400,y,660,130,{rl:'ba',op:.9,r:20,anim:'kay',d:.4+j*.15})); o.push(I(ik[j],140,y,66,{rl:'ac',d:.5+j*.15})); o.push(TL('f'+j,F['f'+j],205,y,490,34,{rl:'tx',weight:600,d:.5+j*.15})); });
   o.push(R(540,1640,940,112,{rl:'wh',op:.97,r:56,anim:'belir',d:1})); o.push(I('telefon',160,1640,50,{rl:'ba',d:1.1})); o.push(TL('tel',F.tel,215,1640,400,40,{rl:'ink',d:1.1})); o.push(I('konum',650,1640,44,{rl:'ba',d:1.1})); o.push(TL('yer',F.yer,705,1640,300,30,{rl:'ink',weight:600,d:1.1}));
  } else {
   o.push(G('h',.6,0,.7)); o.push(G('v',.75,1,.5));
   o.push(TL('baslik',F.baslik,100,190,900,84,{rl:'wh'})); o.push(TL('baslik2',F.baslik2,100,292,900,84,{rl:'ac',d:.15})); o.push(TL('alt',F.alt,100,395,780,30,{rl:'tx',weight:500,op:.92,d:.3}));
   [540,665,790].forEach(function(y,j){ o.push(R(480,y,760,104,{rl:'ba',op:.9,r:20,anim:'kay',d:.4+j*.15})); o.push(I(ik[j],160,y,54,{rl:'ac',d:.5+j*.15})); o.push(TL('f'+j,F['f'+j],220,y,580,30,{rl:'tx',weight:600,d:.5+j*.15})); });
   o.push(R(960,985,1500,92,{rl:'wh',op:.97,r:46,anim:'belir',d:1})); o.push(I('telefon',330,985,44,{rl:'ba',d:1.1})); o.push(TL('tel',F.tel,385,985,420,38,{rl:'ink',d:1.1})); o.push(I('konum',1100,985,40,{rl:'ba',d:1.1})); o.push(TL('yer',F.yer,1155,985,500,30,{rl:'ink',weight:600,d:1.1}));
  } return o; }});

/* 8 — Beyaz Kart: videonun yarısını açık bırakan beyaz bilgi alanı */
L.push({id:'beyaz',kat:'emlak',ad:'Beyaz Bilgi Kartı',
 pal:[['Lacivert',{ba:'#142B52',ac:'#C9A15B',tx:'#FFFFFF'}],['Yeşil',{ba:'#143C2E',ac:'#C9A15B',tx:'#FFFFFF'}],['Bordo',{ba:'#5A1426',ac:'#D9A66A',tx:'#FFFFFF'}]],
 alan:[['web','Üst yazı','www.firmaadi.com'],['baslik','Başlık','Konforun ve Şıklığın\nYeni Adresi'],['alt','Alt yazı','Akıllı ev sistemleri, özel peyzaj, 7/24 güvenlik'],['not','Not','Satışa özel lansman fırsatlarını kaçırmayın!'],['tel','Telefon','0 212 000 00 00']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,o=[];
  if(D){
   o.push(R(540,62,1080,124,{rl:'ba',op:.95,anim:'belir'})); o.push(T('web',F.web,540,62,1000,32,{rl:'tx',weight:600,d:.1}));
   o.push(R(540,1560,1080,720,{rl:'wh',op:.97,anim:'kay'}));
   o.push(TL('baslik',F.baslik,70,1345,940,76,{rl:'ba',fam:'Playfair Display',weight:700,d:.3})); o.push(TL('alt',F.alt,70,1500,940,32,{rl:'ink',weight:500,op:.8,d:.45}));
   o.push(R(540,1560,940,3,{rl:'ac'})); o.push(TL('not',F.not,70,1625,940,30,{rl:'ink',weight:600,d:.6}));
   o.push(I('telefon',100,1730,54,{rl:'ac',d:.8})); o.push(TL('tel',F.tel,160,1730,760,56,{rl:'ba',d:.8}));
  } else {
   o.push(R(1500,540,840,1080,{rl:'wh',op:.97,anim:'kay'}));
   o.push(TL('web',F.web,1140,95,700,28,{rl:'ac',weight:600,d:.2}));
   o.push(TL('baslik',F.baslik,1140,330,700,70,{rl:'ba',fam:'Playfair Display',weight:700,d:.3})); o.push(TL('alt',F.alt,1140,515,700,30,{rl:'ink',weight:500,op:.8,d:.45}));
   o.push(R(1500,600,720,3,{rl:'ac'})); o.push(TL('not',F.not,1140,675,700,28,{rl:'ink',weight:600,d:.6}));
   o.push(I('telefon',1170,830,50,{rl:'ac',d:.8})); o.push(TL('tel',F.tel,1230,830,560,46,{rl:'ba',d:.8}));
  } return o; }});

/* ---------- EMLAK (devam): özgün düzenler ---------- */
var PE={
 lac:['Lacivert ve altın',{ba:'#10214A',ac:'#D8B36A',tx:'#F6F0E2'}], zum:['Zümrüt',{ba:'#0F3B33',ac:'#E2C27A',tx:'#F3F1E7'}], bor:['Bordo',{ba:'#4B1020',ac:'#E9C9A0',tx:'#FBF3EA'}],
 sia:['Siyah ve altın',{ba:'#14151A',ac:'#D4A650',tx:'#F5F1E8'}], tur:['Turkuaz',{ba:'#0B2F3A',ac:'#5CCBD0',tx:'#FFFFFF'}], mer:['Mercan',{ba:'#2B0B0F',ac:'#FF6A55',tx:'#FFFFFF'}],
 sar:['Sarı',{ba:'#F2C230',ac:'#1B1B1B',tx:'#1B1B1B'}], mav:['Mavi',{ba:'#1B3A8C',ac:'#FFFFFF',tx:'#FFFFFF'}]
};
function P3(a,b,c){ return [PE[a],PE[b],PE[c]]; }

/* E1 — Yeni İlan: alt bölümde başlık, bilgi hapı, fiyat */
L.push({id:'yeniilan',kat:'emlak',ad:'Yeni İlan',pal:P3('lac','zum','sia'),
 alan:[['etiket','Etiket','YENİ İLAN'],['baslik','Başlık','Şehrin Kalbinde'],['alt','Alt yazı','Işıklı, ferah ve yatırıma uygun daire'],['c0','Bilgi 1','4+1 Oda'],['c1','Bilgi 2','Geniş Balkon'],['c2','Bilgi 3','185 m²'],['fiyat','Fiyat','9.750.000 ₺'],['tel','Telefon','0 212 000 00 00'],['firma','Firma adı','Firma Adı Emlak']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[],ik=['yatak','balkon','bina'];
  if(D){ o.push(G('v',.28,0,.5)); o.push(G('v',.5,1,.92));
   o.push(R(215,235,310,80,{rl:'ac',r:40,anim:'pop'})); o.push(T('etiket',F.etiket,215,235,290,34,{rl:'ba',d:.1}));
   o.push(TL('baslik',F.baslik,80,1180,920,118,{rl:'wh',fam:'Playfair Display',d:.2})); o.push(TL('alt',F.alt,80,1295,920,34,{rl:'tx',weight:500,op:.9,d:.3}));
   o.push(R(540,1430,920,108,{rl:'wh',op:.16,r:54,anim:'belir',d:.5}));
   [215,540,865].forEach(function(cx,j){ o.push(I(ik[j],cx-105,1430,42,{rl:'ac',d:.6+j*.1})); o.push(T('c'+j,F['c'+j],cx+28,1430,230,27,{rl:'wh',weight:600,d:.6+j*.1})); });
   o.push(TL('fiyat',F.fiyat,80,1580,920,96,{rl:'ac',d:.9})); o.push(TL('tel',F.tel,80,1690,920,48,{rl:'wh',d:1})); o.push(TL('firma',F.firma,80,1752,920,30,{rl:'tx',weight:600,op:.85,d:1}));
  } else { o.push(G('h',.62,0,.86));
   o.push(R(250,150,310,76,{rl:'ac',r:38,anim:'pop'})); o.push(T('etiket',F.etiket,250,150,290,32,{rl:'ba',d:.1}));
   o.push(TL('baslik',F.baslik,100,430,1000,120,{rl:'wh',fam:'Playfair Display',d:.2})); o.push(TL('alt',F.alt,100,545,1000,34,{rl:'tx',weight:500,op:.9,d:.3}));
   o.push(R(460,690,720,92,{rl:'wh',op:.16,r:46,anim:'belir',d:.5}));
   [190,460,730].forEach(function(cx,j){ o.push(I(ik[j],cx-98,690,38,{rl:'ac',d:.6+j*.1})); o.push(T('c'+j,F['c'+j],cx+28,690,190,25,{rl:'wh',weight:600,d:.6+j*.1})); });
   o.push(TL('fiyat',F.fiyat,100,845,1000,92,{rl:'ac',d:.9})); o.push(TL('tel',F.tel,100,950,700,46,{rl:'wh',d:1})); o.push(TL('firma',F.firma,100,1010,700,28,{rl:'tx',weight:600,op:.85,d:1}));
  } return o; }});

/* E2 — Piyasa Notu: dev rakam */
L.push({id:'rakam',kat:'emlak',ad:'Piyasa Notu (Dev Rakam)',pal:P3('sia','lac','tur'),
 alan:[['ust','Üst yazı','Bu Ay Konut Fiyatları'],['sayi','Rakam','%12,4'],['alt','Alt yazı','geçen aya göre değişim'],['not','Not','Detaylı piyasa analizi için bize ulaşın.'],['tel','Telefon','0 212 000 00 00'],['firma','Firma adı','Firma Adı Emlak']],
 build:function(F,D){ var h=H(D),T=h.T,R=h.R,I=h.I,G=h.G,o=[];
  if(D){ o.push(R(540,960,1080,1920,{rl:'ba',op:.74})); o.push(G('v',.3,0,.5));
   o.push(I('bina',540,420,96,{rl:'ac'})); o.push(T('ust',F.ust,540,560,940,52,{rl:'tx',weight:600,d:.1}));
   o.push(T('sayi',F.sayi,540,830,1000,330,{rl:'ac',fam:'Bebas Neue',weight:400,d:.25})); o.push(R(540,1020,560,4,{rl:'wh',anim:'belir',d:.5}));
   o.push(T('alt',F.alt,540,1100,900,40,{rl:'wh',weight:500,d:.6}));
   o.push(T('not',F.not,540,1400,860,34,{rl:'tx',weight:500,op:.9,d:.9})); o.push(T('tel',F.tel,540,1560,900,66,{rl:'wh',d:1})); o.push(T('firma',F.firma,540,1640,900,32,{rl:'ac',weight:600,d:1.1}));
  } else { o.push(R(960,540,1920,1080,{rl:'ba',op:.74})); o.push(G('v',.3,0,.5));
   o.push(I('bina',960,175,70,{rl:'ac'})); o.push(T('ust',F.ust,960,270,1400,46,{rl:'tx',weight:600,d:.1}));
   o.push(T('sayi',F.sayi,960,500,1400,300,{rl:'ac',fam:'Bebas Neue',weight:400,d:.25})); o.push(R(960,660,520,4,{rl:'wh',anim:'belir',d:.5}));
   o.push(T('alt',F.alt,960,725,1200,38,{rl:'wh',weight:500,d:.6}));
   o.push(T('not',F.not,960,850,1300,30,{rl:'tx',weight:500,op:.9,d:.9})); o.push(T('tel',F.tel,960,925,900,56,{rl:'wh',d:1})); o.push(T('firma',F.firma,960,990,900,28,{rl:'ac',weight:600,d:1.1}));
  } return o; }});

/* E3 — Danışman Tanıtımı */
L.push({id:'danisman',kat:'emlak',ad:'Danışman Tanıtımı',pal:P3('mav','zum','bor'),
 alan:[['ust','Üst yazı','Gayrimenkul Danışmanınız'],['ad','Ad soyad','Ad Soyad'],['unvan','Ünvan','Lisanslı Gayrimenkul Danışmanı'],['soz','Söz','Hayalinizdeki evi birlikte bulalım.'],['btn','Düğme yazısı','Ücretsiz görüşme için arayın'],['tel','Telefon','0 212 000 00 00'],['firma','Firma adı','Firma Adı Emlak']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[];
  if(D){ o.push(G('v',.45,1,.9));
   o.push(R(540,1530,940,580,{rl:'ba',op:.93,r:40,anim:'kay'})); o.push(R(90,1500,14,380,{rl:'ac',anim:'belir',d:.3}));
   o.push(TL('ust',F.ust,140,1330,820,30,{rl:'ac',weight:600,d:.2})); o.push(TL('ad',F.ad,140,1410,820,78,{rl:'tx',d:.3})); o.push(TL('unvan',F.unvan,140,1485,820,28,{rl:'tx',weight:500,op:.85,d:.4}));
   o.push(TL('soz',F.soz,140,1575,820,38,{rl:'wh',fam:'Playfair Display',it:true,d:.6}));
   o.push(R(540,1648,820,80,{rl:'ac',r:40,anim:'pop',d:.9})); o.push(T('btn',F.btn,540,1648,780,28,{rl:'ba',d:1})); o.push(T('tel',F.tel,540,1740,820,44,{rl:'tx',d:1.1}));
   o.push(TL('firma',F.firma,80,160,920,38,{rl:'wh',weight:600}));
  } else { o.push(G('h',.62,0,.8));
   o.push(TL('firma',F.firma,100,100,900,34,{rl:'wh',weight:600}));
   o.push(R(100,560,10,330,{rl:'ac',anim:'belir',d:.3})); o.push(TL('ust',F.ust,140,420,900,30,{rl:'ac',weight:600,d:.2})); o.push(TL('ad',F.ad,140,505,950,90,{rl:'wh',d:.3})); o.push(TL('unvan',F.unvan,140,585,950,30,{rl:'tx',weight:500,op:.85,d:.4}));
   o.push(TL('soz',F.soz,140,680,950,42,{rl:'wh',fam:'Playfair Display',it:true,d:.6}));
   o.push(R(420,810,660,76,{rl:'ac',r:38,anim:'pop',d:.9})); o.push(T('btn',F.btn,420,810,620,26,{rl:'ba',d:1})); o.push(TL('tel',F.tel,780,810,320,34,{rl:'tx',d:1}));
  } return o; }});

/* E4 — Açık Ev Günü */
L.push({id:'acikev',kat:'emlak',ad:'Açık Ev Günü',pal:P3('zum','mer','lac'),
 alan:[['ust','Üst yazı','Kapılarımız Açık'],['gun','Gün','CUMARTESİ'],['tarih','Tarih','14 Şubat'],['saat','Saat','14.00 – 18.00'],['adres','Adres','Örnek Mah. Örnek Sok. No: 12'],['not','Not','Randevusuz gelebilirsiniz.'],['tel','Telefon','0 212 000 00 00']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,C=h.C,I=h.I,G=h.G,o=[];
  if(D){ o.push(G('v',.4,0,.6)); o.push(G('v',.55,1,.85));
   o.push(I('anahtar',540,230,86,{rl:'ac'})); o.push(T('ust',F.ust,540,350,940,76,{rl:'wh',fam:'Playfair Display',d:.1}));
   o.push(C(540,880,520,{rl:'ac',anim:'pop',d:.2})); o.push(C(540,880,490,{rl:'ba',op:.95,anim:'belir',d:.3}));
   o.push(T('gun',F.gun,540,745,440,40,{rl:'ac',weight:600,d:.4})); o.push(T('tarih',F.tarih,540,860,440,84,{rl:'tx',d:.45})); o.push(T('saat',F.saat,540,985,440,38,{rl:'wh',weight:600,d:.5}));
   o.push(I('konum',140,1330,52,{rl:'ac',d:.7})); o.push(TL('adres',F.adres,205,1330,800,36,{rl:'wh',weight:600,d:.7}));
   o.push(T('not',F.not,540,1450,900,32,{rl:'tx',weight:500,op:.9,d:.9})); o.push(R(540,1600,780,100,{rl:'ac',r:50,anim:'pop',d:1})); o.push(T('tel',F.tel,540,1600,740,48,{rl:'ba',d:1.1}));
  } else { o.push(G('h',.6,0,.8));
   o.push(I('anahtar',130,210,64,{rl:'ac'})); o.push(TL('ust',F.ust,190,210,760,70,{rl:'wh',fam:'Playfair Display',d:.1}));
   o.push(C(1480,540,640,{rl:'ac',anim:'pop',d:.2})); o.push(C(1480,540,606,{rl:'ba',op:.95,anim:'belir',d:.3}));
   o.push(T('gun',F.gun,1480,375,540,44,{rl:'ac',weight:600,d:.4})); o.push(T('tarih',F.tarih,1480,510,540,100,{rl:'tx',d:.45})); o.push(T('saat',F.saat,1480,640,540,42,{rl:'wh',weight:600,d:.5}));
   o.push(I('konum',150,590,46,{rl:'ac',d:.7})); o.push(TL('adres',F.adres,200,590,860,32,{rl:'wh',weight:600,d:.7}));
   o.push(TL('not',F.not,100,690,900,28,{rl:'tx',weight:500,op:.9,d:.9})); o.push(R(410,830,640,88,{rl:'ac',r:44,anim:'pop',d:1})); o.push(T('tel',F.tel,410,830,600,42,{rl:'ba',d:1.1}));
  } return o; }});

/* E5 — Satıldı / Kiralandı */
L.push({id:'satildi',kat:'emlak',ad:'Satıldı – Teşekkürler',pal:P3('sia','zum','lac'),
 alan:[['baslik','Başlık','SATILDI'],['alt','Alt yazı','Hayırlı olsun!'],['not','Not','Güveniniz için teşekkür ederiz. Sıradaki ev sizin olabilir.'],['tel','Telefon','0 212 000 00 00'],['firma','Firma adı','Firma Adı Emlak']],
 build:function(F,D){ var h=H(D),T=h.T,R=h.R,I=h.I,G=h.G,o=[];
  if(D){ o.push(R(540,960,1080,1920,{rl:'ba',op:.55})); o.push(G('v',.3,1,.6));
   o.push(R(540,760,820,260,{rl:'ac',r:20,anim:'pop',d:.1})); o.push(R(540,760,790,230,{rl:'ba',st:true,lw:4,r:14,op:.8,anim:'belir',d:.2})); o.push(T('baslik',F.baslik,540,760,760,170,{rl:'ba',fam:'Bebas Neue',weight:400,d:.25}));
   o.push(I('anahtar',540,1010,80,{rl:'ac',d:.5})); o.push(T('alt',F.alt,540,1130,900,84,{rl:'wh',fam:'Playfair Display',it:true,d:.6}));
   o.push(T('not',F.not,540,1300,820,34,{rl:'tx',weight:500,op:.92,d:.8})); o.push(T('tel',F.tel,540,1540,900,60,{rl:'ac',d:1})); o.push(T('firma',F.firma,540,1610,900,30,{rl:'tx',weight:600,op:.9,d:1.1}));
  } else { o.push(R(960,540,1920,1080,{rl:'ba',op:.55})); o.push(G('v',.3,1,.6));
   o.push(R(960,330,860,210,{rl:'ac',r:20,anim:'pop',d:.1})); o.push(R(960,330,830,182,{rl:'ba',st:true,lw:4,r:14,op:.8,anim:'belir',d:.2})); o.push(T('baslik',F.baslik,960,330,800,140,{rl:'ba',fam:'Bebas Neue',weight:400,d:.25}));
   o.push(I('anahtar',960,540,60,{rl:'ac',d:.5})); o.push(T('alt',F.alt,960,630,1100,76,{rl:'wh',fam:'Playfair Display',it:true,d:.6}));
   o.push(T('not',F.not,960,745,1300,30,{rl:'tx',weight:500,op:.92,d:.8})); o.push(T('tel',F.tel,960,880,900,54,{rl:'ac',d:1})); o.push(T('firma',F.firma,960,945,900,28,{rl:'tx',weight:600,op:.9,d:1.1}));
  } return o; }});

/* E6 — Yatırımlık Arsa */
L.push({id:'arsa',kat:'emlak',ad:'Yatırımlık Arsa',pal:P3('zum','sia','lac'),
 alan:[['etiket','Etiket','SATILIK ARSA'],['baslik','Başlık','İmarlı Yatırım\nFırsatı'],['c0','Bilgi 1','1.250 m²'],['c1','Bilgi 2','Tek Tapu'],['c2','Bilgi 3','Yola Cephe'],['c3','Bilgi 4','Konut İmarlı'],['fiyat','Fiyat','3.400.000 ₺'],['yer','Konum','Örnek İlçe / Örnek Şehir'],['tel','Telefon','0 212 000 00 00']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[],ik=['bina','kalkan','araba','ev'];
  if(D){ o.push(G('v',.35,0,.55)); o.push(G('v',.5,1,.9));
   o.push(R(230,250,380,80,{rl:'ac',r:40,anim:'pop'})); o.push(T('etiket',F.etiket,230,250,350,32,{rl:'ba',d:.1}));
   o.push(TL('baslik',F.baslik,80,540,920,112,{rl:'wh',fam:'Playfair Display',d:.2}));
   [0,1,2,3].forEach(function(j){ var x=80+(j%2)*460, y=1200+Math.floor(j/2)*112; o.push(R(x+210,y,420,90,{rl:'wh',op:.15,r:45,anim:'belir',d:.5+j*.1})); o.push(I(ik[j],x+50,y,40,{rl:'ac',d:.6+j*.1})); o.push(TL('c'+j,F['c'+j],x+95,y,310,27,{rl:'wh',weight:600,d:.6+j*.1})); });
   o.push(TL('fiyat',F.fiyat,80,1500,920,104,{rl:'ac',d:.9})); o.push(I('konum',108,1625,46,{rl:'ac',d:1})); o.push(TL('yer',F.yer,150,1625,850,36,{rl:'wh',weight:600,d:1}));
   o.push(TL('tel',F.tel,80,1730,920,60,{rl:'tx',d:1.1}));
  } else { o.push(G('h',.62,0,.84));
   o.push(R(260,150,380,76,{rl:'ac',r:38,anim:'pop'})); o.push(T('etiket',F.etiket,260,150,350,30,{rl:'ba',d:.1}));
   o.push(TL('baslik',F.baslik,100,350,1100,96,{rl:'wh',fam:'Playfair Display',d:.2}));
   [0,1,2,3].forEach(function(j){ var x=100+(j%2)*400, y=545+Math.floor(j/2)*98; o.push(R(x+190,y,370,80,{rl:'wh',op:.15,r:40,anim:'belir',d:.5+j*.1})); o.push(I(ik[j],x+45,y,36,{rl:'ac',d:.6+j*.1})); o.push(TL('c'+j,F['c'+j],x+85,y,270,24,{rl:'wh',weight:600,d:.6+j*.1})); });
   o.push(TL('fiyat',F.fiyat,100,800,1050,92,{rl:'ac',d:.9})); o.push(I('konum',125,905,42,{rl:'ac',d:1})); o.push(TL('yer',F.yer,170,905,800,32,{rl:'wh',weight:600,d:1}));
   o.push(TL('tel',F.tel,100,985,800,50,{rl:'tx',d:1.1}));
  } return o; }});

/* E7 — Konum Avantajları */
L.push({id:'konum',kat:'emlak',ad:'Konum Avantajları',pal:P3('lac','tur','zum'),
 alan:[['ust','Üst yazı','Her Şey Yakın'],['baslik','Başlık','Ayrıcalıklı Konum'],['m0','Satır 1','Metro  ·  5 dk'],['m1','Satır 2','Hastane  ·  8 dk'],['m2','Satır 3','Alışveriş Merkezi  ·  10 dk'],['m3','Satır 4','Okul  ·  3 dk'],['tel','Telefon','0 212 000 00 00'],['yer','Konum','Örnek Şehir']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[],ik=['tren','bina','araba','ev'];
  if(D){ o.push(G('v',.4,0,.6)); o.push(G('v',.6,1,.55));
   o.push(TL('ust',F.ust,80,250,920,44,{rl:'ac',weight:600})); o.push(TL('baslik',F.baslik,80,345,920,96,{rl:'wh',fam:'Playfair Display',d:.15}));
   o.push(R(540,1250,920,560,{rl:'ba',op:.92,r:36,anim:'kay',d:.3}));
   [1080,1200,1320,1440].forEach(function(y,j){ o.push(I(ik[j],170,y,54,{rl:'ac',d:.5+j*.12})); o.push(TL('m'+j,F['m'+j],245,y,720,34,{rl:'tx',weight:600,d:.5+j*.12})); if(j<3) o.push(R(540,y+60,780,2,{rl:'wh',op:.22,anim:'belir',d:.6+j*.12})); });
   o.push(I('telefon',130,1650,50,{rl:'ac',d:1})); o.push(TL('tel',F.tel,190,1650,500,46,{rl:'wh',d:1})); o.push(I('konum',700,1650,44,{rl:'ac',d:1.1})); o.push(TL('yer',F.yer,750,1650,300,30,{rl:'tx',weight:600,d:1.1}));
  } else { o.push(G('h',.62,0,.84));
   o.push(TL('ust',F.ust,100,200,900,40,{rl:'ac',weight:600})); o.push(TL('baslik',F.baslik,100,290,1000,92,{rl:'wh',fam:'Playfair Display',d:.15}));
   o.push(R(500,660,820,420,{rl:'ba',op:.92,r:32,anim:'kay',d:.3}));
   [525,610,695,780].forEach(function(y,j){ o.push(I(ik[j],165,y,46,{rl:'ac',d:.5+j*.12})); o.push(TL('m'+j,F['m'+j],225,y,640,29,{rl:'tx',weight:600,d:.5+j*.12})); });
   o.push(I('telefon',130,935,44,{rl:'ac',d:1})); o.push(TL('tel',F.tel,185,935,480,42,{rl:'wh',d:1})); o.push(I('konum',650,935,40,{rl:'ac',d:1.1})); o.push(TL('yer',F.yer,700,935,380,28,{rl:'tx',weight:600,d:1.1}));
  } return o; }});

/* E8 — Taksit Fırsatı: köşe rozeti + fiyat bandı */
L.push({id:'taksit',kat:'emlak',ad:'Taksit Fırsatı',pal:P3('bor','lac','sia'),
 alan:[['rozet','Rozet','SINIRLI SÜRE'],['ust','Üst yazı','Düşük Peşinatla'],['baslik','Başlık','Ev Sahibi Olun'],['p','Peşinat','%10 Peşinat'],['t','Taksit','36 Ay Taksit İmkânı'],['fiyat','Fiyat','2.750.000 ₺’den başlayan fiyatlar'],['tel','Telefon','0 212 000 00 00'],['firma','Firma adı','Firma Adı Emlak']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,C=h.C,I=h.I,G=h.G,o=[];
  if(D){ o.push(G('v',.36,0,.62)); o.push(G('v',.5,1,.9));
   o.push(C(870,300,230,{rl:'ac',anim:'pop',d:.15})); o.push(I('yildiz',870,240,44,{rl:'ba',d:.3})); o.push(T('rozet',F.rozet,870,318,200,24,{rl:'ba',weight:700,d:.3}));
   o.push(TL('ust',F.ust,80,380,700,48,{rl:'tx',weight:600})); o.push(TL('baslik',F.baslik,80,490,720,104,{rl:'wh',fam:'Playfair Display',d:.2}));
   o.push(R(300,1300,440,150,{rl:'ac',r:28,anim:'pop',d:.5})); o.push(T('p',F.p,300,1300,400,50,{rl:'ba',d:.6}));
   o.push(R(760,1300,440,150,{rl:'wh',op:.16,r:28,anim:'pop',d:.65})); o.push(T('t',F.t,760,1300,400,40,{rl:'wh',d:.7}));
   o.push(T('fiyat',F.fiyat,540,1470,920,36,{rl:'tx',weight:500,op:.95,d:.9})); o.push(T('tel',F.tel,540,1610,900,72,{rl:'ac',d:1})); o.push(T('firma',F.firma,540,1700,900,32,{rl:'tx',weight:600,op:.9,d:1.1}));
  } else { o.push(G('h',.6,0,.84));
   o.push(C(1000,170,200,{rl:'ac',anim:'pop',d:.15})); o.push(I('yildiz',1000,118,38,{rl:'ba',d:.3})); o.push(T('rozet',F.rozet,1000,188,180,22,{rl:'ba',weight:700,d:.3}));
   o.push(TL('ust',F.ust,100,290,900,44,{rl:'tx',weight:600})); o.push(TL('baslik',F.baslik,100,395,1100,104,{rl:'wh',fam:'Playfair Display',d:.2}));
   o.push(R(320,600,440,130,{rl:'ac',r:26,anim:'pop',d:.5})); o.push(T('p',F.p,320,600,400,46,{rl:'ba',d:.6}));
   o.push(R(790,600,440,130,{rl:'wh',op:.16,r:26,anim:'pop',d:.65})); o.push(T('t',F.t,790,600,400,36,{rl:'wh',d:.7}));
   o.push(TL('fiyat',F.fiyat,100,725,1100,30,{rl:'tx',weight:500,op:.95,d:.9})); o.push(TL('tel',F.tel,100,850,800,64,{rl:'ac',d:1})); o.push(TL('firma',F.firma,100,925,800,30,{rl:'tx',weight:600,op:.9,d:1.1}));
  } return o; }});

/* E9 — Ücretsiz Değerleme */
L.push({id:'degerleme',kat:'emlak',ad:'Ücretsiz Ev Değerleme',pal:P3('mav','sia','zum'),
 alan:[['ust','Üst yazı','Evinizi Satmayı mı Düşünüyorsunuz?'],['baslik','Başlık','Evinizin Değerini Öğrenin'],['m0','Madde 1','Ücretsiz değerleme'],['m1','Madde 2','Bölgeye özel fiyat analizi'],['m2','Madde 3','Hızlı ve güvenli satış'],['btn','Düğme','Hemen Randevu Alın'],['tel','Telefon','0 212 000 00 00'],['firma','Firma adı','Firma Adı Emlak']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[];
  if(D){ o.push(R(540,960,1080,1920,{rl:'ba',op:.7})); o.push(G('v',.3,1,.5));
   o.push(I('ev',540,300,100,{rl:'ac'})); o.push(T('ust',F.ust,540,430,900,38,{rl:'tx',weight:600,d:.1})); o.push(T('baslik',F.baslik,540,640,900,100,{rl:'wh',fam:'Playfair Display',d:.2}));
   [910,1030,1150].forEach(function(y,j){ o.push(R(540,y,880,92,{rl:'wh',op:.14,r:46,anim:'belir',d:.5+j*.13})); o.push(I('tamam',170,y,42,{rl:'ac',d:.6+j*.13})); o.push(TL('m'+j,F['m'+j],225,y,740,32,{rl:'wh',weight:600,d:.6+j*.13})); });
   o.push(R(540,1360,780,104,{rl:'ac',r:52,anim:'pop',d:1})); o.push(T('btn',F.btn,540,1360,740,40,{rl:'ba',d:1.05})); o.push(T('tel',F.tel,540,1500,900,70,{rl:'wh',d:1.15})); o.push(T('firma',F.firma,540,1585,900,32,{rl:'tx',weight:600,op:.9,d:1.2}));
  } else { o.push(R(960,540,1920,1080,{rl:'ba',op:.7})); o.push(G('v',.3,1,.5));
   o.push(I('ev',960,130,70,{rl:'ac'})); o.push(T('ust',F.ust,960,225,1300,34,{rl:'tx',weight:600,d:.1}));
   o.push(T('baslik',F.baslik,960,340,1500,88,{rl:'wh',fam:'Playfair Display',d:.2}));
   [510,610,710].forEach(function(y,j){ o.push(R(960,y,980,76,{rl:'wh',op:.14,r:38,anim:'belir',d:.5+j*.13})); o.push(I('tamam',540,y,36,{rl:'ac',d:.6+j*.13})); o.push(TL('m'+j,F['m'+j],590,y,720,28,{rl:'wh',weight:600,d:.6+j*.13})); });
   o.push(R(960,850,620,92,{rl:'ac',r:46,anim:'pop',d:1})); o.push(T('btn',F.btn,960,850,580,36,{rl:'ba',d:1.05})); o.push(T('tel',F.tel,960,950,900,52,{rl:'wh',d:1.15})); o.push(T('firma',F.firma,960,1012,900,28,{rl:'tx',weight:600,op:.9,d:1.2}));
  } return o; }});

/* E10 — Anahtar Teslim / Hayırlı Olsun */
L.push({id:'anahtar',kat:'emlak',ad:'Anahtar Teslim',pal:P3('bor','sia','zum'),
 alan:[['ust','Üst yazı','Yeni Evinize'],['baslik','Başlık','Hayırlı Olsun'],['musteri','Müşteri adı','Ayşe ve Mehmet Yılmaz'],['not','Not','Güvenle teslim ettik, mutlulukla yaşayın.'],['tel','Telefon','0 212 000 00 00'],['firma','Firma adı','Firma Adı Emlak']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,C=h.C,I=h.I,G=h.G,o=[];
  if(D){ o.push(G('v',.35,0,.5)); o.push(G('v',.5,1,.88));
   o.push(C(540,430,240,{rl:'ac',anim:'pop',d:.1})); o.push(I('anahtar',540,430,120,{rl:'ba',d:.25}));
   o.push(T('ust',F.ust,540,1220,900,52,{rl:'tx',weight:600,d:.3})); o.push(T('baslik',F.baslik,540,1330,950,128,{rl:'wh',fam:'Playfair Display',it:true,d:.4}));
   o.push(R(540,1430,460,4,{rl:'ac',anim:'belir',d:.7})); o.push(T('musteri',F.musteri,540,1500,900,48,{rl:'ac',d:.8})); o.push(T('not',F.not,540,1580,860,32,{rl:'tx',weight:500,op:.9,d:.9}));
   o.push(T('tel',F.tel,540,1710,900,56,{rl:'wh',d:1.1})); o.push(T('firma',F.firma,540,1775,900,28,{rl:'tx',weight:600,op:.85,d:1.15}));
  } else { o.push(G('h',.62,0,.84));
   o.push(C(260,380,220,{rl:'ac',anim:'pop',d:.1})); o.push(I('anahtar',260,380,110,{rl:'ba',d:.25}));
   o.push(TL('ust',F.ust,100,630,900,46,{rl:'tx',weight:600,d:.3})); o.push(TL('baslik',F.baslik,100,745,1100,118,{rl:'wh',fam:'Playfair Display',it:true,d:.4}));
   o.push(R(335,830,470,4,{rl:'ac',anim:'belir',d:.7})); o.push(TL('musteri',F.musteri,100,890,1100,44,{rl:'ac',d:.8})); o.push(TL('not',F.not,100,950,1100,28,{rl:'tx',weight:500,op:.9,d:.9}));
   o.push(TL('tel',F.tel,100,1012,700,40,{rl:'wh',d:1.1})); o.push(TL('firma',F.firma,700,1012,600,26,{rl:'tx',weight:600,op:.85,d:1.15}));
  } return o; }});

/* E11 — Proje Fiyat Listesi */
L.push({id:'fiyatlist',kat:'emlak',ad:'Proje Fiyat Listesi',pal:P3('zum','lac','sia'),
 alan:[['baslik','Başlık','Proje Fiyatları'],['alt','Alt yazı','Teslim: 2027 Aralık'],['t0','Tip 1','1+1'],['a0','Alan 1','65 m²'],['f0','Fiyat 1','1.850.000 ₺'],['t1','Tip 2','2+1'],['a1','Alan 2','95 m²'],['f1','Fiyat 2','2.750.000 ₺'],['t2','Tip 3','3+1'],['a2','Alan 3','135 m²'],['f2','Fiyat 3','3.900.000 ₺'],['tel','Telefon','0 212 000 00 00']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[];
  if(D){ o.push(G('v',.45,0,.62)); o.push(G('v',.6,1,.7));
   o.push(I('bina',540,230,70,{rl:'ac'})); o.push(T('baslik',F.baslik,540,350,940,92,{rl:'wh',fam:'Playfair Display',d:.1})); o.push(T('alt',F.alt,540,445,900,34,{rl:'ac',weight:600,d:.2}));
   [660,870,1080].forEach(function(y,j){ o.push(R(540,y,920,170,{rl:'ba',op:.92,r:30,anim:'kay',d:.3+j*.15})); o.push(TL('t'+j,F['t'+j],120,y-30,260,84,{rl:'ac',d:.4+j*.15})); o.push(TL('a'+j,F['a'+j],120,y+45,260,30,{rl:'tx',weight:500,op:.85,d:.4+j*.15})); o.push(T('f'+j,F['f'+j],690,y,540,48,{rl:'tx',d:.5+j*.15})); });
   o.push(I('telefon',280,1320,54,{rl:'ac',d:1})); o.push(TL('tel',F.tel,345,1320,600,56,{rl:'wh',d:1}));
  } else { o.push(G('h',.6,0,.84));
   o.push(TL('baslik',F.baslik,100,260,1100,100,{rl:'wh',fam:'Playfair Display',d:.1})); o.push(TL('alt',F.alt,100,360,1100,34,{rl:'ac',weight:600,d:.2}));
   [520,650,780].forEach(function(y,j){ o.push(R(560,y,980,112,{rl:'ba',op:.92,r:26,anim:'kay',d:.3+j*.15})); o.push(TL('t'+j,F['t'+j],110,y,200,64,{rl:'ac',d:.4+j*.15})); o.push(TL('a'+j,F['a'+j],330,y,200,30,{rl:'tx',weight:500,op:.85,d:.4+j*.15})); o.push(T('f'+j,F['f'+j],800,y,480,40,{rl:'tx',d:.5+j*.15})); });
   o.push(I('telefon',140,925,46,{rl:'ac',d:1})); o.push(TL('tel',F.tel,195,925,600,48,{rl:'wh',d:1}));
  } return o; }});

/* E12 — Rakamlarla Proje: üç büyük sayı */
L.push({id:'rakamlar',kat:'emlak',ad:'Rakamlarla Proje',pal:P3('lac','sia','tur'),
 alan:[['baslik','Başlık','Rakamlarla Projemiz'],['n0','Sayı 1','240'],['l0','Etiket 1','Konut'],['n1','Sayı 2','12.000'],['l1','Etiket 2','m² Yeşil Alan'],['n2','Sayı 3','24 Ay'],['l2','Etiket 3','Teslim Süresi'],['tel','Telefon','0 212 000 00 00'],['firma','Firma adı','Firma Adı']],
 build:function(F,D){ var h=H(D),T=h.T,R=h.R,G=h.G,o=[];
  if(D){ o.push(R(540,960,1080,1920,{rl:'ba',op:.72})); o.push(G('v',.3,0,.4));
   o.push(T('baslik',F.baslik,540,320,940,88,{rl:'wh',fam:'Playfair Display',d:.1})); o.push(R(540,395,300,4,{rl:'ac',anim:'belir',d:.3}));
   [640,930,1220].forEach(function(y,j){ o.push(T('n'+j,F['n'+j],540,y,940,190,{rl:'ac',fam:'Bebas Neue',weight:400,d:.4+j*.2})); o.push(T('l'+j,F['l'+j],540,y+120,900,40,{rl:'tx',weight:600,d:.5+j*.2})); });
   o.push(T('tel',F.tel,540,1620,900,64,{rl:'wh',d:1.2})); o.push(T('firma',F.firma,540,1700,900,32,{rl:'ac',weight:600,d:1.3}));
  } else { o.push(R(960,540,1920,1080,{rl:'ba',op:.72})); o.push(G('v',.3,0,.4));
   o.push(T('baslik',F.baslik,960,150,1400,84,{rl:'wh',fam:'Playfair Display',d:.1})); o.push(R(960,222,300,4,{rl:'ac',anim:'belir',d:.3}));
   [380,960,1540].forEach(function(cx,j){ o.push(T('n'+j,F['n'+j],cx,480,520,200,{rl:'ac',fam:'Bebas Neue',weight:400,d:.4+j*.2})); o.push(T('l'+j,F['l'+j],cx,610,520,38,{rl:'tx',weight:600,d:.5+j*.2})); });
   o.push(T('tel',F.tel,960,850,900,56,{rl:'wh',d:1.2})); o.push(T('firma',F.firma,960,925,900,30,{rl:'ac',weight:600,d:1.3}));
  } return o; }});

/* E13 — Alt Bant: tur videolarının altına ilan künyesi */
L.push({id:'altbant',kat:'emlak',ad:'İlan Alt Bandı (Tur Videosu)',pal:P3('lac','sia','zum'),
 alan:[['baslik','İlan başlığı','3+1 Bahçe Katı Daire'],['yer','Konum','Örnek Mah. / Örnek İlçe'],['m0','Bilgi 1','120 m²'],['m1','Bilgi 2','3+1'],['m2','Bilgi 3','Kat: 1'],['fiyat','Fiyat','4.200.000 ₺'],['tel','Telefon','0 212 000 00 00']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[];
  if(D){ o.push(G('v',.78,1,.35)); o.push(R(540,1640,980,330,{rl:'ba',op:.93,r:34,anim:'kay'})); o.push(R(120,1640,12,250,{rl:'ac',anim:'belir',d:.3}));
   o.push(TL('baslik',F.baslik,160,1535,860,48,{rl:'tx',d:.3})); o.push(I('konum',185,1595,34,{rl:'ac',d:.4})); o.push(TL('yer',F.yer,225,1595,790,28,{rl:'tx',weight:500,op:.85,d:.4}));
   [250,475,700].forEach(function(cx,j){ o.push(R(cx+10,1680,200,60,{rl:'wh',op:.16,r:30,anim:'belir',d:.5+j*.1})); o.push(T('m'+j,F['m'+j],cx+10,1680,190,24,{rl:'wh',weight:600,d:.5+j*.1})); });
   o.push(TL('fiyat',F.fiyat,160,1765,560,52,{rl:'ac',d:.9})); o.push(I('telefon',770,1765,36,{rl:'ac',d:1})); o.push(TL('tel',F.tel,815,1765,260,26,{rl:'wh',d:1}));
  } else { o.push(G('v',.74,1,.35)); o.push(R(960,930,1760,200,{rl:'ba',op:.93,r:30,anim:'kay'})); o.push(R(130,930,12,150,{rl:'ac',anim:'belir',d:.3}));
   o.push(TL('baslik',F.baslik,170,885,820,44,{rl:'tx',d:.3})); o.push(I('konum',190,945,32,{rl:'ac',d:.4})); o.push(TL('yer',F.yer,230,945,760,26,{rl:'tx',weight:500,op:.85,d:.4}));
   [1060,1260,1460].forEach(function(cx,j){ o.push(R(cx,915,170,56,{rl:'wh',op:.16,r:28,anim:'belir',d:.5+j*.1})); o.push(T('m'+j,F['m'+j],cx,915,160,23,{rl:'wh',weight:600,d:.5+j*.1})); });
   o.push(TL('fiyat',F.fiyat,1050,985,420,40,{rl:'ac',d:.9})); o.push(I('telefon',1530,985,32,{rl:'ac',d:1})); o.push(TL('tel',F.tel,1570,985,300,24,{rl:'wh',d:1}));
  } return o; }});

/* E14 — Sanal Tur Başlığı */
L.push({id:'tur',kat:'emlak',ad:'Daire Turu Girişi',pal:P3('sia','zum','mer'),
 alan:[['ust','Üst yazı','Birlikte Gezelim'],['baslik','Başlık','Daire Turu'],['alt','Alt yazı','4+1 Dubleks · Örnek Mahalle'],['btn','Alt not','Sonuna kadar izleyin, fiyatı öğrenin'],['firma','Firma adı','Firma Adı Emlak']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,C=h.C,I=h.I,G=h.G,o=[];
  if(D){ o.push(G('v',.4,0,.5)); o.push(G('v',.5,1,.8));
   o.push(T('firma',F.firma,540,200,900,38,{rl:'wh',weight:600})); o.push(T('ust',F.ust,540,700,900,52,{rl:'ac',weight:600,d:.1}));
   o.push(T('baslik',F.baslik,540,830,980,140,{rl:'wh',fam:'Playfair Display',d:.2})); o.push(R(540,925,400,4,{rl:'ac',anim:'belir',d:.5}));
   o.push(T('alt',F.alt,540,1000,900,38,{rl:'tx',weight:500,d:.6}));
   o.push(C(540,1230,170,{rl:'ac',anim:'pop',d:.8})); o.push(I('ok',548,1230,76,{rl:'ba',d:.95,sw:2.4}));
   o.push(T('btn',F.btn,540,1420,860,32,{rl:'tx',weight:500,op:.9,d:1.1}));
  } else { o.push(G('h',.5,0,.78));
   o.push(TL('firma',F.firma,100,110,900,34,{rl:'wh',weight:600})); o.push(TL('ust',F.ust,100,380,900,46,{rl:'ac',weight:600,d:.1}));
   o.push(TL('baslik',F.baslik,100,500,1100,130,{rl:'wh',fam:'Playfair Display',d:.2})); o.push(R(320,590,440,4,{rl:'ac',anim:'belir',d:.5}));
   o.push(TL('alt',F.alt,100,655,1100,36,{rl:'tx',weight:500,d:.6}));
   o.push(C(200,810,130,{rl:'ac',anim:'pop',d:.8})); o.push(I('ok',207,810,58,{rl:'ba',d:.95,sw:2.4})); o.push(TL('btn',F.btn,300,810,900,30,{rl:'tx',weight:500,op:.9,d:1.1}));
  } return o; }});

/* ---------- GELİNLİK ---------- */
/* 9 — Yeni Koleksiyon */
L.push({id:'gelin1',kat:'gelinlik',ad:'Yeni Koleksiyon',
 pal:[['Pudra ve altın',{ba:'#3A2A2E',ac:'#E8C9A0',tx:'#FBF3EC'}],['Beyaz ve gül',{ba:'#2B1F25',ac:'#F2B8C6',tx:'#FFFFFF'}],['Şampanya',{ba:'#1F1B16',ac:'#E7D2A6',tx:'#FAF5EA'}],['Bordo',{ba:'#4B1020',ac:'#F0C9A8',tx:'#FFF4EC'}]],
 alan:[['firma','Mağaza adı','MAĞAZA ADI'],['ust','Üst yazı','Yeni Sezon'],['baslik','Başlık','Gelinlik Koleksiyonu'],['alt','Alt yazı','2027 modelleri mağazamızda'],['btn','Düğme','Randevu Alın'],['tel','Telefon','0 (5xx) xxx xx xx'],['adres','Adres','Şehir, Semt']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[];
  if(D){
   o.push(G('v',.42,1,.86)); o.push(G('v',.18,0,.4));
   o.push(I('elbise',540,150,70,{rl:'ac'})); o.push(T('firma',F.firma,540,235,900,36,{rl:'tx',weight:600,d:.1}));
   o.push(T('ust',F.ust,540,1160,900,90,{rl:'ac',fam:'Dancing Script',weight:700,d:.3}));
   o.push(T('baslik',F.baslik,540,1345,900,92,{rl:'wh',fam:'Playfair Display',weight:700,d:.5}));
   o.push(R(540,1500,260,3,{rl:'ac',anim:'belir',d:.8})); o.push(T('alt',F.alt,540,1560,900,34,{rl:'tx',weight:500,op:.92,d:.8}));
   o.push(R(540,1660,520,86,{rl:'ac',st:true,lw:3,r:43,anim:'pop',d:1})); o.push(T('btn',F.btn,540,1660,480,30,{rl:'wh',weight:600,d:1.05}));
   o.push(T('tel',F.tel,540,1768,900,42,{rl:'ac',d:1.15})); o.push(T('adres',F.adres,540,1826,900,28,{rl:'tx',weight:500,op:.85,d:1.2}));
  } else {
   o.push(G('h',.55,0,.85)); o.push(G('v',.7,1,.35));
   o.push(I('elbise',230,130,56,{rl:'ac'})); o.push(T('firma',F.firma,230,205,420,30,{rl:'tx',weight:600,d:.1}));
   o.push(TL('ust',F.ust,120,375,820,80,{rl:'ac',fam:'Dancing Script',weight:700,d:.3}));
   o.push(TL('baslik',F.baslik,120,525,820,86,{rl:'wh',fam:'Playfair Display',weight:700,d:.5}));
   o.push(R(250,640,260,3,{rl:'ac',anim:'belir',d:.8})); o.push(TL('alt',F.alt,120,700,820,30,{rl:'tx',weight:500,op:.92,d:.8}));
   o.push(R(380,810,520,80,{rl:'ac',st:true,lw:3,r:40,anim:'pop',d:1})); o.push(T('btn',F.btn,380,810,480,28,{rl:'wh',weight:600,d:1.05}));
   o.push(TL('tel',F.tel,120,920,600,38,{rl:'ac',d:1.15})); o.push(TL('adres',F.adres,120,975,600,26,{rl:'tx',weight:500,op:.85,d:1.2}));
  } return o; }});

/* 10 — Randevu Günleri (çerçeveli) */
L.push({id:'gelin2',kat:'gelinlik',ad:'Randevu Günleri',
 pal:[['Altın',{ba:'#1E1A18',ac:'#D8B574',tx:'#FBF4E8'}],['Gül',{ba:'#2A1C22',ac:'#F0B7C2',tx:'#FFF4F6'}],['Beyaz',{ba:'#222222',ac:'#FFFFFF',tx:'#FFFFFF'}]],
 alan:[['ust','Üst yazı','ÖZEL GÜNÜNÜZ İÇİN'],['baslik','Başlık','Hayalinizdeki\nGelinliği Bulun'],['alt','Alt yazı','Uzman ekibimizle size özel randevu'],['btn','Düğme','Randevu İçin Arayın'],['tel','Telefon','0 (5xx) xxx xx xx'],['firma','Mağaza adı','MAĞAZA ADI']],
 build:function(F,D){ var h=H(D),T=h.T,R=h.R,I=h.I,G=h.G,o=[];
  if(D){
   o.push(G('v',.38,1,.8)); o.push(G('v',.2,0,.45));
   o.push(R(540,960,980,1760,{rl:'ac',st:true,lw:4,r:0,anim:'belir',d:0})); o.push(R(540,960,950,1730,{rl:'ac',st:true,lw:1.5,r:0,op:.7,anim:'belir',d:.1}));
   o.push(I('kalp',540,230,60,{rl:'ac',d:.2})); o.push(T('firma',F.firma,540,305,800,34,{rl:'tx',weight:600,d:.25}));
   o.push(T('ust',F.ust,540,1190,860,32,{rl:'ac',weight:600,d:.4}));
   o.push(T('baslik',F.baslik,540,1370,860,100,{rl:'wh',fam:'Playfair Display',weight:700,d:.5}));
   o.push(I('takvim',540,1560,56,{rl:'ac',d:.9})); o.push(T('alt',F.alt,540,1640,860,30,{rl:'tx',weight:500,op:.92,d:.9}));
   o.push(R(540,1730,640,84,{rl:'ac',op:.95,r:42,anim:'pop',d:1.05})); o.push(T('btn',F.btn,540,1730,600,29,{rl:'ba',weight:600,d:1.1}));
   o.push(T('tel',F.tel,540,1810,860,40,{rl:'wh',d:1.2}));
  } else {
   o.push(G('v',.5,1,.78)); o.push(G('v',.25,0,.4));
   o.push(R(960,540,1800,980,{rl:'ac',st:true,lw:4,r:0,anim:'belir',d:0})); o.push(R(960,540,1770,950,{rl:'ac',st:true,lw:1.5,r:0,op:.7,anim:'belir',d:.1}));
   o.push(I('kalp',960,115,48,{rl:'ac',d:.2})); o.push(T('firma',F.firma,960,175,800,30,{rl:'tx',weight:600,d:.25}));
   o.push(T('ust',F.ust,960,495,1100,30,{rl:'ac',weight:600,d:.4}));
   o.push(T('baslik',F.baslik,960,645,1300,90,{rl:'wh',fam:'Playfair Display',weight:700,d:.5}));
   o.push(T('alt',F.alt,960,805,1000,28,{rl:'tx',weight:500,op:.92,d:.9}));
   o.push(R(960,900,600,76,{rl:'ac',op:.95,r:38,anim:'pop',d:1.05})); o.push(T('btn',F.btn,960,900,560,27,{rl:'ba',weight:600,d:1.1}));
   o.push(T('tel',F.tel,960,985,800,36,{rl:'wh',d:1.2}));
  } return o; }});

/* 11 — Kampanya (rozetli) */
L.push({id:'gelin3',kat:'gelinlik',ad:'Gelinlik Kampanyası',
 pal:[['Bordo ve krem',{ba:'#6B1428',ac:'#F6E7D2',tx:'#FFFFFF'}],['Gül kurusu',{ba:'#A8566B',ac:'#FFF1EA',tx:'#FFFFFF'}],['Lacivert',{ba:'#14306E',ac:'#F3E3C3',tx:'#FFFFFF'}],['Siyah',{ba:'#15151A',ac:'#E7C98B',tx:'#FFFFFF'}]],
 alan:[['oran','İndirim','%30'],['oranalt','İndirim yazısı','İNDİRİM'],['baslik','Başlık','Gelinlik\nKampanyası'],['alt','Alt yazı','Seçili modellerde geçerli'],['tarih','Tarih','Son gün: 31 Ocak'],['tel','Telefon','0 (5xx) xxx xx xx'],['firma','Mağaza adı','MAĞAZA ADI']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,C=h.C,G=h.G,o=[];
  if(D){
   o.push(G('v',.45,1,.84));
   o.push(C(820,330,330,{rl:'ba',op:.95,anim:'pop',d:.1}));
   o.push(T('oran',F.oran,820,318,300,120,{rl:'wh',fam:'Bebas Neue',weight:400,d:.3})); o.push(T('oranalt',F.oranalt,820,408,260,32,{rl:'ac',weight:600,d:.35}));
   o.push(T('baslik',F.baslik,540,1330,940,150,{rl:'wh',fam:'Playfair Display',weight:700,d:.3}));
   o.push(T('alt',F.alt,540,1545,900,34,{rl:'tx',weight:500,op:.92,d:.6}));
   o.push(R(540,1635,640,80,{rl:'ac',r:40,anim:'pop',d:.8})); o.push(T('tarih',F.tarih,540,1635,600,30,{rl:'ba',weight:600,d:.85}));
   o.push(T('tel',F.tel,540,1745,900,46,{rl:'wh',d:1})); o.push(T('firma',F.firma,540,1805,900,30,{rl:'ac',weight:600,d:1.05}));
  } else {
   o.push(G('h',.55,0,.84));
   o.push(C(1600,300,320,{rl:'ba',op:.95,anim:'pop',d:.1}));
   o.push(T('oran',F.oran,1600,290,300,116,{rl:'wh',fam:'Bebas Neue',weight:400,d:.3})); o.push(T('oranalt',F.oranalt,1600,380,260,30,{rl:'ac',weight:600,d:.35}));
   o.push(TL('baslik',F.baslik,120,380,860,130,{rl:'wh',fam:'Playfair Display',weight:700,d:.3}));
   o.push(TL('alt',F.alt,120,570,860,30,{rl:'tx',weight:500,op:.92,d:.6}));
   o.push(R(330,690,420,72,{rl:'ac',r:36,anim:'pop',d:.8})); o.push(T('tarih',F.tarih,330,690,390,27,{rl:'ba',weight:600,d:.85}));
   o.push(TL('tel',F.tel,120,820,700,42,{rl:'wh',d:1})); o.push(TL('firma',F.firma,120,880,700,28,{rl:'ac',weight:600,d:1.05}));
  } return o; }});

/* ---------- DÜĞÜN MEKANI ---------- */
/* 12 — Mekan Tanıtımı */
L.push({id:'dugun1',kat:'dugun',ad:'Mekan Tanıtımı',
 pal:[['Zümrüt ve altın',{ba:'#10342A',ac:'#E2C27A',tx:'#F6F1E3'}],['Lacivert',{ba:'#10214A',ac:'#E3C384',tx:'#FFFFFF'}],['Pudra',{ba:'#3A2A2E',ac:'#F0C7B6',tx:'#FFF6F0'}],['Siyah ve altın',{ba:'#14151A',ac:'#D8B36A',tx:'#F5F1E8'}]],
 alan:[['firma','Mekan adı','MEKAN ADI'],['ust','Üst yazı','Unutulmaz Bir Gün İçin'],['baslik','Başlık','Hayalinizdeki\nDüğün'],['c0','Özellik 1','1000 Kişilik'],['c1','Özellik 2','Açık Alan'],['c2','Özellik 3','Otopark'],['btn','Düğme','Mekanı Gezin'],['tel','Telefon','0 (5xx) xxx xx xx']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[],ik=['halka','agac','araba'];
  if(D){
   o.push(G('v',.4,1,.86)); o.push(G('v',.15,0,.4));
   o.push(I('kalp',110,170,56,{rl:'ac'})); o.push(TL('firma',F.firma,170,170,760,34,{rl:'wh',weight:600,d:.1}));
   o.push(TL('ust',F.ust,80,1025,920,34,{rl:'ac',weight:600,d:.3}));
   o.push(TL('baslik',F.baslik,80,1215,920,120,{rl:'wh',fam:'Playfair Display',weight:700,d:.4}));
   [190,540,890].forEach(function(cx,j){ o.push(R(cx,1440,310,84,{rl:'wh',op:.16,r:42,anim:'belir',d:.8+j*.1})); o.push(I(ik[j],cx-110,1440,40,{rl:'ac',d:.85+j*.1})); o.push(T('c'+j,F['c'+j],cx+22,1440,220,26,{rl:'wh',weight:600,d:.85+j*.1})); });
   o.push(R(300,1590,480,84,{rl:'ac',r:42,anim:'pop',d:1.1})); o.push(T('btn',F.btn,300,1590,450,29,{rl:'ba',weight:600,d:1.15}));
   o.push(I('telefon',108,1730,48,{rl:'ac',d:1.25})); o.push(TL('tel',F.tel,160,1730,800,46,{rl:'wh',d:1.25}));
  } else {
   o.push(G('h',.58,0,.84));
   o.push(I('kalp',130,110,50,{rl:'ac'})); o.push(TL('firma',F.firma,190,110,700,32,{rl:'wh',weight:600,d:.1}));
   o.push(TL('ust',F.ust,120,330,860,32,{rl:'ac',weight:600,d:.3}));
   o.push(TL('baslik',F.baslik,120,500,860,110,{rl:'wh',fam:'Playfair Display',weight:700,d:.4}));
   [250,520,790].forEach(function(cx,j){ o.push(R(cx,690,250,76,{rl:'wh',op:.16,r:38,anim:'belir',d:.8+j*.1})); o.push(I(ik[j],cx-88,690,34,{rl:'ac',d:.85+j*.1})); o.push(T('c'+j,F['c'+j],cx+18,690,170,23,{rl:'wh',weight:600,d:.85+j*.1})); });
   o.push(R(330,810,440,76,{rl:'ac',r:38,anim:'pop',d:1.1})); o.push(T('btn',F.btn,330,810,410,27,{rl:'ba',weight:600,d:1.15}));
   o.push(I('telefon',140,925,42,{rl:'ac',d:1.25})); o.push(TL('tel',F.tel,190,925,700,40,{rl:'wh',d:1.25}));
  } return o; }});

/* 13 — Rezervasyon (el yazısı başlık) */
L.push({id:'dugun2',kat:'dugun',ad:'Rezervasyon Başladı',
 pal:[['Gül ve altın',{ba:'#3A1F2A',ac:'#F0C7B6',tx:'#FFF6F0'}],['Altın',{ba:'#1B1713',ac:'#E7C98B',tx:'#FBF4E4'}],['Zümrüt',{ba:'#0F3B33',ac:'#E2C27A',tx:'#F3F1E7'}]],
 alan:[['firma','Mekan adı','MEKAN ADI'],['ust','Üst yazı','2027 SEZONU'],['baslik','Başlık','Rezervasyonlar Başladı'],['alt','Alt yazı','Tarihler hızla doluyor'],['btn','Düğme','Ön Rezervasyon'],['tel','Telefon','0 (5xx) xxx xx xx']],
 build:function(F,D){ var h=H(D),T=h.T,R=h.R,I=h.I,G=h.G,o=[];
  if(D){
   o.push(G('v',.38,1,.84)); o.push(G('v',.22,0,.5));
   o.push(I('halka',540,170,78,{rl:'ac'})); o.push(T('firma',F.firma,540,265,900,36,{rl:'tx',weight:600,d:.1}));
   o.push(T('ust',F.ust,540,1090,900,36,{rl:'ac',weight:600,d:.3}));
   o.push(T('baslik',F.baslik,540,1290,940,120,{rl:'wh',fam:'Dancing Script',weight:700,d:.45}));
   o.push(I('takvim',540,1500,58,{rl:'ac',d:.9})); o.push(T('alt',F.alt,540,1575,900,34,{rl:'tx',weight:500,op:.92,d:.9}));
   o.push(R(540,1660,560,88,{rl:'ac',r:44,anim:'pop',d:1.05})); o.push(T('btn',F.btn,540,1660,520,31,{rl:'ba',weight:600,d:1.1}));
   o.push(T('tel',F.tel,540,1768,900,44,{rl:'wh',d:1.2}));
  } else {
   o.push(G('v',.5,1,.8)); o.push(G('v',.25,0,.45));
   o.push(I('halka',960,110,56,{rl:'ac'})); o.push(T('firma',F.firma,960,180,800,30,{rl:'tx',weight:600,d:.1}));
   o.push(T('ust',F.ust,960,520,900,30,{rl:'ac',weight:600,d:.3}));
   o.push(T('baslik',F.baslik,960,645,1500,100,{rl:'wh',fam:'Dancing Script',weight:700,d:.45}));
   o.push(T('alt',F.alt,960,790,900,30,{rl:'tx',weight:500,op:.92,d:.9}));
   o.push(R(960,885,540,76,{rl:'ac',r:38,anim:'pop',d:1.05})); o.push(T('btn',F.btn,960,885,500,28,{rl:'ba',weight:600,d:1.1}));
   o.push(T('tel',F.tel,960,975,800,38,{rl:'wh',d:1.2}));
  } return o; }});

/* 14 — Paket Kartı */
L.push({id:'dugun3',kat:'dugun',ad:'Düğün Paketi',
 pal:[['Lacivert ve altın',{ba:'#10214A',ac:'#E3C384',tx:'#FFFFFF'}],['Zümrüt',{ba:'#0F3B33',ac:'#E2C27A',tx:'#F3F1E7'}],['Bordo',{ba:'#4B1020',ac:'#E9C9A0',tx:'#FBF3EA'}]],
 alan:[['baslik','Başlık','Düğün Paketi'],['p0','Madde 1','Salon kiralama'],['p1','Madde 2','Yemek ve ikram'],['p2','Madde 3','Ses ve ışık'],['p3','Madde 4','Gelin odası'],['fl','Fiyat yazısı','Kişi başı'],['fiyat','Fiyat','950 TL'],['tel','Telefon','0 (5xx) xxx xx xx'],['firma','Mekan adı','MEKAN ADI']],
 build:function(F,D){ var h=H(D),T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[];
  if(D){
   o.push(G('v',.3,0,.55));
   o.push(R(540,1160,940,1220,{rl:'ba',op:.92,r:36,anim:'kay',d:0})); o.push(R(540,1160,910,1190,{rl:'ac',st:true,lw:2,r:28,op:.7,anim:'belir',d:.1}));
   o.push(I('halka',540,640,64,{rl:'ac',d:.3})); o.push(T('baslik',F.baslik,540,740,800,100,{rl:'wh',fam:'Playfair Display',weight:700,d:.35}));
   [900,1010,1120,1230].forEach(function(y,j){ o.push(I('tamam',190,y,46,{rl:'ac',d:.5+j*.12})); o.push(TL('p'+j,F['p'+j],255,y,640,40,{rl:'tx',weight:600,d:.5+j*.12})); });
   o.push(R(540,1330,780,3,{rl:'ac',anim:'belir',d:1})); o.push(T('fl',F.fl,540,1400,800,32,{rl:'tx',weight:500,op:.9,d:1.05})); o.push(T('fiyat',F.fiyat,540,1510,860,120,{rl:'ac',d:1.1}));
   o.push(T('tel',F.tel,540,1640,860,46,{rl:'wh',d:1.2})); o.push(T('firma',F.firma,540,1710,860,28,{rl:'tx',weight:600,op:.85,d:1.25}));
  } else {
   o.push(G('h',.5,0,.7));
   o.push(R(1460,540,820,980,{rl:'ba',op:.92,r:30,anim:'kay',d:0})); o.push(R(1460,540,790,950,{rl:'ac',st:true,lw:2,r:24,op:.7,anim:'belir',d:.1}));
   o.push(I('halka',1460,150,52,{rl:'ac',d:.3})); o.push(T('baslik',F.baslik,1460,235,700,80,{rl:'wh',fam:'Playfair Display',weight:700,d:.35}));
   [345,425,505,585].forEach(function(y,j){ o.push(I('tamam',1130,y,38,{rl:'ac',d:.5+j*.12})); o.push(TL('p'+j,F['p'+j],1185,y,560,32,{rl:'tx',weight:600,d:.5+j*.12})); });
   o.push(R(1460,660,680,3,{rl:'ac',anim:'belir',d:1})); o.push(T('fl',F.fl,1460,715,700,28,{rl:'tx',weight:500,op:.9,d:1.05})); o.push(T('fiyat',F.fiyat,1460,805,760,100,{rl:'ac',d:1.1}));
   o.push(T('tel',F.tel,1460,905,700,40,{rl:'wh',d:1.2})); o.push(T('firma',F.firma,1460,960,700,26,{rl:'tx',weight:600,op:.85,d:1.25}));
  } return o; }});

/* ======== SÜRÜCÜ KURSU ŞABLONLARI (hepsi özgün tasarım) ======== */
IK.direksiyon='M12 21a9 9 0 100-18 9 9 0 000 18zM12 14a2 2 0 100-4 2 2 0 000 4zM12 14v7M10.200 11L3.500 9.500M13.800 11l6.700-1.500';
IK.yagmur='M7 15a4 4 0 01-.5-7.900A5.500 5.500 0 0117 8a3.500 3.500 0 010 7H7zM8 18l-1 2.500M12 18l-1 2.500M16 18l-1 2.500';
IK.motor='M5 18a3 3 0 100-6 3 3 0 000 6zM19 18a3 3 0 100-6 3 3 0 000 6zM8 15h4l3-6h3M12 15l-2.500-6H7M15 9l1.500 6';
IK.saat='M12 21a8 8 0 100-16 8 8 0 000 16zM12 9v4l2.500 2M9 3h6';
IK.kitap='M4 5a2 2 0 012-2h13v15H6a2 2 0 00-2 2V5zM4 20a2 2 0 012-2h13M9 7h6';
IK.belge='M3 6h18v12H3zM7 10h4M7 14h6M15 10h3v4h-3z';
IK.para='M12 21a9 9 0 100-18 9 9 0 000 18zM14.500 9.500c-.5-1-1.500-1.500-2.500-1.500-1.400 0-2.500.800-2.500 1.800s1 1.500 2.500 1.800 2.500.800 2.500 1.800-1.100 1.800-2.500 1.800c-1 0-2-.5-2.500-1.500M12 6.500V8M12 16v1.500';
IK.isik='M9 2h6v20H9zM12 6h.01M12 12h.01M12 18h.01';
var SP=[['Lacivert ve sarı',{ba:'#0F1F4B',ac:'#FFC93C',tx:'#E6ECFA'}],['Kırmızı ve beyaz',{ba:'#8E1620',ac:'#FFFFFF',tx:'#FBE6E8'}],['Siyah ve limon',{ba:'#101317',ac:'#D5F03B',tx:'#ECEFF3'}],['Mavi ve turuncu',{ba:'#0A3768',ac:'#FF8A3D',tx:'#E8F2FF'}],['Yeşil ve altın',{ba:'#0D3A2C',ac:'#F2C14E',tx:'#E8F4EE'}]];
var CUR={kat:'surucu',firma:'Kurs Adı Sürücü Kursu',sp:SP};
function SPal(i){ var a=CUR.sp,k=i%a.length; return a.slice(k).concat(a.slice(0,k)).slice(0,4); }
function fit(t,w,sz,f){ var m=1; String(t).split('\n').forEach(function(l){ m=Math.max(m,l.length); }); return Math.min(sz,Math.floor(w/(m*(f||.62)))); }

function ftC(h,F,o,cx,yT,yF,w,sT){ o.push(h.T('tel',F.tel,cx,yT,w,sT,{rl:'ac',d:1.2})); o.push(h.T('firma',F.firma,cx,yF,w,Math.round(sT*.55),{rl:'tx',weight:600,op:.9,d:1.3})); }
function ftL(h,F,o,x,yT,yF,w,sT){ o.push(h.TL('tel',F.tel,x,yT,w,sT,{rl:'ac',d:1.2})); o.push(h.TL('firma',F.firma,x,yF,w,Math.round(sT*.55),{rl:'tx',weight:600,op:.9,d:1.3})); }
function S(id,ad,pi,alan,fn,op){ L.push({id:id,kat:CUR.kat,ad:ad,pal:SPal(pi),alan:alan.concat([['tel','Telefon','0 (5xx) xxx xx xx'],['firma','Firma adı',CUR.firma]]),build:function(F,D){ return fn(H(D),F,D,op||{}); }}); }

/* ana başlıklı duyuru */
function aHero(h,F,D,op){ var T=h.T,TL=h.TL,R=h.R,G=h.G,o=[],ln=String(F.baslik).split('\n').length,nch=op.ch==null?4:op.ch,cen=!!op.cen,X=cen?T:TL,i,rows=Math.ceil(nch/2);
 if(D){ var sz=fit(F.baslik,920,ln>=3?122:ln==2?146:164,.6),bh=ln*sz*1.18,top=620,yc=top+bh/2,ya=top+bh+60,y0=ya+115;
  o.push(h.G('v',.3,0,.5)); o.push(G('v',.36,1,.95));
  o.push(R(cen?540:340,top-95,520,86,{rl:'ac',r:43,anim:'pop'})); o.push(T('etiket',F.etiket,cen?540:340,top-95,480,36,{rl:'ba',d:.1}));
  o.push(X('baslik',F.baslik,cen?540:80,yc,940,sz,{rl:'wh',fam:op.fam||'Poppins',weight:op.wt||700,d:.2}));
  o.push(X('alt',F.alt,cen?540:80,ya,920,38,{rl:'tx',weight:500,gol:true,d:.35}));
  for(i=0;i<nch;i++){ var cx=i%2?790:290,cy=y0+(i>>1)*100; o.push(R(cx,cy,470,80,{rl:'wh',op:.16,r:40,anim:'belir',d:.5+i*.1})); o.push(T('c'+i,F['c'+i],cx,cy,430,29,{rl:'wh',weight:600,d:.5+i*.1})); }
  var yb=(nch?y0+(rows-1)*100+105:ya+110)+20; o.push(R(540,yb,860,110,{rl:'ac',r:55,anim:'pop',d:.9})); o.push(T('cta',F.cta,540,yb,800,46,{rl:'ba',d:.95}));
  ftC(h,F,o,540,yb+135,yb+205,900,56);
 } else { var sz2=fit(F.baslik,1000,ln>=3?94:ln==2?112:128,.6),bh2=ln*sz2*1.18,top2=250,ya2=top2+bh2+45,y02=ya2+95;
  o.push(G('h',.72,0,.88)); o.push(R(cen?960:330,130,520,78,{rl:'ac',r:39,anim:'pop'})); o.push(T('etiket',F.etiket,cen?960:330,130,480,32,{rl:'ba',d:.1}));
  o.push(X('baslik',F.baslik,cen?960:100,top2+bh2/2,1000,sz2,{rl:'wh',fam:op.fam||'Poppins',weight:op.wt||700,d:.2}));
  o.push(X('alt',F.alt,cen?960:100,ya2,1000,32,{rl:'tx',weight:500,gol:true,d:.35}));
  for(i=0;i<nch;i++){ var cx2=i%2?(cen?1200:810):(cen?720:330),cy2=y02+(i>>1)*88; o.push(R(cx2,cy2,460,70,{rl:'wh',op:.16,r:35,anim:'belir',d:.5+i*.1})); o.push(T('c'+i,F['c'+i],cx2,cy2,420,26,{rl:'wh',weight:600,d:.5+i*.1})); }
  var yb2=(nch?y02+(rows-1)*88+100:ya2+95);
  if(cen){ o.push(R(960,yb2,640,92,{rl:'ac',r:46,anim:'pop',d:.9})); o.push(T('cta',F.cta,960,yb2,600,38,{rl:'ba',d:.95})); ftC(h,F,o,960,yb2+95,yb2+145,900,46); }
  else { o.push(R(380,yb2,560,92,{rl:'ac',r:46,anim:'pop',d:.9})); o.push(T('cta',F.cta,380,yb2,520,38,{rl:'ba',d:.95})); ftL(h,F,o,720,yb2-12,yb2+42,640,48); } } return o; }
var AH=function(a){ var r=[['etiket','Üst etiket',a[0]],['baslik','Başlık (satır için Enter)',a[1]],['alt','Alt yazı',a[2]]]; for(var i=0;i<4;i++) if(a[3+i]) r.push(['c'+i,'Kutu '+(i+1),a[3+i]]); r.push(['cta','Düğme yazısı',a[7]]); return r; };

/* maddeli liste kartı */
function aList(h,F,D,op){ var T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[],j;
 if(D){ o.push(G('v',.2,0,.45)); o.push(R(540,1010,960,1240,{rl:'ba',op:.94,r:44,anim:'kay'})); o.push(R(540,1010,925,1205,{rl:'ac',st:true,lw:2,r:36,op:.55,anim:'belir',d:.1}));
  o.push(I(op.ic,540,520,92,{rl:'ac',d:.25})); o.push(T('baslik',F.baslik,540,690,820,68,{rl:'wh',weight:700,d:.3})); o.push(R(540,810,760,3,{rl:'ac',anim:'belir',d:.4}));
  for(j=0;j<4;j++){ var y=910+j*140; o.push(I('tamam',175,y,54,{rl:'ac',d:.5+j*.12})); o.push(TL('r'+j,F['r'+j],250,y,720,40,{rl:'wh',weight:600,d:.5+j*.12})); }
  o.push(R(540,1430,760,3,{rl:'ac',anim:'belir',d:1})); ftC(h,F,o,540,1510,1572,860,54);
 } else { o.push(G('h',.2,.75,.0)); o.push(R(1400,540,980,980,{rl:'ba',op:.94,r:40,anim:'kay'})); o.push(R(1400,540,950,950,{rl:'ac',st:true,lw:2,r:32,op:.55,anim:'belir',d:.1}));
  o.push(I(op.ic,1400,150,66,{rl:'ac',d:.25})); o.push(T('baslik',F.baslik,1400,255,880,50,{rl:'wh',weight:700,d:.3})); o.push(R(1400,350,800,3,{rl:'ac',anim:'belir',d:.4}));
  for(j=0;j<4;j++){ var y2=445+j*100; o.push(I('tamam',1010,y2,40,{rl:'ac',d:.5+j*.12})); o.push(TL('r'+j,F['r'+j],1065,y2,780,32,{rl:'wh',weight:600,d:.5+j*.12})); }
  o.push(R(1400,825,800,3,{rl:'ac',anim:'belir',d:1})); ftC(h,F,o,1400,893,950,880,44); } return o; }
var AL=function(t,r){ return [['baslik','Başlık',t],['r0','Madde 1',r[0]],['r1','Madde 2',r[1]],['r2','Madde 3',r[2]],['r3','Madde 4',r[3]]]; };

/* büyük rakam / harf */
function aBig(h,F,D,op){ var T=h.T,R=h.R,G=h.G,o=[],bs=op.bsz||360;
 if(D){ var gh=bs*.72,yB=1130-gh/2,yT=yB+bs*.09,fz=fit(F.baslik,940,88,.62); o.push(G('v',.25,0,.55)); o.push(G('v',.4,1,.93));
  o.push(R(540,yB-gh/2-95,540,86,{rl:'ac',r:43,anim:'pop'})); o.push(T('etiket',F.etiket,540,yB-gh/2-95,500,36,{rl:'ba',d:.1}));
  o.push(T('buyuk',F.buyuk,540,yT,980,bs,{rl:'ac',fam:'Bebas Neue',weight:400,anim:'pop',d:.2}));
  o.push(T('baslik',F.baslik,540,1262,940,fz,{rl:'wh',weight:700,d:.5})); o.push(R(540,1335,420,4,{rl:'ac',anim:'belir',d:.7})); o.push(T('alt',F.alt,540,1395,860,40,{rl:'tx',weight:500,gol:true,d:.8}));
  o.push(R(540,1520,860,110,{rl:'ac',r:55,anim:'pop',d:1})); o.push(T('cta',F.cta,540,1520,800,44,{rl:'ba',d:1.05})); ftC(h,F,o,540,1655,1725,900,52);
 } else { var b2=Math.round(bs*.74),gh2=b2*.72,yB2=620-gh2/2,yT2=yB2+b2*.09,fz2=fit(F.baslik,980,70,.62); o.push(G('h',.78,0,.9));
  o.push(R(520,yB2-gh2/2-85,520,76,{rl:'ac',r:38,anim:'pop'})); o.push(T('etiket',F.etiket,520,yB2-gh2/2-85,480,32,{rl:'ba',d:.1}));
  o.push(T('buyuk',F.buyuk,520,yT2,1000,b2,{rl:'ac',fam:'Bebas Neue',weight:400,anim:'pop',d:.2}));
  o.push(T('baslik',F.baslik,520,725,980,fz2,{rl:'wh',weight:700,d:.5})); o.push(T('alt',F.alt,520,795,980,32,{rl:'tx',weight:500,gol:true,d:.8}));
  o.push(R(520,890,600,88,{rl:'ac',r:44,anim:'pop',d:1})); o.push(T('cta',F.cta,520,890,560,36,{rl:'ba',d:1.05})); ftC(h,F,o,520,975,1030,900,42); } return o; }
var AB=function(a){ return [['etiket','Üst etiket',a[0]],['buyuk','Büyük yazı',a[1]],['baslik','Başlık',a[2]],['alt','Alt yazı',a[3]],['cta','Düğme yazısı',a[4]]]; };

/* 4 kutu (ehliyet sınıfları) */
function aGrid(h,F,D){ var T=h.T,TL=h.TL,R=h.R,G=h.G,o=[],i;
 if(D){ o.push(G('v',.25,0,.55)); o.push(G('v',.4,1,.93)); o.push(T('baslik',F.baslik,540,520,940,80,{rl:'wh',weight:700,d:.1})); o.push(T('alt',F.alt,540,610,900,36,{rl:'tx',weight:500,d:.2}));
  for(i=0;i<4;i++){ var cx=i%2?790:290,cy=900+(i>>1)*400; o.push(R(cx,cy,460,370,{rl:'ba',op:.93,r:36,anim:'pop',d:.3+i*.12})); o.push(R(cx,cy,436,346,{rl:'ac',st:true,lw:2,r:28,op:.5,anim:'belir',d:.4+i*.12}));
   o.push(T('k'+i,F['k'+i],cx,cy-35,420,210,{rl:'ac',fam:'Bebas Neue',weight:400,d:.4+i*.12})); o.push(T('l'+i,F['l'+i],cx,cy+110,420,36,{rl:'wh',weight:600,d:.5+i*.12})); }
  ftC(h,F,o,540,1650,1722,900,54);
 } else { o.push(G('v',.3,.0,.0)); o.push(G('v',.5,1,.9)); o.push(TL('baslik',F.baslik,100,150,1200,64,{rl:'wh',weight:700,d:.1})); o.push(TL('alt',F.alt,100,225,1200,32,{rl:'tx',weight:500,d:.2}));
  for(i=0;i<4;i++){ var cx2=300+i*440; o.push(R(cx2,610,410,470,{rl:'ba',op:.93,r:32,anim:'pop',d:.3+i*.12})); o.push(R(cx2,610,388,448,{rl:'ac',st:true,lw:2,r:24,op:.5,anim:'belir',d:.4+i*.12}));
   o.push(T('k'+i,F['k'+i],cx2,565,390,200,{rl:'ac',fam:'Bebas Neue',weight:400,d:.4+i*.12})); o.push(T('l'+i,F['l'+i],cx2,725,390,32,{rl:'wh',weight:600,d:.5+i*.12})); }
  ftL(h,F,o,100,945,1000,900,46); } return o; }

/* adım adım */
function aSteps(h,F,D){ var T=h.T,TL=h.TL,R=h.R,C=h.C,G=h.G,o=[],j;
 if(D){ o.push(G('v',.2,0,.45)); o.push(R(540,1010,960,1280,{rl:'ba',op:.94,r:44,anim:'kay'})); o.push(T('baslik',F.baslik,540,550,820,68,{rl:'wh',weight:700,d:.2})); o.push(R(540,625,760,3,{rl:'ac',anim:'belir',d:.3}));
  for(j=0;j<4;j++){ var y=780+j*165; if(j<3) o.push(R(200,y+82,6,70,{rl:'ac',op:.5,anim:'belir',d:.6+j*.2})); o.push(C(200,y,96,{rl:'ac',anim:'pop',d:.5+j*.2})); o.push(T('n'+j,String(j+1),200,y,90,54,{rl:'ba',fam:'Poppins',weight:700,d:.55+j*.2})); o.push(TL('s'+j,F['s'+j],290,y,660,42,{rl:'wh',weight:600,d:.55+j*.2})); }
  o.push(R(540,1440,760,3,{rl:'ac',anim:'belir',d:1.2})); ftC(h,F,o,540,1520,1582,860,50);
 } else { o.push(G('v',.3,1,.0)); o.push(R(960,790,1840,500,{rl:'ba',op:.94,r:36,anim:'kay'})); o.push(TL('baslik',F.baslik,100,605,1200,56,{rl:'wh',weight:700,d:.2}));
  for(j=0;j<4;j++){ var cx=250+j*470; if(j<3) o.push(R(cx+235,740,330,5,{rl:'ac',op:.5,anim:'belir',d:.6+j*.2})); o.push(C(cx,740,110,{rl:'ac',anim:'pop',d:.5+j*.2})); o.push(T('n'+j,String(j+1),cx,740,100,56,{rl:'ba',fam:'Poppins',weight:700,d:.55+j*.2})); o.push(T('s'+j,F['s'+j],cx,850,420,34,{rl:'wh',weight:600,d:.55+j*.2})); }
  ftL(h,F,o,100,975,1015,800,36); } return o; }

/* soru - cevap */
function aQA(h,F,D){ var T=h.T,R=h.R,C=h.C,G=h.G,o=[];
 if(D){ o.push(G('v',.2,0,.45)); o.push(R(540,1010,960,1240,{rl:'ba',op:.94,r:44,anim:'kay'})); o.push(R(540,1010,925,1205,{rl:'ac',st:true,lw:2,r:36,op:.55,anim:'belir',d:.1}));
  o.push(T('etiket',F.etiket,540,480,800,32,{rl:'ac',weight:600,d:.2})); o.push(C(540,600,104,{rl:'ac',anim:'pop',d:.3})); o.push(T('qs','S',540,600,100,60,{rl:'ba',weight:700,d:.35}));
  o.push(T('soru',F.soru,540,790,820,62,{rl:'wh',fam:'Playfair Display',weight:700,d:.5})); o.push(R(540,975,600,3,{rl:'ac',anim:'belir',d:.8}));
  o.push(C(540,1065,104,{rl:'wh',anim:'pop',d:.9})); o.push(T('qc','C',540,1065,100,60,{rl:'ba',weight:700,d:.95})); o.push(T('cevap',F.cevap,540,1265,820,40,{rl:'tx',weight:600,d:1.1})); ftC(h,F,o,540,1500,1560,860,46);
 } else { o.push(G('h',.2,.75,.0)); o.push(R(1400,540,980,980,{rl:'ba',op:.94,r:40,anim:'kay'})); o.push(R(1400,540,950,950,{rl:'ac',st:true,lw:2,r:32,op:.55,anim:'belir',d:.1}));
  o.push(T('etiket',F.etiket,1400,120,800,28,{rl:'ac',weight:600,d:.2})); o.push(C(1400,205,80,{rl:'ac',anim:'pop',d:.3})); o.push(T('qs','S',1400,205,80,46,{rl:'ba',weight:700,d:.35}));
  o.push(T('soru',F.soru,1400,330,880,50,{rl:'wh',fam:'Playfair Display',weight:700,d:.5})); o.push(R(1400,435,600,3,{rl:'ac',anim:'belir',d:.8}));
  o.push(C(1400,515,80,{rl:'wh',anim:'pop',d:.9})); o.push(T('qc','C',1400,515,80,46,{rl:'ba',weight:700,d:.95})); o.push(T('cevap',F.cevap,1400,655,880,32,{rl:'tx',weight:600,d:1.1})); ftC(h,F,o,1400,885,945,880,42); } return o; }

/* öğrenci yorumu */
function aQuote(h,F,D){ var T=h.T,R=h.R,I=h.I,G=h.G,o=[],j;
 if(D){ o.push(G('v',.2,0,.45)); o.push(R(540,1000,960,1120,{rl:'ba',op:.94,r:44,anim:'kay'})); o.push(R(540,1000,925,1085,{rl:'ac',st:true,lw:2,r:36,op:.55,anim:'belir',d:.1}));
  for(j=0;j<5;j++) o.push(I('yildiz',540+(j-2)*104,620,84,{rl:'ac',sw:2.2,anim:'pop',d:.3+j*.1}));
  o.push(T('yorum',F.yorum,540,910,820,54,{rl:'wh',fam:'Playfair Display',weight:700,it:true,d:.8})); o.push(R(540,1175,420,3,{rl:'ac',anim:'belir',d:1.1}));
  o.push(T('isim',F.isim,540,1255,820,52,{rl:'ac',weight:700,d:1.2})); o.push(T('rol',F.rol,540,1320,820,30,{rl:'tx',weight:500,d:1.25})); ftC(h,F,o,540,1440,1500,860,44);
 } else { o.push(G('h',.2,.75,.0)); o.push(R(1400,540,980,940,{rl:'ba',op:.94,r:40,anim:'kay'})); o.push(R(1400,540,950,910,{rl:'ac',st:true,lw:2,r:32,op:.55,anim:'belir',d:.1}));
  for(j=0;j<5;j++) o.push(I('yildiz',1400+(j-2)*92,155,72,{rl:'ac',sw:2.2,anim:'pop',d:.3+j*.1}));
  o.push(T('yorum',F.yorum,1400,400,880,46,{rl:'wh',fam:'Playfair Display',weight:700,it:true,d:.8})); o.push(R(1400,595,400,3,{rl:'ac',anim:'belir',d:1.1}));
  o.push(T('isim',F.isim,1400,660,880,46,{rl:'ac',weight:700,d:1.2})); o.push(T('rol',F.rol,1400,715,880,28,{rl:'tx',weight:500,d:1.25})); ftC(h,F,o,1400,830,885,880,42); } return o; }

/* büyük slogan + simge */
function aSlogan(h,F,D,op){ var T=h.T,TL=h.TL,R=h.R,I=h.I,G=h.G,o=[],ln=String(F.baslik).split('\n').length;
 if(D){ var sz=fit(F.baslik,900,op.sz||110,.64),bh=ln*sz*1.18,yc=1010,yl=yc+bh/2+50; o.push(G('v',.3,0,.6)); o.push(G('v',.3,1,.95)); o.push(I(op.ic,540,yc-bh/2-190,200,{rl:'ac',sw:1.5,anim:'pop',d:.1}));
  o.push(T('baslik',F.baslik,540,yc,940,sz,{rl:'wh',fam:op.fam||'Poppins',weight:op.wt||700,d:.4})); o.push(R(540,yl,420,4,{rl:'ac',anim:'belir',d:.8}));
  o.push(T('alt',F.alt,540,yl+90,860,42,{rl:'tx',weight:500,gol:true,d:.9})); ftC(h,F,o,540,1640,1708,900,54);
 } else { var sz2=fit(F.baslik,1050,(op.sz||110)*.8,.64),bh2=ln*sz2*1.18,yc2=380,yl2=yc2+bh2/2+45; o.push(G('h',.78,0,.9)); o.push(I(op.ic,260,yc2,230,{rl:'ac',sw:1.5,anim:'pop',d:.1}));
  o.push(TL('baslik',F.baslik,470,yc2,1080,sz2,{rl:'wh',fam:op.fam||'Poppins',weight:op.wt||700,d:.4})); o.push(R(680,yl2,420,4,{rl:'ac',anim:'belir',d:.8}));
  o.push(TL('alt',F.alt,470,yl2+70,1080,36,{rl:'tx',weight:500,gol:true,d:.9})); ftL(h,F,o,470,yl2+190,yl2+255,900,50); } return o; }
var ASL=function(t,a){ return [['baslik','Başlık',t],['alt','Alt yazı',a]]; };

/* tebrik */
function aTebrik(h,F,D){ var T=h.T,R=h.R,C=h.C,G=h.G,o=[],i,cf=[[90,420,40],[960,380,56],[170,640,26],[900,700,34],[60,1000,48],[1010,1060,30],[130,1500,52],[950,1480,36],[260,330,24],[820,280,28],[540,300,20],[70,760,22]];
 if(D){ o.push(G('v',.3,0,.5)); o.push(G('v',.45,1,.92)); cf.forEach(function(c,k){ o.push(C(c[0],c[1],c[2],{rl:k%2?'ac':'wh',op:.85,anim:'pop',d:.2+k*.07})); });
  o.push(R(540,640,560,86,{rl:'ac',r:43,anim:'pop',d:.1})); o.push(T('etiket',F.etiket,540,640,520,36,{rl:'ba',d:.15}));
  o.push(T('baslik',F.baslik,540,860,980,fit(F.baslik,940,230,.58),{rl:'ac',fam:'Dancing Script',weight:700,anim:'pop',d:.3})); o.push(T('isim',F.isim,540,1100,940,fit(F.isim,920,86,.66),{rl:'wh',weight:700,d:.6}));
  o.push(R(540,1200,420,4,{rl:'ac',anim:'belir',d:.8})); o.push(T('alt',F.alt,540,1300,840,42,{rl:'tx',weight:500,d:.9})); ftC(h,F,o,540,1560,1628,900,52);
 } else { o.push(G('h',.72,0,.8)); o.push(G('v',.5,1,.5)); cf.forEach(function(c,k){ o.push(C(150+((c[0]*1.7)|0),c[1]*.9+20,c[2]*.8,{rl:k%2?'ac':'wh',op:.85,anim:'pop',d:.2+k*.07})); });
  o.push(R(960,180,520,78,{rl:'ac',r:39,anim:'pop',d:.1})); o.push(T('etiket',F.etiket,960,180,480,32,{rl:'ba',d:.15}));
  o.push(T('baslik',F.baslik,960,400,1500,fit(F.baslik,1350,200,.58),{rl:'ac',fam:'Dancing Script',weight:700,anim:'pop',d:.3})); o.push(T('isim',F.isim,960,600,1400,fit(F.isim,1300,80,.66),{rl:'wh',weight:700,d:.6}));
  o.push(T('alt',F.alt,960,720,1200,36,{rl:'tx',weight:500,d:.9})); ftC(h,F,o,960,860,915,900,46); } return o; }

/* takvim kartı */
function aTakvim(h,F,D){ var T=h.T,TL=h.TL,R=h.R,G=h.G,o=[];
 if(D){ o.push(G('v',.3,0,.5)); o.push(G('v',.4,1,.93)); o.push(R(540,520,560,86,{rl:'ac',r:43,anim:'pop'})); o.push(T('etiket',F.etiket,540,520,520,34,{rl:'ba',d:.1}));
  o.push(R(540,980,600,640,{rl:'wh',op:.97,r:48,anim:'pop',d:.2})); o.push(R(540,740,600,150,{rl:'ac',r:48,anim:'pop',d:.2})); o.push(R(540,790,600,60,{rl:'ac',anim:'pop',d:.2}));
  o.push(T('ay',F.ay,540,740,560,78,{rl:'ba',weight:700,d:.4})); o.push(T('gun',F.gun,540,975,560,300,{rl:'ba',fam:'Bebas Neue',weight:400,d:.5})); o.push(T('gadi',F.gadi,540,1190,560,48,{rl:'ba',weight:600,d:.6}));
  o.push(T('baslik',F.baslik,540,1420,940,76,{rl:'wh',weight:700,d:.8})); o.push(T('alt',F.alt,540,1540,860,38,{rl:'tx',weight:500,d:.9})); ftC(h,F,o,540,1650,1718,900,50);
 } else { o.push(G('h',.78,0,.88)); o.push(R(360,540,480,640,{rl:'wh',op:.97,r:40,anim:'pop',d:.2})); o.push(R(360,285,480,130,{rl:'ac',r:40,anim:'pop',d:.2})); o.push(R(360,330,480,44,{rl:'ac',anim:'pop',d:.2}));
  o.push(T('ay',F.ay,360,285,440,62,{rl:'ba',weight:700,d:.4})); o.push(T('gun',F.gun,360,515,440,250,{rl:'ba',fam:'Bebas Neue',weight:400,d:.5})); o.push(T('gadi',F.gadi,360,745,440,40,{rl:'ba',weight:600,d:.6}));
  o.push(R(1230,200,520,76,{rl:'ac',r:38,anim:'pop'})); o.push(T('etiket',F.etiket,1230,200,480,30,{rl:'ba',d:.1}));
  o.push(TL('baslik',F.baslik,760,420,1080,88,{rl:'wh',weight:700,d:.8})); o.push(TL('alt',F.alt,760,560,1080,36,{rl:'tx',weight:500,d:.9})); ftL(h,F,o,760,720,785,1000,56); } return o; }

/* iletişim / randevu */
function aIlet(h,F,D){ var T=h.T,TL=h.TL,R=h.R,C=h.C,I=h.I,G=h.G,o=[];
 if(D){ o.push(G('v',.3,0,.55)); o.push(G('v',.35,1,.94)); o.push(C(540,640,210,{rl:'ac',anim:'pop',d:.1})); o.push(I('telefon',540,640,112,{rl:'ba',sw:2,d:.3}));
  o.push(T('baslik',F.baslik,540,860,900,100,{rl:'wh',weight:700,d:.4})); o.push(T('tel',F.tel,540,1030,960,96,{rl:'ac',d:.6})); o.push(R(540,1120,500,4,{rl:'ac',anim:'belir',d:.8}));
  o.push(I('konum',150,1230,50,{rl:'ac',d:.9})); o.push(TL('yer',F.yer,215,1230,800,38,{rl:'wh',weight:600,d:.9})); o.push(I('saat',150,1330,50,{rl:'ac',d:1})); o.push(TL('saat',F.saat,215,1330,800,38,{rl:'wh',weight:600,d:1}));
  o.push(T('firma',F.firma,540,1500,940,46,{rl:'tx',weight:700,d:1.2}));
 } else { o.push(G('h',.78,0,.9)); o.push(C(250,380,230,{rl:'ac',anim:'pop',d:.1})); o.push(I('telefon',250,380,124,{rl:'ba',sw:2,d:.3}));
  o.push(TL('baslik',F.baslik,470,270,1300,88,{rl:'wh',weight:700,d:.4})); o.push(TL('tel',F.tel,470,410,1300,100,{rl:'ac',d:.6}));
  o.push(I('konum',495,560,46,{rl:'ac',d:.9})); o.push(TL('yer',F.yer,550,560,1200,36,{rl:'wh',weight:600,d:.9})); o.push(I('saat',495,640,46,{rl:'ac',d:1})); o.push(TL('saat',F.saat,550,640,1200,36,{rl:'wh',weight:600,d:1}));
  o.push(TL('firma',F.firma,470,780,1300,42,{rl:'tx',weight:700,d:1.2})); } return o; }

/* —— şablonlar —— */
S('s_kayit','Ders Kayıtları Başladı',0,AH(['YENİ DÖNEM','DERS\nKAYITLARI\nBAŞLADI!','A ve B sınıfı ehliyet kursu','A SINIFI EHLİYET','B SINIFI EHLİYET','Esnek ders saatleri','Deneyimli eğitmenler','HEMEN KAYIT OL']),aHero);
S('s_gec','Geç Kalma',1,AH(['FIRSATI KAÇIRMA','EHLİYET İÇİN\nGEÇ KALMA!','Kontenjanlar sınırlıdır, yerini şimdi ayırt.','B SINIFI','A SINIFI','Taksit imkanı','Hafta sonu grupları','YERİNİ AYIRT']),aHero,{cen:true});
S('s_asinif','A Sınıfı Ehliyet',2,AB(['MOTOSİKLET','A','SINIFI EHLİYET','Motosiklet ehliyeti için kayıtlar açık','HEMEN KAYIT OL']),aBig,{bsz:600});
S('s_bsinif','B Sınıfı Ehliyet',3,AB(['OTOMOBİL','B','SINIFI EHLİYET','Otomobil ehliyeti için kayıtlar açık','HEMEN KAYIT OL']),aBig,{bsz:600});
S('s_siniflar','Ehliyet Sınıfları',4,[['baslik','Başlık','EHLİYET SINIFLARI'],['alt','Alt yazı','Hangi sınıfı almak istiyorsun?'],['k0','Harf 1','A'],['l0','Yazı 1','Motosiklet'],['k1','Harf 2','B'],['l1','Yazı 2','Otomobil'],['k2','Harf 3','C'],['l2','Yazı 3','Kamyon'],['k3','Harf 4','D'],['l3','Yazı 4','Otobüs']],aGrid);
S('s_kampanya','Kampanya',1,AB(['KAMPANYA','%20','İNDİRİM','Bu aya özel kayıtlarda geçerli','FIRSATI KAÇIRMA']),aBig,{bsz:380});
S('s_taksit','Taksit İmkanı',3,AB(['KOLAY ÖDEME','12','TAKSİT İMKANI','Kredi kartına taksitle ödeme','DETAYLI BİLGİ']),aBig,{bsz:420});
S('s_basari','Sınav Başarısı',0,AB(['BAŞARIMIZ','%90','SINAV BAŞARISI','Sen de aramıza katıl','KAYIT OL']),aBig,{bsz:380});
S('s_yagmur','Yağışlı Havada Dikkat',3,AL('YAĞIŞLI HAVADA\nDİKKAT ET',['Hızını azalt','Takip mesafesini artır','Farlarını yak','Ani fren yapma']),aList,{ic:'yagmur'});
S('s_takip','Güvenli Takip Mesafesi',0,AL('GÜVENLİ TAKİP\nMESAFESİ',['3 saniye kuralını uygula','Yağmurda mesafeyi artır','Öndeki aracın fren lambasına bak','Telefonla ilgilenme']),aList,{ic:'araba'});
S('s_motor','Motosiklette Güvenlik',2,AL('MOTOSİKLETTE\nGÜVENLİK',['Kaskını mutlaka tak','Koruyucu ekipman giy','Işıklarını kontrol et','Hızını yola göre ayarla']),aList,{ic:'motor'});
S('s_evrak','Kayıt Evrakları',4,AL('KAYIT İÇİN\nGEREKLİ EVRAKLAR',['Nüfus cüzdanı fotokopisi','Sağlık raporu','Vesikalık fotoğraf','Öğrenim belgesi']),aList,{ic:'belge'});
S('s_teorik','Teorik Sınav Hazırlık',1,AL('TEORİK SINAVA\nHAZIRLIK',['Deneme sınavları','Konu anlatımları','Soru çözüm saatleri','Eğitmen desteği']),aList,{ic:'kitap'});
S('s_adimlar','Ehliyete 4 Adım',4,[['baslik','Başlık','EHLİYETE 4 ADIM'],['s0','Adım 1','Kayıt ol'],['s1','Adım 2','Teorik eğitim'],['s2','Adım 3','Direksiyon eğitimi'],['s3','Adım 4','Sınav ve ehliyet']],aSteps);
S('s_sss','Sık Sorulan Soru',2,[['etiket','Üst yazı','SIK SORULAN SORULAR'],['soru','Soru','Kaç ders almam gerekir?'],['cevap','Cevap','Ders sayısı adayın ilerlemesine göre belirlenir. Eğitmenin sana yol gösterir.']],aQA);
S('s_yorum','Öğrenci Yorumu',3,[['yorum','Yorum','Eğitmenler çok ilgiliydi, ilk sınavda geçtim. Herkese tavsiye ederim.'],['isim','Ad Soyad','Ayşe K.'],['rol','Alt yazı','B sınıfı mezunumuz']],aQuote);
S('s_kemer','Emniyet Kemeri',1,ASL('EMNİYET KEMERİ\nHAYAT KURTARIR','Yola çıkmadan önce tak, herkes için tak.'),aSlogan,{ic:'kalkan',sz:118});
S('s_gece','Gece Sürüşü',2,ASL('GECE SÜRÜŞÜNDE\nDİKKAT','Farlarını doğru ayarla, hızını düşür.'),aSlogan,{ic:'saat',sz:118});
S('s_aliskanlik','Güvenli Sürüş',4,ASL('GÜVENLİ SÜRÜŞ\nBİR ALIŞKANLIKTIR','Her yolculukta kurallara uy.'),aSlogan,{ic:'direksiyon',sz:114,fam:'Playfair Display'});
S('s_randevu','Randevu Al',0,[['baslik','Başlık','RANDEVU AL'],['yer','Adres','Dikmen / Ankara'],['saat','Çalışma saatleri','Hafta içi 09.00 - 18.00']],aIlet);
S('s_donem','Yeni Dönem',3,[['etiket','Üst etiket','YENİ DÖNEM BAŞLIYOR'],['ay','Ay','OCAK'],['gun','Gün','15'],['gadi','Gün adı','Pazartesi'],['baslik','Başlık','GRUP KAYITLARI\nDEVAM EDİYOR'],['alt','Alt yazı','Kontenjanlar sınırlıdır']],aTakvim);
S('s_direksiyon','Direksiyon Eğitimi',0,AH(['UYGULAMALI EĞİTİM','DİREKSİYON\nEĞİTİMİ','Deneyimli eğitmenlerle güvenle öğren','Şehir içi sürüş','Park etme','Yokuş kalkış','Sınav parkuru','RANDEVU AL']),aHero,{fam:'Bebas Neue',wt:400});
S('s_src','SRC Belgesi',4,AH(['MESLEKİ YETERLİLİK','SRC\nBELGESİ','Profesyonel sürücülük için ilk adım','Yolcu taşımacılığı','Eşya taşımacılığı','Tehlikeli madde','Sınav hazırlığı','BİLGİ AL']),aHero);
S('s_kis','Kış Gelmeden',2,AH(['FAZLA DÜŞÜNME','KIŞ GELMEDEN\nKAYIT OL','Soğuk havalar gelmeden ehliyetini al','','','','','HEMEN ARA']),aHero,{ch:0,cen:true});
S('s_yariyil','Yarıyıl Tatili',3,AH(['ÖĞRENCİLERE ÖZEL','YARIYIL\nTATİLİNDE\nEHLİYET AL','Tatilini değerlendir, ehliyetini al','Hafta içi grupları','Hafta sonu grupları','Öğrenci indirimi','Taksit imkanı','KAYIT OL']),aHero);
S('s_ehliyet','Ehliyetini Aldı',1,[['etiket','Üst etiket','EHLİYETİNİ ALDI'],['baslik','Başlık','Tebrikler!'],['isim','Ad Soyad','Ad Soyad'],['alt','Alt yazı','Güvenli yolculuklar dileriz!']],aTebrik);
S('s_ozelgun','Özel Gün Kutlama',0,[['etiket','Tarih','30 KASIM'],['baslik','Başlık','Kutlu Olsun'],['isim','Gün adı','DÜNYA ŞOFÖRLER GÜNÜ'],['alt','Alt yazı','Yolların emektarlarına teşekkürler.']],aTebrik);

var AG=function(t,a,p){ var r=[['baslik','Başlık',t],['alt','Alt yazı',a]]; for(var i=0;i<4;i++){ r.push(['k'+i,'Büyük yazı '+(i+1),p[i][0]]); r.push(['l'+i,'Yazı '+(i+1),p[i][1]]); } return r; };
var AS4=function(t,s){ return [['baslik','Başlık',t],['s0','Adım 1',s[0]],['s1','Adım 2',s[1]],['s2','Adım 3',s[2]],['s3','Adım 4',s[3]]]; };
var AQA=function(q,a){ return [['etiket','Üst yazı','SIK SORULAN SORULAR'],['soru','Soru',q],['cevap','Cevap',a]]; };
var AQ=function(y,i,r){ return [['yorum','Yorum',y],['isim','Ad Soyad',i],['rol','Alt yazı',r]]; };
var AT=function(a){ return [['etiket','Üst etiket',a[0]],['baslik','Başlık',a[1]],['isim','Ad / yazı',a[2]],['alt','Alt yazı',a[3]]]; };
var AK=function(a){ return [['etiket','Üst etiket',a[0]],['ay','Ay',a[1]],['gun','Gün',a[2]],['gadi','Gün adı',a[3]],['baslik','Başlık',a[4]],['alt','Alt yazı',a[5]]]; };
var AI=function(b,y,s){ return [['baslik','Başlık',b],['yer','Adres',y],['saat','Çalışma saatleri',s]]; };
function KAT(kat,firma,sp){ CUR={kat:kat,firma:firma,sp:sp}; }
var P=function(n,ba,ac,tx){ return [n,{ba:ba,ac:ac,tx:tx}]; };

/* ===== EMLAK (yeni) ===== */
KAT('emlak','Emlak Ofisi Adı',[P('Lacivert ve altın','#10214A','#D8B36A','#F6F0E2'),P('Zümrüt','#0F3B33','#E2C27A','#F3F1E7'),P('Bordo','#4B1020','#E9C9A0','#FBF3EA'),P('Siyah ve altın','#14151A','#D4A650','#F5F1E8'),P('Mavi ve turuncu','#0E2F57','#FF9A3D','#EAF2FB')]);
S('e_satilik2','Satılık Daire (Kutulu)',0,AH(['SATILIK','SATILIK\nDAİRE','Merkezi konumda, kullanışlı yaşam alanı','3+1','120 m²','Asansörlü','Otoparklı','DETAYLI BİLGİ']),aHero);
S('e_kiralik2','Kiralık Daire (Kutulu)',4,AH(['KİRALIK','KİRALIK\nDAİRE','Hemen taşınmaya hazır','2+1','Site içi','Metroya yakın','Güvenlikli','HEMEN ARA']),aHero,{cen:true});
S('e_firsat','Fırsat Daire',2,AB(['FIRSAT DAİRE','%15','İNDİRİM FIRSATI','Sınırlı sayıda dairede geçerli','BİLGİ AL']),aBig,{bsz:380});
S('e_yeniproje','Yeni Proje Satışta',1,AH(['YENİ PROJE','YENİ PROJE\nSATIŞTA','Modern mimari, geniş sosyal alanlar','Kapalı otopark','Güvenlik','Spor salonu','Çocuk parkı','RANDEVU AL']),aHero,{fam:'Bebas Neue',wt:400});
S('e_oda','Daire Tipleri',3,AG('DAİRE TİPLERİ','Sana uygun olanı seç',[['1+1','Başlangıç'],['2+1','Genç aile'],['3+1','Geniş aile'],['4+1','Dubleks']]),aGrid);
S('e_alirken','Ev Alırken Dikkat',0,AL('EV ALIRKEN\nDİKKAT EDİLECEKLER',['Tapu durumunu kontrol et','Konum ve ulaşımı incele','Yapı yaşı ve denetimi','Aidat ve giderleri sor']),aList,{ic:'ev'});
S('e_tapu','Tapu İşlemleri',1,AL('TAPU İŞLEMLERİ\nİÇİN GEREKLİ',['Nüfus cüzdanı','Vesikalık fotoğraf','DASK poliçesi','Tapu harcı makbuzu']),aList,{ic:'belge'});
S('e_kredi','Konut Kredisi Hazırlık',4,AL('KONUT KREDİSİ\nİÇİN HAZIRLIK',['Gelir belgeni hazırla','Kredi notunu kontrol et','Peşinatını belirle','Bankaları karşılaştır']),aList,{ic:'para'});
S('e_bolge','Bölge Avantajları',2,AL('BU BÖLGEDE\nNEDEN YAŞAMALI?',['Metro ve toplu ulaşım','Okul ve hastaneler','Alışveriş merkezleri','Park ve yeşil alan']),aList,{ic:'konum'});
S('e_satis4','Evini 4 Adımda Sat',3,AS4('EVİNİ 4 ADIMDA SAT',['Ücretsiz değerleme','Fotoğraf ve ilan','Alıcı görüşmeleri','Tapu ve teslim']),aSteps);
S('e_alis4','Ev Alma 4 Adım',0,AS4('EV ALMA 4 ADIM',['İhtiyacını belirle','Evleri birlikte gez','Fiyatı görüş','Tapuyu devral']),aSteps);
S('e_sss','Sık Sorulan Soru',1,AQA('Evimi satmak ne kadar sürer?','Fiyat ve konuma göre değişir. Ücretsiz değerleme ile süreyi birlikte planlarız.'),aQA);
S('e_sss2','Sık Sorulan Soru 2',4,AQA('Komisyon ne zaman ödenir?','Satış tapuda tamamlandığında ödenir. Öncesinde ücret almayız.'),aQA);
S('e_yorum','Müşteri Yorumu',2,AQ('Evimizi kısa sürede sattılar, süreci çok rahat yönettiler. Teşekkürler.','Mehmet B.','Evini satan müşterimiz'),aQuote);
S('e_yorum2','Müşteri Yorumu 2',3,AQ('Hayalimizdeki evi birlikte bulduk, her adımda yanımızdaydılar.','Zeynep ve Ali','Ev sahibi olan müşterimiz'),aQuote);
S('e_hayal','Hayalindeki Ev',0,ASL('HAYALİNDEKİ EV\nBURADA','Birlikte bulalım.'),aSlogan,{ic:'ev',sz:118});
S('e_yatirim','Gayrimenkul Yatırımı',3,ASL('GAYRİMENKUL\nGELECEK YATIRIMDIR','Doğru yatırımı birlikte seçelim.'),aSlogan,{ic:'bina',sz:110,fam:'Playfair Display'});
S('e_anahtar','Anahtar Teslimi',1,AT(['ANAHTAR TESLİMİ','Hayırlı Olsun!','Ad Soyad','Yeni evinizde mutlu günler dileriz!']),aTebrik);
S('e_yeniyil','Yeni Yıl',4,AT(['YENİ YIL','Mutlu Yıllar','2027','Yeni yılda yeni evlere!']),aTebrik);
S('e_randevu','Randevu Al',2,AI('RANDEVU AL','Çankaya / Ankara','Hafta içi 09.00 - 19.00'),aIlet);
S('e_acikev2','Açık Ev Günü (Takvim)',1,AK(['AÇIK EV GÜNÜ','ŞUBAT','10','Cumartesi','KAPILAR AÇIK','Gel, evi yerinde gör']),aTakvim);
S('e_arsa2','İmarlı Arsa',3,AB(['YATIRIMLIK','İMAR','İMARLI ARSA','Tapu hazır, hemen devir','BİLGİ AL']),aBig,{bsz:330});
S('e_dukkan','Satılık Dükkan',0,AH(['TİCARİ','SATILIK\nDÜKKAN','Işlek caddede, yüksek kazanç','Köşe başı','Geniş vitrin','Depolu','Kiracılı','BİLGİ AL']),aHero);
S('e_taksit2','Vade Fırsatı',4,AB(['KOLAY ÖDEME','36','AY VADE FIRSATI','Peşinat ve taksit seçenekleri','DETAYLI BİLGİ']),aBig,{bsz:420});
S('e_deger','Ücretsiz Değerleme',2,AH(['ÜCRETSİZ','EVİNİN DEĞERİ\nNE KADAR?','Uzman ekibimizle ücretsiz değerleme','','','','','DEĞERLEME İSTE']),aHero,{ch:0,cen:true});

/* ===== GELİNLİK ===== */
KAT('gelinlik','Gelinlik Mağaza Adı',[P('Gül ve şampanya','#4A1F33','#F4C7A1','#FBEFEA'),P('Pudra pembe','#5A2A3C','#FFD9E0','#FFF1F3'),P('Zümrüt ve altın','#10352E','#E8CB8A','#EFF5EE'),P('Lacivert ve gümüş','#141E3C','#D9DEE8','#EEF1F7'),P('Siyah ve altın','#17141A','#E3C088','#F6EFE4')]);
S('g_yeni','Yeni Koleksiyon',0,AH(['YENİ SEZON','2027 GELİNLİK\nKOLEKSİYONU','Hayalindeki gelinliği bizimle bul','Prenses model','Balık model','A kesim','Dantelli','RANDEVU AL']),aHero,{fam:'Playfair Display'});
S('g_randevu','Deneme Randevusu',1,AH(['RANDEVU','GELİNLİK DENEME\nRANDEVUSU','Sana özel deneme saati ayırıyoruz','','','','','RANDEVU AL']),aHero,{ch:0,cen:true});
S('g_indirim','Sezon Sonu İndirimi',2,AB(['SEZON SONU','%30','İNDİRİM','Seçili gelinliklerde geçerli','FIRSATI YAKALA']),aBig,{bsz:380});
S('g_kiralik','Kiralık Gelinlikler',3,AH(['KİRALIK','KİRALIK\nGELİNLİKLER','Bütçene uygun, şık seçenekler','Prova dahil','Temizlik dahil','Geniş beden','Hızlı teslim','İNCELE']),aHero);
S('g_modeller','Gelinlik Modelleri',4,AG('GELİNLİK MODELLERİ','Hangi model sana yakışır?',[['A','A Kesim'],['P','Prenses'],['B','Balık'],['S','Sade']]),aGrid);
S('g_secerken','Gelinlik Seçerken',0,AL('GELİNLİK SEÇERKEN',['Vücut tipine uygun model seç','Kumaşı elinle dene','Prova için erken gel','Bütçeni baştan belirle']),aList,{ic:'elbise'});
S('g_prova','Prova Günü',1,AL('PROVA GÜNÜ\nHAZIRLIĞI',['Uygun ayakkabı getir','Saç modelini düşün','Güvendiğin biri yanında olsun','Rahat ol, keyfini çıkar']),aList,{ic:'yildiz'});
S('g_adim','Gelinliğini 4 Adımda Seç',2,AS4('GELİNLİĞİNİ 4 ADIMDA SEÇ',['Randevu al','Modelleri dene','Provanı yap','Teslim al']),aSteps);
S('g_sss','Sık Sorulan Soru',3,AQA('Provaya kaç kişi gelebilir?','En fazla 3 kişi gelmenizi öneririz, daha rahat karar verirsin.'),aQA);
S('g_sss2','Sık Sorulan Soru 2',0,AQA('Gelinlik ne zaman teslim edilir?','Düğün tarihinden en geç bir hafta önce hazır olur.'),aQA);
S('g_yorum','Gelin Yorumu',1,AQ('Hayalimdeki gelinliği buldum. İlgi ve emek için teşekkürler.','Elif K.','Gelinimiz'),aQuote);
S('g_yorum2','Gelin Yorumu 2',4,AQ('Prova süreci çok keyifliydi, her detayı düşünmüşler.','Merve T.','Gelinimiz'),aQuote);
S('g_hayal','Hayalindeki Gelinlik',2,ASL('HAYALİNDEKİ GELİNLİK\nBURADA','Seni bekliyoruz.'),aSlogan,{ic:'elbise',sz:104,fam:'Playfair Display'});
S('g_gunu','En Güzel Sen Ol',0,ASL('EN ÖZEL GÜNÜNDE\nEN GÜZEL SEN OL','Gelinlik, abiye, aksesuar.'),aSlogan,{ic:'kalp',sz:108});
S('g_tebrik','Evleniyorlar',1,AT(['EVLENİYORLAR','Mutluluklar!','Ad ve Ad','Bir ömür boyu mutluluk dileriz!']),aTebrik);
S('g_nisan','Nişan Tebriği',3,AT(['NİŞAN','Hayırlı Olsun','Ad ve Ad','Nişanınız kutlu olsun!']),aTebrik);
S('g_anneler','Anneler Günü',4,AT(['ANNELER GÜNÜ','Anneler Günü','Kutlu Olsun','Tüm annelerin günü kutlu olsun.']),aTebrik);
S('g_takvim','Koleksiyon Lansmanı',2,AK(['YENİ KOLEKSİYON','ŞUBAT','20','Cumartesi','KOLEKSİYON\nLANSMANI','Davetlisin']),aTakvim);
S('g_adres','Bizi Ziyaret Et',0,AI('BİZİ ZİYARET ET','Kızılay / Ankara','Her gün 10.00 - 20.00'),aIlet);
S('g_aksesuar','Aksesuar',3,AH(['AKSESUAR','AKSESUAR\nKOLEKSİYONU','Gelinliğini tamamla','Taçlar','Tüller','Eldivenler','Takılar','İNCELE']),aHero);
S('g_abiye','Abiye Elbise',4,AH(['ABİYE','ABİYE ELBİSE\nKOLEKSİYONU','Nişan, kına ve davetler için','Uzun abiye','Kısa abiye','Büyük beden','Özel dikim','İNCELE']),aHero);

/* ===== DÜĞÜN MEKANI ===== */
KAT('dugun','Mekan Adı',[P('Bordo ve altın','#4B1020','#E9C9A0','#FBF3EA'),P('Orman yeşili','#10352E','#E8CB8A','#EFF5EE'),P('Lacivert ve altın','#10214A','#D8B36A','#F6F0E2'),P('Siyah ve altın','#17141A','#E3C088','#F6EFE4'),P('Mor ve pembe','#3B1B4E','#F7B6D2','#F8EAFB')]);
S('d_rezerv','Tarih Ayırt',0,AH(['TARİH AYIRT','DÜĞÜN TARİHİNİ\nAYIRT','2027 sezonu için tarihler doluyor','Bahçe','Salon','Teras','Fotoğraf alanı','TARİH AL']),aHero);
S('d_bahce','Bahçede Düğün',1,AH(['AÇIK HAVA','BAHÇEDE\nDÜĞÜN','Doğayla iç içe unutulmaz bir gün','Geniş bahçe','Gün batımı','Dekor alanı','Otopark','RANDEVU AL']),aHero,{fam:'Playfair Display'});
S('d_kapasite','Mekan Kapasitesi',2,AG('MEKAN KAPASİTESİ','Davetli sayına göre seç',[['100','Kişilik'],['250','Kişilik'],['500','Kişilik'],['800','Kişilik']]),aGrid);
S('d_paket','Erken Rezervasyon',3,AB(['ERKEN REZERVASYON','%10','İNDİRİM','Seçili tarihlerde geçerli','RANDEVU AL']),aBig,{bsz:380});
S('d_dahil','Pakete Dahil Olanlar',0,AL('PAKETE DAHİL\nOLANLAR',['Masa ve sandalye düzeni','Ses ve ışık sistemi','Karşılama ve servis','Gelin odası']),aList,{ic:'kadeh'});
S('d_secerken','Mekan Seçerken',1,AL('MEKAN SEÇERKEN\nSOR',['Kapasite yeterli mi?','Otopark var mı?','Yağmur planı var mı?','Fiyata neler dahil?']),aList,{ic:'bina'});
S('d_adim','Düğün İçin 4 Adım',2,AS4('DÜĞÜN İÇİN 4 ADIM',['Mekanı gez','Tarihi ayırt','Menüyü seç','Düğün günü']),aSteps);
S('d_sss','Sık Sorulan Soru',3,AQA('Tarihi nasıl ayırtırım?','Mekanı gezdikten sonra kapora ile tarihin ayrılır.'),aQA);
S('d_sss2','Sık Sorulan Soru 2',4,AQA('Yağmur olursa ne olur?','Kapalı salon alternatifimiz hazırdır, düğününüz aksamaz.'),aQA);
S('d_yorum','Çift Yorumu',0,AQ('Düğünümüz hayal ettiğimizden güzeldi. Ekibe çok teşekkürler.','Ayşe ve Can','Düğün yapan çiftimiz'),aQuote);
S('d_yorum2','Çift Yorumu 2',1,AQ('Misafirlerimiz mekana ve ikramlara hayran kaldı.','Selin ve Burak','Düğün yapan çiftimiz'),aQuote);
S('d_hayal','Hayalindeki Düğün',2,ASL('HAYALİNDEKİ DÜĞÜN\nBURADA BAŞLAR','Mekanımızı yerinde gör.'),aSlogan,{ic:'halka',sz:104});
S('d_kina','Kına Gecesi',3,ASL('KINA GECESİ\nDE BURADA','Salon ve bahçe seçenekleri.'),aSlogan,{ic:'yildiz',sz:116,fam:'Playfair Display'});
S('d_tebrik','Hayırlı Olsun',4,AT(['DÜĞÜN','Hayırlı Olsun','Ad ve Ad','Mutlu yuvanız bereketli olsun!']),aTebrik);
S('d_nikah','Nikah Törenleri',0,AH(['NİKAH','NİKAH\nTÖRENLERİ','Samimi ve şık nikah organizasyonu','Nikah salonu','Çiçek düzeni','Fotoğraf','İkram','BİLGİ AL']),aHero);
S('d_takvim','Mekan Tanıtım Günü',1,AK(['KAPILAR AÇIK','MAYIS','18','Pazar','MEKAN TANITIM\nGÜNÜ','Gel, mekanı gez']),aTakvim);
S('d_adres','Bize Ulaş',2,AI('BİZE ULAŞ','Eskişehir','Her gün 09.00 - 20.00'),aIlet);
S('d_sezon','2027 Sezonu',3,AB(['2027 SEZONU','2027','TARİHLER AÇILDI','Hemen yerini ayırt','TARİH AL']),aBig,{bsz:380});
S('d_kisitli','Son Boş Tarihler',4,AH(['SON TARİHLER','SON BOŞ\nTARİHLER','Sezon dolmadan yerini ayırt','','','','','HEMEN ARA']),aHero,{ch:0,cen:true});
S('d_menu','Menü Seçenekleri',0,AH(['MENÜ','LEZZETLİ MENÜ\nSEÇENEKLERİ','Misafirleriniz doyasıya yesin','Açık büfe','Servis','Pasta','İkram','MENÜYÜ İNCELE']),aHero);
S('d_sevgili','Sevgililer Günü',1,AT(['SEVGİLİLER GÜNÜ','14 Şubat','Kutlu Olsun','Sevgiyle kalın.']),aTebrik);

/* ===== GÜZELLİK MERKEZİ ===== */
KAT('guzellik','Güzellik Merkezi Adı',[P('Mor ve pembe','#3B1B4E','#FF8FC2','#F8EAFB'),P('Siyah ve rose','#17141A','#E8A6A0','#F6ECEA'),P('Bordo ve şampanya','#4B1020','#EBD2A6','#FBF1EA'),P('Petrol ve mercan','#0F3A44','#FF8A78','#E9F5F5'),P('Koyu yeşil ve nane','#12362E','#A8E6CF','#ECF7F2')]);
S('b_cilt','Cilt Bakımı Paketleri',0,AH(['YENİ SEZON','CİLT BAKIMI\nPAKETLERİ','Işıltılı bir cilt için profesyonel bakım','Cilt analizi','Hydrafacial','Leke bakımı','Nemlendirme','RANDEVU AL']),aHero);
S('b_lazer','Lazer Epilasyon',1,AB(['LAZER EPİLASYON','%30','İNDİRİM','Yeni dönem paketlerinde geçerli','RANDEVU AL']),aBig,{bsz:380});
S('b_hizmet','Hizmetlerimiz',2,AG('HİZMETLERİMİZ','Sana en uygun bakımı seç',[['SAÇ','Kesim ve boya'],['CİLT','Cilt bakımı'],['EL','Manikür'],['KAŞ','Kaş ve kirpik']]),aGrid);
S('b_gelin','Gelin Makyajı',3,AH(['GELİN','GELİN\nMAKYAJI','Özel gününde kusursuz görün','Deneme makyajı','Saç tasarımı','Kalıcı ürünler','Evde hizmet','RANDEVU AL']),aHero,{fam:'Playfair Display'});
S('b_makyaj','Makyaj',4,AH(['MAKYAJ','MAKYAJ\nHİZMETİ','Her ortama uygun profesyonel makyaj','Gün makyajı','Abiye makyaj','Kaş tasarımı','Kirpik','RANDEVU AL']),aHero);
S('b_ipucu','Cilt Bakımı İpuçları',0,AL('CİLT BAKIMINDA\nDOĞRU ALIŞKANLIKLAR',['Her gün güneş kremi sür','Bol su iç','Yüzünü her gece temizle','Düzenli bakım yaptır']),aList,{ic:'cicek'});
S('b_sac','Saç Bakımı İpuçları',1,AL('SAÇ BAKIMI\nİPUÇLARI',['Çok sıcak suyla yıkama','Uçlarını düzenli kestir','Fön ısısını düşür','Haftalık maske yap']),aList,{ic:'yildiz'});
S('b_oncesi','Randevudan Önce',2,AL('RANDEVUDAN\nÖNCE',['Yüzünü temiz bırak','Rahat kıyafet giy','Alerjini mutlaka söyle','Zamanında gel']),aList,{ic:'saat'});
S('b_adim','Bakım İçin 4 Adım',3,AS4('BAKIM İÇİN 4 ADIM',['Randevu al','Cilt analizi','Bakımını yaptır','Sonucu gör']),aSteps);
S('b_sss','Sık Sorulan Soru',4,AQA('Bakım kaç dakika sürer?','Uygulamaya göre 45-90 dakika sürer. Randevuda sana net süreyi söyleriz.'),aQA);
S('b_sss2','Sık Sorulan Soru 2',0,AQA('Lazer kaç seansta biter?','Kişiye göre değişir. Ücretsiz analizde sana özel plan çıkarırız.'),aQA);
S('b_yorum','Müşteri Yorumu',1,AQ('Cildim çok daha canlı. Ekibin ilgisi harikaydı.','Ceren A.','Müşterimiz'),aQuote);
S('b_yorum2','Müşteri Yorumu 2',2,AQ('Gelin makyajım tam hayal ettiğim gibiydi, teşekkürler.','Esra D.','Gelinimiz'),aQuote);
S('b_zaman','Kendine Zaman Ayır',3,ASL('KENDİNE\nZAMAN AYIR','Bakım yaptırmak sana iyi gelir.'),aSlogan,{ic:'kalp',sz:122,fam:'Playfair Display'});
S('b_isilti','Işıldamaya Hazır mısın',4,ASL('IŞILDAMAYA\nHAZIR MISIN?','Randevunu şimdi al.'),aSlogan,{ic:'yildiz',sz:122});
S('b_kampanya','Arkadaşınla Gel',0,AB(['KAMPANYA','1+1','AYRICALIKLI FIRSAT','Arkadaşınla gel, birlikte kazan','RANDEVU AL']),aBig,{bsz:420});
S('b_kadinlar','Kadınlar Günü',1,AT(['KADINLAR GÜNÜ','8 Mart','Kutlu Olsun','Tüm kadınların günü kutlu olsun.']),aTebrik);
S('b_anneler','Anneler Günü',2,AT(['ANNELER GÜNÜ','Anneler Günü','Kutlu Olsun','Tüm annelere sevgiyle.']),aTebrik);
S('b_acilis','Yeni Şube Açılışı',3,AK(['YENİ ŞUBE','NİSAN','5','Cumartesi','AÇILIŞ GÜNÜ','Hepinizi bekliyoruz']),aTakvim);
S('b_adres','Randevu Al',4,AI('RANDEVU AL','Çankaya / Ankara','Her gün 10.00 - 20.00'),aIlet);

/* ===== GÜZELLİK: yeni tarzlar (video üzerine) ===== */
function aCam(h,F,D,op){ var T=h.T,R=h.R,o=[],ln=String(F.baslik).split('\n').length;
 if(D){ var sz=fit(F.baslik,740,op.sz||130,.56),bh=ln*sz*1.2,top=880; o.push(h.G('v',.3,0,.5));
  o.push(R(540,1200,900,810,{rl:'bk',op:.4,r:34,anim:'belir'})); o.push(R(540,1200,900,810,{rl:'wh',st:true,lw:2,r:34,op:.4,anim:'belir',d:.1}));
  o.push(T('etiket',F.etiket,540,top,780,34,{rl:'ac',weight:600,d:.2}));
  o.push(T('baslik',F.baslik,540,top+75+bh/2,800,sz,{rl:'wh',fam:'Playfair Display',weight:700,it:true,gol:true,d:.35}));
  o.push(T('alt',F.alt,540,top+bh+135,780,36,{rl:'tx',weight:500,d:.6}));
  o.push(R(540,top+bh+280,560,132,{rl:'ac',st:true,lw:3,r:66,anim:'pop',d:.8})); o.push(T('fiyat',F.fiyat,540,top+bh+280,520,fit(F.fiyat,500,76,.6),{rl:'wh',weight:700,d:.9}));
  ftC(h,F,o,540,1710,1772,900,50);
 } else { var sz2=fit(F.baslik,820,(op.sz||130)*.8,.56),bh2=ln*sz2*1.2,t2=170; o.push(h.G('h',.6,0,.85));
  o.push(R(520,540,1000,860,{rl:'bk',op:.4,r:34,anim:'belir'})); o.push(R(520,540,1000,860,{rl:'wh',st:true,lw:2,r:34,op:.4,anim:'belir',d:.1}));
  o.push(T('etiket',F.etiket,520,t2+150,900,32,{rl:'ac',weight:600,d:.2}));
  o.push(T('baslik',F.baslik,520,t2+225+bh2/2,900,sz2,{rl:'wh',fam:'Playfair Display',weight:700,it:true,gol:true,d:.35}));
  o.push(T('alt',F.alt,520,t2+bh2+285,900,32,{rl:'tx',weight:500,d:.6}));
  o.push(R(520,t2+bh2+400,480,110,{rl:'ac',st:true,lw:3,r:55,anim:'pop',d:.8})); o.push(T('fiyat',F.fiyat,520,t2+bh2+400,440,fit(F.fiyat,420,62,.6),{rl:'wh',weight:700,d:.9}));
  ftC(h,F,o,520,1000,1050,900,40); } return o; }
var ACm=function(a){ return [['etiket','Üst yazı',a[0]],['baslik','Başlık',a[1]],['alt','Alt yazı',a[2]],['fiyat','Fiyat / indirim',a[3]]]; };

function aDev(h,F,D,op){ var T=h.T,TL=h.TL,R=h.R,o=[],ln=String(F.baslik).split('\n').length;
 if(D){ var sz=fit(F.baslik,900,op.sz||260,.43),bh=ln*sz*1.0,yc=1090-bh*.1; o.push(h.G('v',.42,0,.82));
  o.push(TL('baslik',F.baslik,80,yc,920,sz,{rl:'wh',fam:'Bebas Neue',weight:400,gol:true,d:.2,lh:.95}));
  o.push(R(180,yc+bh/2+50,200,5,{rl:'ac',anim:'belir',d:.6})); o.push(TL('alt',F.alt,80,yc+bh/2+120,900,40,{rl:'tx',weight:500,d:.7}));
  o.push(R(330,yc+bh/2+235,500,96,{rl:'ac',r:48,anim:'pop',d:.9})); o.push(T('cta',F.cta,330,yc+bh/2+235,460,36,{rl:'ba',d:1}));
  ftL(h,F,o,80,1790,1850,900,48);
 } else { var sz2=fit(F.baslik,1000,(op.sz||260)*.62,.43),bh2=ln*sz2; o.push(h.G('h',.8,0,.85));
  o.push(TL('baslik',F.baslik,100,500-bh2*.02,1100,sz2,{rl:'wh',fam:'Bebas Neue',weight:400,gol:true,d:.2,lh:.95}));
  o.push(R(190,500+bh2/2+40,180,5,{rl:'ac',anim:'belir',d:.6})); o.push(TL('alt',F.alt,100,500+bh2/2+95,1000,34,{rl:'tx',weight:500,d:.7}));
  o.push(R(310,500+bh2/2+190,440,86,{rl:'ac',r:43,anim:'pop',d:.9})); o.push(T('cta',F.cta,310,500+bh2/2+190,400,32,{rl:'ba',d:1}));
  ftL(h,F,o,100,960,1015,900,40); } return o; }
var ADv=function(a){ return [['baslik','Büyük başlık',a[0]],['alt','Alt yazı',a[1]],['cta','Düğme yazısı',a[2]]]; };

function aYan(h,F,D,op){ var T=h.T,TL=h.TL,R=h.R,o=[],ln=String(F.baslik).split('\n').length;
 if(D){ var sz=fit(F.baslik,480,op.sz||82,.56); o.push(R(790,960,620,1920,{rl:'ba',op:.94,anim:'kay'})); o.push(R(790,960,570,1860,{rl:'ac',st:true,lw:2,r:0,op:.5,anim:'belir',d:.1}));
  o.push(T('etiket',F.etiket,790,640,500,30,{rl:'ac',weight:600,d:.2})); o.push(T('baslik',F.baslik,790,820,520,sz,{rl:'wh',weight:700,d:.3}));
  o.push(R(790,820+ln*sz*.62+40,300,3,{rl:'ac',anim:'belir',d:.5})); o.push(T('alt',F.alt,790,1040+ln*10,500,36,{rl:'tx',weight:500,d:.6}));
  o.push(T('fiyat',F.fiyat,790,1250,540,fit(F.fiyat,520,120,.6),{rl:'ac',weight:700,anim:'pop',d:.8})); o.push(T('bilgi',F.bilgi,790,1370,500,30,{rl:'tx',weight:500,op:.85,d:.95}));
  ftC(h,F,o,790,1640,1702,520,44);
 } else { var sz2=fit(F.baslik,700,(op.sz||82)*.85,.56); o.push(R(1500,540,840,1080,{rl:'ba',op:.94,anim:'kay'})); o.push(R(1500,540,790,1020,{rl:'ac',st:true,lw:2,r:0,op:.5,anim:'belir',d:.1}));
  o.push(T('etiket',F.etiket,1500,180,700,28,{rl:'ac',weight:600,d:.2})); o.push(T('baslik',F.baslik,1500,320,740,sz2,{rl:'wh',weight:700,d:.3}));
  o.push(R(1500,320+ln*sz2*.62+35,260,3,{rl:'ac',anim:'belir',d:.5})); o.push(T('alt',F.alt,1500,560,700,32,{rl:'tx',weight:500,d:.6}));
  o.push(T('fiyat',F.fiyat,1500,700,700,fit(F.fiyat,700,110,.6),{rl:'ac',weight:700,anim:'pop',d:.8})); o.push(T('bilgi',F.bilgi,1500,800,700,28,{rl:'tx',weight:500,op:.85,d:.95}));
  ftC(h,F,o,1500,925,980,720,40); } return o; }
var AYn=function(a){ return [['etiket','Üst yazı',a[0]],['baslik','Başlık',a[1]],['alt','Alt yazı',a[2]],['fiyat','Fiyat / indirim',a[3]],['bilgi','Bilgi',a[4]]]; };

function aRehber(h,F,D){ var T=h.T,TL=h.TL,R=h.R,o=[],j;
 if(D){ o.push(R(540,1000,940,1260,{rl:'bk',op:.5,r:40,anim:'kay'})); o.push(T('baslik',F.baslik,540,520,800,64,{rl:'wh',fam:'Playfair Display',weight:700,it:true,d:.2})); o.push(R(540,600,500,3,{rl:'ac',anim:'belir',d:.3}));
  for(j=0;j<4;j++){ var y=740+j*150; o.push(R(540,y,840,104,{rl:'wh',st:true,lw:2,r:52,op:.7,anim:'belir',d:.4+j*.12})); o.push(TL('a'+j,F['a'+j],175,y,420,36,{rl:'wh',weight:500,d:.45+j*.12})); o.push(R(745,y,360,88,{rl:'wh',r:44,anim:'pop',d:.5+j*.12})); o.push(T('v'+j,F['v'+j],745,y,330,30,{rl:'ba',weight:700,d:.55+j*.12})); }
  o.push(R(540,1400,420,92,{rl:'wh',r:46,anim:'pop',d:1.1})); o.push(T('cta',F.cta,540,1400,380,34,{rl:'ba',d:1.15})); ftC(h,F,o,540,1560,1622,900,48);
 } else { o.push(R(960,500,1100,860,{rl:'bk',op:.5,r:36,anim:'kay'})); o.push(T('baslik',F.baslik,960,180,900,54,{rl:'wh',fam:'Playfair Display',weight:700,it:true,d:.2})); o.push(R(960,245,420,3,{rl:'ac',anim:'belir',d:.3}));
  for(j=0;j<4;j++){ var y2=330+j*115; o.push(R(960,y2,960,88,{rl:'wh',st:true,lw:2,r:44,op:.7,anim:'belir',d:.4+j*.12})); o.push(TL('a'+j,F['a'+j],530,y2,480,32,{rl:'wh',weight:500,d:.45+j*.12})); o.push(R(1230,y2,380,74,{rl:'wh',r:37,anim:'pop',d:.5+j*.12})); o.push(T('v'+j,F['v'+j],1230,y2,350,28,{rl:'ba',weight:700,d:.55+j*.12})); }
  o.push(R(960,800,400,80,{rl:'wh',r:40,anim:'pop',d:1.1})); o.push(T('cta',F.cta,960,800,360,30,{rl:'ba',d:1.15})); ftC(h,F,o,960,975,1030,900,42); } return o; }
var ARh=function(t,r,c){ return [['baslik','Başlık',t],['a0','Hizmet 1',r[0][0]],['v0','Süre 1',r[0][1]],['a1','Hizmet 2',r[1][0]],['v1','Süre 2',r[1][1]],['a2','Hizmet 3',r[2][0]],['v2','Süre 3',r[2][1]],['a3','Hizmet 4',r[3][0]],['v3','Süre 4',r[3][1]],['cta','Düğme yazısı',c]]; };

function aCizgi(h,F,D){ var T=h.T,R=h.R,C=h.C,o=[],j;
 if(D){ o.push(h.G('v',.3,0,.55)); o.push(T('etiket',F.etiket,540,520,800,34,{rl:'ac',weight:600,d:.1})); o.push(T('baslik',F.baslik,540,640,900,84,{rl:'wh',weight:700,gol:true,d:.2}));
  o.push(R(540,1250,700,4,{rl:'wh',op:.8,anim:'belir',d:.4}));
  for(j=0;j<3;j++){ var cx=190+j*350; o.push(C(cx,1250,26,{rl:'wh',anim:'pop',d:.5+j*.15})); o.push(R(cx,1160,160,54,{rl:'ac',r:27,anim:'pop',d:.55+j*.15})); o.push(T('n'+j,'Adım '+(j+1),cx,1160,150,26,{rl:'ba',d:.6+j*.15})); o.push(T('s'+j,F['s'+j],cx,1345,300,32,{rl:'wh',weight:600,gol:true,d:.65+j*.15})); }
  ftC(h,F,o,540,1650,1712,900,50);
 } else { o.push(h.G('v',.3,0,.55)); o.push(T('etiket',F.etiket,960,260,1200,32,{rl:'ac',weight:600,d:.1})); o.push(T('baslik',F.baslik,960,370,1400,70,{rl:'wh',weight:700,gol:true,d:.2}));
  o.push(R(960,720,1200,4,{rl:'wh',op:.8,anim:'belir',d:.4}));
  for(j=0;j<3;j++){ var cx2=460+j*500; o.push(C(cx2,720,26,{rl:'wh',anim:'pop',d:.5+j*.15})); o.push(R(cx2,640,160,54,{rl:'ac',r:27,anim:'pop',d:.55+j*.15})); o.push(T('n'+j,'Adım '+(j+1),cx2,640,150,26,{rl:'ba',d:.6+j*.15})); o.push(T('s'+j,F['s'+j],cx2,815,420,30,{rl:'wh',weight:600,gol:true,d:.65+j*.15})); }
  ftC(h,F,o,960,930,985,900,42); } return o; }
var ACz=function(e,b,s){ return [['etiket','Üst yazı',e],['baslik','Başlık',b],['s0','Adım 1',s[0]],['s1','Adım 2',s[1]],['s2','Adım 3',s[2]]]; };

function aDikey(h,F,D,op){ var T=h.T,TL=h.TL,R=h.R,o=[];
 if(D){ o.push(h.G('v',.35,0,.6)); o.push(T('dikey',F.dikey,910,860,1100,170,{rl:'wh',fam:'Bebas Neue',weight:400,rot:90,gol:true,d:.2}));
  o.push(TL('buyuk',F.buyuk,70,1330,640,330,{rl:'wh',fam:'Bebas Neue',weight:400,anim:'pop',gol:true,d:.4})); o.push(TL('baslik',F.baslik,80,1520,640,110,{rl:'ac',fam:'Playfair Display',weight:700,it:true,d:.6}));
  o.push(TL('alt',F.alt,80,1620,620,34,{rl:'tx',weight:500,d:.8})); o.push(R(300,1730,460,92,{rl:'wh',r:46,anim:'pop',d:1})); o.push(T('cta',F.cta,300,1730,420,32,{rl:'ba',d:1.05}));
  o.push(T('tel',F.tel,300,1830,520,40,{rl:'ac',d:1.2}));
 } else { o.push(h.G('h',.75,0,.85)); o.push(T('dikey',F.dikey,1780,540,1000,160,{rl:'wh',fam:'Bebas Neue',weight:400,rot:90,gol:true,d:.2}));
  o.push(TL('buyuk',F.buyuk,100,470,900,330,{rl:'wh',fam:'Bebas Neue',weight:400,anim:'pop',gol:true,d:.4})); o.push(TL('baslik',F.baslik,110,680,800,100,{rl:'ac',fam:'Playfair Display',weight:700,it:true,d:.6}));
  o.push(TL('alt',F.alt,110,780,800,32,{rl:'tx',weight:500,d:.8})); o.push(R(320,890,440,84,{rl:'wh',r:42,anim:'pop',d:1})); o.push(T('cta',F.cta,320,890,400,30,{rl:'ba',d:1.05}));
  o.push(TL('tel',F.tel,110,990,700,38,{rl:'ac',d:1.2})); }
 o.push(TL('firma',F.firma,D?80:110,D?1880:1040,700,26,{rl:'tx',weight:600,op:.85,d:1.3})); return o; }
var ADk=function(a){ return [['dikey','Dikey yazı',a[0]],['buyuk','Büyük yazı',a[1]],['baslik','Alt başlık',a[2]],['alt','Alt yazı',a[3]],['cta','Düğme yazısı',a[4]]]; };

function aCerceve(h,F,D){ var T=h.T,R=h.R,C=h.C,o=[];
 if(D){ o.push(R(540,960,1080,1920,{rl:'bk',op:.3})); o.push(R(540,960,900,1620,{rl:'wh',st:true,lw:3,r:44,op:.8,anim:'belir',d:.1}));
  o.push(T('baslik',F.baslik,540,640,860,200,{rl:'wh',fam:'Dancing Script',weight:700,gol:true,d:.3,lh:1})); o.push(T('alt',F.alt,540,1000,780,40,{rl:'wh',weight:500,gol:true,d:.7}));
  o.push(C(250,1330,260,{rl:'ac',anim:'pop',d:.9})); o.push(T('buyuk',F.buyuk,250,1318,240,96,{rl:'ba',weight:700,d:1})); o.push(T('kucuk',F.kucuk,250,1405,240,32,{rl:'ba',weight:600,d:1.05}));
  o.push(T('bilgi',F.bilgi,690,1330,460,38,{rl:'wh',weight:600,gol:true,d:1.1})); ftC(h,F,o,540,1620,1682,820,48);
 } else { o.push(R(960,540,1920,1080,{rl:'bk',op:.3})); o.push(R(960,540,1700,940,{rl:'wh',st:true,lw:3,r:44,op:.8,anim:'belir',d:.1}));
  o.push(T('baslik',F.baslik,960,310,1300,150,{rl:'wh',fam:'Dancing Script',weight:700,gol:true,d:.3,lh:1})); o.push(T('alt',F.alt,960,610,1200,36,{rl:'wh',weight:500,gol:true,d:.7}));
  o.push(C(520,760,230,{rl:'ac',anim:'pop',d:.9})); o.push(T('buyuk',F.buyuk,520,750,220,84,{rl:'ba',weight:700,d:1})); o.push(T('kucuk',F.kucuk,520,826,220,28,{rl:'ba',weight:600,d:1.05}));
  o.push(T('bilgi',F.bilgi,1180,760,720,36,{rl:'wh',weight:600,gol:true,d:1.1})); ftC(h,F,o,960,945,995,900,40); } return o; }
var ACv=function(a){ return [['baslik','Başlık',a[0]],['alt','Alt yazı',a[1]],['buyuk','İndirim',a[2]],['kucuk','İndirim altı',a[3]],['bilgi','Bilgi',a[4]]]; };

function aPil(h,F,D){ var T=h.T,TL=h.TL,R=h.R,o=[],j;
 if(D){ o.push(h.G('v',.2,0,.7)); o.push(TL('baslik',F.baslik,80,1110,900,118,{rl:'wh',fam:'Playfair Display',weight:700,gol:true,d:.2,lh:1.05}));
  for(j=0;j<4;j++){ var y=1390+j*98; o.push(R(310,y,520,78,{rl:'wh',st:true,lw:2,r:39,op:.8,anim:'belir',d:.5+j*.12})); o.push(T('p'+j,F['p'+j],310,y,470,32,{rl:'wh',weight:500,gol:true,d:.55+j*.12})); }
  o.push(TL('tel',F.tel,80,1810,700,44,{rl:'ac',d:1.1})); o.push(TL('firma',F.firma,80,1868,700,26,{rl:'tx',weight:600,op:.9,d:1.2}));
 } else { o.push(h.G('h',.75,0,.85)); o.push(TL('baslik',F.baslik,100,400,900,110,{rl:'wh',fam:'Playfair Display',weight:700,gol:true,d:.2,lh:1.05}));
  for(j=0;j<4;j++){ var y2=270+j*130; o.push(R(1450,y2,620,92,{rl:'wh',st:true,lw:2,r:46,op:.8,anim:'belir',d:.5+j*.12})); o.push(T('p'+j,F['p'+j],1450,y2,570,34,{rl:'wh',weight:500,gol:true,d:.55+j*.12})); }
  o.push(TL('tel',F.tel,100,720,700,40,{rl:'ac',d:1.1})); o.push(TL('firma',F.firma,100,785,700,26,{rl:'tx',weight:600,op:.9,d:1.2})); } return o; }
var APl=function(b,p){ return [['baslik','Başlık',b],['p0','Madde 1',p[0]],['p1','Madde 2',p[1]],['p2','Madde 3',p[2]],['p3','Madde 4',p[3]]]; };

S('g_kirpik','Kirpik Lifting Kampanya',1,ACm(['KAMPANYA','Kirpik\nLifting','Kısa süreliğine 1100 TL yerine','750 TL']),aCam);
S('g_arkadas','Arkadaşını Getir',0,ACm(['ARKADAŞINI GETİR','Güzelliği\nPaylaş','Randevuna bir arkadaşınla gel','%10 İNDİRİM']),aCam,{sz:120});
S('g_dev_kalici','Kalıcı Çözüm',1,ADv(['GÜVENLİ\nKALICI','İstenmeyen tüylerine veda et','RANDEVUNU HEMEN AL']),aDev);
S('g_dev_yenilik','Stilini Yansıt',2,ADv(['STİLİNİ\nYANSIT!','Yeni sezon saç ve bakım hizmetleri','RANDEVU İÇİN ARA']),aDev);
S('g_dev_buz','Buz Lazer',3,ADv(['BUZ LAZER\nEPİLASYON','Ağrısız ve acısız, 8 seans %45 indirim','BİLGİ AL']),aDev,{sz:230});
S('g_yan_cilt','Cilt Bakımında Kampanya',0,AYn(['KAMPANYA','Cilt Bakımında\nKampanya','4 seans cilt yenileme','1.500 ₺','Taksit imkanı var']),aYan);
S('g_yan_dudak','Dudak Dolgusu',3,AYn(['İNDİRİM','Dudak\nDolgusu','2 mm dolgu işlemlerinde','%25','12-18 ay kalıcılık']),aYan);
S('g_yan_oje','Kalıcı Oje',2,AYn(['BAKIMLI ELLER','Kalıcı\nOje','Tüm işlemlerde','%30','Randevu için ara']),aYan);
S('g_rutin','Sabah Bakım Rutini',4,ACz('IŞILTILI BİR CİLT İÇİN','Sabah Bakım Rutini',['Yağ bazlı temizleyici','Hyalüronik asit serum','Güneş koruyucu']),aCizgi);
S('g_rutin2','Akşam Bakım Rutini',1,ACz('PÜRÜZSÜZ BİR CİLT İÇİN','Akşam Bakım Rutini',['Temizleyici','Tonik','Nemlendirici']),aCizgi);
S('g_rehber','Randevu Rehberi',4,ARh('Randevu Rehberi',[['Botoks','3-4 ay'],['Dermaroller','4-6 hafta'],['Cilt bakımı','4-6 hafta'],['Kimyasal peeling','3-6 ay']],'RANDEVU AL'),aRehber);
S('g_sezonsonu','Sezon Sonu İndirimi',2,ADk(['SEZON SONU','%40','indirim','Seçili hizmet ve ürünlerde','RANDEVU AL']),aDikey);
S('g_spa','Spa Merkezi',3,ACv(['Spa\nMerkezi','Yorgunluğunu burada bırak','%30','İNDİRİM','Hafta içi randevularda geçerli']),aCerceve);
S('g_puruzsuz','Pürüzsüz Bir Cilt',0,APl('Pürüzsüz\nBir Cilt İçin',['Cildini temizle','Peeling uygula','Nemlendirici sür','Renk tonunu eşitle']),aPil);

/* ===== EĞİTİM / KURS ===== */
KAT('egitim','Kurs Merkezi Adı',[P('Mavi ve sarı','#0E2A5C','#FFC83D','#E8EEFA'),P('Yeşil ve turuncu','#0F3B2E','#FF9A3D','#EAF5EE'),P('Mor ve limon','#2E1B5C','#D5F03B','#F0EAFB'),P('Siyah ve turkuaz','#111418','#3DD6C6','#E8F5F3'),P('Bordo ve krem','#4B1020','#F2DFB8','#FBF3EA')]);
S('k_kayit','Yeni Dönem Kayıtları',0,AH(['KAYITLAR BAŞLADI','YENİ DÖNEM\nKAYITLARI','Küçük gruplarla verimli eğitim','Uzman eğitmen','Deneme sınavı','Birebir destek','Çalışma salonu','KAYIT OL']),aHero);
S('k_yks','YKS Hazırlık',1,AB(['SINAV HAZIRLIK','YKS','HAZIRLIK GRUBU','Hedefine birlikte yürüyelim','KAYIT OL']),aBig,{bsz:460});
S('k_lgs','LGS Hazırlık',2,AB(['8. SINIFLAR','LGS','HAZIRLIK KURSU','Sınava özel program','KAYIT OL']),aBig,{bsz:460});
S('k_dil','Yabancı Dil',3,AH(['YABANCI DİL','İNGİLİZCE\nKURSLARI','Konuşarak öğren','Yetişkin grupları','Çocuk grupları','Konuşma kulübü','Sertifika','SEVİYENİ ÖĞREN']),aHero);
S('k_etut','Etüt Merkezi',4,AH(['ETÜT','ETÜT\nMERKEZİ','Ödev ve ders desteği','İlkokul','Ortaokul','Lise','Birebir','BİLGİ AL']),aHero);
S('k_yaz','Yaz Okulu',0,AH(['YAZ OKULU','YAZ KURSU\nBAŞLIYOR','Tatilini verimli geçir','Matematik','Fen','Yabancı dil','Kodlama','KAYIT OL']),aHero,{fam:'Bebas Neue',wt:400});
S('k_siniflar','Sınıf Düzeyleri',1,AG('SINIF DÜZEYLERİ','Çocuğuna uygun grubu seç',[['4','İlkokul'],['6','Ortaokul'],['8','LGS'],['12','YKS']]),aGrid);
S('k_calisma','Verimli Çalışma',2,AL('VERİMLİ\nÇALIŞMA İPUÇLARI',['Günlük plan yap','Telefonu uzağa koy','Düzenli mola ver','Yeterince uyu']),aList,{ic:'kitap'});
S('k_sinav','Sınav Günü',3,AL('SINAV GÜNÜ\nHATIRLATMA',['Kimliğini unutma','Erkenden yola çık','Sakin kal','Zamanı iyi kullan']),aList,{ic:'saat'});
S('k_veli','Velilere Öneriler',4,AL('VELİLERE\nÖNERİLER',['Düzenli çalışma saati belirleyin','Başarıyı takdir edin','Sınav stresini azaltın','Öğretmenle iletişimde olun']),aList,{ic:'kalp'});
S('k_adim','Kayıt 4 Adımda',0,AS4('KAYIT 4 ADIMDA',['Bilgi al','Seviye tespiti','Kaydını yap','Derse başla']),aSteps);
S('k_sss','Sık Sorulan Soru',1,AQA('Deneme sınavı ücretli mi?','Deneme sınavlarımız kayıtlı öğrencilerimiz için ücretsizdir.'),aQA);
S('k_sss2','Sık Sorulan Soru 2',2,AQA('Gruplar kaç kişilik?','Verimli ders için gruplarımızı küçük tutuyoruz.'),aQA);
S('k_yorum','Veli Yorumu',3,AQ('Çocuğumun notları ve özgüveni arttı. Eğitmenlere teşekkürler.','Fatma H.','Veli'),aQuote);
S('k_yorum2','Öğrenci Yorumu',4,AQ('Düzenli programla hedefime ulaştım. İyi ki gelmişim.','Burak S.','Öğrencimiz'),aQuote);
S('k_basari','Başarı Sloganı',0,ASL('BAŞARI DÜZENLİ\nÇALIŞMAKTIR','Hedefine birlikte ulaşalım.'),aSlogan,{ic:'yildiz',sz:112});
S('k_tebrik','Başardın',1,AT(['TEBRİKLER','Başardın!','Ad Soyad','Yeni başarılara yelken aç!']),aTebrik);
S('k_karne','Karne Günü',2,AT(['KARNE GÜNÜ','Karne Günü','Kutlu Olsun','Tüm öğrencilerimizi kutluyoruz.']),aTebrik);
S('k_ogretmen','Öğretmenler Günü',3,AT(['24 KASIM','Öğretmenler Günü','Kutlu Olsun','Emeğiniz için teşekkürler.']),aTebrik);
S('k_deneme','Deneme Sınavı',4,AK(['DENEME SINAVI','MART','9','Pazar','ÜCRETSİZ\nDENEME SINAVI','Kontenjan sınırlı']),aTakvim);
S('k_adres','Bize Ulaş',0,AI('BİZE ULAŞ','Çankaya / Ankara','Hafta içi 09.00 - 21.00'),aIlet);
S('k_erken','Erken Kayıt İndirimi',1,AB(['ERKEN KAYIT','%25','İNDİRİM','Erken kayıtlara özel','KAYIT OL']),aBig,{bsz:380});

/* ===== ZARİF (videonun üstüne serif yazı) ===== */
var AZ=function(a){ return [['etiket','Üst yazı',a[0]],['baslik','Başlık',a[1]],['alt','Alt yazı',a[2]],['bilgi','Bilgi satırı',a[3]]]; };
function aZarif(h,F,D,op){ var T=h.T,R=h.R,o=[],ln=String(F.baslik).split('\n').length;
 if(D){ var sz=fit(F.baslik,860,op.sz||120,.6),bh=ln*sz*1.18,yc=900,yd=yc+bh/2+60;
  o.push(R(540,960,1080,1920,{rl:'bk',op:.34})); o.push(R(540,960,1000,1800,{rl:'ac',st:true,lw:2,r:0,op:.55,anim:'belir',d:.1}));
  o.push(T('etiket',F.etiket,540,yc-bh/2-85,880,36,{rl:'ac',weight:600,d:.2}));
  o.push(T('baslik',F.baslik,540,yc,900,sz,{rl:'wh',fam:'Playfair Display',weight:700,it:!!op.it,gol:true,d:.35})); o.push(R(540,yd,320,3,{rl:'ac',anim:'belir',d:.8}));
  o.push(T('alt',F.alt,540,yd+85,820,40,{rl:'wh',weight:500,gol:true,d:.9})); o.push(T('bilgi',F.bilgi,540,yd+185,860,44,{rl:'ac',fam:'Playfair Display',weight:700,it:true,gol:true,d:1}));
  ftC(h,F,o,540,1660,1725,900,52);
 } else { var sz2=fit(F.baslik,1300,(op.sz||120)*.78,.6),bh2=ln*sz2*1.18,yc2=470,yd2=yc2+bh2/2+45;
  o.push(R(960,540,1920,1080,{rl:'bk',op:.34})); o.push(R(960,540,1840,980,{rl:'ac',st:true,lw:2,r:0,op:.55,anim:'belir',d:.1}));
  o.push(T('etiket',F.etiket,960,yc2-bh2/2-65,1300,32,{rl:'ac',weight:600,d:.2}));
  o.push(T('baslik',F.baslik,960,yc2,1400,sz2,{rl:'wh',fam:'Playfair Display',weight:700,it:!!op.it,gol:true,d:.35})); o.push(R(960,yd2,300,3,{rl:'ac',anim:'belir',d:.8}));
  o.push(T('alt',F.alt,960,yd2+62,1300,34,{rl:'wh',weight:500,gol:true,d:.9})); o.push(T('bilgi',F.bilgi,960,yd2+132,1300,38,{rl:'ac',fam:'Playfair Display',weight:700,it:true,gol:true,d:1}));
  ftC(h,F,o,960,900,955,900,44); } return o; }

KAT('gelinlik','Gelinlik Mağaza Adı',[P('Gül ve şampanya','#4A1F33','#F4C7A1','#FBEFEA'),P('Pudra pembe','#5A2A3C','#FFD9E0','#FFF1F3'),P('Zümrüt ve altın','#10352E','#E8CB8A','#EFF5EE'),P('Lacivert ve gümüş','#141E3C','#D9DEE8','#EEF1F7'),P('Siyah ve altın','#17141A','#E3C088','#F6EFE4')]);
S('gz_sezon','Gelinlik Sezonu (Zarif)',0,AZ(['İLKBAHAR / YAZ','GELİNLİK SEZONU','Sizin için hazırlanan yeni koleksiyonumuza göz atın','@mağazaadı']),aZarif);
S('gz_indirim','Gelinliklerde İndirim (Zarif)',1,AZ(['TÜM GELİNLİKLERDE','NET %50\nİNDİRİM','Şubat ayı boyunca geçerli fırsat','Randevu için hemen arayın']),aZarif);
S('gz_yeni','Yeni Koleksiyon (Zarif)',2,AZ(['YENİ KOLEKSİYON','Yeni Gelinlik\nKoleksiyonu','Zarif tasarımlar mağazamızda','Randevu için arayın']),aZarif,{it:true});
S('gz_alyans','Alyans ve Yüzükler',3,AZ(['ALYANS VE YÜZÜK','ALYANS\nYÜZÜKLER','Sevginizi altınla taçlandırın','Tek taş ve alyans modelleri']),aZarif);
S('gz_aksesuar','Gelin Aksesuarları İndirim',4,AZ(['GELİN AKSESUARLARI','NET %60\nİNDİRİM','Taç, tül, takı ve eldiven','Sınırlı süre']),aZarif);
S('gz_trend','Düğün Trendleri',0,AZ(['2027 TRENDLERİ','DÜĞÜN\nTRENDLERİ','Bu yılın en çok tercih edilen detayları','Dantel, tül ve sade çizgiler']),aZarif,{it:true});
S('gz_makyaj','Gelin Makyajı (Zarif)',1,AZ(['GELİN MAKYAJI','Gelin\nMakyajı','Işıltılı bir görünüm için profesyonel makyaj','Deneme makyajı ücretsiz']),aZarif,{it:true});
S('gz_album','Düğün Albümü',2,AZ(['DÜĞÜN ALBÜMÜ','Düğün\nAlbümü','En güzel anların hepsi burada','Çekimlerimize göz at']),aZarif,{it:true});
S('gz_tarih','Tarihi Kaydet',3,AZ(['TARİHİ KAYDET','Tarihi\nKaydet','Ad ve Ad','20 Şubat 2027']),aZarif,{it:true});
S('gz_tesekkur','Teşekkürler',4,AZ(['TEŞEKKÜRLER','Bizi Tercih\nEttiğiniz İçin\nTeşekkürler','Mutlu yuvanız bereketli olsun','Sevgiyle']),aZarif,{sz:96});
S('gz_ziyaret','Mağazamız Sizi Bekliyor',0,AZ(['BİZİ ZİYARET EDİN','Mağazamız\nSizi Bekliyor','Kızılay / Ankara','Her gün 10.00 - 20.00']),aZarif);
S('gz_ozel','Özel Tasarım Gelinlik',1,AZ(['ÖZEL TASARIM','Size Özel\nGelinlik Tasarımı','Hayalinizdeki modeli birlikte çizelim','Ölçü ve prova dahil']),aZarif,{it:true});
S('gz_geri','Düğüne Geri Sayım',2,AB(['DÜĞÜNE KALAN','10','GÜN KALDI','Ad ve Ad · 20 Şubat 2027','RANDEVU AL']),aBig,{bsz:420});
S('gz_nislik','Nişanlık Koleksiyonu',3,AZ(['NİŞAN VE KINA','Nişanlık\nKoleksiyonu','Özel günleriniz için şık seçenekler','Prova randevusu için arayın']),aZarif);

KAT('dugun','Mekan Adı',[P('Bordo ve altın','#4B1020','#E9C9A0','#FBF3EA'),P('Orman yeşili','#10352E','#E8CB8A','#EFF5EE'),P('Lacivert ve altın','#10214A','#D8B36A','#F6F0E2'),P('Siyah ve altın','#17141A','#E3C088','#F6EFE4'),P('Mor ve pembe','#3B1B4E','#F7B6D2','#F8EAFB')]);
S('dz_kiralama','Etkinlik Mekanı Kiralama',0,AZ(['ETKİNLİK MEKANI','Etkinlik Mekanı\nKiralama','Düğün, nişan ve özel davetler için','Bahçe · Salon · Teras']),aZarif);
S('dz_anilar','Unutulmaz Anılar',1,AZ(['HAYALİNDEKİ GÜN','Unutulmaz Anılar\nBurada Başlar','Doğayla iç içe şık bir mekan','Randevu için arayın']),aZarif,{it:true,sz:104});
S('dz_tarih','Tarihi Kaydet',2,AZ(['TARİHİ KAYDET','Tarihi\nKaydet','Ad ve Ad','20 Şubat 2027']),aZarif,{it:true});
S('dz_geri','Düğüne Geri Sayım',3,AB(['DÜĞÜNE KALAN','10','GÜN KALDI','Ad ve Ad · 20 Şubat 2027','BİLGİ AL']),aBig,{bsz:420});
S('dz_tesekkur','Teşekkürler',4,AZ(['TEŞEKKÜRLER','Bizi Tercih\nEttiğiniz İçin\nTeşekkürler','Mutlu yuvanız bereketli olsun','Sevgiyle']),aZarif,{sz:96});
S('dz_albumu','Düğün Anıları',0,AZ(['DÜĞÜN ANILARI','Düğün\nAnıları','Mekanımızda yaşanan en güzel kareler','Albüme göz at']),aZarif,{it:true});
S('dz_organizasyon','Organizasyon',1,AZ(['ORGANİZASYON','Mükemmel Bir\nDüğün Günü','Organizasyon ekibimizle tüm detaylar hazır','Bilgi için bize ulaşın']),aZarif);
S('dz_kinagecesi','Kına Gecesi Organizasyonu',2,AZ(['KINA GECESİ','Kına Gecesi\nOrganizasyonu','Geleneğe uygun şık dekor','Salon ve bahçe seçenekleri']),aZarif,{it:true});
S('dz_nisan','Nişan Törenleri',3,AZ(['NİŞAN TÖRENİ','Nişan\nTörenleri','Samimi ve şık bir başlangıç','Küçük gruplara özel']),aZarif);
S('dz_kokteyl','Kokteyl ve Özel Davetler',4,AZ(['DAVET','Kokteyl ve\nÖzel Davetler','Şirket ve aile etkinlikleri','Esnek paketler']),aZarif);
S('dz_indirim','Hafta İçi İndirim',0,AZ(['SEZON FIRSATI','HAFTA İÇİ\n%20 İNDİRİM','Hafta içi tarihlerde geçerli','Detay için arayın']),aZarif);
S('dz_hatira','Küçük Hatıralar',1,AZ(['MİSAFİRLERİNİZ İÇİN','Küçük\nHatıralar','Her misafire özel ikram ve hediye','Bilgi alın']),aZarif,{it:true});
S('dz_davet','Mutluluğumuza Ortak Olun',2,AZ(['EVLENİYORUZ','Mutluluğumuza\nOrtak Olun','Ad ve Ad','Davetlisiniz']),aZarif,{it:true});

/* ===== EĞİTİM: ek şablonlar ===== */
KAT('egitim','Kurs Merkezi Adı',[P('Mavi ve sarı','#0E2A5C','#FFC83D','#E8EEFA'),P('Yeşil ve turuncu','#0F3B2E','#FF9A3D','#EAF5EE'),P('Mor ve limon','#2E1B5C','#D5F03B','#F0EAFB'),P('Siyah ve turkuaz','#111418','#3DD6C6','#E8F5F3'),P('Bordo ve krem','#4B1020','#F2DFB8','#FBF3EA')]);
S('k_dev_lgs','LGS Dev Yazı',0,ADv(['LGS\nHAZIRLIK','8. sınıflar için yoğun program','KAYIT OL']),aDev,{sz:250});
S('k_cam_yaz','Yaz Okulu Kutulu',1,ACm(['YAZ OKULU','Tatilin\nVerimli Geçsin','Küçük gruplarla yaz kursu','KAYITLAR BAŞLADI']),aCam,{sz:116});
S('k_yan_yks','YKS Yan Panel',2,AYn(['YKS','YKS\nHazırlık','Deneme sınavı ve birebir takip','%20','Erken kayıt indirimi']),aYan);
S('k_cizgi','Kayıt 3 Adımda',3,ACz('KAYIT İÇİN','3 Adımda Kayıt',['Bilgi al','Seviye tespiti','Kaydını yap']),aCizgi);
S('k_program','Ders Programı',4,ARh('Ders Programı',[['Matematik','Pzt - Çar'],['Fen Bilimleri','Sal - Per'],['Türkçe','Çar - Cum'],['İngilizce','Cumartesi']],'KAYIT OL'),aRehber);
S('k_pil','Verimli Çalışma Maddeleri',0,APl('Verimli\nÇalışma İçin',['Planlı çalış','Düzenli tekrar yap','Mola vermeyi unutma','İyi uyu']),aPil);

/* ===== OTOMOTİV ===== */
IK.koltuk='M5 11V8a3 3 0 013-3h8a3 3 0 013 3v3M3 12a2 2 0 014 0v3h10v-3a2 2 0 014 0v5H3zM6 17v2M18 17v2';
IK.yatak='M3 18V7M3 14h18v4M21 18v-5a3 3 0 00-3-3h-7v4M7 12a1.500 1.500 0 100-3 1.500 1.500 0 000 3z';
IK.masa='M4 8h16M6 8v11M18 8v11M9 8V5h6v3';
function aSatilik(h,F,D){ var T=h.T,TL=h.TL,R=h.R,o=[],j,sp=[F.d0,F.d1,F.d2];
 if(D){ o.push(h.G('v',.25,0,.6)); o.push(h.G('v',.45,1,.9));
  o.push(T('etiket',F.etiket,540,330,800,60,{rl:'wh',weight:600,d:.1})); o.push(T('baslik',F.baslik,540,470,900,190,{rl:'wh',fam:'Bebas Neue',weight:400,gol:true,anim:'pop',d:.2}));
  o.push(T('model',F.model,540,1300,920,58,{rl:'wh',weight:700,gol:true,d:.4}));
  for(j=0;j<3;j++){ o.push(R(200+j*340,1400,300,80,{rl:'wh',st:true,lw:2,r:40,op:.8,anim:'pop',d:.5+j*.12})); o.push(T('d'+j,sp[j],200+j*340,1400,270,30,{rl:'wh',weight:600,d:.55+j*.12})); }
  o.push(R(540,1550,720,130,{rl:'ac',r:20,anim:'pop',d:.9})); o.push(T('fiyat',F.fiyat,540,1550,680,70,{rl:'ba',weight:700,d:1})); ftC(h,F,o,540,1690,1752,900,50);
 } else { o.push(h.G('h',.8,0,.9));
  o.push(TL('etiket',F.etiket,100,230,800,44,{rl:'wh',weight:600,d:.1})); o.push(TL('baslik',F.baslik,100,370,900,230,{rl:'wh',fam:'Bebas Neue',weight:400,gol:true,anim:'pop',d:.2}));
  o.push(TL('model',F.model,100,520,900,48,{rl:'wh',weight:700,gol:true,d:.4}));
  for(j=0;j<3;j++){ o.push(R(250+j*310,610,280,70,{rl:'wh',st:true,lw:2,r:35,op:.8,anim:'pop',d:.5+j*.12})); o.push(T('d'+j,sp[j],250+j*310,610,250,26,{rl:'wh',weight:600,d:.55+j*.12})); }
  o.push(R(420,730,640,112,{rl:'ac',r:18,anim:'pop',d:.9})); o.push(T('fiyat',F.fiyat,420,730,600,60,{rl:'ba',weight:700,d:1})); ftL(h,F,o,100,900,955,900,40); } return o; }
var ASt=function(a){ return [['etiket','Üst yazı',a[0]],['baslik','Büyük başlık',a[1]],['model','Model',a[2]],['fiyat','Fiyat',a[3]],['d0','Özellik 1',a[4]],['d1','Özellik 2',a[5]],['d2','Özellik 3',a[6]]]; };

KAT('otomotiv','Oto Galeri Adı',[P('Siyah ve kırmızı','#14161A','#FF3B3B','#F3F3F3'),P('Siyah ve altın','#111111','#F2B632','#F5EFE0'),P('Lacivert ve turuncu','#0E1F3F','#FF7A29','#EAF0FA'),P('Antrasit ve turkuaz','#1C2127','#2BD4C0','#E8F5F3'),P('Kırmızı ve beyaz','#8E1620','#FFFFFF','#FBE6E8')]);
S('o_kira','Araç Kiralama İndirim',0,AB(['ARAÇ KİRALAMA','%20','İNDİRİM','Yaz sezonuna özel kiralama fırsatı','HEMEN KİRALA']),aBig,{bsz:400});
S('o_kira2','Kiralık Araç',1,AH(['KİRALIK ARAÇ','ARAÇ\nKİRALAMA','İhtiyacına uygun araçlar burada','Günlük','Haftalık','Aylık','Havalimanı teslim','REZERVASYON']),aHero);
S('o_satilik','Satılık Araç',0,ASt(['TEMİZ VE BAKIMLI','SATILIK','2021 Model SUV','1.250.000 ₺','2021','45.000 km','Dizel']),aSatilik);
S('o_satilik2','Satılık Araç 2',2,ASt(['FIRSAT ARAÇ','SATILIK','2019 Model Sedan','795.000 ₺','2019','82.000 km','Benzin']),aSatilik);
S('o_yeni','Yeni Gelenler',3,ADv(['YENİ\nGELENLER','Seçili modellerde peşinatsız fırsatlar','ŞUBEMİZE BEKLERİZ']),aDev);
S('o_firsat','Performans Fırsatları',0,ADv(['PERFORMANS\nFIRSATLARI','Başlangıç fiyatı 750.000 ₺','ENVANTERE GÖZ AT']),aDev,{sz:220});
S('o_hayal','Hayalindeki Araç',4,ADv(['HAYALİNDEKİ\nARAÇ BURADA','Sana en uygun aracı birlikte bulalım','BİLGİ AL']),aDev,{sz:220});
S('o_yikama','Oto Yıkama',2,ACm(['OTO YIKAMA','Aracın\nParlasın','Detaylı iç ve dış temizlik','450 ₺\'DEN']),aCam);
S('o_seramik','Seramik Kaplama',1,ACm(['DETAYLI BAKIM','Seramik\nKaplama','Boyanı yıllarca koru','%20 İNDİRİM']),aCam);
S('o_fiyat','Yıkama Paketleri',3,ARh('Yıkama Paketleri',[['Dış yıkama','250 ₺'],['İç ve dış','450 ₺'],['Cilalı yıkama','900 ₺'],['Seramik kaplama','7.500 ₺']],'RANDEVU AL'),aRehber);
S('o_servis','Servis Hizmetleri',0,AL('SERVİS\nHİZMETLERİMİZ',['Periyodik bakım','Yağ değişimi','Lastik ve balans','Fren kontrolü']),aList,{ic:'anahtar'});
S('o_servis2','Periyodik Bakım Kampanyası',2,AYn(['SERVİS','Periyodik\nBakım','Tüm marka araçlara','%15','Detaylı kontrol hediye']),aYan);
S('o_kredi','Araç Kredisi',4,AYn(['KREDİ','Araç\nKredisi','Hızlı onay, uygun vade','36 AY','Kolay evrak']),aYan);
S('o_takas','Takas İmkanı',1,AB(['TAKAS','2. EL','ARAÇ ALIM','Aracını değerinde alıyoruz','BİLGİ AL']),aBig,{bsz:330});
S('o_alim','Güvenli Araç Alımı',3,ACz('ARAÇ ALIRKEN','Güvenli Alım',['Ekspertiz yaptır','Tramer kontrol et','Test sürüşü yap']),aCizgi);
S('o_ipucu','Araç Bakım İpuçları',0,AL('ARAÇ BAKIMINDA\nDOĞRU ALIŞKANLIK',['Yağı zamanında değiştir','Lastik basıncını kontrol et','Silecek suyunu tamamla','Periyodik bakımı aksatma']),aList,{ic:'anahtar'});
S('o_kis','Kış Lastiği',2,AL('KIŞ LASTİĞİ\nHATIRLATMASI',['Hava 7 derecenin altına inince tak','Diş derinliğini kontrol et','Dört lastiği birlikte değiştir','Balans ayarı yaptır']),aList,{ic:'saat'});
S('o_alirken','Araç Alırken Dikkat',1,APl('Araç Alırken\nDikkat Et',['Ekspertiz raporu','Tramer kaydı','Kilometre kontrolü','Test sürüşü']),aPil);
S('o_sss','Takas Sorusu',3,AQA('Takas yapıyor musunuz?','Evet. Aracını ekspertizle değerlendirip sana net fiyat veririz.'),aQA);
S('o_sss2','Kiralama Sorusu',0,AQA('Kiralama için neler gerekli?','Ehliyet, kimlik ve depozito yeterli. Teslim aynı gün.'),aQA);
S('o_yorum','Müşteri Yorumu',2,AQ('Araç temiz ve zamanında teslim edildi. Çok memnun kaldım.','Mehmet K.','Müşterimiz'),aQuote);
S('o_slogan','Güvenle Sür',4,ASL('GÜVENLE\nSÜR','Bakımlı araç, rahat yolculuk.'),aSlogan,{ic:'yildiz',sz:130});
S('o_sezon','Sezon Sonu',1,ADk(['SEZON SONU','%30','indirim','Seçili bakım paketlerinde','RANDEVU AL']),aDikey);
S('o_acilis','Yeni Şube',0,AK(['YENİ ŞUBE','NİSAN','12','Cumartesi','AÇILIŞ\nKUTLAMASI','Sürpriz hediyeler']),aTakvim);
S('o_adres','Bize Ulaş',3,AI('GALERİMİZ','Sanayi Sitesi / Ankara','Her gün 09.00 - 19.00'),aIlet);

S('o_parca','Yedek Parça',0,ACm(['YEDEK PARÇA','Orijinal ve\nMuadil Parça','Tüm marka araçlara','STOKTA VAR']),aCam);
S('o_parca2','Yedek Parça Dev Yazı',2,ADv(['YEDEK\nPARÇA','Aradığın parça elimizde','PARÇA SOR']),aDev,{sz:260});
S('o_parca3','Parça Grupları',1,AL('YEDEK PARÇA\nGRUPLARI',['Fren balata ve disk','Filtre grubu','Akü ve elektrik','Lastik ve jant']),aList,{ic:'anahtar'});
S('o_balata','Fren Balata Kampanyası',3,AYn(['YEDEK PARÇA','Fren\nBalata','Orijinal kalite','%20','Montaj ücretsiz']),aYan);
S('o_bakim','Bakım Zamanı',4,ASL('BAKIM ZAMANI\nGELDİ','Aracını güvenle bize emanet et.'),aSlogan,{ic:'anahtar',sz:118});
S('o_servadim','Servis 3 Adımda',0,ACz('SERVİS İÇİN','3 Adımda Servis',['Randevu al','Aracını getir','Teslim al']),aCizgi);
S('o_servfiyat','Servis Fiyatları',2,ARh('Servis Fiyatları',[['Yağ değişimi','850 ₺'],['Fren balata','1.200 ₺'],['Lastik balans','100 ₺'],['Akü değişimi','2.500 ₺']],'RANDEVU AL'),aRehber);

/* ===== MOBİLYA ===== */
KAT('mobilya','Mobilya Mağaza Adı',[P('Ceviz ve krem','#3B2A20','#E0B07A','#F7EFE4'),P('Antrasit ve altın','#202428','#D4A650','#F3EFE6'),P('Yeşil ve bej','#1F3A2F','#E8C98A','#F2EFE3'),P('Lacivert ve bakır','#14233F','#D98A5B','#EEF1F7'),P('Bordo ve şampanya','#4A1B26','#EBD2A6','#FBF1EA')]);
S('m_kose','Köşe Takımları',0,AH(['YENİ KOLEKSİYON','KÖŞE\nTAKIMLARI','Salonuna şıklık katan modeller','Geniş oturum','Yıkanabilir kumaş','Ölçüne göre üretim','Ücretsiz teslimat','VİTRİNİ GEZ']),aHero);
S('m_koltuk','Koltuk Takımları',1,ACm(['KOLTUK TAKIMLARI','Rahatın\nAdresi','Seçili modellerde indirim','%25 İNDİRİM']),aCam);
S('m_yemek','Yemek Takımları',2,AZ(['YEMEK ODASI','Yemek\nTakımları','Aile sofralarına şık dokunuş','Mağazamızı gezin']),aZarif,{it:true});
S('m_yatak','Yatak Odası',3,AZ(['YATAK ODASI','Yatak Odası\nTakımları','Huzurlu uykular için','Showroomumuza bekleriz']),aZarif);
S('m_firsat','Mobilya Fırsatı',4,AB(['MOBİLYA FIRSATI','%30','İNDİRİM','Seçili ürünlerde geçerli','HEMEN İNCELE']),aBig,{bsz:380});
S('m_sezon','Sezon Sonu',0,ADk(['SEZON SONU','%40','indirim','Vitrin ürünlerinde','VİTRİNİ GEZ']),aDikey);
S('m_evin','Evin Yeni Hali',1,ADv(['EVİN\nYENİ HALİ','Salondan yatak odasına tüm ürünler','BİLGİ AL']),aDev);
S('m_vitrin','Vitrin Ürünleri',2,ADv(['VİTRİN\nÜRÜNLERİ','Stoklarla sınırlı fırsatlar','MAĞAZAYI GEZ']),aDev);
S('m_taksit','Peşinatsız Taksit',3,AYn(['KOLAY ÖDEME','Peşinatsız\nTaksit','Seçili takımlarda','12 AY','Kredi kartına taksit']),aYan);
S('m_olcu','Ölçüne Göre Üretim',4,ACz('ÖZEL ÜRETİM','Ölçüne Göre 3 Adım',['Ölçü al','Modeli seç','Evine teslim']),aCizgi);
S('m_urunler','Ürün Grupları',0,AG('ÜRÜN GRUPLARI','Evin her odası için',[['KÖŞE','Köşe takımı'],['SOFRA','Yemek odası'],['YATAK','Yatak odası'],['GENÇ','Genç odası']]),aGrid);
S('m_ipucu','Koltuk Seçerken',1,AL('KOLTUK TAKIMI\nSEÇERKEN',['Oturma alanını ölç','Kolay temizlenen kumaşı seç','İskelet kalitesini sor','Garanti belgesini iste']),aList,{ic:'koltuk'});
S('m_bakim','Mobilya Bakımı',2,AL('MOBİLYA\nBAKIM İPUÇLARI',['Güneşe doğrudan koyma','Nemli bezle sil','Kumaşı düzenli süpür','Ağır eşyadan uzak tut']),aList,{ic:'ev'});
S('m_salon','Salonu Yenile',3,APl('Salonu\nYenile',['Yeni koltuk takımı','Sehpa ve orta masa','Halı ve perde','Aydınlatma']),aPil);
S('m_kamp','Yemek Takımı Kampanya',4,ACm(['KAMPANYA','Yemek\nTakımı','6 kişilik takımlarda','12.900 ₺']),aCam);
S('m_sss','Teslimat Sorusu',0,AQA('Teslimat kaç günde?','Stoktaki ürünler 3 günde, özel üretim 15 günde teslim edilir.'),aQA);
S('m_sss2','Montaj Sorusu',1,AQA('Montaj ücretli mi?','Nakliye ve montaj ücretsiz. Ekibimiz evinde kurar.'),aQA);
S('m_yorum','Müşteri Yorumu',2,AQ('Koltuk takımı tam hayalimdeki gibi geldi. Montaj çok düzenliydi.','Ayşe T.','Müşterimiz'),aQuote);
S('m_slogan','Hayalindeki Ev',3,ASL('HAYALİNDEKİ\nEVİ KURALIM','Her odaya uygun şık mobilyalar.'),aSlogan,{ic:'ev',sz:118});
S('m_tebrik','Hayırlı Olsun',4,AT(['YENİ EV','Hayırlı Olsun','Yeni Evinize','Mutlulukla kullanın.']),aTebrik);
S('m_acilis','Yeni Mağaza',0,AK(['YENİ MAĞAZA','MAYIS','10','Cumartesi','AÇILIŞ\nGÜNÜ','İndirim ve hediyeler']),aTakvim);
S('m_adres','Mağazamız',1,AI('MAĞAZAMIZ','Mobilyacılar Çarşısı / Ankara','Her gün 10.00 - 20.00'),aIlet);

/* ===== ÖZEL GÜNLER VE HAFTALAR (videosuz, kullanıcı kendi videosunu ekler) ===== */
KAT('ozelgun','Firma Adı',[P('Kırmızı ve beyaz','#B3121F','#FFFFFF','#FFE9EA'),P('Yeşil ve altın','#0F3B2E','#E8C76A','#EAF5EE'),P('Lacivert ve altın','#101A3D','#F2C14E','#EAF0FF'),P('Bordo ve altın','#6A1020','#F5D06B','#FFF1E6'),P('Lacivert ve gümüş','#0F1E4A','#CFE3FF','#F0F6FF'),P('Gül ve pembe','#6B1F3F','#FFB6C9','#FFF0F4'),P('Mavi ve açık mavi','#0E2B4F','#6EC3FF','#E9F5FF'),P('Kahve ve turuncu','#5A2A0A','#FFB347','#FFF3E3')]);
(function(){
 var Z=function(id,ad,pi,a,op){ S(id,ad,pi,AZ(a),aZarif,op||{}); };
 var T_=function(id,ad,pi,a){ S(id,ad,pi,AT(a),aTebrik); };
 var B_=function(id,ad,pi,a,op){ S(id,ad,pi,AB(a),aBig,op||{bsz:380}); };
 var K_=function(id,ad,pi,a){ S(id,ad,pi,AK(a),aTakvim); };
 var SL=function(id,ad,pi,a,op){ S(id,ad,pi,ASL(a[0],a[1]),aSlogan,op); };
 /* yılbaşı */
 T_('z_yilbasi','Yeni Yıl Kutlama',3,['YENİ YIL','Mutlu Yıllar','Yeni Yılınız Kutlu Olsun','Sağlık, huzur ve mutluluk dolu bir yıl dileriz.']);
 Z('z_yilbasi2','Yeni Yıl Zarif',4,['YENİ YIL','Yeni Yılınız\nKutlu Olsun','Sevdiklerinizle huzurlu bir yıl dileriz','Mutlu yıllar']);
 B_('z_yilbasi3','Yılbaşı Kampanyası',3,['YILBAŞI KAMPANYASI','%30','YENİ YIL İNDİRİMİ','Yılbaşına özel fırsatlar','FIRSATI YAKALA']);
 K_('z_yilbasi4','Yılbaşı Gecesi',4,['YILBAŞI GECESİ','ARALIK','31','Perşembe','YENİ YILI\nBİRLİKTE KARŞILAYALIM','Rezervasyon için arayın']);
 B_('z_yilbasi5','Yılbaşına Kalan Gün',3,['YILBAŞINA KALAN','3','GÜN KALDI','Yeni yıla hazır mısın?','BİLGİ AL'],{bsz:420});
 SL('z_yilbasi6','Yeni Yıl Yeni Başlangıç',4,['YENİ YIL\nYENİ BAŞLANGIÇ','Hedeflerinize ulaşacağınız bir yıl dileriz.'],{ic:'yildiz',sz:118});
 /* ramazan ve bayramlar */
 T_('z_ramazan','Hoş Geldin Ramazan',2,['RAMAZAN-I ŞERİF','Hoş Geldin\nRamazan','Ramazanınız Mübarek Olsun','Hayırlı ve bereketli bir ay dileriz.']);
 Z('z_ramazan2','Ramazan Zarif',2,['RAMAZAN-I ŞERİF','Ramazanınız\nMübarek Olsun','Oruçlarınız ve ibadetleriniz kabul olsun','Hayırlı iftarlar']);
 K_('z_iftar','İftar Daveti',1,['İFTAR DAVETİ','MART','15','Cumartesi','İFTAR\nSOFRASINA BEKLERİZ','Rezervasyon için arayın']);
 B_('z_ramazan3','Ramazan Kampanyası',1,['RAMAZAN KAMPANYASI','%25','İNDİRİM','Ramazana özel fırsatlar','HEMEN İNCELE']);
 SL('z_sahur','Hayırlı Sahurlar',2,['HAYIRLI\nSAHURLAR','Bereketli bir sofra dileriz.'],{ic:'yildiz',sz:128});
 T_('z_rbayram','Ramazan Bayramı',1,['RAMAZAN BAYRAMI','Bayramınız','Kutlu Olsun','Sevdiklerinizle huzurlu bir bayram dileriz.']);
 Z('z_rbayram2','Ramazan Bayramı Zarif',1,['RAMAZAN BAYRAMI','Bayramınız\nMübarek Olsun','Sağlık ve huzur dolu bir bayram dileriz','İyi bayramlar']);
 Z('z_rbayram3','Bayram Tatili Duyurusu',2,['DUYURU','Bayram Nedeniyle\nKapalıyız','Bayram tatilinde hizmet verilmeyecektir','Mesai başlangıcı: Salı']);
 T_('z_kbayram','Kurban Bayramı',0,['KURBAN BAYRAMI','Bayramınız','Mübarek Olsun','Kurbanlarınız kabul, bayramınız huzurlu olsun.']);
 Z('z_kbayram2','Kurban Bayramı Zarif',1,['KURBAN BAYRAMI','Kurban Bayramınız\nMübarek Olsun','Paylaşmanın ve birliğin bayramı kutlu olsun','İyi bayramlar']);
 Z('z_kbayram3','Kurban Bayramı Duyurusu',2,['DUYURU','Bayram Tatili\nDuyurusu','Kurban Bayramı süresince kapalıyız','İyi bayramlar dileriz']);
 /* kandiller ve dini günler */
 Z('z_kadir','Kadir Gecesi',2,['KADİR GECESİ','Kadir Geceniz\nMübarek Olsun','Bin aydan hayırlı gece','Dualarınız kabul olsun']);
 Z('z_mevlid','Mevlid Kandili',1,['MEVLİD KANDİLİ','Mevlid Kandiliniz\nMübarek Olsun','Rahmet ve bereket dolu bir gece dileriz','Hayırlı kandiller']);
 Z('z_regaip','Regaip Kandili',2,['REGAİP KANDİLİ','Regaip Kandiliniz\nMübarek Olsun','Üç ayların başlangıcı hayırlı olsun','Hayırlı kandiller']);
 Z('z_mirac','Miraç Kandili',2,['MİRAÇ KANDİLİ','Miraç Kandiliniz\nMübarek Olsun','Dualarınız kabul olsun','Hayırlı kandiller']);
 Z('z_berat','Berat Kandili',1,['BERAT KANDİLİ','Berat Kandiliniz\nMübarek Olsun','Günahlarımızın affedildiği gece hayırlı olsun','Hayırlı kandiller']);
 Z('z_cuma','Hayırlı Cumalar',1,['CUMA MESAJI','Hayırlı\nCumalar','Bereketli ve huzurlu bir gün dileriz','Cumanız mübarek olsun']);
 Z('z_hicri','Hicri Yılbaşı',2,['HİCRİ YILBAŞI','Hicri Yılbaşınız\nKutlu Olsun','Hayırlı ve bereketli bir yıl dileriz','Muharrem ayı mübarek olsun']);
 Z('z_asure','Aşure Günü',7,['AŞURE GÜNÜ','Aşure Günü\nMübarek Olsun','Paylaştıkça çoğalan bereket','Afiyet olsun']);
 /* resmi günler */
 T_('z_23nisan','23 Nisan',0,['23 NİSAN','23 Nisan','Kutlu Olsun','Ulusal Egemenlik ve Çocuk Bayramı kutlu olsun.']);
 Z('z_23nisan2','23 Nisan Zarif',0,['23 NİSAN','Ulusal Egemenlik ve\nÇocuk Bayramı','Bayramınız kutlu olsun','İyi bayramlar']);
 T_('z_19mayis','19 Mayıs',0,['19 MAYIS','19 Mayıs','Kutlu Olsun','Atatürk\'ü Anma, Gençlik ve Spor Bayramı kutlu olsun.']);
 Z('z_19mayis2','19 Mayıs Zarif',0,['19 MAYIS','Gençlik ve\nSpor Bayramı','19 Mayıs kutlu olsun','İyi bayramlar']);
 T_('z_30agustos','30 Ağustos',0,['30 AĞUSTOS','30 Ağustos','Zafer Bayramı','Zafer Bayramımız kutlu olsun.']);
 Z('z_30agustos2','30 Ağustos Zarif',0,['30 AĞUSTOS','Zafer Bayramımız\nKutlu Olsun','Büyük zaferin yıl dönümü kutlu olsun','İyi bayramlar']);
 T_('z_29ekim','29 Ekim',0,['29 EKİM','29 Ekim','Cumhuriyet Bayramı','Cumhuriyet Bayramımız kutlu olsun.']);
 Z('z_29ekim2','29 Ekim Zarif',0,['29 EKİM','Cumhuriyet\nBayramımız Kutlu Olsun','Cumhuriyetimizin yıl dönümü kutlu olsun','İyi bayramlar']);
 Z('z_10kasim','10 Kasım Anma',4,['10 KASIM','Saygı ve\nÖzlemle Anıyoruz','Cumhuriyetimizin kurucusunu anıyoruz','10 Kasım']);
 Z('z_18mart','18 Mart Çanakkale',0,['18 MART','Çanakkale\nŞehitlerini Anıyoruz','Çanakkale Zaferi\'nin yıl dönümü','Rahmet ve minnetle']);
 Z('z_15temmuz','15 Temmuz',0,['15 TEMMUZ','Demokrasi ve\nMilli Birlik Günü','Şehitlerimizi rahmetle anıyoruz','15 Temmuz']);
 /* sosyal günler */
 T_('z_ogretmen','Öğretmenler Günü',2,['24 KASIM','Öğretmenler Günü','Kutlu Olsun','Emeğiniz ve sevginiz için teşekkürler.']);
 Z('z_ogretmen2','Öğretmenler Günü Zarif',2,['24 KASIM','Öğretmenler\nGünü Kutlu Olsun','Geleceğimizi şekillendiren emekçilere','Teşekkürler']);
 T_('z_anneler','Anneler Günü',5,['ANNELER GÜNÜ','Anneler Günü','Kutlu Olsun','Dünyanın en güzel sevgisi: anne.']);
 Z('z_anneler2','Anneler Günü Zarif',5,['ANNELER GÜNÜ','Tüm Annelerin\nGünü Kutlu Olsun','Sevgi ve emeğiniz için teşekkürler','Anneler günü kutlu olsun']);
 T_('z_babalar','Babalar Günü',6,['BABALAR GÜNÜ','Babalar Günü','Kutlu Olsun','Hayatımızın kahramanlarına teşekkürler.']);
 Z('z_babalar2','Babalar Günü Zarif',6,['BABALAR GÜNÜ','Tüm Babaların\nGünü Kutlu Olsun','Güven ve emeğiniz için teşekkürler','Babalar günü kutlu olsun']);
 T_('z_kadinlar','Kadınlar Günü',5,['8 MART','Kadınlar Günü','Kutlu Olsun','Tüm kadınların günü kutlu olsun.']);
 Z('z_kadinlar2','Kadınlar Günü Zarif',5,['8 MART','Dünya Kadınlar\nGünü Kutlu Olsun','Güçlü kadınlara saygıyla','8 Mart']);
 T_('z_sevgililer','Sevgililer Günü',5,['14 ŞUBAT','Sevgililer Günü','Kutlu Olsun','Sevgiyle kalın.']);
 B_('z_sevgililer2','Sevgililer Günü Kampanya',5,['SEVGİLİLER GÜNÜ','%20','İNDİRİM','Sevdiklerinize özel fırsatlar','HEMEN İNCELE']);
 T_('z_hidirellez','Hıdırellez',1,['6 MAYIS','Hıdırellez','Kutlu Olsun','Bahar, bereket ve umut dolu bir gün dileriz.']);
 T_('z_dogumgunu','Doğum Günü',7,['DOĞUM GÜNÜ','İyi ki\nDoğdun','Ad Soyad','Nice mutlu yıllara.']);
 T_('z_hayirli','Hayırlı Olsun',1,['HAYIRLI OLSUN','Hayırlı\nOlsun','Yeni Başlangıcınız','Başarı ve bereket dileriz.']);
 T_('z_tesekkur','Teşekkürler',2,['TEŞEKKÜRLER','Teşekkür\nEderiz','Bizi tercih ettiğiniz için','Sevgiyle.']);
 B_('z_efsane','Efsane Cuma',4,['EFSANE CUMA','%50','İNDİRİM','Yılın en büyük indirim günü','FIRSATI KAÇIRMA'],{bsz:380});
 B_('z_sezon','Sezon Sonu',7,['SEZON SONU','%40','İNDİRİM','Stoklarla sınırlı fırsatlar','HEMEN İNCELE']);
 Z('z_haftasi','Özel Hafta',6,['HAFTA','Haftası\nKutlu Olsun','Emeği geçen herkese teşekkürler','Kutlu olsun']);
})();
window.TPL={ikon:IK,liste:L,
 rol:function(rl,C){ return rl==='wh'?'#FFFFFF':rl==='bk'?'#000000':rl==='ink'?'#222730':(C&&C[rl])||'#FFFFFF'; }};
})();
