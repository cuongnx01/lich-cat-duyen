'use strict';
/* Xin quẻ hộ: chọn, xem lời, rồi app diễn hộ. Cảnh ở VVE, lời ở ND_VUI, dùng chung khung của lam.js */
/* ---- Tiếng động tạo ngay trên máy ---- */
const AMV=(()=>{let on=null;const ac=()=>TIENG.mo(),ra=(g,t,to,dai,len=.005)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(to*.55,t+len);g.gain.exponentialRampToValueAtTime(.0001,t+dai);g.connect(TIENG.ra())};
 const nhieu=(dai,to,loai,f0,f1,tre=0)=>{const a=ac(),t=a.currentTime+tre;if(!on||on.sampleRate!==a.sampleRate){on=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=on.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain();s.buffer=on;s.loop=true;q.type=loai;q.frequency.setValueAtTime(f0,t);q.frequency.exponentialRampToValueAtTime(f1,t+dai);s.connect(q).connect(g);ra(g,t,to,dai);s.start(t);s.stop(t+dai+.05)};
 const keu=(f0,f1,dai,to,loai='sine',tre=0)=>{const a=ac(),t=a.currentTime+tre,o=a.createOscillator(),g=a.createGain();o.type=loai;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dai);o.connect(g);ra(g,t,to,dai);o.start(t);o.stop(t+dai+.05)};
 const D_={phao:()=>{for(let i=0;i<3;i++){keu(300,1300,.5,.05,'sine',i*.7);nhieu(1.1,.30,'lowpass',2600,160,.5+i*.7);nhieu(.7,.06,'highpass',4200,7000,.75+i*.7)}},bich:()=>{keu(150,48,.22,.55);nhieu(.12,.25,'lowpass',900,200)},choang:()=>{nhieu(.45,.28,'highpass',2600,6500);[2100,2900,3700,4800].forEach((f,i)=>keu(f,f*.97,.5,.07,'triangle',i*.03));nhieu(.2,.16,'highpass',4000,8000,.22)},ting:()=>[[880,0],[1174,.09],[1568,.18]].forEach(([f,t])=>keu(f,f*.999,.7,.13,'sine',t)),coc:()=>[0,.24,.48].forEach(t=>{keu(320,150,.09,.45,'sine',t);nhieu(.05,.18,'bandpass',900,500,t)}),bay:()=>nhieu(1.6,.16,'bandpass',400,1900),quet:()=>[0,.42].forEach(t=>nhieu(.34,.14,'bandpass',1700,3300,t)),xu:()=>[0,.08,.15,.24].forEach((t,i)=>keu(1500+i*210,1480+i*210,.28,.08,'triangle',t)),khoc:()=>keu(520,300,.7,.07,'sine'),vang:()=>[0,.5,1].forEach((t,i)=>keu(420,300,.5,.08/(i+1),'triangle',t)),dau:()=>{keu(120,60,.16,.6);nhieu(.07,.22,'lowpass',700,200)},tim:()=>[0,.28].forEach(t=>keu(80,50,.16,.42,'sine',t)),but:()=>nhieu(.5,.05,'bandpass',2600,1800),cong:()=>[[196,3,.3],[293,2.4,.14],[523,1.6,.06]].forEach(([f,d,g])=>keu(f,f*.995,d,g)),set:()=>{nhieu(.12,.4,'highpass',1800,5000);nhieu(1.5,.4,'lowpass',900,60,.06)}};
 return k=>{try{if(D_[k])D_[k]()}catch(e){/* máy không có tiếng */}}})();

