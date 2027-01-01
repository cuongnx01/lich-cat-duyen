'use strict';
/* Mở khóa toàn bộ chức năng, một gói duy nhất, bán theo ngày hoặc theo tháng. Mua qua CH Play kiểu trả trước:
   hết hạn thì dừng, không tự trừ tiền, người dùng tự bấm gia hạn. Khóa: tử vi theo ngày, tháng, năm; các giai đoạn trong lá số; xem tuổi hợp nhau; Bên Nhau trừ đếm ngày và điểm hôm nay */
const GIA={ngay:{ten:'1 ngày',gia:'50.000đ',don:'ngày',loi:'Cần ngày nào mở ngày đó.'},thang:{ten:'1 tháng',gia:'299.000đ',don:'tháng',loi:'Dùng từ 6 ngày trở lên thì gói này lợi hơn.'}};
const DUOCGI=()=>['Tử vi theo ngày, xem trước 30 ngày',`Tử vi theo tháng, đủ 12 tháng năm ${namVan()}`,'Tử vi theo năm, tới khoảng 100 tuổi','Các giai đoạn 10 năm trong lá số','Xem tuổi hợp nhau','Bên Nhau: xem trước 30 ngày, mỗi người nên làm gì, tránh gì, việc làm cùng nhau','Cúng hộ, đi chùa, phóng sinh, thả đèn, gõ mõ, thiền, sám hối: không giới hạn lượt'];
const KHOACHU='3d018d233c4042c652ea844e8c9882f91f6549c043ff5449bcdaff580bf6e41b',ONGAY=864e5;
const MUA={goi:{},gia:{},san:false,chu:false,cu:null,co:!!(window.May&&window.May.mua)};
try{MUA.cu=JSON.parse(localStorage.getItem('ldm_han')||'null')}catch(e){/* chưa từng mua */}
let henHet=0;
const nhanMua=s=>{try{const o=typeof s==='string'?JSON.parse(s):s;MUA.goi=o.goi||{};MUA.gia=o.gia||{};MUA.san=!!o.san}catch(e){/* giữ như cũ */}
 const g=MUA.goi.full;clearTimeout(henHet);if(!g)return;MUA.cu={het:g.het,loai:g.loai};try{localStorage.setItem('ldm_han',JSON.stringify(MUA.cu))}catch(e){/* bỏ qua */}
 /* app đang mở mà hết hạn: hỏi lại CH Play rồi vẽ lại màn */const c=g.het-Date.now();if(c>0&&c<2e9)henHet=setTimeout(()=>{if(MUA.co)window.May.hoiMua(false);datTin();veLaiMua()},c+500)};
