'use strict';
/* Mở khóa theo tháng. Mua qua CH Play kiểu trả trước: hết tháng thì dừng, không tự trừ tiền.
   tuvi: Tử vi trọn đời (hôm nay và năm namVan miễn phí; ngày khác, năm khác, lá số phải mở). vannam: chi tiết từng tháng ở phần Theo tháng. full: cả hai */
const GOI={tuvi:{ten:'Tử vi trọn đời',gia:'99.000đ',co:['Lá số 12 cung, tổng quát cả đời','Xem trước 30 ngày tới','Xem từng năm tới khoảng 100 tuổi']},
 vannam:{ten:'Theo tháng',gia:'99.000đ',co:['Chi tiết đủ 12 tháng','May hay xấu, vì sao','Nên làm, nên tránh về công việc, tiền bạc, tình cảm, sức khỏe']},
 full:{ten:'Toàn bộ chức năng',gia:'149.000đ',co:['Lá số, theo ngày, theo tháng, theo năm','Rẻ hơn mua lẻ hai gói 49.000đ']}};
const KHOACHU='3d018d233c4042c652ea844e8c9882f91f6549c043ff5449bcdaff580bf6e41b',ONGAY=864e5;
const MUA={goi:{},gia:{},san:false,chu:false,co:!!(window.May&&window.May.mua)};
const nhanMua=s=>{try{const o=typeof s==='string'?JSON.parse(s):s;MUA.goi=o.goi||{};MUA.gia=o.gia||{};MUA.san=!!o.san}catch(e){/* giữ như cũ */}};
if(MUA.co)nhanMua(window.May.quyen());else if(!(window.May&&window.May.du))try{MUA.chu=localStorage.getItem('ldm_chu')==='1'}catch(e){/* bỏ qua */}
/* chưa hỏi được CH Play thì cho dùng thêm 2 ngày sau hạn, tránh khóa oan người đã trả tiền */
const goiCon=k=>!!(MUA.goi[k]&&MUA.goi[k].het+2*ONGAY>Date.now()),coQuyen=k=>MUA.chu||goiCon('full')||goiCon(k);
const giaGoi=k=>MUA.gia[k]||GOI[k].gia,ngayHan=t=>{const d=new Date(t+7*36e5);return `${d.getUTCDate()}/${d.getUTCMonth()+1}/${d.getUTCFullYear()}`};
const conHan=t=>Math.ceil((t-Date.now())/ONGAY),tenGoi=k=>k==='vannam'?'Theo tháng '+namVan():GOI[k].ten;
const oKhoa=(c=16)=>svg('svg',{viewBox:'0 0 24 24',width:c,height:c,class:'okhoa','aria-hidden':'true'},svg('path',{d:'M6 10V8a6 6 0 0 1 12 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2.500 0h7V8a3.500 3.500 0 0 0-7 0z',fill:'currentColor'}));
/* thẻ hiện ở chỗ nội dung bị khóa */
const theKhoa=(k,t,loi)=>tao('div',{class:'khoi thekhoa'},tao('i',{class:'vongkhoa'},oKhoa(30)),tao('h2',{},t),tao('p',{},loi),tao('ul',{},GOI[k].co.map(x=>tao('li',{},x))),tao('button',{class:'nut',onclick:()=>moMua(k)},`Mở khóa, ${giaGoi(k)}/tháng`),tao('p',{class:'nhat'},'Mua tháng nào dùng tháng đó, không tự động trừ tiền.'));
function oGoi(k){const c=goiCon(k),h=c&&MUA.goi[k].het;return tao('div',{class:'ogoi'+(k==='full'?' chinh':'')},tao('div',{class:'dau2',style:'margin:0'},tao('b',{},tenGoi(k)),tao('span',{class:'giagoi'},giaGoi(k),tao('small',{},'/tháng'))),tao('ul',{},GOI[k].co.map(x=>tao('li',{},x))),
 c?tao('p',{class:'bao',style:'margin:0 0 10px'},`Đang dùng, hạn tới ${ngayHan(h)}.`):null,tao('button',{class:'nut'+(k==='full'?'':' phu'),onclick:()=>bamMua(k)},c?'Gia hạn thêm 1 tháng':'Mua 1 tháng'))}
function moMua(k){const ds=k&&k!=='full'?['full',k]:['full','tuvi','vannam'];
 mo(...[tao('h1',{},'Mở khóa chức năng'),tao('p',{class:'nhat',style:'margin:4px 0 12px'},'Mỗi lần mua dùng được 1 tháng. Hết hạn app không tự trừ tiền, muốn dùng tiếp thì mua thêm. Trước hạn 7 ngày app sẽ nhắc.'),MUA.chu?tao('p',{class:'bao'},'Máy này đang mở đủ bằng mã chủ app.'):null,ds.map(oGoi),tao('p',{class:'loi',id:'loimua',role:'alert'}),
  MUA.co?tao('button',{class:'nut phu',style:'margin-top:4px',onclick:()=>{window.May.hoiMua(true)}},'Đã mua mà chưa mở? Kiểm tra lại'):DU||MUA.chu?null:tao('button',{class:'nut phu',style:'margin-top:4px',onclick:moMaChu},'Có mã mở khóa'),tao('button',{class:'nut phu',style:'margin-top:9px',onclick:dong},'Để sau')].filter(Boolean))}