/* ---- Cảnh ---- */
const coCHU=t=>[0,0,108,92,72,60][t.length]||52;
const VVE=(()=>{const im=A3.im,nen=k=>A3.nen(k),bong=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.2}" fill="#1a0a05" opacity=".26"/>`,v=(k,x,y,s,c='',o='')=>`<g transform="translate(${x} ${y})"><g class="${c}" ${o}>${im(k.includes('/')?k:'vat/'+k,-s/2,-s,s)}</g></g>`;
 const khung=(t,s)=>`<svg class="vui_" viewBox="0 0 360 460" role="img" aria-label="${t}">${s}</svg>`,ng=(x,y,k,d='dung')=>NGUOIVE.mot(NGUOIVE.toi(),x,y,k,d);
 const chu=(t,x,y,co,mau='#4a1f18',o='')=>`<text x="${x}" y="${y}" text-anchor="middle" style="font:800 ${co}px BV,system-ui,sans-serif" fill="${mau}" ${o}>${String(t).replace(/[&<>"]/g,'')}</text>`;
 const lapL=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
 const hoaroi=(n=16,m=['#ff9fb6','#ffd0da','#ffc74d'])=>lapL(n,i=>`<g class="roi" style="--tre:-${(i*1.37%7).toFixed(2)}s;--ngang:${(i*47)%60-30}px"><ellipse cx="${(i*83)%352+4}" cy="-12" rx="4.500" ry="2.800" fill="${m[i%m.length]}"/></g>`);
 const vang_=(x,y,n=12)=>`<g class="no" transform="translate(${x} ${y})">${lapL(n,i=>{const a=i*2*Math.PI/n,r=80+(i%3)*26;return `<g class="tung" style="--x:${(r*Math.cos(a)).toFixed(0)}px;--y:${(r*Math.sin(a)*.9).toFixed(0)}px">${i%2?'<circle r="6" fill="#f6b92e"/><circle r="3.400" fill="#ffe08a"/>':'<path d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2z" fill="#fff0b0"/>'}</g>`})}</g>`;
 const tim_=(x,y,n=8)=>lapL(n,i=>`<g class="bayl" style="--tre:-${(i*.53).toFixed(2)}s;--ngang:${(i%2?-1:1)*(8+i*4)}px" transform="translate(0 0)"><path transform="translate(${x+(i*41)%120-60} ${y}) scale(${.7+(i%3)*.25})" d="M0 6C-14-4-9-14-3-13-1-13 0-11 0-9 0-11 1-13 3-13 9-14 14-4 0 6z" fill="${i%2?'#ff6f91':'#ff9db2'}"/></g>`);
 const bongbong=(t,x,y,w,c='')=>{const d=String(t).split(' '),h=[''];for(const z of d)if((h[h.length-1]+' '+z).length*8.6>w-18&&h[h.length-1])h.push(z);else h[h.length-1]+=(h[h.length-1]?' ':'')+z;const cao=h.length*20+16;return `<g class="${c}"><path d="M${x-w/2+12} ${y-cao}H${x+w/2-12}Q${x+w/2} ${y-cao} ${x+w/2} ${y-cao+12}V${y-12}Q${x+w/2} ${y} ${x+w/2-12} ${y}H${x+12}L${x+2} ${y+13} ${x-8} ${y}H${x-w/2+12}Q${x-w/2} ${y} ${x-w/2} ${y-12}V${y-cao+12}Q${x-w/2} ${y-cao} ${x-w/2+12} ${y-cao}z" fill="#fffaf0" stroke="#e2b45a" stroke-width="2"/>${h.map((s,i)=>chu(s,x,y-cao+22+i*20,16)).join('')}</g>`};
 const mua=lapL(34,i=>`<path class="mua" style="--tre:-${(i*.093%.9).toFixed(2)}s" d="M${(i*53)%370} -20l-4 22" stroke="#cfe6ff" stroke-width="1.600" opacity=".65"/>`);
 const phaohoa=(x,y,r,m,tre)=>`<g transform="translate(${x} ${y})"><g class="phaoh" style="--tre:${tre}s">${lapL(18,i=>{const a=i*Math.PI/9,c=Math.cos(a),s=Math.sin(a),q=i%2?1:.66;return `<path d="M${(c*r*.25*q).toFixed(1)} ${(s*r*.25*q).toFixed(1)}L${(c*r*q).toFixed(1)} ${(s*r*q).toFixed(1)}" stroke="${m[i%m.length]}" stroke-width="2.600" stroke-linecap="round"/><circle cx="${(c*r*1.08*q).toFixed(1)}" cy="${(s*r*1.08*q).toFixed(1)}" r="2.600" fill="#fff6d0"/>`})}</g></g>`;
 const manh=lapL(12,i=>{const a=-Math.PI*(.08+.84*i/11),r=90+(i%4)*24;return `<g class="tung" style="--x:${(r*Math.cos(a)).toFixed(0)}px;--y:${(r*Math.sin(a)).toFixed(0)}px"><path d="M-6 4 0-8 7 5z" fill="${i%3?'#f4f7fa':'#2d59a8'}" stroke="#b9c4d0" stroke-width=".8"/></g>`});
 const C={
 xinque:h=>canhQueKet(h)};
 return {ve:(k,h)=>C[k](h),C,bongbong,vang_,hoaroi}})();