/* THU: bản đầy đủ cài thẳng để chủ app thử, nhập được mã; tệp gửi lên CH Play không có cờ này (xem play/dung.sh) */
const THU=!!window.BANTHU;if(MUA.co)nhanMua(window.May.quyen());if(THU||!(window.May&&window.May.du))try{MUA.chu=localStorage.getItem('ldm_chu')==='1'}catch(e){/* bỏ qua */}
/* gói tháng: chưa hỏi được CH Play thì cho dùng thêm 2 ngày sau hạn, tránh khóa oan người đã trả tiền. Gói ngày thì đúng giờ là hết */
const goiCon=()=>{const g=MUA.goi.full;return !!g&&g.het+(g.loai==='ngay'?0:2*ONGAY)>Date.now()},coQuyen=()=>MUA.chu||goiCon();
/* từng mua mà nay đã hết: nút đổi thành Gia hạn */
const daHet=()=>!coQuyen()&&!!MUA.cu&&MUA.cu.het<=Date.now(),chuNut=()=>goiCon()||daHet()?'Gia hạn':'Mở khóa';
const giaGoi=k=>MUA.gia[k]||GIA[k].gia,ngayHan=t=>{const d=new Date(t+7*36e5);return `${String(d.getUTCHours()).padStart(2,'0')}:${String(d.getUTCMinutes()).padStart(2,'0')} ngày ${d.getUTCDate()}/${d.getUTCMonth()+1}/${d.getUTCFullYear()}`};
const conHan=t=>Math.ceil((t-Date.now())/ONGAY);
const oKhoa=(c=16)=>svg('svg',{viewBox:'0 0 24 24',width:c,height:c,class:'okhoa','aria-hidden':'true'},svg('path',{d:'M6 10V8a6 6 0 0 1 12 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2.500 0h7V8a3.500 3.500 0 0 0-7 0z',fill:'currentColor'}));
/* thẻ hiện ở chỗ nội dung bị khóa */
const theKhoa=(t,loi,giu)=>tao('div',{class:'khoi thekhoa'},tao('i',{class:'vongkhoa'},oKhoa(30)),tao('h2',{},t),tao('p',{},daHet()&&!giu?`Gói của bạn đã hết hạn lúc ${ngayHan(MUA.cu.het)}. Gia hạn để xem tiếp.`:loi),tao('p',{class:'giakhoa'},tao('span',{},tao('b',{},giaGoi('ngay')),'/ngày'),' hoặc ',tao('span',{},tao('b',{},giaGoi('thang')),'/tháng')),tao('button',{class:'nut',onclick:()=>moMua()},chuNut()),tao('p',{class:'nhat'},'Một lần mở là dùng được toàn bộ chức năng. Không tự động trừ tiền.'));
const oGoi=k=>tao('div',{class:'ogoi'+(k==='thang'?' chinh':'')},tao('div',{class:'dau2',style:'margin:0'},tao('b',{},GIA[k].ten),tao('span',{class:'giagoi'},giaGoi(k),tao('small',{},'/'+GIA[k].don))),tao('p',{class:'nhat',style:'margin:4px 0 10px'},GIA[k].loi),tao('button',{class:'nut'+(k==='thang'?'':' phu'),onclick:()=>bamMua(k)},`${goiCon()||daHet()?'Gia hạn':'Mua'} ${GIA[k].ten}`));
function moMua(){const c=goiCon();
 mo(...[tao('h1',{},c||daHet()?'Gia hạn':'Mở khóa toàn bộ chức năng'),MUA.chu?tao('p',{class:'bao'},'Máy này đang mở đủ bằng mã chủ app.'):c?tao('p',{class:'bao'},`Đang dùng, hạn tới ${ngayHan(MUA.goi.full.het)}. Gia hạn thì cộng nối vào hạn này.`):daHet()?tao('p',{class:'bao'},`Gói đã hết hạn lúc ${ngayHan(MUA.cu.het)}.`):null,
  tao('ul',{class:'duocgi'},DUOCGI().map(x=>tao('li',{},x))),['thang','ngay'].map(oGoi),tao('p',{class:'nhat',style:'margin:2px 0 10px'},'App không tự động gia hạn, không tự trừ tiền. Hết hạn, bạn muốn dùng tiếp thì tự bấm gia hạn.'),tao('p',{class:'loi',id:'loimua',role:'alert'}),
  MUA.co?tao('button',{class:'nut phu',style:'margin-top:4px',onclick:()=>{window.May.hoiMua(true)}},'Đã mua mà chưa mở? Kiểm tra lại'):null,(DU&&!THU)||MUA.chu?null:tao('button',{class:'nut phu',style:'margin-top:4px',onclick:moMaChu},'Có mã mở khóa'),tao('button',{class:'nut phu',style:'margin-top:9px',onclick:dong},'Để sau')].flat().filter(Boolean))}
