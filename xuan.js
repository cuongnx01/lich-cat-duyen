'use strict';
/* Trả lời họ hàng, xin quẻ.
   Bước 1 chọn, bước 2 lời rồi tên rồi giọng, bước 3 diễn. Lời ở ND_VUI, cảnh và kịch bản ở đây */
const laXuan=k=>XUAN.includes(k);
/* kiểu trong app → phong thái gửi cho máy viết */
const KIEUAI={trang:'trang',que:'that',vui:'hai',hai:'hai',tho:'tho',that:'that',nhac:'trang',bung:'hai',lang:'that',ngoan:'ngoan',trietly:'trietly',chanh:'chanh',nghiem:'trang',ngot:'ngot',meo:'chanh',goi:'hai',bat:'hai',het:'hai',nhe:'ngot',vua:'hai',sau:'chanh',diu:'ngot',thang:'that',nho:'that',to:'hai',nin:'that'};
const cauV=t=>String(t||'').split(/\n+/).flatMap(p=>tachCau(p)).filter(x=>/[\p{L}\d]/u.test(x)).map(t=>({t,r:1}));

/* ==== Bước lời dùng chung cho mục đầu xuân và mục vui ==== */
const TIEULOI={trahoi:'Câu trả lời',xinque:'Lời khấn xin quẻ',};
const GOIY={xinque:'Viết lời khấn của bạn.',};
/* ô tên ở bước lời: [nhãn, ví dụ] */
const TENV={trahoi:null,xinque:null,doino:['Tên người nợ','Tuấn'],xagian:null,doiho:['Gửi ai','Hương'],doho:['Gửi ai','Hương'],totinh:['Gửi ai','Hương'],thido:['Cầu cho ai','Bé Na'],xinnghi:null,khocho:null};
const KYV={doho:1,totinh:1,thido:1,xinnghi:1,xinque:1,};
const loiNghe=(k,h)=>loiVui(k,h).filter(z=>!z.an&&!z.g&&!z.dem).map(z=>({t:z.t,r:z.r}));
function buocLoiV(){const h=H(),k=lamV,N=ND_VUI[k],x=laXuan(k),bai=tao('div',{class:'bai'+(D.chuto?' to_':'')}),veB=()=>bai.replaceChildren(...loiNghe(k,h).map(z=>tao('p',{},z.t))),doi=()=>{veB();NGHE.doi()},kt=N.kieu&&(N.kieu.find(z=>z[0]===h.kieu)||N.kieu[0]);veB();
 const o=tao('div',{class:'khoi'},tao('h2',{},TIEULOI[k]||'Lời sẽ nói'),tao('div',{class:'tabs',style:'background:var(--diu);margin:0 0 12px'},[[false,'Lời mẫu'],[true,'Tự viết']].map(([v,t])=>tao('button',{'aria-pressed':String(v===!!h.tu),onclick:()=>{h.tu=v;veG()}},t))));
 if(h.tu){const e=tao('textarea',{class:'vietkhan',rows:6,maxlength:900,'aria-label':'Lời của bạn',placeholder:GOIY[k]||'Viết lời của bạn ở đây.'});e.value=h.loi;e.oninput=()=>{h.loi=e.value;NGHE.doi()};o.append(e);
  if(N.kieu&&k!=='xinchu'&&k!=='khaibut')o.append(tao('p',{style:'margin:12px 0 8px;font-weight:600'},'Kiểu viết lại'),oChon(N.kieu,h.kieu,v=>h.kieu=v,'Kiểu viết lại'));
  o.append(nutAi(h,{muc:k==='tientao'?'Báo cáo gửi ông Táo chầu trời':N.ten.replace(/ hộ$/,''),kieu:KIEUAI[h.kieu]||'that',nut:kt?`Viết lại theo kiểu ${kt[1].toLowerCase()}`:'Viết lại cho hay'}),tao('p',{class:'nhat',style:'margin:10px 0 0'},'Không bấm viết lại thì app đọc đúng lời bạn viết.'))}
 else o.append(bai,tao('div',{class:'hang',style:'margin-top:12px'},soBan(k,h)>1?tao('button',{class:'nut phu',onclick:()=>{h.lan++;veG()}},'Lời khác'):null,tao('button',{class:'nut phu',onclick:()=>{h.loi=loiNghe(k,h).map(z=>z.t).join('\n');h.tu=true;h.gocV='';veG()}},'Sửa lời này')));
 const r=[o],T=TENV[k];if(T||KYV[k]){const c=[];if(T){const z=oTen(T[0]+', bỏ trống cũng được',h.nguoi,T[1],v=>{h.nguoi=v;doi()});c.push(z)}if(KYV[k]){const m=oMinh(),i=m.querySelector('input'),f=i.oninput;m.querySelector('span').textContent='Tên của bạn, bỏ trống cũng được';i.oninput=()=>{f();doi()};c.push(m)}r.push(khoiL('Tên',...c))}
 r.push(NGHE.khung(()=>loiNghe(k,h),h.tu?null:bai,x?{}:{ds:GIONGV,giong:h.giong,dat:g=>h.giong=g}),tiepL(NUTV[k],()=>{if(h.dangV)return bao('Chờ viết lại xong đã nhé.');if(h.tu){if(!/\p{L}/u.test(h.loi))return bao('Viết lời của bạn trước đã, hoặc chọn Lời mẫu.');if(lo(h.loi))return}toiLam(2)}));return r}
