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

window.TPL={ikon:IK,liste:L,
 rol:function(rl,C){ return rl==='wh'?'#FFFFFF':rl==='bk'?'#000000':rl==='ink'?'#222730':(C&&C[rl])||'#FFFFFF'; }};
})();