/* Lượt miễn phí của 7 mục làm hộ: mỗi mục 3 lượt, tính tròn 24 tiếng từ lượt đầu tiên rồi mở lại 3 lượt. D.luot: {mục:{t: lúc bắt đầu tính, n: đã dùng}} */
const LUOTMAX=3,LUOTMUC={cungho:'Cúng hộ',lechua:'Đi lễ chùa',phongsinh:'Phóng sinh',thaden:'Thả đèn',gomo:'Gõ mõ',thienho:'Ngồi thiền',samhoi:'Sám hối'};
let luotDang=null;
function luotCua(v){const s=D.luot||(D.luot={}),x=s[v];if(x&&(Date.now()-x.t>=ONGAY||x.t-Date.now()>ONGAY)){delete s[v];luu()}return s[v]||{t:0,n:0}}
const hetLuot=v=>!!LUOTMUC[v]&&!coQuyen()&&luotCua(v).n>=LUOTMAX;
/* tính lượt lúc bấm Bắt đầu; dừng trong 20 giây đầu thì trả lại lượt, phòng bấm nhầm */
function dungLuot(v){if(!LUOTMUC[v]||coQuyen())return;const x=luotCua(v);D.luot[v]={t:x.n?x.t:Date.now(),n:x.n+1};luu();luotDang={v,luc:Date.now()}}
const xongLuot=()=>{luotDang=null};
function traLuot(){const d=luotDang;luotDang=null;if(!d||Date.now()-d.luc>2e4)return;const x=luotCua(d.v);if(x.n>1)x.n--;else delete D.luot[d.v];luu()}
/* bảng đếm lượt: có mấy, đã dùng mấy, còn mấy. cuoi: hiện ở màn đã làm xong, không để veLaiMua vẽ lại làm mất kết quả */
const oLuot=v=>{const n=Math.min(LUOTMAX,luotCua(v).n);return tao('div',{class:'oluot'},[['Miễn phí',LUOTMAX],['Đã dùng',n],['Còn lại',LUOTMAX-n]].map(([t,x],i)=>tao('div',{class:i===2?(x?'con':'het'):''},tao('b',{},String(x)),tao('span',{},t))))};
const theLuot=(v,cuoi)=>{if(!LUOTMUC[v])return null;const k=cuoi?'bangluot':'bangluot conluot';if(coQuyen())return tao('div',{class:k},tao('p',{class:'motuluot'},'Đã mở khóa, dùng không giới hạn'));const x=luotCua(v);
 return tao('div',{class:k},tao('h2',{},`Lượt ${LUOTMUC[v].toLowerCase()} miễn phí`),oLuot(v),tao('p',{class:'nhat'},x.n?`Đủ lại ${LUOTMAX} lượt lúc ${ngayHan(x.t+ONGAY)}.`:`${LUOTMAX} lượt mỗi 24 tiếng, tính từ lượt đầu tiên.`),x.n>=LUOTMAX?tao('button',{class:'nut phu',style:'margin-top:10px',onclick:()=>moMua()},'Mở khóa để làm tiếp'):null)};
const theHetLuot=v=>{const e=theKhoa(`Hết ${LUOTMAX} lượt miễn phí`,`${LUOTMUC[v]} đã đủ ${LUOTMAX} lượt. Lượt miễn phí mở lại lúc ${ngayHan(luotCua(v).t+ONGAY)}. Muốn làm tiếp ngay thì mở khóa.`,true);e.classList.add('hetluot');e.querySelector('h2').after(oLuot(v));return e};
function bamMua(k){const e=$('#loimua'),l=t=>{if(e){e.textContent=t;e.scrollIntoView({block:'center'})}else bao(t)};if(!MUA.co)return l('Gói này bán trong app Android trên CH Play. App đang chuẩn bị lên CH Play nên chưa mua được ở đây.');l('');window.May.mua(k)}
/* mã riêng của chủ app: chỉ có ở bản web và bản cài thẳng, bản CH Play không có */
function moMaChu(){const o=tao('input',{type:'text',autocomplete:'off',autocapitalize:'characters',maxlength:20,placeholder:'Nhập mã','aria-label':'Mã mở khóa'}),e=tao('p',{class:'loi',role:'alert'});
 mo(tao('h1',{},'Mã mở khóa'),tao('label',{class:'o1'},o),e,tao('button',{class:'nut',onclick:async()=>{const m=o.value.toUpperCase().replace(/[^A-Z0-9]/g,'');let h='';try{h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('dinhmui:'+m)))].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(x){return e.textContent='Trình duyệt này không kiểm tra được mã.'}
  if(h!==KHOACHU)return e.textContent='Mã chưa đúng.';MUA.chu=true;try{localStorage.setItem('ldm_chu','1')}catch(x){/* chỉ mở lần này */}dong();veLaiMua();bao('Đã mở đủ mọi chức năng.')}},'Mở khóa'),tao('button',{class:'nut phu',style:'margin-top:9px',onclick:dong},'Đóng'))}