/* ---- Trạng thái và lời ---- */
const GIONGV=[['Thiền Tâm Đức','Giọng nam'],['Mai Anh','Giọng nữ']];
const laVui=k=>ND_VUI.moi.includes(k);
const H0V=k=>()=>{const N=ND_VUI[k],p=hs();return {kieu:N.kieu?N.kieu[0][0]:'',ai:N.ai?N.ai[0][0]:'',nguoi:'',them:'',lan:0,giong:k==='doiho'||k==='doho'?'Mai Anh':'Thiền Tâm Đức',chu:'phuc',viec:['khuya','che'],hoi:'cuoi',tien:'',ly:'viecnha',ngay:'',vi:'tien',y:'',nam:'',mai:mienNay()==='n',loc:-1,so:0}};
const NUTV={xinque:'Đi xin quẻ'};
for(const k of ND_VUI.moi){LA_[k]={ten:ND_VUI[k].ten,vai:ND_VUI[k].vai,buoc:['Chọn','Lời sẽ nói',ND_VUI[k].ten]};H0[k]=H0V(k);BL[k]=[()=>chonVui(),()=>xemVui(),()=>chayVui(lamV,H())]}
const xoayV=(ds,h)=>ds[((h.lan%ds.length)+ds.length)%ds.length];
const tenKy=h=>'tenGui' in h?h.tenGui:tenMinh();
/* lời của một buổi: [{t, r: câu riêng, am: tiếng động, g: giọng khác}] */
function loiVui(k,h){const c=ND_VUI[k].c,R=t=>({t,r:1}),F=a=>a.map(t=>({t})),ng_=gonChu(h.nguoi),ky=tenKy(h),them=gonChu(h.them)?[R(/[.!?…]$/.test(gonChu(h.them))?gonChu(h.them):gonChu(h.them)+'.')]:[],x=c[h.kieu]?xoayV(c[h.kieu],h):null,cuoi=a=>[...F(a.slice(0,-1)),...them,...F(a.slice(-1))];
 if(h.tu&&gonChu(h.loi))return cauV(h.loi);
 if(k==='xinque')return [...F(xoayV(c.mo,h)),...(ky?[R(`Con tên là ${ky}.`)]:[]),...F(c.giua),gonChu(h.hoix)?R(`Điều con muốn hỏi là: ${gonChu(h.hoix)}${/[.!?…]$/.test(gonChu(h.hoix))?'':'.'}`):{t:c.hoi[h.hoiq]||c.hoi.an},...F(xoayV(c.ket,h))];
 return F(x||[])}
/* tiếng động đi kèm từng câu */
const AMK={};

/* ---- Bước chọn ---- */
function chonVui(){const h=H(),k=lamV,N=ND_VUI[k],o=[],lon=lonDuoc();
 const veX=()=>HV.dom(VVE.ve(k,h).replace('viewBox="0 0 360 460"',`viewBox="0 ${{trahoi:86,doino:78,doiho:110,thido:110}[k]||150} 360 270"`)),gx=tao('div',{class:'lecanh thap lam vui xemtr','data-pha':''},veX());
 if(N.lon&&!lon)return [khoiL('Phần này dành cho người từ 18 tuổi',tao('p',{style:'margin:0'},'Bạn thử Dỗ hộ, Xả giận hộ hoặc Cầu thi đỗ hộ nhé.'))];
 o.push(gx);
 if(k==='doino'){const t=so('Khoản nợ, bỏ trống cũng được',h.tien,40);t.inputMode='text';t.oninput=()=>{h.tien=t.value;gx.replaceChildren(veX())};o.push(khoiL('Khoản nợ',tao('label',{class:'o1',style:'margin:0'},tao('span',{},'Bỏ trống cũng được'),t),tao('p',{class:'nhat',style:'margin:10px 0 0'},'Chỉ để nhắc nhau cho vui. Đừng gửi vào nhóm đông người kẻo bạn ngại.')))}
 if(k==='xinnghi'){o.push(khoiL('Lý do nghỉ',oChon(N.ly,h.ly,v=>h.ly=v,'Lý do'),tao('div',{style:'margin-top:14px'},oTen('Nghỉ khi nào',h.ngay,'Thứ sáu, ngày 15/1',v=>h.ngay=v))))}
 if(k==='khocho')o.push(khoiL('Khóc vì chuyện gì',oChon(N.vi.filter(z=>lon||z[0]!=='tinh'),h.vi,v=>h.vi=v,'Chuyện gì')));
 if(k==='xagian')o.push(khoiL('Bực chuyện gì',(()=>{const e=tao('textarea',{class:'vietkhan',rows:2,maxlength:200,'aria-label':'Bực chuyện gì',placeholder:'Bỏ trống cũng được. Ví dụ: Xe hỏng giữa đường, trời lại mưa'});e.value=h.them;e.oninput=()=>h.them=e.value;return e})()));
 if(N.kieu)o.push(khoiL('Kiểu',oChon(N.kieu,h.kieu,v=>h.kieu=v,'Kiểu')));
 o.push(tiepL('Tiếp: xem lời',()=>{if(lo(h.them)||lo(h.ngay))return;toiLam(1)}));return o}