/* số bản lời mẫu để đổi */
const soBan=(k,h)=>{const c=ND_VUI[k].c;if(k==='xinque')return 2;if(k==='khaibut')return 3;if(k==='trahoi')return 1;const x=c[h.kieu]||c[h.ai];return Array.isArray(x)&&Array.isArray(x[0])?x.length:1};

/* ==== Sân khấu: kịch bản chạy từng bước, bỏ qua được, rời đi là dừng ==== */
const DUNGLAI={};
function sanKhau(k,h,o,svg,kich,truoc4){const canh=tao('div',{class:'lecanh lam vui x-'+k,'data-pha':''},HV.dom(svg)),loi=tao('p',{class:'loile','aria-live':'polite'},o.moi||'Mọi thứ đã sẵn sàng.'),duoi=tao('div',{}),P=phien_,c={k,h,o,canh,loi,duoi,bo:false};let tam=null,macDinh=null;
 c.con=()=>P===phien_&&canh.isConnected;const xet=()=>{if(!c.con())throw DUNGLAI};c.xet=xet;
 c.nghi=async ms=>{if(c.bo)return;await new Promise(r=>{tam=r;henLam=setTimeout(r,ms)});tam=null;xet()};
 c.truoc=ds=>ds.forEach(z=>NGHE.clip(z.t,!!z.r,z.gi||h.giong||undefined));
 /* nói một câu: hiện chữ, đọc, chờ đọc xong */
 c.noi=async z=>{if(c.bo)return;if(typeof z==='string')z={t:z};const u=await NGHE.clip(z.t,!!z.r,z.gi||h.giong||undefined);xet();if(c.bo)return;loi.textContent=z.t;const D4=c.S&&c.noiBoi;if(D4&&D4 instanceof SK.De){const n=SKL.NETCAU(z.t);D4.lam({gian:'chi',cau:'chi',khinh:'vuot',yeu:'nhun'}[n]||'noi',n)}let d=0;if(u)try{d=await MO.phat(u)}catch(e){/* không có tiếng thì chữ vẫn chạy */}xet();const ms=d?d*1e3+240:Math.max(2000,z.t.length*80);if(D4)SK.mieng(c.S,D4,u,MO.am(),ms);try{await c.nghi(ms)}finally{if(D4){SK.imMieng(c.S);if(D4 instanceof SK.De)D4.lam('vuot')}}};
 c.doi=s=>{canh.replaceChildren(HV.dom(s));if(c.S&&c.S.v.classList.contains('phu')){canh.querySelectorAll('.nguoi4').forEach(e=>e.remove());canh.append(c.S.v)}QUAY.doiCanh(canh)};
 c.tim=s=>canh.querySelector(s);
 /* chạy hình: f nhận 0 tới 1 */
 c.chay=(ms,f)=>new Promise((ok,no)=>{if(c.bo){f(1);return ok()}const t0=performance.now(),b=()=>{if(!c.con())return no(DUNGLAI);const t=c.bo?1:Math.min(1,(performance.now()-t0)/ms);f(t);t<1?requestAnimationFrame(b):ok()};b()});
 const nutBo=()=>tao('button',{class:'nut phu',style:'margin-top:12px',onclick:()=>{c.bo=true;MO.dung();if(tam)tam();if(macDinh)macDinh()}},'Bỏ qua');
 c.nutDuoi=(...x)=>duoi.replaceChildren(...x.filter(Boolean),nutBo());
 /* chờ người dùng chọn một nút */
 c.hoi=ds=>new Promise((ok,no)=>{if(c.bo)return ok(0);const xong=i=>{macDinh=null;c.nutDuoi();c.con()?ok(i):no(DUNGLAI)};macDinh=()=>xong(0);c.nutDuoi(tao('div',{class:'dapan'},ds.map((t,i)=>tao('button',{class:'nut phu',onclick:()=>xong(i)},t))))});
 /* chờ chạm vào cảnh n lần; lâu quá thì tự chạy tiếp */
 c.cham=(n,f,o_={})=>new Promise((ok,no)=>{if(c.bo)return ok(0);let so=0,het=0,cuoi=0;const xong=()=>{if(het)return;het=1;clearTimeout(henLam);canh.onclick=null;canh.style.cursor='';macDinh=null;removeEventListener('devicemotion',lac);c.con()?ok(so):no(DUNGLAI)},mot=()=>{if(het||!c.con())return;const t=performance.now();if(t-cuoi<(o_.nghi||260))return;cuoi=t;so++;f(so);if(navigator.vibrate)try{navigator.vibrate(18)}catch(e){}if(so>=n)setTimeout(xong,o_.sau||350)},lac=e=>{const a=e.accelerationIncludingGravity;if(a&&Math.hypot(a.x||0,a.y||0,a.z||0)>19)mot()};macDinh=xong;canh.onclick=mot;canh.style.cursor='pointer';if(o_.lac)try{addEventListener('devicemotion',lac)}catch(e){}
   const tuChay=()=>{if(het)return;if(!c.con())return xong();mot();henLam=setTimeout(tuChay,o_.nghi?o_.nghi+120:700)};henLam=setTimeout(tuChay,o_.cho||9000)});
 async function bat(e){const b=e&&e.currentTarget;if(b)b.disabled=true;NGHE.mo();MO.moKhoa();let ds=[];try{ds=loiVui(k,h).filter(z=>!z.an&&!z.dem).map(z=>({t:z.t,gi:z.g}))}catch(x){/* mục không có lời trước */}dauTrang();await NGHE.chuanBi(ds,h.giong||undefined,n=>{if(b)b.textContent=`Đang lấy giọng đọc ${n}%`});if(truoc4){if(b)b.textContent='Đang gọi nhân vật…';await truoc4(c)}if(!c.con())return;QUAY.bat({ten:ND_VUI[k].ten,canh,lay:()=>loi.textContent});h.pha='doc';dauTrang();c.nutDuoi();try{await kich(c);xet();clearTimeout(henLam);MO.dung();h.pha='xong';canh.dataset.pha='ket';canh.onclick=null;TDONG.nhac('');TDONG.nen([]);ketVui(k,h,{canh,loi,duoi,anh4:c.anh4},o)}catch(e){if(e&&e.ngung)return;if(e!==DUNGLAI){console.error(e);if(c.con()){MO.dung();h.pha='xong';ketVui(k,h,{canh,loi,duoi},o)}}}}
 duoi.append(tao('button',{class:'nut',onclick:bat},o.nut||NUTV[k]));c.bat=bat;return [canh,loi,duoi]}