const veLaiMua=()=>{if(muc==='luan')giuCuon(veLuan);else if(muc==='ben')giuCuon(veBen);else if(muc==='nay')giuCuon(veNay);else if(muc==='caidat')giuCuon(veCaiDat);else if(document.querySelector('section.co .conluot,section.co .hetluot')){if(muc==='lam')veLam();else if(muc==='cungho')veHoLe()}};
/* Android gọi về. viec: xong, cho (chờ thanh toán), huy, loi, moi (vừa hỏi lại), trong (không thấy gói nào) */
window.daMua=(s,viec)=>{const cu=JSON.stringify(MUA.goi);nhanMua(s);datTin();if(viec==='xong'){if($('#hop').open)dong();veLaiMua();bao('Đã mở khóa. Cảm ơn bạn!');if(MAY&&MAY.xinQuyen){xinCho='nhachan';MAY.xinQuyen()}return}
 if(cu!==JSON.stringify(MUA.goi))veLaiMua();const t={cho:'Đang chờ thanh toán. Trả xong app sẽ tự mở.',huy:'Bạn chưa mua, không bị trừ tiền.',loi:'Chưa nối được với CH Play. Kiểm tra mạng, đăng nhập CH Play rồi thử lại.',trong:'Không thấy gói nào còn hạn trong tài khoản CH Play này.',moi:'Đã cập nhật gói của bạn.'}[viec];if(!t)return;const e=$('#loimua');if(e&&$('#hop').open){e.textContent=t;e.scrollIntoView({block:'center'})}else bao(t)};
/* thẻ ở trang Hôm nay: gói tháng còn 7 ngày trở xuống, gói ngày đang chạy, hoặc gói đã hết trong 14 ngày qua */
function theHan(){if(MUA.chu)return null;const c=goiCon(),g=c?MUA.goi.full:MUA.cu;if(!g)return null;const n=conHan(g.het);if(c?g.loai!=='ngay'&&n>7:!daHet()||n<-14)return null;
 return tao('div',{class:'khoi'},tao('div',{class:'hanmua'},tao('i',{class:'icmon'},oKhoa(22)),tao('div',{},tao('b',{},n<=0?'Gói mở khóa đã hết hạn':g.loai==='ngay'?'Đang dùng gói ngày':`Gói mở khóa còn ${n} ngày`),tao('span',{class:'nhat'},`${n<=0?'Hết':'Hạn tới'} ${n<=0?'lúc ':''}${ngayHan(g.het)}. App không tự trừ tiền.`))),tao('button',{class:'nut',style:'margin-top:12px',onclick:()=>moMua()},'Gia hạn'))}
/* tin nhắc hẹn sẵn trong máy: gói tháng trước 7 ngày lúc 9 giờ sáng; mọi gói lúc hết hạn, rơi vào ban đêm thì dời sang 8 giờ sáng */
function tinHan(){const o=[],g=MUA.goi.full;if(!goiCon())return o;const h=g.het,v=(t,gio)=>Math.floor((t+7*36e5)/ONGAY)*ONGAY+(gio-7)*36e5,gh=new Date(h+7*36e5).getUTCHours(),them=(id,luc,a,b)=>{if(luc>Date.now())o.push({id,luc,a,b})};
 if(g.loai!=='ngay')them('han-7',v(h-7*ONGAY,9),'Gói mở khóa còn 7 ngày',`Hết hạn lúc ${ngayHan(h)}. App không tự trừ tiền. Muốn dùng tiếp thì bấm vào đây để gia hạn.`);
 them('han-het',gh>=21?v(h+ONGAY,8):gh<8?v(h,8):h,'Gói mở khóa đã hết hạn','App không tự trừ tiền. Muốn dùng tiếp thì bấm vào đây để gia hạn.');return o}
/* khối trong Cài đặt */
function khoiGoi(){const c=goiCon();return tao('div',{class:'khoi'},tao('h2',{},'Gói mở khóa'),tao('p',{style:'margin:0 0 12px'},MUA.chu?'Máy này đang mở đủ bằng mã chủ app.':c?`Đang mở toàn bộ chức năng, hạn tới ${ngayHan(MUA.goi.full.het)}.`:daHet()?`Gói đã hết hạn lúc ${ngayHan(MUA.cu.het)}.`:'Đang dùng bản miễn phí.'),tao('button',{class:'nut phu',onclick:()=>moMua()},MUA.chu?'Xem bảng giá':chuNut()),
 MUA.chu?tao('button',{class:'x',style:'margin-top:8px',onclick:()=>{MUA.chu=false;try{localStorage.removeItem('ldm_chu')}catch(e){/* bỏ qua */}veCaiDat();bao('Đã về bản miễn phí như khách.')}},'Xem như khách chưa mua'):null)}
