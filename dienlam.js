'use strict';
/* Trình diễn động của Cúng hộ, Phóng sinh, Đi lễ chùa, Thả đèn, Gõ mõ, Sám hối. Mỗi mục trả về: tam (khung hình cần tải), san() dựng cảnh lúc chưa bấm, pha(tên) diễn một đoạn, xong thì trả lời hứa */
const SKL=(()=>{const rd=SK.rd,K=(...a)=>TDONG.keu(...a),im=A3.im;
 const nguoi=()=>[NGUOIVE.toi(),...NGUOIVE.cung()],coNg=()=>nguoi().every(m=>['bung','noi','tha','lay'].every(d=>SK.coTam(m+'_'+d)));
 const be=()=>1;
 /* đứng thẳng, chắp tay, nhìn thẳng ra trước; thỉnh thoảng vái nhẹ một cái. Không đi lại, không vẫy, không trò chuyện */
 const lang=(S,ds,con)=>ds.forEach((p,i)=>{p.lat=1;p.dat('vai',0);S.ngam(async()=>{await S.cho(700+i*420);while(con()){await S.cho(rd(3200,6200));if(!con())return;await p.choi('vai',{fps:9});if(!con())return;p.dat('vai',0)}})});
 /* một đoạn có thể đang chạy ngầm: đổi số là đoạn cũ tự thôi */
 const kiem=S=>{let n=0;return {moi:()=>{const m=++n;return ()=>n===m&&S.song()&&!S.nhanh},thoi:()=>n++}};
 const theoTay=(p,dx=0,dy=0,i=2)=>x=>{const [a,b]=p.tay(i);x.x=a+dx*p.lat;x.y=b+dy};
 /* vòm cung từ chỗ này sang chỗ kia */
 const vong=(S,x,x0,y0,x1,y1,cao,ms,k0,k1)=>S.chay(ms,t=>{x.x=x0+(x1-x0)*t;x.y=y0+(y1-y0)*t-Math.sin(t*3.1416)*cao;const k=k0+(k1-k0)*t;x.k=k;x.lat=x1>=x0?1:-1});

 /* ==== Phóng sinh: bưng chậu ra bờ, cúi bắt từng con, quay ra nước cúi xuống thả; đông thì nghiêng chậu thả nốt ==== */
 const CHOBAN=[[34,430,.86],[74,420,.80],[14,452,.96],[112,414,.78],[54,458,.98],[186,412,.76],[8,424,.82]];
 /* quay người: bóp ngang rồi mở ra, không lật giật */
 const quayN=async(S,p,l)=>{if((p.lat>0)===(l>0)){p.lat=l;return}const a=p.lat;try{await S.chay(230,t=>p.lat=t<.5?a*(1-1.5*t):l*(.25+1.5*(t-.5)))}finally{p.lat=l}};
 const vaoBan=(S,ban,x0)=>ban.map((b,i)=>S.cho(200+i*260).then(()=>S.di(b,b.toix,b.toiy,{im:1,nhanh:1.1})).then(()=>{b.lat=b.x<x0?1:-1;b.dat('noi',0)}));
 const xepBan=(S,nn)=>nn.slice(1).map((m,i)=>{const c=CHOBAN[i%7],b=S.nguoi(m,-40-i*22,c[1],c[2]*be(m),{dt:'di'});b.toix=c[0];b.toiy=c[1];return b});
 /* Xong việc: gió đưa lá lộc bay xuống, người chính nâng hai tay đón lấy rồi đứng yên giữ lá; người đi cùng đứng chắp tay. Dùng chung cho mọi mục */
 const dungYen=b=>{b.nhay=0;b.lat=Math.sign(b.lat)||1;if(SK.coTam(b.ma+'_quyt'))b.dat('quyt',0);else b.dat('noi',0)};
 const nhanLoc=async(S,p,ban,noi,o={})=>{ban.forEach(dungYen);noi&&noi(o.loi||'Lá lộc bay xuống, đưa tay đón lấy…');K('la',{to:.6,dai:3});const ngoi=o.ngoi,x0=p.x+(p.x>180?-70:70),l=S.hinh('vat/la_chua',x0,40,o.co||48,{z:500,neo:'giua'});l.x=x0;
  if(!ngoi){p.nhay=0;p.lat=1;p.choi('dang',{tu:0,den:10,fps:8}).catch(()=>{})}
  const [x1,y1]=[x0,o.tu||46];await S.chay(2600,t=>{const [tx,ty]=p.tay(2),e=SK.em(t);l.x=(x1+Math.sin(t*8)*42*(1-t))*(1-e)+tx*e;l.y=y1+(ty-(o.cao||15)-y1)*t;l.q=Math.sin(t*8+1)*.8*(1-t)});
  l.cap=x=>{theoTay(p,0,-(o.cao||15))(x);x.z=p.y+3;x.q=Math.sin(S.t*1.4)*.05};S.sao(l.x,l.y,18,46);AMV('ting');if(!ngoi){await p.choi('dang',{tu:10,den:3,fps:9});p.dat('dang',3)}await S.cho(900)};
 function phongsinh(S,h,o={}){const ds=o.ds||dsPs(h),lo=LAMVE.loTha(ds[0][0],h.noi),nn=nguoi(),toi=nn[0],R=kiem(S),con=[];let cl=ds.map(x=>x.slice());while(cl.length){for(const x of cl){con.push(x[0]);x[1]--}cl=cl.filter(x=>x[1]>0)}
  const so=con.length,nuoc=lo==='nuoc',V=({song:[14,332,236],bien:[14,332,236],ho:[30,300,276],aochua:[90,190,284],dam:[90,190,276],kenh:[96,170,276],suoi:[110,140,276],ruong:[140,90,320]})[h.noi]||[52,262,238],dong=so>14,do_={nuoc:['vat/chau',66],troi:['vat/longmo',78],rung:['vat/cui',88]}[lo],YB=442,XB=154,XC=96,nen=h.noi+(h.dem?'_d':'_n');let p,ban=[],cd,mau=[],xong=0;
  S.nen(nen);if(nuoc){const v=CDONG.vinh(S,nen);if(v)S.phu.push(v)}
  const mau0=()=>Math.min(so,nuoc?7:lo==='troi'?5:4),trong=()=>{mau=con.slice(0,mau0()).map((c,i)=>{const x=S.them(new SK.Con(c,lo,{r:nuoc?28:lo==='troi'?28:32,vt:13}));x.cap=(z,t)=>{const a=i*2.4;z.x=cd.x+Math.cos(a+t*(nuoc?.7:.2))*(nuoc?15:lo==='troi'?14:20);z.y=cd.y-(nuoc?25+Math.sin(a+t*.7)*4:lo==='troi'?22+Math.abs(Math.sin(t*2+a))*8:20);z.z=cd.z===null?cd.y+.5:cd.z+.5;z.lat=Math.cos(a+t*.7+1.57)>0?1:-1;z.mo=cd.q?0:1};if(nuoc)x.ky=.6;x.dung=lo==='rung';return x})};
  const bot=con_=>{const can=Math.ceil(con_*mau0()/so);while(mau.length>can)S.bo(mau.pop())};
  const dem=noi=>{xong++;noi(`${{nuoc:'Đã bơi ra',troi:'Đã bay lên',rung:'Đã chạy về rừng'}[lo]} ${xong}/${so} con`)};
  const co=nuoc?(so>40?.46:dong?.62:.92):lo==='troi'?(dong?.65:1.05):(dong?.6:.9);
  /* con vật rời tay: trườn xuống nước, vút lên trời hay nhảy xuống đất */
  const roi=async(x,i,xa=16)=>{const [tx,ty]=[x.x,x.y];x.cap=null;if(nuoc){const lx=Math.max(238,tx+xa),ly=Math.min(446,Math.max(404,ty+10));x.vt=16;await vong(S,x,tx,ty,lx,ly,12,300,x.k,.72*Math.max(.8,co));x.kho=0;x.z=null;S.toe(lx,ly,.9,dong?7:18);if(i<16||i%4===0)K('tom',{to:.4+.3*Math.random(),nhanh:.85+.4*Math.random()});x.mo=.93;boi(S,x,V,co)}else if(lo==='troi'){if(i<14)K('vocanh',{to:.5,nhanh:.9+.3*Math.random()});x.dung=0;bay(S,x,tx,ty,co)}else{K('buoc',{dai:.7,to:.35,nhanh:1.7});x.dung=0;chay(S,x,tx,Math.max(ty,YB-10),co,i)}};
  /* cúi xuống chậu bắt một con, đứng lên, quay ra nước, cúi xuống thả */
  const tha1=async(c,i,noi)=>{await quayN(S,p,-1);await p.choi('tha',{tu:0,den:16,fps:17});if(nuoc){S.toe(cd.x+rd(-8,8),cd.y-26,.45,6);K('tom',{to:.22,nhanh:1.3})}else if(!i)K('gocua',{dai:.5,to:.5});bot(so-1-i);const x=S.them(new SK.Con(c,lo,{r:72,k:nuoc?.56:.6}));x.kho=1;x.dung=lo!=='nuoc'?1:0;x.cap=(z,t)=>{const [a,b]=p.tay(2);z.x=a;z.y=b-(nuoc?3:9);z.z=p.y+2;z.lat=p.lat>0?1:-1;z.q=nuoc?Math.sin(t*19)*.13:Math.sin(t*6)*.05};noi(`Bắt ${({nuoc:'con',troi:'chú',rung:'bạn'})[lo]} ${ND_LAM.CON[c][0].toLowerCase()} lên tay…`);await S.cho(260);
   await p.choi('tha',{tu:16,den:2,fps:17});await quayN(S,p,1);
   if(lo==='troi'){await p.choi('dang',{tu:0,den:10,fps:14});await roi(x,i);dem(noi);await S.cho(260);await p.choi('dang',{tu:10,den:0,fps:18});return}
   await S.di(p,XB+(nuoc?16:10),YB,{dt:'bung',im:1,nhanh:1.2});await p.choi('tha',{tu:2,den:24,fps:19});const r=roi(x,i);dem(noi);await S.cho(300);await p.choi('tha',{tu:24,den:29,fps:14});await r;await p.choi('tha',{tu:29,den:38,fps:18});await S.di(p,XB,YB,{dt:'bung',im:1,nhanh:1.3,giuLat:1})};
  return {san(){p=S.nguoi(toi,-46,YB,.98*be(toi),{dt:'bung'});cd=S.hinh(do_[0],0,0,do_[1]);cd.cap=x=>{theoTay(p,4,31)(x);x.z=p.y+1};trong();ban=xepBan(S,nn)},
   tam:[toi+'_bung',toi+'_tha',toi+'_vai',toi+'_di',toi+'_dang',...nn.slice(1).flatMap(m=>[m+'_di',m+'_vai',m+'_noi']),...[...new Set(con)].slice(0,6).map(c=>(nuoc?'cv_n_':'cv_')+c)],
   async pha(ten,noi){
    if(ten==='cho'){noi(`Bưng ${nuoc?'chậu':lo==='troi'?'lồng chim':'cũi'} ra ${ND_LAM.NOI[h.noi][0].toLowerCase()}…`);S.may(1.12,3200,170,270);const vb=vaoBan(S,ban,XB);await S.di(p,XC-54,YB,{dt:'bung',nhanh:1.1});await p.choi('tha',{tu:0,den:17,fps:14});const x0=cd.x;cd.cap=null;AMV('coc');cd.y=YB+2;cd.z=YB+1;cd.x=x0;S.chay(260,t=>cd.x=x0+(XC-x0)*t);await p.choi('tha',{tu:30,den:38,fps:15});
     /* vòng ra sau chậu, sang phía bờ nước */await S.di(p,XC-6,YB-22,{nhanh:1.1});await S.di(p,XB,YB,{im:1,nhanh:1.1});await quayN(S,p,-1);await quayN(S,p,1);await p.choi('vai',{fps:11});await Promise.all(vb);return}
    if(ten==='doc'){p.lat=1;lang(S,[p,...ban],R.moi());return}
    if(ten==='tha'){R.thoi();S.may(1,1500);lang(S,ban,R.moi());p.dat('tha',0);const le=so<=4?so:3;for(let i=0;i<le;i++)await tha1(con[i],i,noi);
     if(so>le){const cl_=con.slice(le),cach=Math.max(45,Math.min(420,9000/cl_.length));await quayN(S,p,-1);
      if(nuoc){noi('Bưng cả chậu, nghiêng nhẹ xuống nước…');await p.choi('tha',{tu:0,den:16,fps:16});cd.cap=x=>{theoTay(p,4,31)(x);x.z=p.y+1};await p.choi('tha',{tu:16,den:2,fps:14});await quayN(S,p,1);await S.di(p,XB+14,YB,{dt:'bung',im:1});await p.choi('tha',{tu:2,den:20,fps:15});cd.cap=null;const cx=cd.x+4,cy=cd.y-10;cd.x=cx;cd.y=cy;cd.z=p.y+3;await S.chay(500,t=>cd.q=.62*t);p.choi('tha',{tu:18,den:22,lap:true,qua:true,fps:7});
       await Promise.all(cl_.map((c,i)=>S.cho(i*cach).then(async()=>{bot(cl_.length-1-i);const x=S.them(new SK.Con(c,lo,{r:72,k:.5,x:cx+24,y:cy-18,z:p.y+4}));x.kho=1;dem(noi);await roi(x,le+i,rd(12,70))})));await S.chay(400,t=>cd.q=.62*(1-t));cd.cap=x=>{theoTay(p,4,31)(x);x.z=p.y+1};await p.choi('tha',{tu:18,den:2,fps:14});await quayN(S,p,-1);await p.choi('tha',{tu:0,den:17,fps:16});cd.cap=null;cd.y=YB+2;cd.z=YB+1;await p.choi('tha',{tu:30,den:38,fps:16})}
      else{noi(lo==='troi'?'Mở toang cửa lồng…':'Mở toang cửa cũi…');await p.choi('tha',{tu:0,den:16,fps:16});K('gocua',{dai:.5,to:.6});p.choi('tha',{tu:19,den:26,lap:true,qua:true,fps:9});await Promise.all(cl_.map((c,i)=>S.cho(i*cach).then(async()=>{bot(cl_.length-1-i);const x=S.them(new SK.Con(c,lo,{r:72,k:.45,x:cd.x+6,y:cd.y-26}));dem(noi);await roi(x,le+i)})));await S.cho(500);await p.choi('tha',{tu:30,den:38,fps:15})}}
     await quayN(S,p,1);S.sao(200,nuoc?300:200,14,130);noi(nuoc?'Bơi đi nhé, mạnh khỏe nhé!':lo==='troi'?'Trời rộng đấy, bay đi nhé!':'Về nhà đi nhé, đừng để ai bắt nữa!');R.thoi();[p,...ban].forEach(b=>{b.lat=1;b.dat('vai',0)});await laVai(S,[p,...ban],1);await S.cho(1200);await nhanLoc(S,p,ban,noi);return}
   }}}
 /* cá bơi lượn: đổi hướng êm, xa thì nhỏ; thỉnh thoảng quẫy nước, nhảy lên. Từ vũng sát bờ ra hồ phải vòng qua lối bên phải */
 function boi(S,x,V,co){const y0=V[2]+6,y1=374;let tx=0,ty=0,het=0,qua=1,nh=0;const trong_=(a,b)=>b>384&&a>218;const moi=t=>{if(trong_(x.x,x.y)&&qua){qua=0;tx=rd(272,330);ty=rd(366,378);het=t+5;return}if(!trong_(x.x,x.y)&&Math.random()<.16&&Math.abs(x.x-300)<50&&x.y>350){qua=1;tx=rd(250,335);ty=rd(394,440);het=t+6;return}if(!trong_(x.x,x.y)&&Math.random()<.12){tx=rd(270,330);ty=rd(364,376);het=t+6;return}tx=rd(V[0]+14,V[0]+V[1]-14);ty=rd(y0,y1);het=t+rd(3,7)};
  x.v=rd(24,44);const r0=/^(oc|trai)$/.test(x.c)?.18:/^(cua|rua|ruacan|baba|ech)$/.test(x.c)?.6:1;x.v*=r0;x.cap=(z,t,b)=>{if(!het||t>het||Math.hypot(tx-z.x,ty-z.y)<9)moi(t);const d=Math.hypot(tx-z.x,ty-z.y)||1,s=z.v*b/60*(z.k+.3);z.vx=(z.vx||0)*.95+(tx-z.x)/d*s*.05;z.vy=(z.vy||0)*.95+(ty-z.y)/d*s*.05*.6;z.x+=z.vx;z.y+=z.vy;const toc=Math.hypot(z.vx,z.vy)/b*60;z.vt+=((6+toc*.30)*(r0<1?.8:1)-z.vt)*.02;
   if(Math.abs(z.vx)>.02){const l=z.vx>0?1:-1;z.xoay=(z.xoay===undefined?z.lat:z.xoay)+(l-(z.xoay===undefined?z.lat:z.xoay))*.12;z.lat=Math.abs(z.xoay)<.12?.12*l:z.xoay}const kk=co*(.45+.62*(z.y-y0)/(y1-y0));z.k+=(Math.min(1.25,kk)-z.k)*.05;z.z=z.y>384?390:z.y;
   if(!nh&&r0===1&&Math.random()<.0009*b){nh=t}if(nh){const e=(t-nh)/.75;if(e>=1){nh=0;z.cao=0;z.kho=0;z.mo=.93;S.toe(z.x,z.y,.6*z.k,8);if(Math.random()<.5)K('tom',{to:.18,nhanh:1.3})}else{if(!z.kho)S.toe(z.x,z.y,.5*z.k,6);z.kho=1;z.mo=1;z.cao=Math.sin(e*3.1416)*46*z.k;z.q=(e-.5)*1.5*(z.lat>0?1:-1);z.x+=z.vx*1.6;return}}
   z.q=Math.atan2(z.vy,Math.abs(z.vx)+.05)*.6*(z.lat>0?1:-1);if(Math.random()<.005*b)S.vongN(z.x-z.lat*14*z.k,z.y,.4+.5*z.k)}}
 /* chim: vỗ cánh vút lên, lượn vòng rồi nhỏ dần */
 function bay(S,x,x0,y0,co){const cx=rd(60,300),cy=rd(60,190),r=rd(26,80),w=rd(.5,.95)*(Math.random()<.5?-1:1),p0=rd(0,6);let t0=0;x.cap=(z,t)=>{if(!t0)t0=t;const a=t-t0,e=SK.em(a/2.6),ox=cx+Math.cos(p0+a*w)*r,oy=cy+Math.sin(p0+a*w)*r*.42,nx=x0+(ox-x0)*e,ny=y0+(oy-y0)*e;if(z.px!==undefined&&Math.abs(nx-z.px)>.05)z.lat=nx>z.px?1:-1;z.q=Math.max(-.5,Math.min(.5,(ny-(z.py||ny))*.10))*z.lat;z.px=nx;z.py=ny;z.x=nx;z.y=ny;z.k=(.42+.5*Math.min(1,a/.6))*co*(1-.38*e)*(1-.25*Math.min(1,a/30));z.z=e<.4?480:100}}
 /* thú: chạy một mạch, dừng ngoái lại, chạy tiếp vào xa */
 function chay(S,x,x0,y0,co,i){const phai=i%2?1:-1,tx1=x0+phai*rd(40,110),ty1=rd(396,420),tx2=rd(40,320),ty2=rd(300,356);x.x=x0;x.y=y0;x.k=.5;S.ngam(async()=>{const chay_=async(a,b,k)=>{const xa=x.x,ya=x.y,k0=x.k,d=Math.hypot(a-xa,(b-ya)*1.6);x.dung=0;x.lat=a>=xa?1:-1;await S.chay(Math.max(400,d/ (x.c==='ruacan'?46:112)*1e3),t=>{x.x=xa+(a-xa)*t;x.y=ya+(b-ya)*t;x.k=k0+(k-k0)*t})};await chay_(Math.max(30,Math.min(330,tx1)),ty1,co);x.dung=1;x.lat=-phai;await S.cho(rd(500,1100));await chay_(tx2,ty2,co*.62);for(;;){x.dung=1;await S.cho(rd(1200,4200));if(S.nhanh)return;const a=Math.max(30,Math.min(330,x.x+rd(-90,90))),b=Math.max(292,Math.min(372,x.y+rd(-22,22)));await chay_(a,b,co*(.5+.5*(b-290)/90))}})}

 /* ==== Thả đèn: cầm đèn trên tay, ra mép nước cúi xuống đặt, đẩy nhẹ cho trôi; đèn trời thì nâng lên rồi buông ==== */
 function thaden(S,h){const D_=ND_LAM.DEN[h.den],nuoc=D_[1]==='nuoc',so=Math.min(h.so,200),nn=nguoi(),toi=nn[0],R=kiem(S),nen='d'+h.noi+'_d',YB=442,XB=154,XC=92;let p,ban=[],d0,n=0;const san_=[],mauI=i=>i%4===3&&so>4?'vang':h.mau,den=(i,o)=>S.them(new SK.Den(h.den,mauI(i),{bong:nuoc,...o})),thu=so>16?Math.sqrt(20/so):1,le=Math.min(so,4);S.nen(nen);
  if(nuoc){const v=CDONG.vinh(S,nen);if(v)S.phu.push(v);/* đèn của người khác đã thả từ trước, đang trôi */const M=CDONG.nuoc(nen);for(let i=0;i<9;i++){const x=S.them(new SK.Den('hoasen',['hong','vang','do'][i%3],{bong:true}));if(!x.u)continue;const y=M.n[0]+14+Math.random()*70,v_=rd(1.5,4)*(i%2?1:-1),x0=rd(0,360),p0=rd(0,6);x.k=(.10+.16*(y-M.n[0])/90);x.cap=(z,t)=>{z.x=((x0+t*v_)%400+400)%400-20;z.y=y+Math.sin(t*1.3+p0)*1.2;z.z=z.y-80}}}
  const cam=(b,k=.74)=>x=>{const [a,y]=b.tay(2);x.x=a+4*(b.lat>0?1:-1);x.y=y-(nuoc?15:19);x.z=b.y+2;x.k=k*b.k;x.q=Math.sin(S.t*2.1+b.x)*.04};
  function troi(x,i,x0,y0){const xa=(i*.618+.13)%1,xt=nuoc?70+xa*250:180+(xa-.5)*310,yt=nuoc?238+((i*.377)%1)*110:rd(30,250),dai=nuoc?rd(13,19):rd(11,17),k0=x.k;let t0=0;const p0=rd(0,6),sat=nuoc&&y0>384,cx=sat?300:x0+(xt-x0)*.4,cy=sat?384:y0+(yt-y0)*.4;x.cap=(z,t)=>{if(!t0)t0=t;const a=t-t0,e=nuoc?1-Math.exp(-a/dai*2.2):SK.em(Math.min(1,a/dai)),f=1-e,xa_=Math.max(0,a-dai)*(.8+.6*Math.sin(p0));z.x=(nuoc?f*f*x0+2*f*e*cx+e*e*xt:x0+(xt-x0)*e)+Math.sin(a*.6+p0)*(nuoc?5:9)*Math.min(1,a/2)+xa_;z.y=(nuoc?f*f*y0+2*f*e*cy+e*e*yt:y0+(yt-y0)*e-Math.max(0,a-dai)*(nuoc?0:.6))+Math.sin(a*1.7+p0)*(nuoc?1.6:2);const k1=(nuoc?(.24+.52*(yt-238)/110):(.26+.5*(yt/250)))*thu*.78;z.k=k0+(k1-k0)*Math.min(1,e*1.08);z.q=Math.sin(a*1.3+p0)*.06;z.z=nuoc?(z.y>384?389:z.y-60):50;if(nuoc&&Math.random()<.004)S.vongN(z.x,z.y+10*z.k,.5*z.k+.2)}}
  const tha1=async(d,b,i,noi)=>{/* b đang cầm đèn d */if(nuoc){await b.choi('tha',{tu:2,den:24,fps:15});d.cap=null;d.y+=6;const [hx,hy]=[Math.max(236,d.x+10),Math.min(442,Math.max(402,d.y))];const x1=d.x,y1=d.y;await S.chay(380,t=>{d.x=x1+(hx-x1)*t;d.y=y1+(hy-y1)*t});S.vong(hx,hy+8,1);K('tom',{to:.3,nhanh:.7});troi(d,i,hx,hy);dem(noi);await S.cho(350);await b.choi('tha',{tu:26,den:38,fps:15})}else{await b.choi('dang',{tu:0,den:10,fps:9});K('lua',{to:.5,dai:2});d.cap=null;troi(d,i,d.x,d.y);dem(noi);await S.cho(700);await b.choi('dang',{tu:10,den:0,fps:14})}};
  const dem=noi=>{n++;noi(`${nuoc?'Đã trôi':'Đã bay lên'} ${n}/${so} ngọn đèn`)};
  return {tam:[toi+'_bung',toi+'_tha',toi+'_dang',toi+'_dua',toi+'_vai',toi+'_di',...nn.slice(1).flatMap(m=>[m+'_di',m+'_vai',m+'_noi']),...nn.slice(1,3).map(m=>m+(nuoc?'_tha':'_dang'))],
   san(){p=S.nguoi(toi,-46,YB,.98*be(toi),{dt:'bung'});d0=den(0,{sang:0,k:.72});d0.cap=cam(p);ban=xepBan(S,nn);ban.forEach((b,i)=>{if(i+le>=so)return;const e=den(le+i,{k:.5,sang:0});e.cap=cam(b,.62);b.ngon=e})},
   async pha(ten,noi){
    if(ten==='cho'){noi('Cầm đèn ra bờ…');const vb=vaoBan(S,ban,XB);await S.di(p,XB,YB,{dt:'bung'});for(let i=1;i<le;i++){const e=den(i,{k:.5,sang:0,x:XC-(i-1)*34,y:YB-14+(i%2)*6});e.z=YB-20;e.k=0;san_.push(e);S.chay(400,t=>e.k=.52*t)}await Promise.all(vb);await quayN(S,p,1);noi('Bật lửa thắp đèn…');K('diem',{to:1});for(let i=0;i<7;i++){S.lua(d0.x,d0.y+6,.3,1);await S.cho(100)}await S.chay(900,t=>{[d0,...san_,...ban.map(b=>b.ngon).filter(Boolean)].forEach(e=>e.sang=t)});S.sao(d0.x,d0.y,6,20);await S.cho(400);return}
    if(ten==='doc'){const con=R.moi();lang(S,ban.filter(b=>!b.ngon),con);S.ngam(async()=>{while(con()){p.dat('bung',0);await S.cho(2200);if(!con())break;await p.choi('dua',{tu:0,den:8,fps:6});await S.cho(1500);if(!con())break;await p.choi('dua',{tu:8,den:0,fps:6})}});return}
    if(ten==='tha'){R.thoi();const con=R.moi();lang(S,ban.filter(b=>!b.ngon),con);const viec=[];
     /* người đi cùng lần lượt ra mép nước thả ngọn của mình */
     ban.forEach((b,i)=>{if(!b.ngon)return;viec.push(S.cho(2600+i*2400).then(async()=>{const d=b.ngon;b.ngon=null;if(i<2){const x=b.x,y=b.y;await S.di(b,nuoc?168:Math.min(230,x+50),nuoc?424:y,{dt:'bung',im:1});b.lat=1;await tha1(d,b,le+i,noi);await S.di(b,x,y,{im:1});b.lat=1}else{d.cap=null;troi(d,le+i,nuoc?rd(238,300):d.x,nuoc?rd(398,430):d.y);dem(noi)}if(con())lang(S,[b],con)}))});
     const cl=so-le-Math.min(ban.length,Math.max(0,so-le)),cach=Math.max(50,Math.min(700,12000/Math.max(1,cl)));for(let i=0;i<cl;i++)viec.push(S.cho(1800+i*cach).then(()=>{const e=den(le+ban.length+i,{k:.4*thu}),x0=nuoc?(i%2?rd(-14,20):rd(330,372)):rd(-10,370),y0=nuoc?rd(300,376):rd(380,440);troi(e,le+ban.length+i,x0,y0);if(nuoc&&(i<12||i%5===0)){K('tom',{to:.12,nhanh:.7})}dem(noi)}));
     p.lat=1;if(nuoc)await S.di(p,XB+14,YB,{dt:'bung',im:1});await tha1(d0,p,0,noi);
     for(let i=1;i<le;i++){const e=san_[i-1];await S.di(p,e.x+56,YB,{im:1,nhanh:1.3});await quayN(S,p,-1);await p.choi('tha',{tu:0,den:16,fps:17});e.cap=cam(p);await p.choi('tha',{tu:16,den:2,fps:17});await quayN(S,p,1);await S.di(p,XB+(nuoc?14:0),YB,{dt:'bung',im:1,nhanh:1.3});await tha1(e,p,i,noi)}
     await Promise.all(viec);await S.di(p,XB,YB,{im:1,giuLat:1});p.lat=1;S.may(1.06,5000,190,243);noi('Đèn đi xa dần, mang theo lời nguyện…');R.thoi();[p,...ban].forEach(b=>{b.lat=1;b.dat('vai',0)});await S.cho(900);await laVai(S,[p,...ban],1);await S.cho(700);S.may(1,1400);await nhanLoc(S,p,ban,noi);return}}}}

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
    if(ten==='loc'){matTroi(LAMVE.canhChua(c));bo();const p=S.nguoi(nn[0],180,446,.98*be(nn[0]),{dt:'dang'});const bn=nn.slice(1,5).map((m,i)=>S.nguoi(m,[96,264,44,318][i],[440,440,448,448][i],.86*be(m),{dt:'noi'}));S.toi=0;await nhanLoc(S,p,bn,noi,{loi:'Gió đưa một chiếc lá lộc rơi xuống…',co:52});S.may(1.25,1200,p.x,p.y-110);await S.cho(1300);S.may(1,1400);return}}}}

 /* ==== Cúng hộ ==== */
 function cungho(S,h,o){const nn=nguoi(),R=kiem(S);let ds=[],lo=null,quy=o.quy;
  return {tam:nn.flatMap(m=>[m+'_disau',m+(quy?'_lay':'_vai')]).concat(nn[0]+'_dang',o.vang?[nn[0]+'_bung',nn[0]+'_lua',nn[0]+'_dot',nn[0]+'_disau',nn[0]+'_tha']:[]),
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
    if(ten==='xong'){R.thoi();const p=ds[0];ds.slice(1).forEach(b=>b.dat(quy?'lay':'vai',0));if(p.dt==='tha'||p.dt==='bung'||p.dt==='dot')p.dat('noi',0);await S.cho(500);await nhanLoc(S,p,[],noi,{loi:'Lễ xong, xin một chiếc lá lộc…'});return}}}}

 /* ==== Gõ mõ: ngồi khoanh chân nhìn ra trước, mõ đặt trước mặt, dùi gõ đúng mặt mõ ==== */
 function gomo(S,h){const m=NGUOIVE.toi();let p,mo,ch,rung=0,vang=0,go_=0,hen=0;S.nen('nenmo_n');const KX=1.85,PX=172,PY=406;
  return {tam:[m+'_go',m+'_niem'],san(){p=S.nguoi(m,PX,PY,KX,{dt:'niem'});p.choi('niem',{lap:true,fps:5});mo=S.hinh('vat/mo',PX+25,PY+52,98,{z:440});ch=S.hinh('vat/chuong',316,440,78,{z:442});mo.cap=z=>{z.q=Math.sin(S.t*60)*rung*.03;z.nhun=0;rung*=.86};ch.cap=z=>{z.q=Math.sin(S.t*42)*vang*.05;vang*=.97};
    /* hào quang dịu sau lưng, thở theo nhịp */S.phu.push((g,t)=>{const r=104+Math.sin(t*1.1)*7,q=g.createRadialGradient(PX,PY-104,10,PX,PY-104,r);q.addColorStop(0,'rgba(255,226,150,.36)');q.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=q;g.beginPath();g.arc(PX,PY-104,r,0,7);g.fill()});S.ngam(async()=>{while(S.song()&&!S.nhanh){await S.cho(rd(300,700));S.khoi(58,330,.7,1);S.khoi(300,330,.6,1)}})},
   go(){clearTimeout(hen);p.choi('go',{tu:0,den:7,fps:28});setTimeout(()=>{rung=1;S.hat.push({kieu:'vong',x:mo.x-4,y:mo.y-66,r:6,to:40,d:0,doi:26,vx:0,vy:0,g:0,can:1})},70);hen=setTimeout(()=>{if(S.song())p.choi('niem',{lap:true,fps:5})},2600)},
   chuong(){vang=1.4;for(let i=0;i<3;i++)S.hat.push({kieu:'vong',x:316,y:396,r:8,to:90,tre:i*12,d:0,doi:90,vx:0,vy:0,g:0,can:1})},xong(){clearTimeout(hen);p.dat('niem',0);nhanLoc(S,p,[],null,{ngoi:1,co:38,cao:-20}).catch(()=>{})}}}

 /* ==== Thiền hộ: ngồi khoanh chân nhìn ra trước, người và vòng sáng nở ra theo hơi thở ==== */
 function thienho(S,h,o){const m=NGUOIVE.toi(),PX=180,PY=416;let p,de,u=0,dich=0,ms=1000,t0=0,tu=0,chu='',so=0,moc=0;S.nen(o.nen);
  const e=()=>{const k=Math.min(1,(performance.now()-t0)/ms);return u=tu+(dich-tu)*(.5-.5*Math.cos(k*3.1416))};
  return {tam:[m+'_thien',...(o.vui?['deA_dau','deA_nhun','deA_dung']:[])],
   san(){S.phu.push((g,t)=>{const v=e(),cy=PY-112,r=78+v*46,q=g.createRadialGradient(PX,cy,r*.2,PX,cy,r*1.25);q.addColorStop(0,`rgba(255,240,190,${(.30+.28*v).toFixed(2)})`);q.addColorStop(1,'rgba(255,226,150,0)');g.fillStyle=q;g.beginPath();g.arc(PX,cy,r*1.25,0,7);g.fill();g.strokeStyle=`rgba(255,255,255,${(.45+.4*v).toFixed(2)})`;g.lineWidth=2.6;g.beginPath();g.arc(PX,cy,r,0,7);g.stroke();g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1.3;g.setLineDash([3,7]);g.beginPath();g.arc(PX,cy,124,0,7);g.stroke();g.setLineDash([]);
     /* đệm ngồi */g.fillStyle='rgba(20,8,4,.30)';g.beginPath();g.ellipse(PX,PY+7,92,15,0,0,7);g.fill();g.fillStyle='#7a3b1d';g.beginPath();g.ellipse(PX,PY+3,84,15,0,0,7);g.fill();g.fillStyle='#c9763a';g.beginPath();g.ellipse(PX,PY-2,84,14.5,0,0,7);g.fill();g.strokeStyle='rgba(255,226,170,.5)';g.lineWidth=1.4;g.beginPath();g.ellipse(PX,PY-2,74,11.5,0,0,7);g.stroke()});
    p=S.nguoi(m,PX,PY,1.56,{dt:'thien'});p.cap=z=>{const v=e();z.f=Math.round((.75+.5*v)*10)%10;z.ky=1+.016*v};if(o.vui){de=S.de('A',310,430,.70,{lat:-1,dt:'dung',net:'cuoi'});S.ngam(async()=>{while(S.song()&&!S.nhanh){await S.cho(rd(5000,9000));de.lam('nhun',['cuoi','khinh','ngac'][Math.floor(rd(0,3))]);await S.cho(2200);de.lam('dung','cuoi')}})}
    S.tren=S.tren||[];S.tren.push(g=>{if(!chu)return;g.textAlign='center';g.font='800 25px BV,sans-serif';g.lineWidth=5;g.lineJoin='round';g.strokeStyle='rgba(52,20,10,.62)';const con=Math.max(1,Math.ceil(moc-(performance.now()-t0)/1e3)),s=so?`${chu} ${con}`:chu;g.strokeText(s,180,52);g.fillStyle='#fff';g.fillText(s,180,52)})},
   tho(v,giay,ten){tu=e();dich=v;ms=giay*1e3;t0=performance.now();chu=ten||'';so=ten?1:0;moc=giay},chu(t){chu=t;so=0},
   xong(){chu='';tu=e();dich=.4;ms=1500;t0=performance.now();S.sao(PX,PY-120,18,90);nhanLoc(S,p,[],null,{ngoi:1,co:44,cao:8}).catch(()=>{})}}}

 /* ==== Sám hối: người quỳ nhìn ra trước, Tòa Dê ngồi ghế, tay đặt trên bàn, nghe chăm chú rồi mới tuyên ==== */
 const NETCAU=t=>/[!]/.test(t)&&/(quỳ|phạt|tuyên|cấm|im|dám|tội)/i.test(t)?'gian':/(cười|vui|hài|kẹo|trà sữa)/i.test(t)?'cuoi':/(\?|thật không|lạ|ơ )/i.test(t)?'khinh':/(thương|yêu|ôm|tha)/i.test(t)?'yeu':/(buồn|khóc|xin lỗi|đau)/i.test(t)?'buon':/(sầu riêng|rửa bát|quét|hình phạt|một,|hai,|ba,|bốn,)/i.test(t)?'cau':'ngau';
 function samhoi(S,h){const hai=h.hg==='hai',m=NGUOIVE.toi(),R=kiem(S);let p,q,i_=0;S.nen(hai?'samhai_n':'samnghiem_d');const PX=hai?66:97,PY=hai?407:404,KN=hai?1.12:1.36;
  /* mặt thẳng ra màn hình: nhan đứng nhận lỗi, quyt quỳ xuống, tat quỳ chắp tay, cuit cúi đầu */
  const CU={nhan:'noi',quyt:'quy',tat:'ta',cuit:'cui'},T=d=>SK.coTam(m+'_'+d)?d:CU[d],/* chỉ dùng nửa sau của động tác, tà áo phủ kín, chạy tới lui cho êm */ta=(fps=4)=>p.choi(T('tat'),{tu:7,den:13,lap:true,qua:true,fps}),cui=o=>p.choi(T('cuit'),o);let quy=false;
  const DT={noi:'ngoinoi',chi:'ngoichi',ngoi:'ngoi',ghi:'ngoighi'},dang=(d,net,fps)=>{if(!q)return;q.t0=performance.now();q.lam(d,net,fps)};
  /* gõ búa: giơ lên rồi nện xuống đế, tiếng khớp lúc búa chạm */
  const bua=async(lan=1,net)=>{if(!q)return;for(let i=0;i<lan;i++){dang('ngoibua',net||q.net,16);await S.cho(375);K('trong',{to:1});AMV('coc');S.rung=7;const [x,y]=q.diem(2);S.bui(x,y+4,4,.6);if(p&&quy&&i===0)cui({tu:0,den:5,fps:14}).catch(()=>{});await S.cho(210)}dang('ngoi',net||q.net);if(p&&quy)ta(5)};
  const mocMoi=()=>{const [x,y]=p.dau();S.le(x+6*p.lat,y+4,2)};
  return {tam:[...['nhan','quyt','tat','cuit'].map(d=>m+'_'+T(d)),m+'_di',...(hai?['deJ_dau','deJ_ngoi','deJ_ngoighi','deJ_ngoinoi','deJ_ngoichi','deJ_ngoibua']:[])],
   san(){p=S.nguoi(m,hai?-44:PX,PY,KN,{dt:hai?'di':T('nhan')});p.dat(hai?'di':T('nhan'),0);if(hai){q=S.de('J',262,428,1.30,{lat:-1,dt:'ngoi',net:'ngau'});q.lau=1;S.them({x:0,y:0,k:1,q:0,mo:1,lat:1,Z:429,ve:g=>{g.save();g.translate(270,404);g.transform(1,.055,0,1,0,0);g.fillStyle='rgba(60,24,8,.72)';g.beginPath();g.roundRect(-39,-13,78,22,5);g.fill();g.strokeStyle='#e3b04a';g.lineWidth=1.6;g.stroke();g.fillStyle='#ffd878';g.font='800 14px BV,sans-serif';g.textAlign='center';g.fillText('TÒA DÊ',0,3.500);g.restore()}});/* vỏ sầu riêng ngay dưới đầu gối */S.hinh('vat/saurieng',PX,490,178,{z:PY-6})}},
   bua,
   /* một câu tuyên: nét mặt, cử chỉ theo câu; trả lời hứa xong phần gõ búa để giọng cất lên đúng lúc */
   async noi(t,x){if(!q)return;const n=x&&x.n||NETCAU(t),d=x&&x.d||(n==='gian'||n==='cau'?'chi':'noi');q.net=n;i_++;S.may(...[[1.14,600,168,290],[1,600],[1.08,600,172,280]][i_%3]).catch(()=>{});if(d==='bua'){await bua(1,n);dang('ngoinoi',n)}else dang(DT[d]||'ngoinoi',n);q.dangNoi=1;if(p&&quy){if(n==='gian'||d==='chi'){mocMoi();cui({tu:0,den:5,fps:8}).then(()=>S.song()&&ta()).catch(()=>{})}else ta()}},
   nghiCau(ghi){if(q){q.dangNoi=0;dang(ghi?'ngoighi':'ngoi',ghi?'cau':q.net)}},
   async ngung(){if(!q){R.thoi();p.dat(T('tat'),10);nhanLoc(S,p,[],null,{ngoi:1,co:34,cao:-13}).catch(()=>{});return}q.dangNoi=0;q.mieng=0;S.may(1,500).catch(()=>{});await bua(3,'ngau');dang('ngoi','cuoi');await cui({fps:8});p.dat(T('tat'),10);S.ngam(async()=>{while(S.song()&&!S.nhanh){await S.cho(rd(2600,4600));dang(Math.random()<.5?'ngoi':'ngoighi',['cuoi','ngau','yeu'][Math.floor(rd(0,3))])}});nhanLoc(S,p,[],null,{ngoi:1,co:30,cao:-11}).catch(()=>{})},
   async pha(ten,noi){
    /* ra trước tòa, đứng quay mặt ra màn hình */
    if(ten==='vao'){if(hai){S.ngam(async()=>{dang('ngoighi','khinh');await S.cho(1300);dang('ngoi','ngau')});await S.di(p,PX,PY,{nhanh:1.5});p.lat=1;p.dat(T('nhan'),0);await S.cho(350)}else await S.cho(600);return}
    if(ten==='doc'){const con=R.moi();p.lat=1;p.choi(T('nhan'),{lap:true,fps:9});if(q)dang('ngoi','ngau');
     S.ngam(async()=>{while(con()){await S.cho(rd(2600,4600));if(!con())return;if(Math.random()<.7)mocMoi()}});
     /* Tòa lắng nghe: gật gù, ghi chép, nhướng mày, nghiêng người về phía bị cáo */
     if(q)S.ngam(async()=>{const V=[['ngoi','ngau'],['ngoighi','ngau'],['ngoi','ngac'],['ngoi','khinh'],['ngoighi','cau'],['ngoi','buon'],['ngoinoi','ngac']];let c=-1;while(con()){let i;do i=Math.floor(rd(0,V.length));while(i===c);c=i;dang(V[i][0],V[i][1]);await S.cho(rd(2200,3800))}});return}
    /* nghe xong, Tòa ra lệnh, lúc đó mới quỳ xuống đúng tấm vỏ sầu riêng */
    if(ten==='quy'){R.thoi();p.dat(T('nhan'),0);if(hai){const z=S.lenhQuy||{n:'gian',d:'chi',t:'Quỳ lên vỏ sầu riêng rồi nghe tòa tuyên án!'};noi(z.t);const lay=NGHE.clip(z.t,0,'Adam bựa');q.net=z.n;S.may(1.12,600,170,290).catch(()=>{});if(z.d==='bua')await bua(1,z.n);dang(z.d==='chi'?'ngoichi':'ngoinoi',z.n);const u=await Promise.race([lay,new Promise(k=>setTimeout(()=>k(''),5000))]).catch(()=>'');let d=0;if(u&&!S.nhanh)try{d=await MO.phat(u)}catch(e){}SK.mieng(S,q,u,MO.am(),d?d*1e3:2600);await S.cho((d?d*1e3:2600)+80);SK.imMieng(S);dang('ngoi','ngau');S.may(1,600).catch(()=>{})}
     await p.choi(T('quyt'),{tu:0,den:11,fps:13});quy=true;if(hai){noi('Quỳ lên vỏ sầu riêng… á á á!');K('trong',{to:.7});S.rung=4;for(let i=0;i<2;i++){mocMoi();await S.chay(150,t=>p.nhay=-Math.sin(t*3.14)*4)}p.nhay=0;dang('ngoi','cuoi')}ta(5);await S.cho(500);return}
    if(ten==='cho'){R.thoi();if(hai){S.may(1.08,500,172,285);noi('Tòa nghị án…');await bua(3,'ngau');dang('ngoighi','ngau')}else{await cui({fps:7});p.dat(T('tat'),10);await S.cho(300)}return}
    if(ten==='tuyen')return}}}
 /* những động tác hay dùng nhất của người đang chọn, tải sẵn từ lúc mở app */
 const canNap=()=>{const m=nguoi();return [...['bung','tha','dang','disau','lay','vai'].map(d=>m[0]+'_'+d),...m.slice(1,4).flatMap(k=>[k+'_di',k+'_noi'])]};
 return {coNg,canNap,NETCAU,muc:{phongsinh,thaden,lechua,cungho,gomo,samhoi,thienho}}})();