/* ---- Trình diễn ---- */
const TAPV={xagian:'Chạm vào hình để xả thêm'};
function chayVui(k,h,o={}){const x4=typeof DKV==='object'&&DKV.co(k,h)?DKV.lay(k,h,o):null;if(x4)return x4;const canh=tao('div',{class:'lecanh lam vui v-'+k,'data-pha':'','data-kieu':h.kieu}),loi=tao('p',{class:'loile','aria-live':'polite'},o.moi||('Mọi thứ đã sẵn sàng.')),duoi=tao('div',{}),P=phien_,ten=ND_VUI[k].ten,con=()=>P===phien_&&canh.isConnected;
 canh.append(HV.dom(VVE.ve(k,h)));let bo=false,tam=null,chay=false;
 const ds=loiVui(k,h),nghi=ms=>new Promise(r=>{tam=r;henLam=setTimeout(r,ms)}),lay=[],xin=i=>i<ds.length?lay[i]||(lay[i]=NGHE.clip(ds[i].t,!!ds[i].r,ds[i].g||h.giong)):null;
 const nhip=()=>{canh.classList.remove('nhip');canh.getBoundingClientRect();canh.classList.add('nhip')};
 const amX=()=>AMV(k==='xagian'?{goi:'bich',bat:'choang',het:'vang'}[h.kieu]:'');
 canh.onclick=()=>{if(!chay||k!=='xagian')return;h.so++;nhip();amX();if(navigator.vibrate)try{navigator.vibrate(18)}catch(e){}};if(k==='xagian')canh.style.cursor='pointer';
 async function dien_(e){const b0=e&&e.currentTarget;if(b0)b0.disabled=true;NGHE.mo();MO.moKhoa();dauTrang();await NGHE.chuanBi(ds.map(z=>({t:z.t,gi:z.g})),h.giong,n=>{if(b0)b0.textContent=`Đang lấy giọng đọc ${n}%`});if(!con())return;chay=true;h.pha='doc';QUAY.bat({ten,canh,lay:()=>loi.textContent});duoi.replaceChildren(TAPV[k]?tao('p',{class:'nhat',style:'text-align:center;margin:0'},TAPV[k]):'',tao('button',{class:'nut phu',style:'margin-top:12px',onclick:()=>{bo=true;MO.dung();if(tam)tam()}},'Bỏ qua'));
  {const M={khocho:['nem',[['mua',.6]]],totinh:['nem',[['dem',.4]]],thido:['nthien',[['chim',.4]]],xinnghi:['nvui',[]]}[k]||['nvui',k==='xagian'&&h.kieu==='het'?[['gio',.7]]:[]];TDONG.nhac(M[0],.36);TDONG.nen(M[1]);if(['doino','doiho','doho','totinh','khocho'].includes(k))TDONG.keu('de',{to:.7,nhanh:k==='khocho'?.8:1})}xin(0);canh.dataset.pha='mo';await nghi(['doino','doiho','doho','totinh','khocho'].includes(k)?1100:350);const am=AMK[k];
  for(let i=0;i<ds.length&&!bo;i++){xin(i);xin(i+1);const x=ds[i],cuoi=i===ds.length-1;const u=await xin(i);if(!con())return;if(bo)break;canh.dataset.pha=cuoi?'ket':i?'lam':'mo';canh.dataset.b=i;loi.textContent=x.t;
   if(k==='xagian'){h.so++;setTimeout(()=>con()&&nhip(),u?500:150);setTimeout(()=>con()&&amX(),u?500:150)}else{nhip();AMV(am[Math.min(i,am.length-1)])}
   let d=0;if(u)try{d=await MO.phat(u)}catch(e){}if(!con())return MO.dung();await nghi(d?d*1e3+180:x.dem?5200:Math.max(2000,x.t.length*80));if(!con())return}
  clearTimeout(henLam);MO.dung();TDONG.nhac('');TDONG.nen([]);if(k==='totinh'||k==='thido'||k==='xinnghi')TDONG.keu('reo',{to:.35,dai:3.5});chay=false;canh.dataset.pha='ket';h.pha='xong';ketVui(k,h,{canh,loi,duoi},o)}
 duoi.append(tao('button',{class:'nut',onclick:dien_},o.nut||NUTV[k]));return [canh,loi,duoi]}