function bamMua(k){const e=$('#loimua'),l=t=>{if(e){e.textContent=t;e.scrollIntoView({block:'center'})}else bao(t)};if(!MUA.co)return l('Gói này bán trong app Android trên CH Play. App đang chuẩn bị lên CH Play nên chưa mua được ở đây.');l('');window.May.mua(k)}
/* mã riêng của chủ app: chỉ có ở bản web và bản cài thẳng, bản CH Play không có */
function moMaChu(){const o=tao('input',{type:'text',autocomplete:'off',autocapitalize:'characters',maxlength:20,placeholder:'Nhập mã','aria-label':'Mã mở khóa'}),e=tao('p',{class:'loi',role:'alert'});
 mo(tao('h1',{},'Mã mở khóa'),tao('label',{class:'o1'},o),e,tao('button',{class:'nut',onclick:async()=>{const m=o.value.toUpperCase().replace(/[^A-Z0-9]/g,'');let h='';try{h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('dinhmui:'+m)))].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(x){return e.textContent='Trình duyệt này không kiểm tra được mã.'}
  if(h!==KHOACHU)return e.textContent='Mã chưa đúng.';MUA.chu=true;try{localStorage.setItem('ldm_chu','1')}catch(x){/* chỉ mở lần này */}dong();veLaiMua();bao('Đã mở đủ mọi chức năng.')}},'Mở khóa'),tao('button',{class:'nut phu',style:'margin-top:9px',onclick:dong},'Đóng'))}
const veLaiMua=()=>{if(muc==='luan')giuCuon(veLuan);else if(muc==='nay')giuCuon(veNay);else if(muc==='caidat')giuCuon(veCaiDat)};
/* Android gọi về. viec: xong, cho (chờ thanh toán), huy, loi, moi (vừa hỏi lại), trong (không thấy gói nào) */
window.daMua=(s,viec)=>{const cu=JSON.stringify(MUA.goi);nhanMua(s);datTin();if(viec==='xong'){if($('#hop').open)dong();veLaiMua();bao('Đã mở khóa. Cảm ơn bạn!');if(MAY&&MAY.xinQuyen){xinCho='nhachan';MAY.xinQuyen()}return}
 if(cu!==JSON.stringify(MUA.goi))veLaiMua();const t={cho:'Đang chờ thanh toán. Trả xong app sẽ tự mở.',huy:'Bạn chưa mua, không bị trừ tiền.',loi:'Chưa nối được với CH Play. Kiểm tra mạng, đăng nhập CH Play rồi thử lại.',trong:'Không thấy gói nào còn hạn trong tài khoản CH Play này.',moi:'Đã cập nhật gói của bạn.'}[viec];if(!t)return;const e=$('#loimua');if(e&&$('#hop').open){e.textContent=t;e.scrollIntoView({block:'center'})}else bao(t)};
/* gói sắp hết hạn trong 7 ngày: thẻ ở trang Hôm nay, và tin nhắc hẹn sẵn lúc 9 giờ sáng */
const goiHet=()=>Object.keys(GOI).filter(k=>goiCon(k)&&!(k!=='full'&&goiCon('full')&&MUA.goi.full.het>=MUA.goi[k].het)&&conHan(MUA.goi[k].het)<=7);
const chuHan=k=>{const n=conHan(MUA.goi[k].het);return n>0?`Gói ${tenGoi(k)} còn ${n} ngày`:`Gói ${tenGoi(k)} đã hết hạn`};
function theHan(){const ds=goiHet();return ds.length?tao('div',{class:'khoi'},tao('div',{class:'ds'},ds.map(k=>tao('button',{class:'muc',onclick:()=>moMua(k)},tao('i',{class:'icmon'},oKhoa(22)),tao('div',{},tao('b',{},chuHan(k)),tao('span',{class:'nhat'},`Hạn ${ngayHan(MUA.goi[k].het)}. App không tự trừ tiền, bấm để gia hạn`)))))):null}
function tinHan(){const o=[];for(const k of Object.keys(GOI)){if(!goiCon(k)||(k!=='full'&&goiCon('full')&&MUA.goi.full.het>=MUA.goi[k].het))continue;const h=MUA.goi[k].het,l=Math.floor((h-7*ONGAY+7*36e5)/ONGAY)*ONGAY+2*36e5;if(l>Date.now())o.push({id:'han-'+k,luc:l,a:`Gói ${tenGoi(k)} còn 7 ngày`,b:`Hết hạn ngày ${ngayHan(h)}. App không tự trừ tiền. Muốn dùng tiếp thì bấm vào đây để gia hạn.`})}return o}
/* khối trong Cài đặt */
function khoiGoi(){const ds=Object.keys(GOI).filter(goiCon);return tao('div',{class:'khoi'},tao('h2',{},'Gói mở khóa'),MUA.chu?tao('p',{style:'margin:0 0 12px'},'Máy này đang mở đủ bằng mã chủ app.'):ds.length?ds.map(k=>tao('p',{style:'margin:0 0 8px'},tao('b',{},tenGoi(k)+'. '),`Hạn tới ${ngayHan(MUA.goi[k].het)}.`)):tao('p',{style:'margin:0 0 12px'},'Đang dùng bản miễn phí.'),tao('button',{class:'nut phu',onclick:()=>moMua('')},ds.length?'Gia hạn, đổi gói':'Xem các gói'),
 MUA.chu?tao('button',{class:'x',style:'margin-top:8px',onclick:()=>{MUA.chu=false;try{localStorage.removeItem('ldm_chu')}catch(e){/* bỏ qua */}veCaiDat();bao('Đã về bản miễn phí như khách.')}},'Xem như khách chưa mua'):null)}