/* ==== Kịch bản từng mục ==== */
const bongX=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.2}" fill="#1a0a05" opacity=".24"/>`,khungX=(t,s,them='')=>`<svg class="vui_" viewBox="0 0 360 460" role="img" aria-label="${t}">${s}</svg>`;
const saoL=(n,x0,y0,w,h_)=>[...Array(n)].map((_,i)=>`<path class="lapla" style="--tre:${(i*.17).toFixed(2)}s" transform="translate(${x0+(i*97)%w} ${y0+(i*67)%h_})" d="M0-10 2-2 10 0 2 2 0 10-2 2-10 0-2-2z" fill="#fff4b8"/>`).join('');

/* ---- Trả lời họ hàng ---- */
const HINHHOI={baco:'co',babac:'bacg',chuhai:'chu',ongchu:'bac',thimba:'thim',xomnu:'hxchi',xomnam:'hxanh',ongtruong:'hxong',banme:'mo',banhoc:'svnam'};
const nguoiHoi=h=>ND_VUI.trahoi.nguoi.find(x=>x[0]===h.nh)||ND_VUI.trahoi.nguoi[0],cauHoi_=h=>gonChu(h.hoir)||ND_VUI.trahoi.hoi[h.hoi];
const canhHoi=h=>khungX('Trả lời họ hàng',`${A3.nen('phong_n')}${A3.im('tt/'+(mienNay()==='n'?'mai':'dao'),-34,226,150)}<g transform="translate(246 420)">${bongX(0,-4,74)}<g class="deno_">${A3.im('vat/deno',-104,-208,208)}</g></g>${NGUOIVE.mot(HINHHOI[nguoiHoi(h)[0]]||'co',92,456,1.62,'dung')}<g id="bh">${VVE.bongbong(cauHoi_(h).slice(0,70),120,196,206)}</g><g id="bt" opacity="0"></g>`);
async function kichHoi(c){const h=c.h,N=nguoiHoi(h),ds=loiVui('trahoi',h),b=c.tim('#bh');TDONG.nhac('nvui',.40);c.truoc([{t:N[3],gi:N[2]}]);b.setAttribute('opacity',0);TDONG.keu('buoc',{dai:1,to:.7});await c.nghi(700);
 const bong_=(t,x,y,w)=>{b.setAttribute('opacity',1);b.replaceChildren(HV.dom(`<svg x="0" y="0" width="360" height="460" viewBox="0 0 360 460">${VVE.bongbong(t.length>74?t.slice(0,72)+'…':t,x,y,w)}</svg>`));QUAY.doiCanh(c.canh)};
 bong_(N[3],124,196,206);await c.noi({t:N[3],gi:N[2]});bong_(cauHoi_(h),124,196,206);AMV('coc');await c.noi({t:cauHoi_(h),gi:N[2],r:gonChu(h.hoir)?1:0});
 c.loi.textContent='Dê vuốt râu suy nghĩ…';b.setAttribute('opacity',0);TDONG.keu('de',{to:.8});await c.nghi(1300);c.canh.classList.add('denoi');for(let i=0;i<ds.length;i++){if(ds[i+1])c.truoc([ds[i+1]]);bong_(ds[i].t,218,196,250);AMV(i===ds.length-1?'ting':'');await c.noi(ds[i])}c.canh.classList.remove('denoi');TDONG.keu('reo',{to:.4,dai:3.5})}