/* ---- Kết quả ---- */
const tuaVui=(k,h)=>h.q?`Quẻ ${QUE64[h.q-1].ten}`:'Xin quẻ đầu năm';
const RU={xinque:'Tôi vừa xin được một quẻ đầu năm, mở ra xem.'};
/* ảnh lưu lại: cảnh ở trên, lời ở dưới */
const catV={xinque:'0 14 360 428'};
const canhKet=(k,h)=>{let s=VVE.ve(k,h).replace(/<text class="demso"[\s\S]*?<\/text>/,'').replace(/<g class="(no|songam|bui)"[^>]*transform="[^"]*">/g,m=>m.replace('>',' opacity="0">'));s=s.replace(/<g class="an1">/,'<g opacity="0">').replace(/<g class="roi" style="[^"]*"><ellipse cx="(\d+)" cy="-12"/g,(m,x)=>`<g><ellipse cx="${x}" cy="${(x*7)%400}"`).replace(/<path class="mua"[^>]*\/>/g,'').replace(/<text class="chuno"/,'<text class="chuno" opacity="1"').replace(/<g class="(rac [^"]*|bui|butviet)"[^>]*>/g,'<g opacity="0">').replace(/<text x="0" y="-146"[\s\S]*?<\/text>/,'').replace(/<text class="chukb"[\s\S]*?<\/text>/g,'');return s};
const veVui=(o,vuong)=>giayAnh(vuong,async({g,W,H:h,khoi,svg,v})=>{if(o.anh4){const r=v?600:900,cao=v?500:960,x0=(W-r)/2,yy=v?64:90,A=o.anh4,k_=A.width/360,ch_=360*cao/r;g.drawImage(A,0,Math.max(0,(452-ch_))*k_,A.width,ch_*k_,x0,yy,r,cao);g.strokeStyle='#f3b53f';g.lineWidth=6;g.strokeRect(x0,yy,r,cao);let y=yy+cao+(v?16:36);y=khoi(o.tua,90,y,W-180,v?56:110,v?44:66,800,'#b3261e','center')+(v?10:26);khoi(o.loi,90,y,W-180,h-y-(v?110:190),o.loi.length<130?(v?38:58):v?28:44,600,'#4a1f18','center');return}const c=catV[o.k]||'0 110 360 330',[,y0,,ch]=c.split(' ').map(Number),r=v?560:900,cao=r*ch/360,s=canhKet(o.k,o.h).replace('viewBox="0 0 360 460"',`viewBox="0 ${y0} 360 ${ch}"`),x0=(W-r)/2,yy=v?70:100;await svg(s,x0,yy,r,cao);
 g.strokeStyle='#f3b53f';g.lineWidth=6;g.strokeRect(x0,yy,r,cao);let y=yy+cao+(v?18:40);y=khoi(o.tua,90,y,W-180,v?56:110,v?44:66,800,'#b3261e','center')+(v?10:26);khoi(o.loi,90,y,W-180,h-y-(v?110:190),o.loi.length<130?(v?40:62):v?30:46,600,'#4a1f18','center')});
