'use strict';
/* Trình diễn động của Cúng hộ, Phóng sinh, Đi lễ chùa, Thả đèn, Gõ mõ, Sám hối. Mỗi mục trả về: tam (khung hình cần tải), san() dựng cảnh lúc chưa bấm, pha(tên) diễn một đoạn, xong thì trả lời hứa */
const SKL=(()=>{const rd=SK.rd,K=(...a)=>TDONG.keu(...a),im=A3.im;
 const nguoi=()=>[NGUOIVE.toi(),...NGUOIVE.cung()],coNg=()=>nguoi().every(m=>['bung','noi','tha','viet'].every(d=>SK.coTam(m+'_'+d)));
 const be=m=>['betrai','begai'].includes(m)?.92:1;
 /* đứng nghe, trò chuyện, chắp tay: đổi qua lại cho tới khi hết đoạn */
 const lang=(S,ds,con)=>ds.forEach((p,i)=>S.ngam(async()=>{await S.cho(i*600);while(con()){p.dat('vai',0);await S.cho(rd(1800,3400));if(!con())return;await p.choi('vai',{fps:8});await S.cho(rd(1200,2600));if(!con())return;p.choi('noi',{lap:true,fps:9});await S.cho(rd(3000,4600))}}));
 /* một đoạn có thể đang chạy ngầm: đổi số là đoạn cũ tự thôi */
 const kiem=S=>{let n=0;return {moi:()=>{const m=++n;return ()=>n===m&&S.song()&&!S.nhanh},thoi:()=>n++}};
 const theoTay=(p,dx=0,dy=0,i=2)=>x=>{const [a,b]=p.tay(i);x.x=a+dx*p.lat;x.y=b+dy};
 /* vòm cung từ chỗ này sang chỗ kia */
 const vong=(S,x,x0,y0,x1,y1,cao,ms,k0,k1)=>S.chay(ms,t=>{x.x=x0+(x1-x0)*t;x.y=y0+(y1-y0)*t-Math.sin(t*3.1416)*cao;const k=k0+(k1-k0)*t;x.k=k;x.lat=x1>=x0?1:-1});

 /* ==== Phóng sinh ==== */
 function phongsinh(S,h,o={}){const ds=o.ds||dsPs(h),lo=LAMVE.loTha(ds[0][0],h.noi),nn=nguoi(),toi=nn[0],R=kiem(S),con=[];let cl=ds.map(x=>x.slice());while(cl.length){for(const x of cl){con.push(x[0]);x[1]--}cl=cl.filter(x=>x[1]>0)}
  const so=con.length,nuoc=lo==='nuoc',V=LAMVE.VUNG[h.noi]||[52,262,238],dong=so>14,do_={nuoc:['vat/chau',64],troi:['vat/longmo',74],rung:['vat/cui',84]}[lo],YB=446,XB=nuoc?150:140;let p,ban=[],cd,mau=[],cv=[];
  S.nen(h.noi+(h.dem?'_d':'_n'));
  const trong=()=>{mau=con.slice(0,nuoc?7:lo==='troi'?5:4).map((c,i)=>{const x=S.them(new SK.Con(c,lo,{r:nuoc?26:lo==='troi'?28:30,vt:13}));x.i=i;x.cap=(z,t)=>{const a=i*2.4;z.x=cd.x+Math.cos(a+t*(nuoc?.7:.2))*(nuoc?15:lo==='troi'?14:20);z.y=cd.y-(nuoc?25+Math.sin(a+t*.7)*4:lo==='troi'?22+Math.abs(Math.sin(t*2+a))*8:20);z.z=cd.y+.5;z.lat=Math.cos(a+t*.7+1.57)>0?1:-1};if(nuoc)x.ky=.6;x.dung=lo==='rung';return x})};
  const vao=async()=>{await Promise.all([S.di(p,XB-34,YB,{dt:'bung',nhanh:1.05}),...ban.map((b,i)=>S.cho(250+i*260).then(()=>S.di(b,b.toix,b.toiy,{im:1,nhanh:1.1})))]);ban.forEach(b=>{b.lat=b.x<XB?1:-1;b.dat('noi',0)});await p.choi('tha',{tu:0,den:17});cd.cap=null;S.toe&&nuoc&&K('tom',{to:.3});AMV('coc');cd.y=YB+4;cd.x=XB+8;await p.choi('tha',{tu:29,den:38})};
  return {san(){p=S.nguoi(toi,-46,YB,.98*be(toi),{dt:'bung'});cd=S.hinh(do_[0],0,0,do_[1]);cd.cap=(x)=>{theoTay(p,4,31)(x);x.z=p.y+1};trong();ban=nn.slice(1).map((m,i)=>{const cho=[[58,436,.88],[272,452,.96],[318,446,.92],[20,446,.92],[232,458,.98],[344,456,.96],[84,456,.98]][i],b=S.nguoi(m,cho[0]<180?-40-i*22:400+i*22,cho[1],cho[2]*be(m),{dt:'di'});b.toix=cho[0];b.toiy=cho[1];return b})},
   tam:[toi+'_bung',toi+'_tha',toi+'_noi',toi+'_reo',toi+'_vai',...nn.slice(1).flatMap(m=>[m+'_di',m+'_noi',m+'_vai',m+'_reo']),...new Set(con.map(c=>'cv_'+c))],
   async pha(ten,noi){
    if(ten==='cho'){noi(`Bưng ${lo==='nuoc'?'chậu':lo==='troi'?'lồng chim':'cũi'} ra ${ND_LAM.NOI[h.noi][0].toLowerCase()}…`);S.may(1.12,3200,170,270);await vao();return}
    if(ten==='doc'){lang(S,[p,...ban],R.moi());return}
    if(ten==='tha'){R.thoi();const cach=Math.max(70,Math.min(620,11000/so)),q=S.chay;ban.forEach(b=>b.choi('reo',{lap:true,fps:10}));S.may(1,1500);
     await p.choi('tha',{tu:38,den:29,fps:14});if(!nuoc){K('gocua',{dai:.5,to:.5})}p.choi('tha',{tu:19,den:29,lap:true,qua:true,fps:nuoc?15:11});
     const co=nuoc?(so>40?.42:dong?.6:.9):lo==='troi'?(dong?.65:1.05):(dong?.6:.9);let xong=0;const mau0=mau.length;
     await Promise.all(con.map((c,i)=>S.cho(i*cach).then(async()=>{while(mau.length>Math.floor((so-1-i)*mau0/so)){S.bo(mau.pop())}
      const x=S.them(new SK.Con(c,lo,{r:72})),[tx,ty]=p.tay(2);cv.push(x);noi(`${{nuoc:'Đã bơi ra',troi:'Đã bay lên',rung:'Đã chạy về rừng'}[lo]} ${++xong}/${so} con`);
      if(nuoc){const lx=Math.max(V[0]+10,Math.min(V[0]+V[1]-10,tx+rd(16,74))),ly=rd(366,386);x.kho=1;x.z=470;x.tm='';x.mo=1;await vong(S,x,tx,ty,lx,ly,rd(34,60),430,.42,.58*Math.max(.8,co));x.kho=0;S.toe(lx,ly,.8,dong?7:16);if(i<16||i%4===0)K('tom',{to:.4+.3*Math.random(),nhanh:.85+.4*Math.random()});x.mo=.9;boi(S,x,V,co)}
      else if(lo==='troi'){if(i<14)K('vocanh',{to:.5,nhanh:.9+.3*Math.random()});bay(S,x,tx+14,ty,co)}else{K('buoc',{dai:.7,to:.35,nhanh:1.7});chay(S,x,XB+30,YB-6,co,i)}})));
     S.toe&&0;await S.cho(700);await p.choi('tha',{tu:29,den:38,fps:14});p.lat=1;p.choi('reo',{lap:true,fps:10});S.sao(180,nuoc?300:200,14,130);noi(nuoc?'Bơi đi nhé, mạnh khỏe nhé!':lo==='troi'?'Trời rộng đấy, bay đi nhé!':'Về nhà đi nhé, đừng để ai bắt nữa!');await S.cho(3000);return}
   }}}
 /* cá bơi lượn: đổi hướng êm, xa thì nhỏ */
 function boi(S,x,V,co){const y0=V[2]+6,y1=374;let tx=0,ty=0,het=0;const moi=t=>{tx=rd(V[0]+14,V[0]+V[1]-14);ty=rd(y0,y1);het=t+rd(3,7)};x.v=rd(20,38);x.cap=(z,t,b)=>{if(!het||t>het||Math.abs(tx-z.x)<8)moi(t);const d=Math.hypot(tx-z.x,ty-z.y)||1,s=z.v*b/60*(z.k+.3);z.vx=(z.vx||0)*.95+(tx-z.x)/d*s*.05;z.vy=(z.vy||0)*.95+(ty-z.y)/d*s*.05*.5;z.x+=z.vx;z.y+=z.vy;if(Math.abs(z.vx)>.02){const l=z.vx>0?1:-1;z.xoay=(z.xoay===undefined?z.lat:z.xoay)+(l-(z.xoay===undefined?z.lat:z.xoay))*.12;z.lat=Math.abs(z.xoay)<.12?.12*l:z.xoay}z.q=Math.atan2(z.vy,Math.abs(z.vx)+.05)*.6*(z.lat>0?1:-1);const kk=co*(.45+.62*(z.y-y0)/(y1-y0));z.k+=(kk-z.k)*.05;z.z=z.y;if(Math.random()<.0016*b)S.vong(z.x,z.y,.6)}}
 /* chim: vỗ cánh vút lên, lượn vòng rồi nhỏ dần */
 function bay(S,x,x0,y0,co){const cx=rd(60,300),cy=rd(60,190),r=rd(26,80),w=rd(.5,.95)*(Math.random()<.5?-1:1),p0=rd(0,6);let t0=0;x.cap=(z,t)=>{if(!t0)t0=t;const a=t-t0,e=SK.em(a/2.6),ox=cx+Math.cos(p0+a*w)*r,oy=cy+Math.sin(p0+a*w)*r*.42,nx=x0+(ox-x0)*e,ny=y0+(oy-y0)*e;if(z.px!==undefined&&Math.abs(nx-z.px)>.05)z.lat=nx>z.px?1:-1;z.q=Math.max(-.5,Math.min(.5,(ny-(z.py||ny))*.10))*z.lat;z.px=nx;z.py=ny;z.x=nx;z.y=ny;z.k=(.42+.5*Math.min(1,a/.6))*co*(1-.38*e)*(1-.25*Math.min(1,a/30));z.z=e<.4?480:100}}
 /* thú: chạy một mạch, dừng ngoái lại, chạy tiếp vào xa */
 function chay(S,x,x0,y0,co,i){const phai=i%2?1:-1,tx1=x0+phai*rd(40,110),ty1=rd(396,420),tx2=rd(40,320),ty2=rd(300,356);x.x=x0;x.y=y0;x.k=.5;S.ngam(async()=>{const chay_=async(a,b,k)=>{const xa=x.x,ya=x.y,k0=x.k,d=Math.hypot(a-xa,(b-ya)*1.6);x.dung=0;x.lat=a>=xa?1:-1;await S.chay(Math.max(400,d/ (x.c==='ruacan'?46:112)*1e3),t=>{x.x=xa+(a-xa)*t;x.y=ya+(b-ya)*t;x.k=k0+(k-k0)*t})};await chay_(Math.max(30,Math.min(330,tx1)),ty1,co);x.dung=1;x.lat=-phai;await S.cho(rd(500,1100));await chay_(tx2,ty2,co*.62);for(;;){x.dung=1;await S.cho(rd(1200,4200));if(S.nhanh)return;const a=Math.max(30,Math.min(330,x.x+rd(-90,90))),b=Math.max(292,Math.min(372,x.y+rd(-22,22)));await chay_(a,b,co*(.5+.5*(b-290)/90))}})}

 /* ==== Thả đèn ==== */
 function thaden(S,h){const D_=ND_LAM.DEN[h.den],nuoc=D_[1]==='nuoc',so=Math.min(h.so,200),nn=nguoi(),toi=nn[0],R=kiem(S);let p,ban=[],d0;const mauI=i=>i%4===3&&so>4?'vang':h.mau,den=(i,o)=>S.them(new SK.Den(h.den,mauI(i),{bong:nuoc,...o}));S.nen('d'+h.noi+'_d');
  const thu=so>16?Math.sqrt(20/so):1;
  function troi(x,i,x0,y0){const xa=(i*.618+.13)%1,xt=nuoc?150+xa*200:180+(xa-.5)*310,yt=nuoc?238+((i*.377)%1)*110:rd(30,250),dai=nuoc?rd(13,19):rd(11,17);let t0=0;const p0=rd(0,6);x.cap=(z,t)=>{if(!t0)t0=t;const a=t-t0,e=nuoc?1-Math.exp(-a/dai*2.2):SK.em(Math.min(1,a/dai));z.x=x0+(xt-x0)*e+Math.sin(a*.6+p0)*(nuoc?5:9)*Math.min(1,a/2);z.y=y0+(yt-y0)*(nuoc?e:e)+Math.sin(a*1.7+p0)*(nuoc?1.6:2);const k1=nuoc?(.24+.52*(yt-238)/110):(.26+.5*(yt/250));z.k=(1+(k1*thu*1.05-1)*Math.min(1,e*1.08))*.74;z.q=Math.sin(a*1.3+p0)*.06;z.z=nuoc?z.y-60:50}}
  return {tam:[toi+'_bung',toi+'_tha',toi+'_noi',toi+'_dang',toi+'_reo',toi+'_lua',toi+'_vai',...nn.slice(1).flatMap(m=>[m+'_di',m+'_noi',m+'_vai'])],
   san(){p=S.nguoi(toi,-46,446,.98*be(toi),{dt:'bung'});d0=den(0,{sang:0,k:.62});d0.cap=x=>{theoTay(p,5,nuoc?-9:-14)(x);x.z=p.y+1};ban=nn.slice(1).map((m,i)=>{const c=[[52,436,.88],[262,452,.96],[312,446,.92],[18,448,.92],[226,460,.98],[342,456,.96],[84,458,.98]][i],b=S.nguoi(m,c[0]<180?-40-i*22:400+i*22,c[1],c[2]*be(m),{dt:'di'});b.toix=c[0];b.toiy=c[1];const e=den(i+1,{k:.44,sang:0});e.cap=x=>{const [a,y]=b.tay(2);x.x=a+4*b.lat;x.y=y-8;x.z=b.y+1};b.ngon=e;return b})},
   async pha(ten,noi){
    if(ten==='cho'){noi('Mang đèn ra bờ…');await Promise.all([S.di(p,112,446,{dt:'bung'}),...ban.map((b,i)=>S.cho(200+i*240).then(()=>S.di(b,b.toix,b.toiy,{im:1,nhanh:1.1})))]);ban.forEach(b=>{b.lat=b.x<150?1:-1;b.dat('noi',0)});
     await p.choi('tha',{tu:0,den:16});d0.cap=null;d0.y=430;const gx=d0.x;noi('Bật lửa thắp đèn…');K('diem',{to:1});p.choi('lua',{tu:5,den:8,lap:true,qua:true,fps:6});S.ngam(async()=>{for(let i=0;i<9;i++){S.lua(gx,428,.35,1);await S.cho(110)}});await S.cho(700);await S.chay(900,t=>{d0.sang=t;ban.forEach(b=>b.ngon.sang=t)});S.sao(gx,414,5,18);await S.cho(300);p.choi('tha',{tu:16,den:0,fps:14});d0.cap=x=>{theoTay(p,5,nuoc?-9:-14)(x);x.z=p.y+1};await S.cho(1250);p.dat('bung',0);return}
    if(ten==='doc'){const con=R.moi();S.ngam(async()=>{while(con()){p.dat('dua',0);await S.cho(2600);if(!con())break;await p.choi('dua',{tu:0,den:8,fps:6});await S.cho(1500);if(!con())break;await p.choi('dua',{tu:8,den:0,fps:6})}});return}
    if(ten==='tha'){R.thoi();const cach=Math.max(55,Math.min(900,13000/so));let n=0;const dem=()=>noi(`${nuoc?'Đã trôi':'Đã bay lên'} ${++n}/${so} ngọn đèn`);
     if(nuoc){await p.choi('tha',{tu:0,den:19});K('tom',{to:.35,nhanh:.7});await p.choi('tha',{tu:19,den:25});d0.cap=null}else{await p.choi('dang',{tu:0,den:10,fps:9});K('lua',{to:.6,dai:3});d0.cap=null}
     const [hx,hy]=[d0.x,d0.y];troi(d0,0,hx,hy);dem();S.vong(hx,hy+8,1);if(nuoc)p.choi('tha',{tu:19,den:27,lap:true,qua:true,fps:9});else S.ngam(async()=>{while(n<so&&S.song()&&!S.nhanh){await p.choi('dang',{tu:10,den:3,fps:14});await p.choi('dang',{tu:3,den:10,fps:10});await S.cho(260)}});
     const viec=[];for(let i=1;i<so;i++)viec.push(S.cho(i*cach).then(()=>{const b=i<=ban.length?ban[i-1]:null,e=b?b.ngon:den(i,{});let x0=hx+rd(-6,6),y0=hy;if(b){x0=e.x;y0=e.y;b.ngon=null;b.dat('vai',0)}else if(so>12&&i%3){x0=rd(20,340);y0=nuoc?rd(372,392):rd(330,380)}e.sang=1;troi(e,i,x0,y0);if(nuoc&&(i<12||i%5===0)){K('tom',{to:.2,nhanh:.7});S.vong(x0,y0+6,.8)}dem()}));ban.forEach((b,i)=>{if(i+1>=so&&b.ngon){S.bo(b.ngon);b.ngon=null}});await Promise.all(viec);await S.cho(500);
     if(nuoc)await p.choi('tha',{tu:29,den:38});else p.dat('vai',0);S.may(1.06,5000,190,243);noi('Đèn đi xa dần, mang theo lời nguyện…');await S.cho(5200);return}}}}

 /* ==== Cảnh có bàn lễ: hình bàn lễ nằm dưới, người vẽ đè lên, quay mặt vào bàn thờ ==== */
 const CHOLE=[[180,440,.80],[112,441,.75],[248,441,.75],[46,446,.74],[314,446,.74],[146,458,.76],[214,458,.76],[78,460,.75]];
 /* vái, lạy: tính bằng khung của động tác lay (0 đứng, 11 quỳ, 23 rạp, 32 quỳ) */
 const laLay=async(S,ds,n)=>{for(let i=0;i<n;i++){await Promise.all(ds.map((p,j)=>S.cho(j*110).then(()=>p.choi('lay',{tu:11,den:32,fps:15})) ));K('chuongnho',{to:i?.5:.7})}ds.forEach(p=>p.dat('lay',11))};
 const laVai=async(S,ds,n)=>{for(let i=0;i<n;i++)await Promise.all(ds.map((p,j)=>S.cho(j*90).then(()=>p.choi('vai',{fps:11}))))};
 /* ngồi khấn: gật đầu, cúi nhẹ, không đơ */
 const khanLe=(S,ds,quy,con)=>ds.forEach((p,i)=>S.ngam(async()=>{await S.cho(i*400);while(con()){p.dat(quy?'lay':'vai',quy?11:0);await S.cho(rd(2600,4600));if(!con())return;if(quy){await p.choi('lay',{tu:11,den:14,fps:7});await S.cho(500);await p.choi('lay',{tu:14,den:11,fps:7})}else await p.choi('vai',{fps:8})}}));

 function lechua(S,h){const c=chuaH(),nn=nguoi(),R=kiem(S);let ds=[],svg=null;const bo=()=>{S.ds=[];S.hat=[]},cho=ds_=>nn.map((m,i)=>[m,...ds_[i%ds_.length]]);
  const dat=(ds_,dt,f=0)=>{bo();ds=cho(ds_).map(([m,x,y,k])=>S.nguoi(m,x,y,k*be(m),{dt}));ds.forEach(p=>p.dat(dt,f))};
  const D1=[[180,456,.92],[134,460,.88],[226,460,.88],[92,464,.88],[268,464,.88],[158,474,.94],[204,474,.94],[112,478,.94]];
  const matTroi=k=>{S.trong=false;S.v.classList.remove('phu');if(svg){svg.remove();svg=null}S.nen(k)};
  const bacNen=C=>['nui','song','bien','pho','que','hang'].includes(C.canh)?C.canh:'que';
  return {tam:nn.flatMap(m=>[m+'_disau',m+'_lay',m+'_vai']).concat(nn[0]+'_dang',nn[0]+'_noi'),san(){S.nen(LAMVE.canhChua(c));dat(D1,'disau',3)},
   async pha(ten,noi){
    if(ten==='duong'){S.may(1.18,4600,180,250);await Promise.all(ds.map((p,i)=>S.cho(i*140).then(()=>S.di(p,180+(p.x-180)*(ND_CHUA.NOITIENG[c.ten]?.7:.42),ND_CHUA.NOITIENG[c.ten]?430:398,{dt:'disau',k:p.k*(ND_CHUA.NOITIENG[c.ten]?.8:.56),im:i>0,nhanh:.9}))));return}
    if(ten==='cong'){S.cam={x:180,y:230,k:1};matTroi('v'+bacNen(c)+(c.loai==='d'?'d':'c')+'cong_n');dat(D1,'disau',0);S.toi=1;S.chay(500,t=>S.toi=1-t);noi('Bước qua cổng, đi vào sân…');await Promise.all(ds.map((p,i)=>S.cho(i*150).then(()=>S.di(p,180+(p.x-180)*.36,392,{dt:'disau',k:p.k*.58,im:i>0,nhanh:.95}))));await S.chay(400,t=>S.toi=t);return}
    if(ten==='thap'){svg=HV.dom(canhLe(h,0,''));svg.classList.add('duoi');S.v.before(svg);S.v.classList.add('phu');S.trong=true;S.nen_=null;dat(CHOLE.map(([x,y,k])=>[x,y+64,k*1.12]),'disau',0);S.chay(600,t=>S.toi=1-t);noi('Dâng lễ, thắp hương…');await Promise.all(ds.map((p,i)=>S.cho(i*120).then(()=>S.di(p,CHOLE[i][0],CHOLE[i][1],{dt:'disau',k:CHOLE[i][2]*be(nn[i]),im:i>0}))));
     K('diem',{to:1});S.lua(180,232,.5,6);for(let i=0;i<8;i++){S.khoi(180+rd(-6,6),226,.6,1);await S.cho(90)}await laVai(S,ds,1);await Promise.all(ds.map((p,i)=>S.cho(i*100).then(()=>p.choi('lay',{tu:0,den:11}))));noi('Quỳ lạy ba lạy…');await laLay(S,ds,3);return}
    if(ten==='doc'){khanLe(S,ds,true,R.moi());return}
    if(ten==='ta'){R.thoi();noi('Lạy tạ ba lạy…');await laLay(S,ds,3);await Promise.all(ds.map(p=>p.choi('lay',{tu:11,den:0,fps:14})));return}
    if(ten==='loc'){matTroi(LAMVE.canhChua(c));bo();const p=S.nguoi(nn[0],180,446,.98*be(nn[0]),{dt:'dang'});p.dat('dang',0);nn.slice(1,5).forEach((m,i)=>{const b=S.nguoi(m,[96,264,44,318][i],[440,440,448,448][i],.86*be(m),{dt:'noi'});b.lat=b.x<180?1:-1;b.choi('noi',{lap:true,fps:8})});S.toi=0;noi('Gió đưa một chiếc lá lộc rơi xuống…');K('la',{to:.6,dai:3});const l=S.hinh('vat/la_chua',210,60,52,{z:500,neo:'giua'});p.choi('dang',{tu:0,den:10,fps:7});await S.chay(3000,t=>{const [tx,ty]=p.tay(2);l.x=(250+Math.sin(t*9)*54*(1-t))*(1-SK.em(t))+tx*SK.em(t);l.y=40+(ty-16-40)*t;l.q=Math.sin(t*9+1)*.9*(1-t)});S.sao(l.x,l.y,18,46);AMV('ting');l.cap=theoTay(p,0,-16);await p.choi('dang',{tu:10,den:3,fps:9});S.may(1.25,1200,l.x,l.y-20);await S.cho(1700);return}}}}

 /* ==== Cúng hộ ==== */
 function cungho(S,h,o){const nn=nguoi(),R=kiem(S);let ds=[],lo=null,quy=o.quy;
  return {tam:nn.flatMap(m=>[m+'_disau',m+(quy?'_lay':'_vai')]).concat(o.vang?[nn[0]+'_bung',nn[0]+'_lua',nn[0]+'_dot',nn[0]+'_disau',nn[0]+'_tha']:[]),
   san(){S.trong=true;ds=nn.map((m,i)=>S.nguoi(m,CHOLE[i][0],CHOLE[i][1]+70,CHOLE[i][2]*1.12*be(m),{dt:'disau'}));ds.forEach(p=>p.dat('disau',0));if(o.vang){lo=S.hinh('vat/lohoa',318,452,66);lo.z=436}},
   async pha(ten,noi){
    if(ten==='bay'){await Promise.all(ds.map((p,i)=>S.cho(i*130).then(()=>S.di(p,CHOLE[i][0],CHOLE[i][1],{dt:'disau',k:CHOLE[i][2]*be(nn[i]),im:i>0}))));return}
    if(ten==='thap'){S.lua(180,232,.5,5);K('diem',{to:1});for(let i=0;i<10;i++){S.khoi(180+rd(-6,6),226,.6,1);await S.cho(140)}await S.cho(500);return}
    if(ten==='vai'||ten==='ta'){R.thoi();if(quy){if(ds[0].dt!=='lay')await Promise.all(ds.map((p,i)=>S.cho(i*100).then(()=>p.choi('lay',{tu:0,den:11}))));await laLay(S,ds,3);if(ten==='ta')await Promise.all(ds.map(p=>p.choi('lay',{tu:11,den:0,fps:14})))}else await laVai(S,ds,3);return}
    if(ten==='doc'){khanLe(S,ds,quy,R.moi());return}
    if(ten==='hoa'){/* hạ vàng, mang ra chậu, cúi xuống bật lửa đốt */
     const p=ds[0];noi('Xin vàng mã, mang ra chậu hóa vàng…');const g=S.hinh('le/vang',0,0,40);g.cap=x=>{theoTay(p,3,8)(x);x.z=p.y+1};ds.slice(1).forEach(b=>{if(b.x>240)S.ngam(()=>S.di(b,b.x-54,b.y+2,{dt:'disau',im:1,giuLat:1}))});
     await S.di(p,262,452,{dt:'bung',k:.86*be(nn[0])});p.lat=1;S.may(1.32,1600,258,356);await p.choi('tha',{tu:0,den:16});g.cap=null;g.x=290;g.y=454;g.z=470;
     noi('Cúi xuống, bật lửa…');await p.choi('lua',{tu:4,den:8,fps:9});K('diem',{to:1});const [lx,ly]=p.tay(0);for(let i=0;i<7;i++){S.lua(lx,ly-4,.3,1);await S.cho(90)}
     let chay=1,ph=0;const LX=318,LY=408;S.ngam(async()=>{while(chay&&S.song()){ph=Math.min(1,ph+.05);S.lua(LX,LY,.75+.75*ph,2);if(Math.random()<.5)S.khoi(LX,LY-54,1.1,1,'120,110,105');if(Math.random()<.45)S.tro(LX,LY-30,1);await S.cho(45);if(S.nhanh)break}});K('lua',{to:1,dai:6});noi('Thả từng tờ vàng vào lửa, tiền vàng cháy bay lên…');
     p.choi('dot',{lap:true,fps:8});for(let i=0;i<7;i++){const x=S.hinh('le/vang',0,0,20,{neo:'giua',z:480}),[a,b]=p.tay(0);await S.chay(420,t=>{x.x=a+(LX-a)*t;x.y=b+(LY+4-b)*t-Math.sin(t*3.14)*20;x.q=t*4;x.k=1-.4*t});S.bo(x);S.lua(LX,LY-6,1.4,5);g.k=1-i/8;await S.cho(420)}S.bo(g);noi('Lửa tàn, vàng đã gửi tới nơi.');chay=0;await p.choi('tha',{tu:29,den:38});S.may(1,1200);for(let i=0;i<12;i++){S.khoi(LX,LY-10,1,1,'150,145,140');await S.cho(110)}return}
    if(ten==='xong'){R.thoi();if(o.vang)ds[0].dat('vai',0)}}}}

 /* ==== Gõ mõ: ngồi xếp bằng, dùi gõ đúng mặt mõ ==== */
 function gomo(S,h){const m=NGUOIVE.toi();let p,mo,ch,rung=0,vang=0;S.nen('nenmo_n');
  return {tam:[m+'_go'],san(){p=S.nguoi(m,132,432,1.36*be(m),{dt:'go'});p.dat('go',2);const [x,y]=p.tay(0),px=x+50,py=y+52;p.dat('go',0);mo=S.hinh('vat/mo',px,py,92,{z:440});ch=S.hinh('vat/chuong',322,436,76,{z:430});mo.cap=z=>{z.q=Math.sin(S.t*60)*rung*.03;rung*=.86};ch.cap=z=>{z.q=Math.sin(S.t*42)*vang*.05;vang*=.97}},
   go(){p.choi('go',{tu:0,den:7,fps:26});rung=1;const x=mo.x-14,y=mo.y-54;S.hat.push({kieu:'vong',x,y,r:6,to:40,d:0,doi:26,vx:0,vy:0,g:0,can:1})},
   chuong(){vang=1.4;for(let i=0;i<3;i++)S.hat.push({kieu:'vong',x:322,y:392,r:8,to:90,tre:i*12,d:0,doi:90,vx:0,vy:0,g:0,can:1})},khoi(){if(Math.random()<.4)S.khoi(180,300,.7,1)}}}

 /* ==== Sám hối ==== */
 const NETCAU=t=>/[!]/.test(t)&&/(quỳ|phạt|tuyên|cấm|im|dám|tội)/i.test(t)?'gian':/(cười|vui|hài|kẹo|trà sữa)/i.test(t)?'cuoi':/(\?|thật không|lạ|ơ )/i.test(t)?'khinh':/(thương|yêu|ôm|tha)/i.test(t)?'yeu':/(buồn|khóc|xin lỗi|đau)/i.test(t)?'buon':/(sầu riêng|rửa bát|quét|hình phạt|một,|hai,|ba,|bốn,)/i.test(t)?'cau':'ngau';
 function samhoi(S,h){const hai=h.hg==='hai',m=NGUOIVE.toi(),R=kiem(S);let p,q,b;S.nen(hai?'samhai_n':'samnghiem_d');
  return {tam:[m+'_layb',m+'_di',m+'_noi',...(hai?['deJ_noi','deJ_dam','deJ_chi','deJ_vuot','deJ_dau']:[])],
   san(){p=S.nguoi(m,-44,hai?420:414,1.08*be(m),{dt:'di'});if(hai){q=S.de('J',278,392,1.10,{lat:-1,dt:'vuot',net:'khinh'});S.them({x:0,y:0,k:1,q:0,mo:1,lat:1,Z:393,ve:g=>{/* bục tòa bằng gỗ */const d=g.createLinearGradient(0,300,0,402);d.addColorStop(0,'#8a4a22');d.addColorStop(1,'#4d2310');g.fillStyle='rgba(20,8,4,.3)';g.fillRect(196,396,164,10);g.fillStyle=d;g.fillRect(200,316,160,86);g.fillStyle='#a8622f';g.fillRect(192,306,168,13);g.strokeStyle='#d9a24a';g.lineWidth=2;g.strokeRect(212,330,136,60);g.fillStyle='#f3c766';g.font='800 15px BV,sans-serif';g.textAlign='center';g.fillText('TÒA DÊ',280,366)}});S.hinh('vat/saurieng',112,482,158,{z:380});b=S.hinh('vat/bua',222,312,44,{z:394,neo:'giua'})}},
   bua:async()=>{if(!b)return;const y=b.y;await S.chay(130,t=>{b.q=-.9*t;b.y=y-26*t});await S.chay(80,t=>{b.q=-.9+.9*t;b.y=y-26+26*t});K('trong',{to:1});S.rung=7;S.bui(214,308,4,.6)},
   noi(t){if(!q)return;q.dangNoi=1;const n=NETCAU(t);q.net=n;q.dat(n==='gian'?'dam':n==='cau'||n==='khinh'?'chi':'noi');const go=n==='gian'||/^(Kết luận|Một,|Hai,|Ba,|Bốn,|Án có)/.test(t);if(go)this.bua().catch(()=>{});this.i=(this.i||0)+1;S.may(...[[1.55,500,272,262],[1,500],[1.3,600,215,280]][this.i%3]).catch(()=>{});if(p){if(go){S.le(p.dau()[0]+8,p.dau()[1],4);p.choi('layb',{tu:11,den:15,fps:10}).then(()=>p.dat('layb',15))}else p.dat('layb',11)}},
   ngung(){if(q){q.dangNoi=0;q.mieng=0}S.may(1,500).catch(()=>{})},
   async pha(ten,noi){
    if(ten==='quy'){await S.di(p,hai?94:112,p.y,{});await p.choi('layb',{tu:0,den:11});if(hai){noi('Đã quỳ lên vỏ sầu riêng… á á á!');K('trong',{tre:.1,to:.8});for(let i=0;i<4;i++){S.le(p.dau()[0]+8,p.dau()[1],3);await S.chay(150,t=>p.nhay=-Math.sin(t*3.14)*7)}p.nhay=0;q.lam('noi','cuoi');await S.cho(500);q.lam('vuot','khinh')}return}
    if(ten==='doc'){const con=R.moi();S.ngam(async()=>{while(con()){p.dat('layb',11);await S.cho(rd(2200,3600));if(!con())return;await p.choi('layb',{tu:11,den:15,fps:7});S.le(p.dau()[0]+8,p.dau()[1],2);await S.cho(700);await p.choi('layb',{tu:15,den:11,fps:7});if(q){const x=[['vuot','khinh'],['chi','cau'],['noi','ngac'],['vuot','ngau'],['noi','buon']][Math.floor(rd(0,5))];q.lam(x[0],x[1],6)}}});return}
    if(ten==='cho'){R.thoi();if(hai){q.lam('vuot','cau');S.may(1.2,900,240,300);for(let i=0;i<3;i++){await this.bua();await S.cho(300)}q.net='ngau'}else{await p.choi('layb',{tu:11,den:23,fps:9});await S.cho(1100);await p.choi('layb',{tu:23,den:32,fps:9})}return}
    if(ten==='tuyen'){S.may(1.08,900,200,250);return}}}}
 /* những động tác hay dùng nhất của người đang chọn, tải sẵn từ lúc mở app */
 const canNap=()=>{const m=nguoi();return [...['bung','noi','tha','reo','disau','lay'].map(d=>m[0]+'_'+d),...m.slice(1,4).flatMap(k=>[k+'_di',k+'_noi'])]};
 return {coNg,canNap,NETCAU,muc:{phongsinh,thaden,lechua,cungho,gomo,samhoi}}})();
