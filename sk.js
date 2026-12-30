'use strict';
/* Sân khấu động: vẽ trên canvas 360×460. Người và Dê có khung hình cử động thật (nv4/, nd-nv4.js), hạt lửa, nước, pháo, bong bóng thoại.
   Người: di bung disau tha vai noi dua dang reo lua dot lay (nhìn từ sau), quy ta cui go niem thien (nhìn từ trước). Dê: kiểu A Đại ca, B Ông trùm, C Dân chơi, J Thẩm phán, O Ông đồ, G Bà cô */
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(+r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
const SK=(()=>{const W=360,H=460,kho=new Map(),GOC=location.protocol==='file:'?'https://cuongnx01.github.io/lich-cat-duyen/':'';
 const co01=t=>Math.max(0,Math.min(1,t)),em=t=>{t=co01(t);return t*t*(3-2*t)},ra_=t=>1-(1-co01(t))**3,nay=t=>{t=co01(t);const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2},rd=(a,b)=>a+Math.random()*(b-a);
 /* ảnh: thử lại 4 lần khi mạng yếu */
 const anh=u=>{let k=kho.get(u);if(k)return k;k={a:null,xong:false,p:null};k.p=new Promise(ok=>{let lan=0;const lay=()=>{const i=new Image();if(/^https/.test(u))i.crossOrigin='anonymous';i.onload=()=>{const x=()=>{k.a=i;k.xong=true;ok(i)};i.decode?i.decode().then(x,x):x()};i.onerror=()=>{if(++lan<5)setTimeout(lay,lan*900);else{kho.delete(u);ok(null)}};i.src=u+(lan?(/\?/.test(u)?'&':'?')+'l='+lan:'')};lay()});kho.set(u,k);return k};
 /* tấm hình nhân vật lớn nên cất riêng trong máy, đổi bản app không phải tải lại; chỉ tấm nào vẽ lại mới tải */
 const KHOH='lcd-nv',duongT=t=>`${GOC}nv4/${t}.webp?v=${NV4[t].b||(typeof BAN==='object'?BAN.so:0)}`,dangL=new Map();
 /* Trong app Android, trang bị chặn mạng: tấm hình đi theo đường tải giọng đọc của vỏ app (giong/hinh/), tải một lần rồi nằm hẳn trong máy */
 const APP=window.May&&window.May.layGiong&&location.protocol!=='file:'?window.May:null,choH=new Map(),khoaH=t=>(t+(NV4[t].b||'')).toLowerCase().replace(/[^a-z0-9]/g,''),
  veHinh=(k,ok)=>{const c=choH.get(k);if(c){choH.delete(k);clearTimeout(c.h);c.ok(ok)}},
  xinHinh=k=>new Promise(ok=>{const c=choH.get(k);if(c){const f=c.ok;c.ok=x=>{f(x);ok(x)};return}choH.set(k,{ok,h:setTimeout(()=>veHinh(k,false),6e4)});APP.layGiong('hinh',k)}),
  layApp=async t=>{const k=khoaH(t);for(let i=0;;i++){if(await xinHinh(k)){const r=await fetch(`giong/hinh/${k}.mp3`);if(r.ok)return new Blob([await r.arrayBuffer()],{type:'image/webp'})}if(i>1)throw new Error('hinh '+t);await new Promise(z=>setTimeout(z,900*(i+1)))}};
 const layT=t=>{let p=dangL.get(t);if(p)return p;p=APP?layApp(t):(async()=>{const u=duongT(t);let c=null;try{c=await caches.open(KHOH);const r=await c.match(u);if(r)return await r.blob()}catch(e){/* máy không cho cất */}for(let i=0;;i++){try{const r=await fetch(u);if(!r.ok)throw 0;if(c)c.put(u,r.clone()).catch(()=>{});return await r.blob()}catch(e){if(i>3)throw e;await new Promise(z=>setTimeout(z,600*(i+1)))}}})();dangL.set(t,p);p.then(()=>dangL.delete(t),()=>dangL.delete(t));return p};
 const tamA=t=>{const k0='T/'+t;let k=kho.get(k0);if(k)return k;k={a:null,xong:false,p:null};k.p=layT(t).then(b=>new Promise((ok,no)=>{const i=new Image(),u=URL.createObjectURL(b);i.onload=()=>{const x=()=>{k.a=i;k.xong=true;URL.revokeObjectURL(u);ok(i)};i.decode?i.decode().then(x,x):x()};i.onerror=no;i.src=u})).catch(()=>{kho.delete(k0);k.xong=true;return null});kho.set(k0,k);return k};
 /* nạp trước vào máy, từng ít một, không giành mạng với việc đang làm */
 const choN=[],daN=new Set();let chayN=0;const nap=ds=>{for(const t of ds)if(coTam(t)&&!daN.has(t)&&!kho.has('T/'+t)){daN.add(t);choN.push(t)}const mot=async()=>{chayN++;while(choN.length){try{await layT(choN.shift())}catch(e){/* lần sau */}}chayN--};while(chayN<3&&choN.length>chayN)mot()};
 /* bỏ tấm cũ không còn dùng */
 const donT=async()=>{if(APP)return;try{const c=await caches.open(KHOH),giu=new Set(Object.keys(NV4).map(t=>new URL(duongT(t),location.href).href));for(const r of await c.keys())if(!giu.has(r.url))c.delete(r)}catch(e){/* bỏ qua */}};
 const A=k=>anh(A3.u(k)),KO={a:null,xong:true,p:Promise.resolve(null)},TAM=t=>!coTam(t)?KO:tamA(t);
 const coTam=t=>typeof NV4==='object'&&!!NV4[t];
 /* ---- độ to của giọng theo thời gian, để miệng mấp máy ---- */
 const bien=new Map();async function doTo(u){if(!u||/^may:/.test(u))return null;if(bien.has(u))return bien.get(u);const p=(async()=>{try{const b=await (await fetch(u)).arrayBuffer(),oc=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,44100),d=await new Promise((ok,no)=>{const q=oc.decodeAudioData(b,ok,no);if(q&&q.catch)q.catch(no)}),x=d.getChannelData(0),n=Math.floor(d.sampleRate/25),o=[];let mx=.01;for(let i=0;i<x.length;i+=n){let s=0;for(let j=i;j<Math.min(i+n,x.length);j+=3)s+=x[j]*x[j];s=Math.sqrt(s/(n/3));o.push(s);if(s>mx)mx=s}return o.map(v=>v/mx)}catch(e){return null}})();bien.set(u,p);if(bien.size>60)bien.delete(bien.keys().next().value);return p}

 /* ---- người ---- */
 class Vat{constructor(o){Object.assign(this,{x:180,y:400,k:1,q:0,mo:1,z:null,an:false,lat:1},o)}get Z(){return this.z===null?this.y:this.z}ve(g){}}
 class Hinh extends Vat{constructor(k,o){super(o);this.u=k;this.r=o.r||80;A(k)}/* neo: 'duoi' chân ở (x,y), 'giua' tâm */
  dau(){const i=A(this.u).a,h=this.r*(i?i.naturalHeight/i.naturalWidth:1)*this.k;return [this.x,this.y+(this.nhay||0)-(this.neo==='giua'?h/2:h)*.94]}
  ve(g,t){const i=A(this.u).a;if(!i)return;if(this.nhay)g.translate(0,this.nhay/this.k);if(this.dangNoi){const q=1+(this.mieng||0)*.07;g.scale(2-q,q)}const w=this.r,h=w*i.naturalHeight/i.naturalWidth,dy=this.neo==='giua'?-h/2:-h;if(this.song){song(g,i,-w/2,dy,w,h,t*this.song.v+(this.song.p||0),this.song.a,this.song.k||5);return}g.drawImage(i,-w/2,dy+(this.nhun?Math.sin(t*2.2+this.x)*this.nhun:0),w,h)}}
 /* thân cá, rắn uốn lượn: cắt dọc hình thành dải rồi lệch theo sóng, đầu ở bên phải ít lệch */
 function song(g,i,x,y,w,h,f,a,k){const n=22,sw=i.naturalWidth/n,dw=w/n;for(let j=0;j<n;j++){const u=1-j/n;g.drawImage(i,j*sw,0,sw,i.naturalHeight,x+j*dw,y+Math.sin(f-u*k)*a*w*u*u,dw+.6,h)}}
 class Nguoi extends Vat{constructor(ma,o){super(o);this.ma=ma;this.dt='';this.t0=0;this.fps=12;this.f=0;this.het=null;this.dat(o.dt||'vai',0)}
  meta(){return coTam(this.ma+'_'+this.dt)?NV4[this.ma+'_'+this.dt]:null}
  /* đứng ở một khung */
  dat(dt,f=0){this.xongN();this.dt=dt;this.chay=false;const m=this.meta();this.f=m?((f%m.n)+m.n)%m.n:0;TAM(this.ma+'_'+dt);return this}
  xongN(){const h=this.het;this.het=null;if(h)h()}
  /* chạy động tác: lap lặp mãi; tu,den khung đầu cuối (đi lùi được) */
  choi(dt,o={}){this.xongN();const m=(this.dt=dt,this.meta());TAM(this.ma+'_'+dt);this.fps=o.fps||12;this.lap=!!o.lap;this.qua=!!o.qua;this.tu=o.tu===undefined?0:o.tu;this.den=o.den===undefined?(m?m.n-1:0):o.den;this.chay=true;this.t0=performance.now();this.f=this.tu;if(this.lap||!m)return Promise.resolve();return new Promise(ok=>this.het=ok)}
  buoc(now){if(!this.chay)return;const m=this.meta();if(!m)return;const s=(now-this.t0)/1e3*this.fps;if(this.lap){const n=Math.abs(this.den-this.tu)+1;if(this.qua){const m=Math.max(1,2*(n-1)),q=Math.floor(s)%m;this.f=this.tu+(q<n?q:m-q)*(this.den>=this.tu?1:-1);return}this.f=this.tu+(Math.floor(s)%n)*(this.den>=this.tu?1:-1);return}const d=this.den-this.tu,b=Math.min(Math.abs(d),Math.floor(s));this.f=this.tu+Math.sign(d)*b;if(s>=Math.abs(d)+1){this.chay=false;this.xongN()}}
  tay(i=2){const m=this.meta();if(!m||!m.t[this.f])return [this.x,this.y-80*this.k];const t=m.t[this.f],p=100*this.k/m.p,q=i===0?[t[0],t[1]]:i===1?[t[2],t[3]]:i===3?[t[4],t[5]]:[(t[0]+t[2])/2,(t[1]+t[3])/2];return [this.x+q[0]*p*this.lat,this.y+(this.nhay||0)+q[1]*p]}
  dau(){return this.tay(3)}
  ve(g){let m=this.meta(),i=m&&TAM(this.ma+'_'+this.dt).a;const h=this.nhay||0;if(i)this.truoc_=[m,i];else if(this.truoc_)[m,i]=this.truoc_;g.fillStyle=`rgba(20,8,4,${.26*(1+Math.max(-60,h)/90)})`;g.beginPath();g.ellipse(0,0,26*({ta:1.35,cui:1.35,go:1.9,thien:1.9,niem:1.9}[this.dt]||1),6,0,0,7);g.fill();if(i){const p=100/m.p,f=Math.max(0,Math.min(m.n-1,this.f));g.drawImage(i,f%m.c*m.w,Math.floor(f/m.c)*m.h,m.w,m.h,-m.x*p,-m.y*p+h/this.k,m.w*p,m.h*p);return}
   const d=(this.dt==='thien'?'_th':this.dt==='niem'||this.dt==='go'?'_ni':/^(ta|cui)$/.test(this.dt)?'_q0n':/lay|lua|dot/.test(this.dt)?'_q0':this.dt==='noi'||this.dt==='quy'?'_f0':'_d0'),s=A3SO.ng[this.ma+d],a=A('ng/'+this.ma+d).a;if(a){const w=68*1.45,b=w*a.naturalHeight/a.naturalWidth,v=s&&s[0]?s[0]/100:1;g.drawImage(a,-w/2,-b*.94,w,b)}}}
 /* ---- Dê: thân và đầu rời, nét mặt đổi được, miệng theo giọng ---- */
 const NET=['ngau','cuoi','gian','buon','cau','khinh','yeu','ngac'];
 class De extends Vat{constructor(ma,o){super(o);this.ma='de'+ma;this.net='ngau';this.mieng=0;this.nghieng=0;this.chop=performance.now()+rd(1500,4000);this.dat(o.dt||'dung');this.net=o.net||'ngau';TAM(this.ma+'_dau')}
  meta(){return coTam(this.ma+'_'+this.dt)?NV4[this.ma+'_'+this.dt]:null}
  dat(dt){if(!coTam(this.ma+'_'+dt)&&coTam(this.ma+'_noi'))dt='noi';if(this.dt!==dt){this.dt=dt;this.t0=performance.now();TAM(this.ma+'_'+dt)}this.fps=null;return this}
  lam(dt,net,fps){this.dat(dt);if(net)this.net=net;this.fps=fps||null;return this}
  tocdo(){return this.fps||{dung:5,noi:9,khoanh:7,chi:8,dam:13,khoc:9,nhay:13,di:12,dua:6,nhun:7,vuot:6,ngoi:5,ngoighi:8,ngoinoi:9,ngoichi:8,ngoibua:16}[this.dt]||8}
  buoc(now){const m=this.meta();if(m)this.f=Math.floor((now-this.t0)/1e3*this.tocdo())%m.n;if(now>this.chop+130)this.chop=now+rd(1800,4600)}
  diem(i){const m=this.meta();if(!m||!m.t[this.f||0])return [this.x,this.y-120*this.k];const t=m.t[this.f||0],p=100*this.k/m.p;return [this.x+t[i*2]*p*this.lat,this.y+(this.nhay||0)+t[i*2+1]*p]}
  dau(){const c=this.diem(0),d=this.diem(1);return [c[0]+(d[0]-c[0])*1.1,c[1]+(d[1]-c[1])*1.1]}
  ve(g,t){let m=this.meta(),i=m&&TAM(this.ma+'_'+this.dt).a;const h=(this.nhay||0)/this.k;let f=this.f||0;if(i)this.truoc_=[m,i];else if(this.truoc_){[m,i]=this.truoc_;f=f%m.n}g.fillStyle='rgba(20,8,4,.28)';g.beginPath();g.ellipse(0,0,this.lau?66:36,this.lau?13:8,0,0,7);g.fill();if(!i)return;const p=100/m.p,s=m.t[f],than=()=>g.drawImage(i,f%m.c*m.w,Math.floor(f/m.c)*m.h,m.w,m.h,-m.x*p,-m.y*p+h,m.w*p,m.h*p);than();
   const d=NV4[this.ma+'_dau'],j=d&&TAM(this.ma+'_dau').a;if(!j)return;const now=performance.now(),nh=now>this.chop&&!['khinh','cuoi'].includes(this.net),mg=this.mieng>.55?2:this.mieng>.18?1:0,o=NET.indexOf(this.net)*4+(nh&&!mg?3:this.net==='cuoi'&&!this.dangNoi?2:mg),k=Math.hypot(s[2]-s[0],s[3]-s[1])*p/Math.hypot(d.v[0],d.v[1]),lac=this.dangNoi?Math.sin(t*5.3)*.035+Math.sin(t*3.1)*.03:Math.sin(t*1.3)*.015;
   g.save();g.translate(s[0]*p,s[1]*p+h);g.rotate(this.nghieng+lac-(s[8]||0));g.drawImage(j,o%d.c*d.w,Math.floor(o/d.c)*d.h,d.w,d.h,-d.x*k,-d.y*k,d.w*k,d.h*k);g.restore();
   /* tay che mặt thì vẽ lại phần bàn tay lên trên */
   if(this.dt==='khoc'||this.dt==='vuot'||this.dt==='nhay'||this.dt==='chi'){g.save();g.beginPath();for(const a of[4,6]){if(this.dt==='vuot'&&a===4)continue;g.moveTo(s[a]*p+15,s[a+1]*p+h);g.arc(s[a]*p,s[a+1]*p+h,15,0,7)}g.clip();than();g.restore()}}}

 /* ---- con vật cử động: cá uốn mình bơi, chim vỗ cánh bay, thú chạy bằng chân ---- */
 class Con extends Vat{constructor(k,lo,o){super(o);this.c=k;this.lo=lo;this.r=o.r||64;this.p=rd(0,9);this.vt=o.vt||9;this.tm=lo==='nuoc'?'cv_n_'+k:'cv_'+k;this.cao=0;if(coTam(this.tm))TAM(this.tm);A(lo==='nuoc'?'nuoc/'+k:'con/'+k+(LAMVE.BAY.has(k)?'1':''))}
  ve(g,t){const r=this.r;if(this.cao)g.translate(0,-this.cao/this.k);if(this.lo==='nuoc'&&!(coTam(this.tm)&&TAM(this.tm).a)){const i=A('nuoc/'+this.c).a;if(!i)return;const ca=!/^(oc|trai|cua|ech|rua|ruacan|baba|vich|tom)$/.test(this.c);if(ca)return song(g,i,-r/2,-r/2,r,r,t*(this.vt)+this.p,this.c==='luon'||this.c==='chach'?.16:.10,5);g.rotate(Math.sin(t*3+this.p)*.10);const q=1+Math.sin(t*5+this.p)*.03;g.drawImage(i,-r/2*q,-r/2/q,r*q,r/q);return}
   const m=coTam(this.tm)&&NV4[this.tm],i=m&&TAM(this.tm).a;if(i){const f=this.dung?0:Math.floor((t+this.p)*(this.lo==='nuoc'?(this.kho?24:this.vt):this.lo==='troi'?(this.c==='buom'?9:12):11))%m.n,p=r/m.p*1.12;if(this.lo==='rung'){g.fillStyle='rgba(20,8,4,.22)';g.beginPath();g.ellipse(0,r*.34,r*.32,r*.06,0,0,7);g.fill()}g.drawImage(i,f%m.c*m.w,Math.floor(f/m.c)*m.h,m.w,m.h,-m.x*p,-m.y*p,m.w*p,m.h*p);return}
   const j=A((this.lo==='nuoc'?'nuoc/':'con/')+this.c+(LAMVE.BAY.has(this.c)?(Math.floor(t*9+this.p)%2?'1':'2'):'')).a;if(j){const h=this.dung?0:Math.abs(Math.sin(t*9+this.p))*5;g.rotate(this.dung?0:Math.sin(t*9+this.p)*.08);g.drawImage(j,-r/2,-r/2-h,r,r)}}}
 /* ngọn đèn thả: sáng lung linh */
 class Den extends Vat{constructor(k,m,o){super(o);this.u='den/'+k+'_'+m;this.sang=1;this.p=rd(0,9);A(this.u)}
  ve(g,t){const i=A(this.u).a;if(!i)return;const l=this.sang*(.85+.15*Math.sin(t*7+this.p));if(l>.02){g.globalCompositeOperation='lighter';const q=g.createRadialGradient(0,0,2,0,0,48);q.addColorStop(0,`rgba(255,190,100,${(.60*l).toFixed(2)})`);q.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,48,0,7);g.fill();if(this.bong){g.scale(1,.9);const z=g.createLinearGradient(0,16,0,76);z.addColorStop(0,`rgba(255,190,100,${(.42*l).toFixed(2)})`);z.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=z;g.fillRect(-9-Math.sin(t*3+this.p)*2,16,18,60);g.scale(1,1/.9)}g.globalCompositeOperation='source-over'}
   if(this.sang<1){g.filter='none';g.globalAlpha*=1}g.drawImage(i,-34,-34,68,68)}}

 /* ---- sân khấu ---- */
 function mo(canh,o={}){const v=tao('canvas',{class:'k4'+(o.phu?' phu':''),'aria-hidden':'true'}),tl=Math.min(2.5,Math.max(1.5,window.devicePixelRatio||1));v.width=W*tl;v.height=H*tl;canh.append(v);const g=v.getContext('2d'),s={v,g,W,H,trong:!!o.phu,ds:[],hat:[],cam:{x:180,y:230,k:1},rung:0,nen_:null,phu:[],truoc:[],bong:null,chu_:[],t:0,dung_:false,noiAi:null,amB:null,amT:0,amA:null,toi:0,loe:0};let tr=performance.now(),raf=0;
  s.nen=k=>{s.nen_=k;A('nen/'+k);s.phong=!s.nenX&&typeof CDONG==='object'?CDONG.gan(s,k):null;return s};
  s.them=x=>{s.ds.push(x);return x};
  /* vòng nước nằm đúng lớp xa gần, không đè lên người */
  s.vongN=(x,y,k=1)=>{const t0=performance.now(),v={x,y,k:1,q:0,mo:1,lat:1,Z:y-1,ve:g=>{const e=(performance.now()-t0)/1400;if(e>=1)return;g.strokeStyle='#fff';for(let i=0;i<2;i++){const u=e-i*.22;if(u<=0)continue;g.globalAlpha=.6*(1-u);g.lineWidth=1.3;g.beginPath();g.ellipse(0,0,(5+30*u)*k,(1.8+10*u)*k,0,0,7);g.stroke()}},cap:()=>{if(performance.now()-t0>1450)setTimeout(()=>s.bo(v),0)}};s.them(v)};s.bo=x=>{s.ds=s.ds.filter(y=>y!==x)};
  s.hinh=(k,x,y,r,o={})=>s.them(new Hinh(k,{x,y,r,...o}));s.nguoi=(ma,x,y,k=1,o={})=>s.them(new Nguoi(ma,{x,y,k,...o}));s.de=(ma,x,y,k=1,o={})=>s.them(new De(ma,{x,y,k,...o}));
  /* ---- hạt ---- */
  const H_=o=>{if(s.hat.length<1400)s.hat.push({d:0,vx:0,vy:0,g:0,can:.985,...o})};
  s.lua=(x,y,k=1,n=3)=>{for(let i=0;i<n;i++)H_({kieu:'lua',x:x+rd(-9,9)*k,y:y+rd(-3,3)*k,vx:rd(-.25,.25),vy:rd(-1.9,-.8)*k,r:rd(7,14)*k,doi:rd(20,40)})};
  s.khoi=(x,y,k=1,n=1,m='190,185,180')=>{for(let i=0;i<n;i++)H_({kieu:'khoi',m,x:x+rd(-5,5),y,vx:rd(-.2,.35),vy:rd(-.9,-.4),r:rd(5,10)*k,doi:rd(60,120)})};
  s.toe=(x,y,k=1,n=16)=>{for(let i=0;i<n;i++)H_({kieu:'cham',m:'#dff4ff',x,y,vx:rd(-1.8,1.8)*k,vy:rd(-3.6,-1)*k,g:.16,r:rd(1,2.6)*k,doi:rd(22,44)});s.vong(x,y,k)};
  s.vong=(x,y,k=1)=>{for(let i=0;i<3;i++)H_({kieu:'vong',x,y,r:4*k,to:34*k,tre:i*9,doi:64+i*9})};
  s.giay=(n=60,x0=0,x1=W,y=-10)=>{const M=['#ffd257','#ff6f61','#ff9fd0','#7fe3b5','#8ec5ff','#fff'];for(let i=0;i<n;i++)H_({kieu:'giay',m:M[i%6],x:rd(x0,x1),y:y-rd(0,120),vx:rd(-.5,.5),vy:rd(.9,2.1),r:rd(2.4,4.4),q:rd(0,6),vq:rd(-.2,.2),doi:300,can:1})};
  s.no=(x,y,n=40,k=1)=>{const M=['#ffd257','#ff6f61','#ff9fd0','#7fe3b5','#8ec5ff','#fff'];for(let i=0;i<n;i++){const a=rd(0,6.28),v=rd(1.5,6)*k;H_({kieu:'giay',m:M[i%6],x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,g:.11,r:rd(2.4,4.8),q:rd(0,6),vq:rd(-.3,.3),doi:rd(60,110),can:.955})}};
  s.tim=(x,y,n=5,m='#ff5a7a')=>{for(let i=0;i<n;i++)H_({kieu:'tim',m,x:x+rd(-24,24),y:y+rd(-8,8),vx:rd(-.3,.3),vy:rd(-1.4,-.6),r:rd(5,10),tre:i*5,doi:rd(60,100)})};
  s.xu=(n=40,x0=30,x1=330)=>{for(let i=0;i<n;i++)H_({kieu:'xu',x:rd(x0,x1),y:rd(-90,-10),vx:rd(-.4,.4),vy:rd(1,2.6),g:.07,r:rd(5,8),q:rd(0,6),vq:rd(.1,.3),doi:190,can:1,tre:i*1.4})};
  s.sao=(x,y,n=8,k=30)=>{for(let i=0;i<n;i++)H_({kieu:'sao',x:x+rd(-k,k),y:y+rd(-k,k),r:rd(4,9),tre:i*3,doi:rd(26,50)})};
  s.le=(x,y,n=2)=>{for(let i=0;i<n;i++)H_({kieu:'le',x:x+rd(-3,3),y,vx:rd(-1.3,1.3),vy:rd(-1.4,-.2),g:.11,r:rd(2,3.6),doi:rd(40,60)})};
  s.bui=(x,y,n=8,k=1)=>s.khoi(x,y,k,n,'205,185,150');
  s.tro=(x,y,n=2)=>{for(let i=0;i<n;i++)H_({kieu:'giay',m:rd(0,1)<.5?'#ffb35a':'#5a4a44',x:x+rd(-10,10),y,vx:rd(-.5,.6),vy:rd(-2.2,-.9),r:rd(1,2.4),q:0,vq:.1,doi:rd(50,110),can:1})};
  s.phao=(x,y,k=1)=>{const M=[['#ff6f91','#ffd06b'],['#ffd06b','#fff0b0'],['#7fe3b5','#bff5ff'],['#c79bff','#ff9fd0'],['#8ec5ff','#e3f2ff'],['#ffb04d','#ff6f61']][Math.floor(rd(0,6))],n=Math.round(70*k),kieu=rd(0,1);for(let i=0;i<n;i++){const a=i/n*6.283+rd(-.05,.05),v=kieu<.35?rd(2.6,3)*k:rd(.8,3.6)*k;H_({kieu:'phao',m:M[i%2],x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.028,r:rd(1.2,2.2),doi:rd(44,80),can:.962})}s.loe=Math.max(s.loe,.16*k)};
  s.manh=(x,y,n=16)=>{for(let i=0;i<n;i++)H_({kieu:'manh',x:x+rd(-12,12),y,vx:rd(-4.5,4.5),vy:rd(-6,-1.5),g:.22,r:rd(4,9),q:rd(0,6),vq:rd(-.3,.3),doi:rd(40,70)})};
  s.tenlua=(x0,y0,x,y,f)=>H_({kieu:'ten',x:x0,y:y0,x0,y0,x2:x,y2:y,doi:34,f});
  const veHat=(z,b)=>{if(z.tre>0){z.tre-=b;return}z.d+=b;const f=z.d/z.doi;if(z.kieu==='ten'){const e=ra_(f),x=z.x0+(z.x2-z.x0)*e,y=z.y0+(z.y2-z.y0)*e;g.globalAlpha=.9;g.strokeStyle='#ffe9b0';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+14);g.stroke();if(f>=1){z.f?z.f(z.x2,z.y2):s.phao(z.x2,z.y2)}return}
   z.x+=z.vx*b;z.y+=z.vy*b;z.vx*=z.can;z.vy=z.vy*z.can+z.g*b;const a=co01(1-f);
   if(z.kieu==='lua'){g.globalCompositeOperation='lighter';g.globalAlpha=a*.55;const r=z.r*(.35+a*.75);const q=g.createRadialGradient(z.x,z.y,0,z.x,z.y,r);q.addColorStop(0,f<.35?'#fff3b0':'#ffb347');q.addColorStop(.5,f<.5?'#ff9a2e':'#e8501c');q.addColorStop(1,'rgba(200,30,0,0)');g.fillStyle=q;g.beginPath();g.arc(z.x,z.y,r,0,7);g.fill();g.globalCompositeOperation='source-over'}
   else if(z.kieu==='khoi'){g.globalAlpha=a*.22;g.fillStyle=`rgb(${z.m})`;g.beginPath();g.arc(z.x,z.y,z.r*(1+f*2.2),0,7);g.fill()}
   else if(z.kieu==='cham'||z.kieu==='le'){g.globalAlpha=Math.min(1,a*1.6);g.fillStyle=z.kieu==='le'?'#7fc8f2':z.m;g.beginPath();g.ellipse(z.x,z.y,z.r*.8,z.r*1.25,0,0,7);g.fill()}
   else if(z.kieu==='vong'){g.globalAlpha=a*.7;g.strokeStyle='#f2fbff';g.lineWidth=1.5;const r=z.r+(z.to-z.r)*ra_(f);g.beginPath();g.ellipse(z.x,z.y,r,r*.28,0,0,7);g.stroke()}
   else if(z.kieu==='giay'){z.q+=z.vq*b;g.globalAlpha=Math.min(1,a*3);g.fillStyle=z.m;g.save();g.translate(z.x,z.y);g.rotate(z.q);g.scale(1,Math.abs(Math.cos(z.q*1.7))*.8+.2);g.fillRect(-z.r,-z.r*.6,z.r*2,z.r*1.2);g.restore()}
   else if(z.kieu==='xu'){z.q+=z.vq*b;g.globalAlpha=Math.min(1,a*4);const w=Math.abs(Math.cos(z.q))*z.r+1;g.fillStyle='#c98a12';g.beginPath();g.ellipse(z.x+1,z.y+1,w,z.r,0,0,7);g.fill();g.fillStyle='#ffd257';g.beginPath();g.ellipse(z.x,z.y,w,z.r,0,0,7);g.fill();g.fillStyle='#fff0b0';g.beginPath();g.ellipse(z.x,z.y,w*.5,z.r*.5,0,0,7);g.fill()}
   else if(z.kieu==='manh'){z.q+=z.vq*b;g.globalAlpha=Math.min(1,a*3);g.save();g.translate(z.x,z.y);g.rotate(z.q);g.fillStyle='#f4f7fa';g.strokeStyle='#2d59a8';g.lineWidth=1.4;g.beginPath();g.moveTo(-z.r,z.r*.6);g.lineTo(0,-z.r);g.lineTo(z.r*1.1,z.r*.5);g.closePath();g.fill();g.stroke();g.restore()}
   else if(z.kieu==='tim'){g.globalAlpha=Math.min(1,a*2);g.fillStyle=z.m;const r=z.r*(.6+.4*nay(Math.min(1,z.d/12))),x=z.x+Math.sin(z.d*.09)*4;g.beginPath();g.moveTo(x,z.y+r*.9);g.bezierCurveTo(x-r*1.5,z.y-r*.2,x-r*.7,z.y-r*1.2,x,z.y-r*.35);g.bezierCurveTo(x+r*.7,z.y-r*1.2,x+r*1.5,z.y-r*.2,x,z.y+r*.9);g.fill()}
   else if(z.kieu==='sao'){const r=z.r*Math.sin(Math.min(1,f)*3.14);g.globalAlpha=1;g.fillStyle='#fff6c2';g.beginPath();for(let i=0;i<8;i++){const c=i%2?r*.28:r,q=i*.785;g.lineTo(z.x+Math.cos(q)*c,z.y+Math.sin(q)*c)}g.fill()}
   else if(z.kieu==='phao'){g.globalAlpha=Math.min(1,a*1.8);g.strokeStyle=z.m;g.lineWidth=z.r;g.lineCap='round';g.beginPath();g.moveTo(z.x,z.y);g.lineTo(z.x-z.vx*3.4,z.y-z.vy*3.4);g.stroke()}};
  /* ---- bong bóng thoại ---- */
  const ngat=(t,r)=>{const o=[];let d='';for(const w of String(t).split(/\s+/)){const z=d?d+' '+w:w;if(g.measureText(z).width>r&&d){o.push(d);d=w}else d=z}if(d)o.push(d);return o};
  s.loi=(ai,t,o={})=>{s.bong=t?{ai,t,t0:performance.now(),...o}:null};
  const veBong=now=>{const b=s.bong;if(!b)return;const e=nay((now-b.t0)/260),[ax,ay]=b.ai?b.ai.dau():[180,200];let co=15,ds;const R=b.rong||206;do{g.font=`600 ${co}px BV,system-ui,sans-serif`;ds=ngat(b.t,R-24);co-=1}while(ds.length>4&&co>11);const lh=(co+1)*1.28,h=ds.length*lh+16,w=Math.min(R,Math.max(...ds.map(x=>g.measureText(x).width))+24),x=Math.max(w/2+8,Math.min(W-w/2-8,b.x||ax+(ax<180?34:-34))),dinh=b.y?999:Math.min(999,...s.ds.filter(z=>z!==b.ai&&z.dau&&!z.an&&(z instanceof De||z instanceof Nguoi||z.dangNoi!==undefined)).map(z=>z.dau()).filter(p=>Math.abs(p[0]-x)<w/2+16&&p[1]>40).map(p=>p[1]-24)),day=Math.max(h+34,Math.min(b.y||ay-34,dinh,H-60)),y=day-h,duoi=day+Math.max(12,Math.min(46,ay-32-day));
   g.save();g.translate(x,day);g.scale(e,e);g.translate(-x,-day);g.globalAlpha=co01(e);g.fillStyle='rgba(60,20,10,.22)';g.beginPath();g.roundRect(x-w/2+1,y+3,w,h,14);g.fill();g.fillStyle=b.nen||'#fffaf0';g.strokeStyle=b.vien||'#e7b24a';g.lineWidth=2;g.beginPath();g.roundRect(x-w/2,y,w,h,14);g.fill();g.stroke();const px=Math.max(x-w/2+18,Math.min(x+w/2-18,ax));g.beginPath();g.moveTo(px-8,day-1.4);g.lineTo(px+(ax-px)*.6+2,duoi);g.lineTo(px+8,day-1.4);g.fillStyle=b.nen||'#fffaf0';g.fill();g.stroke();g.fillRect(px-7,day-4,14,3.4);g.fillStyle=b.mau||'#4a1f18';g.textAlign='center';g.textBaseline='middle';ds.forEach((d,i)=>g.fillText(d,x,y+8+lh*(i+.5)));g.restore();g.textBaseline='alphabetic'};
  /* chữ lớn bật ra: o.y, o.mau, o.vien, o.giay (0 là giữ mãi) */
  s.chu=(t,o={})=>{const z={t,y:120,x:180,co:44,mau:'#ffd84f',vien:'#8f1410',giay:1.5,q:0,t0:performance.now(),...o};s.chu_.push(z);return z};s.xoaChu=()=>s.chu_=[];
  const veChu=now=>{for(const z of s.chu_){const a=(now-z.t0)/1e3,e=nay(a/.28);if(a<0)continue;if(z.giay&&a>z.giay+.3){z.het=1;continue}let co=z.co;g.font=`800 ${co}px BV,system-ui,sans-serif`;let ds=ngat(z.t,z.rong||330);while(co>18&&(ds.length>(z.dong||2)||Math.max(...ds.map(x=>g.measureText(x).width))>(z.rong||330))){co-=2;g.font=`800 ${co}px BV,system-ui,sans-serif`;ds=ngat(z.t,z.rong||330)}g.save();g.translate(z.x,z.y);g.rotate(z.q+(z.lac?Math.sin(a*30)*.03*Math.max(0,1-a):0));g.scale(Math.max(.01,e),Math.max(.01,e));g.globalAlpha=z.giay?co01((z.giay+.3-a)/.3):1;g.textAlign='center';g.lineJoin='round';g.lineWidth=co*.2;g.strokeStyle=z.vien;ds.forEach((d,i)=>{const y=(i-(ds.length-1)/2)*co*1.12+co*.34;g.strokeText(d,0,y);g.fillStyle=z.mau;g.fillText(d,0,y)});g.restore()}s.chu_=s.chu_.filter(z=>!z.het)};
  /* ---- vòng vẽ ---- */
  const ve=()=>{const now=performance.now(),b=Math.min(4,(now-tr)/16.7);if(now-tr<400)s.tb=(s.tb||16)*.96+(now-tr)*.04;tr=now;s.t=now/1e3;const t=s.t;
   if(s.noiAi){let m=0;if(s.amA&&!s.amA.paused&&s.amB){m=s.amB[Math.floor(s.amA.currentTime*25)]||0;m=m*1.25}else if(now<s.amT)m=Math.abs(Math.sin(t*11)*Math.sin(t*4.3+1))*.95;s.noiAi.mieng=m}
   g.setTransform(tl,0,0,tl,0,0);g.globalAlpha=1;if(s.trong)g.clearRect(0,0,W,H);else{g.fillStyle='#1b1a45';g.fillRect(0,0,W,H)}const c=s.cam;c.k=Math.max(1,c.k);c.x=Math.max(180/c.k,Math.min(360-180/c.k,c.x));c.y=Math.max(230/c.k,Math.min(460-230/c.k,c.y));const them=s.rung?1.035:1,rx=s.rung?rd(-1,1)*s.rung:0,ry=s.rung?rd(-1,1)*s.rung:0;s.rung=s.rung>.3?s.rung*Math.pow(.88,b):0;g.save();g.translate(180+rx,230+ry);g.scale(c.k*them,c.k*them);g.translate(-c.x,-c.y);
   if(s.nen_){const i=A('nen/'+s.nen_).a;if(i){const k=Math.max(W/i.naturalWidth,H/i.naturalHeight),w=i.naturalWidth*k,h=i.naturalHeight*k;g.drawImage(i,(W-w)/2+(s.nenX||0),(H-h)/2+(s.nenY||0),w,h)}}
   if(s.nen_&&s.phong)s.phong(g,t,b);for(const f of s.phu)f(g,t,b);
   for(const x of s.ds)if(x.buoc)x.buoc(now,b);for(const x of s.ds)if(x.cap)x.cap(x,t,b);
   for(const x of [...s.ds].sort((a,z)=>a.Z-z.Z)){if(x.an||x.mo<=0)continue;g.save();g.globalAlpha=x.mo;g.translate(x.x,x.y);if(x.q)g.rotate(x.q);g.scale(x.k*x.lat,x.k*(x.ky||1));x.ve(g,t);g.restore()}
   for(const z of s.hat)veHat(z,b);s.hat=s.hat.filter(z=>z.tre>0||z.d<z.doi);g.globalAlpha=1;
   for(const f of s.truoc)f(g,t,b);g.restore();
   if(s.toi>0){g.fillStyle=`rgba(10,6,20,${s.toi})`;g.fillRect(0,0,W,H)}if(s.loe>0){g.fillStyle=`rgba(255,246,220,${Math.min(1,s.loe)})`;g.fillRect(0,0,W,H);s.loe=Math.max(0,s.loe-.02*b)}
   veBong(now);veChu(now);for(const f of s.tren||[])f(g,t,b)};
  const lap=()=>{if(s.dung_)return;if(!v.isConnected){if(s.daGan){s.dung_=true;return}}else s.daGan=true;if(!document.hidden)try{ve()}catch(e){if(!s.loiVe){s.loiVe=1;console.error(e)}}raf=requestAnimationFrame(lap)};raf=requestAnimationFrame(lap);setTimeout(()=>{if(!v.isConnected&&!s.daGan)s.dung_=true},4000);
  s.ve=ve;s.dung=()=>{s.dung_=true;cancelAnimationFrame(raf)};
  /* chạy hình: thời gian tính bằng mili giây */
  const NGUNG={ngung:1};s.song=()=>!s.dung_&&v.isConnected;s.xet=()=>{if(!s.song())throw NGUNG};
  /* việc chạy ngầm: tự thôi khi rời trang */
  s.ngam=f=>{Promise.resolve().then(f).catch(e=>{if(!e||!e.ngung)console.error(e)})};
  s.chay=(ms,f)=>new Promise((ok,no)=>{const t0=performance.now(),k=()=>{if(!s.song())return no(NGUNG);if(s.nhanh){f(1);return ok()}const t=co01((performance.now()-t0)/ms);f(t);t<1?requestAnimationFrame(k):ok()};k()});
  s.cho=ms=>new Promise((ok,no)=>setTimeout(()=>s.song()?ok():no(NGUNG),s.nhanh?0:ms));
  /* người đi bộ: chân bước đúng quãng đường */
  s.di=async(n,x,y,o={})=>{const x0=n.x,y0=n.y,k0=n.k,k1=o.k||n.k,d=Math.hypot(x-x0,(y-y0)*1.5),nhanh=o.nhanh||1,ms=Math.max(350,d/(92*(k0+k1)/2)*1e3/nhanh);if(o.dt!=='disau'&&Math.abs(x-x0)>3&&!o.giuLat)n.lat=x>=x0?1:-1;if(n instanceof De)n.dat('di').fps=12*nhanh;else n.choi(o.dt||'di',{lap:true,fps:12*nhanh});if(!o.im)TDONG.keu('buoc',{dai:Math.min(6,ms/1e3),to:.6});await s.chay(ms,t=>{n.x=x0+(x-x0)*t;n.y=y0+(y-y0)*t;n.k=k0+(k1-k0)*t});if(n instanceof De)n.dat('dung');else n.dat(o.sau||(o.dt==='bung'?'bung':o.dt==='disau'?'disau':'noi'),o.dt==='bung'?3:o.dt==='disau'?3:0)};
  s.nhun=async(x,cao=22,lan=1,ms=360)=>{for(let i=0;i<lan;i++)await s.chay(ms,t=>x.nhay=-Math.sin(t*3.1416)*cao);x.nhay=0};
  s.may=(k,ms,x=180,y=230)=>{if(s.trong)return Promise.resolve();const c0={...s.cam};return s.chay(ms,t=>{const e=em(t);s.cam.k=c0.k+(k-c0.k)*e;s.cam.x=c0.x+(x-c0.x)*e;s.cam.y=c0.y+(y-c0.y)*e})};
  /* tải đủ khung trước khi diễn */
  /* mở màn khi đã có nền và mấy động tác đầu; phần còn lại vẫn tải tiếp trong lúc diễn */
  s.san=(ds,toi_da=9000,can=0)=>{const het=ds.map(t=>coTam(t)?TAM(t).p:0),khac=[...kho].filter(([k,x])=>!x.xong&&!k.startsWith('T/')).map(x=>x[1].p),hen=ms=>new Promise(ok=>setTimeout(ok,ms));if(!can)return Promise.race([Promise.all([...het,...khac]),hen(toi_da)]);return Promise.race([Promise.all(het.slice(0,can).concat(khac)).then(()=>Promise.race([Promise.all(het),hen(700)])),hen(toi_da)])};
  s.anh=()=>{try{const nb=s.bong;ve();return v.toDataURL('image/jpeg',.9)}catch(e){return ''}};
  return s}
 /* cho nhân vật ai mấp máy miệng theo tệp giọng u đang phát ở thẻ âm thanh am */
 const mieng=(s,ai,u,am,dai)=>{s.noiAi=ai;s.amB=null;s.amA=null;if(!ai)return;ai.dangNoi=1;s.amT=performance.now()+(dai||3000);if(u&&!/^may:/.test(u))doTo(u).then(b=>{if(b&&s.noiAi===ai){s.amB=b;s.amA=am}})},imMieng=s=>{if(s.noiAi){s.noiAi.dangNoi=0;s.noiAi.mieng=0}s.noiAi=null;s.amB=null};
 return {veHinh,khoaH,nap,donT,mieng,imMieng,mo,anh,A,TAM,coTam,doTo,em,ra:ra_,nay,rd,De,Nguoi,Hinh,Con,Den,song}})();