/* ==== Bước chọn riêng của từng mục ==== */
const xemTr=(svg,vb)=>tao('div',{class:'lecanh thap lam vui xemtr','data-pha':'ket',style:'--r:'+(360/vb.split(' ')[3]).toFixed(4)},HV.dom(svg.replace('viewBox="0 0 360 460"',`viewBox="${vb}"`)));
const CHONX={
 trahoi:h=>{const N=ND_VUI.trahoi,e=tao('textarea',{class:'vietkhan',rows:2,maxlength:160,'aria-label':'Câu họ hàng hỏi',placeholder:'Hoặc tự viết câu họ hỏi. Ví dụ: Sao 30 tuổi rồi vẫn ở với bố mẹ?'});e.value=h.hoir;e.oninput=()=>{h.hoir=e.value};e.onchange=()=>veG();return [xemTr(canhHoi(h),'0 120 360 320'),khoiL('Ai hỏi',oChon(N.nguoi.map(x=>[x[0],x[1]]),h.nh,v=>h.nh=v,'Ai hỏi')),khoiL('Hỏi câu gì',tao('div',{class:'chip2',role:'radiogroup','aria-label':'Câu hỏi có sẵn'},Object.entries(N.hoi).map(([k,t])=>{const co=!gonChu(h.hoir)&&k===h.hoi;return tao('button',{role:'radio','aria-checked':String(co),'aria-pressed':String(co),onclick:()=>{h.hoi=k;h.hoir='';veG()}},t)})),tao('div',{style:'margin-top:12px'},e)),khoiL('Kiểu trả lời',oChon(N.kieu,h.kieu,v=>h.kieu=v,'Kiểu trả lời'))]}};