const linkVui=(k,h)=>taoLink('v',{v:k,h:Object.fromEntries(['kieu','ai','nguoi','them','lan','giong','chu','hoi','tien','ly','ngay','vi','y','loc','so','tu','loi','hoir','nh','noi','uoc','cach','dap','hoiq','chua','q','chuR'].filter(x=>h[x]!==''&&h[x]!==undefined&&h[x]!==false&&!(x==='loi'&&!h.tu&&h.cach!=='tu')&&!(x==='dap'&&h.cach!=='ai')).map(x=>[x,h[x]])),t:tenKy(h)});
function ketVui(k,h,o,ch){const tua=tuaVui(k,h),ds=loiVui(k,h),chinh=k==='xinque'?queN(h.q).y:ds.map(x=>x.t).join(' '),ky=tenKy(h),t2=(ky&&!ch.xem?`Từ ${ky}`:ND_VUI[k].ten);
 o.loi.textContent=k==='xagian'?`${h.so?`Đã xả ${h.so} cái`:'Đã xả giận xong'}. Nhẹ người chưa?`:tua+(/[?!.]$/.test(tua)?'':'.');const video=QUAY.dung([tua,t2]);
 if(ch.xem){QUAY.huy();o.duoi.replaceChildren(tao('button',{class:'nut phu',onclick:()=>veXem()},'Xem lại'));return}
 o.duoi.replaceChildren(...[cumChia({anh:()=>moAnh({ve:veVui,k,h:{...h},tua,loi:o.anh4&&o.anh4.loi||chinh,anh4:o.anh4},tepTen(ND_VUI[k].ten)+'-'+Date.now().toString(36).slice(-4),tua),video,ten:tepTen(ND_VUI[k].ten)+'-'+Date.now().toString(36).slice(-4),loi:RU[k]+' #LichDinhMui2027',link:()=>linkVui(k,h)}),
  k==='xinnghi'?tao('button',{class:'nut phu',style:'margin-top:9px',onclick:async()=>{try{await navigator.clipboard.writeText(ds.map(x=>x.t).join('\n'));bao('Đã chép lời đơn ✓')}catch(e){bao('Máy không cho chép. Bấm Gửi link nhé.')}}},'Chép lời đơn'):null,
  k==='xinque'&&h.qid?tao('button',{class:'nut',style:'margin-top:9px',onclick:()=>vaoQue(h.qid)},'Luận quẻ này'):null,
  tao('button',{class:'nut phu',style:'margin-top:9px',onclick:()=>{thoiLam();const c={...h,b:0,pha:'',loc:-1,so:0,q:0,mamo:0,lan:h.lan+1};HM[k]=c;veLam();dauTrang()}},'Làm lần nữa'),k==='khocho'?tao('p',{class:'nhat',style:'text-align:center;margin:14px 0 0'},'Nếu buồn lâu ngày không đỡ, bạn nói với một người mình tin nhé.'):ghiChu('Làm cho vui, để tham khảo và giải trí.')].filter(Boolean))}
/* ---- Mở từ link: chỉ nhận những giá trị có sẵn trong app ---- */
function vuiTuLink(d){const k=d.v;if(!laVui(k)||!d.h||typeof d.h!=='object')return null;const N=ND_VUI[k],x=d.h,m=H0V(k)(),t=(z,n)=>chuX(z,n),trong=(ds,z,c)=>ds&&ds.some(q=>q[0]===z)?z:c;return {k,h:{...m,kieu:trong(N.kieu,x.kieu,m.kieu),ai:trong(N.ai,x.ai,m.ai),nguoi:t(x.nguoi,60),them:t(x.them,200),lan:Math.abs(Math.floor(+x.lan)||0)%99,chu:'phuc',giong:trong(GIONGV,x.giong,'Thiền Tâm Đức'),...(laXuan(k)?{giong:'',tu:!!x.tu,loi:doanX(x.loi,900).join('\n'),cu_:t(x.cu_,140),uoc:t(x.uoc,60),cach:['ai','tu','mau'].includes(x.cach)?x.cach:'mau',dap:doanX(x.dap,500).join('\n'),dapK:'',hoiq:trong(ND_VUI.xinque.hoi,x.hoiq,'an'),hoix:'',chua:ND_CHUA.some(c=>c.id===x.chua)?x.chua:'',q:Number.isInteger(x.q)&&x.q>0&&x.q<65?x.q:0,chuR:(n=>new RegExp(`^[\\p{L} ]{1,${n}}$`,'u').test(t(x.chuR,n))?t(x.chuR,n):'')(14)}:{tu:!!x.tu,loi:doanX(x.loi,900).join('\n')}),y:x.y>=1900&&x.y<=2100?Math.floor(x.y):'',nam:'',loc:0,so:0,tenGui:t(d.t,60)}}}
function xemVuiLink(d){const r=vuiTuLink(d);if(!r)return [tao('div',{class:'khoi'},tao('p',{},'Link này đã cũ, app không đọc được nữa.'))];const {k,h}=r;return [tao('h1',{style:'text-align:center;margin:10px 0 0'},h.tenGui?`${h.tenGui} gửi bạn`:ND_VUI[k].ten),...(laXuan(k)?chayX:chayVui)(k,h,{xem:1,moi:RU[k],nut:'Bấm để xem'}),tao('button',{class:'nut phu',style:'margin-top:14px',onclick:()=>{document.body.classList.remove('xemweb');vaoLam(k)}},'Tôi cũng làm một cái'),moiTai('Còn nhiều việc làm hộ nữa trong app')].filter(Boolean)}