const DKX={trahoi:h=>h.hoir&&gonChu(h.hoir).length<4?'Viết rõ câu hỏi thêm một chút.':''};
const chonX=()=>{const h=H(),k=lamV;return [k==='xinque'?tabChua(k):null,...CHONX[k](h),tiepL('Tiếp: '+({trahoi:'câu trả lời',xinque:'lời khấn'}[k]||'lời nói'),()=>{const l=DKX[k]&&DKX[k](h);if(l)return bao(l);if([h.hoir,h.cu_,h.uoc].some(t=>t&&lo(t)))return;toiLam(1)})].flat()};

/* ---- Câu trả lời họ hàng: viết riêng theo người hỏi, có sẵn, hoặc tự viết ---- */
const DAPCHUNG={ngoan:['Dạ, con cảm ơn đã quan tâm ạ. Chuyện này con đang cố gắng, khi nào có tin vui con báo ngay.','Dạ, con vẫn đang nghĩ kỹ ạ. Con chỉ mong cả nhà mình khỏe là vui rồi.'],hai:['Dạ câu này hay quá, để con ghi vào sổ, sang năm con trả lời ạ.','Dạ, chuyện này con cũng đang hỏi con. Hai đứa con chưa thống nhất được ạ.'],trietly:['Dạ, cây nào cũng có mùa của nó ạ. Mùa của con đang ở trên đường tới.','Dạ, trả lời ngay thì dễ, sống cho đúng câu trả lời mới khó ạ.'],chanh:['Dạ, câu này nằm trong gói cao cấp, muốn nghe phải lì xì trước ạ.','Dạ, thông tin này con chỉ tiết lộ cho người gắp đùi gà cho con thôi ạ.']};
function buocDap(){const h=H(),N=ND_VUI.trahoi,rieng=!!gonChu(h.hoir),kh=()=>[h.nh,cauHoi_(h),h.kieu].join('|');if(rieng&&h.cach==='mau')h.cach='';if(!h.cach)h.cach=!rieng&&!(duAi()&&NGHE.coBo())?'mau':'ai';
 const dangO=()=>muc==='lam'&&lamV==='trahoi'&&H()===h&&h.b===1,nhan=(t,san)=>{h.dap=t;h.dapK=kh();h.dapSan=san;h.dangDap='';if(dangO()&&h.cach==='ai')veG()},
 goi=()=>{const k=kh(),so_=h.phieuD=(h.phieuD||0)+1;h.dangDap=k;const san=()=>{const m=N.c[h.hoi];return xoayV(DAPCHUNG[h.kieu],h)},hen=setTimeout(()=>{if(h.phieuD===so_){h.phieuD++;nhan(san(),1)}},12e3);hoiAi({viec:'trahoi',nguoihoi:nguoiHoi(h)[1],kieu:KIEUAI[h.kieu],loi:cauHoi_(h)}).then(r=>r.loi,()=>'').then(t=>{clearTimeout(hen);if(h.phieuD!==so_)return;nhan(t||san(),t?0:1)})};
 if(h.cach==='ai'&&h.dapK!==kh()&&h.dangDap!==kh())goi();const dang=h.cach==='ai'&&h.dapK!==kh();
 const o=tao('div',{class:'khoi'},tao('p',{class:'bao',style:'margin:0 0 12px'},tao('b',{},nguoiHoi(h)[1]+': '),cauHoi_(h)),tao('h2',{},'Câu trả lời'),tao('div',{class:'tabs',style:'background:var(--diu);margin:0 0 12px'},[rieng?null:['mau','Có sẵn'],['ai','Viết riêng'],['tu','Tự viết']].filter(Boolean).map(([k,t])=>tao('button',{'aria-pressed':String(h.cach===k),onclick:()=>{if(k==='ai'&&!duAi())return choPhepAi(()=>{h.cach='ai';h.dapK='';veG()});h.cach=k;veG()}},t))));
 const bai=tao('div',{class:'bai'});
 if(dang)o.append(tao('div',{class:'dangviet',role:'status'},tao('i',{'aria-hidden':'true'}),tao('b',{},'Dê đang nghĩ câu trả lời…')));
 else if(h.cach==='mau'){bai.replaceChildren(...loiNghe('trahoi',h).map(z=>tao('p',{},z.t)));o.append(bai,tao('button',{class:'nut phu',style:'margin-top:12px',onclick:()=>{h.loi=loiNghe('trahoi',h).map(z=>z.t).join('\n');h.cach='tu';veG()}},'Sửa câu này'))}
 else{const ai=h.cach==='ai',e=tao('textarea',{class:'vietkhan',rows:4,maxlength:500,'aria-label':'Câu trả lời',placeholder:'Viết câu bạn muốn trả lời.'});e.value=ai?h.dap:h.loi;e.oninput=()=>{if(ai)h.dap=e.value;else h.loi=e.value;NGHE.doi()};o.append(e,ai&&h.dapSan?tao('p',{class:'nhat',style:'margin:10px 0 0'},duAi()?'Mạng đang chậm nên đây là câu chung. Bấm Câu khác để viết riêng.':'Đây là câu chung. Cho phép viết hộ thì câu trả lời sẽ đúng câu hỏi hơn.'):'',ai?tao('button',{class:'nut phu',style:'margin-top:12px',onclick:()=>{const f=()=>{h.lan++;h.dapK='';veG()};duAi()?f():choPhepAi(f)}},'Câu khác'):nutAi(h,{muc:'Trả lời câu hỏi của họ hàng: '+cauHoi_(h),kieu:KIEUAI[h.kieu]}))}
 return [o,dang?null:NGHE.khung(()=>loiNghe('trahoi',h),h.cach==='mau'?bai:null),dang?null:tiepL(NUTV.trahoi,()=>{const l=h.cach==='tu'?h.loi:h.cach==='ai'?h.dap:'x';if(!/\p{L}/u.test(l))return bao('Viết câu trả lời trước đã.');if(lo(l))return;toiLam(2)})].filter(Boolean)}

/* ==== Gắn vào khung chung ==== */
const KICH={trahoi:[canhHoi,kichHoi]};
const chayX=(k,h,o={})=>{TDONG.nap({trahoi:['de','nvui','reo'],xinque:['lacque','querot','chuongchua','nthien','buoc'],}[k]||[]);const x=typeof DKV==='object'&&DKV.co(k,h)?DKV.lay(k,h,o):null;if(x)return x;const [ve,kich]=KICH[k];return sanKhau(k,h,o,ve(h),kich,typeof DKV==='object'?DKV.phu(k,h):undefined)};
for(const k of XUAN){const N=ND_VUI[k];LA_[k]={ten:N.ten,vai:N.vai,buoc:['Chọn',k==='trahoi'?'Câu trả lời':k==='xinchu'?'Tên và giọng':'Lời',N.ten]};H0[k]=()=>({...H0V(k)(),giong:'',tu:false,loi:'',hoir:'',nh:'baco',noi:'ho',cu_:'',uoc:'',cach:'',dap:'',dapK:'',hoiq:'an',hoix:'',chua:'',q:0,chuR:'',mamo:0});{const hoi=f=>()=>k==='xinque'&&queNay()?daXinNay():f();BL[k]=[hoi(()=>chonX()),hoi(()=>k==='trahoi'?buocDap():buocLoiV()),hoi(()=>chayX(k,H()))]}}
for(const k of ND_VUI.moi)if(!laXuan(k))BL[k][1]=()=>buocLoiV();
