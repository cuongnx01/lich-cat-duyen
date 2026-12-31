'use strict';
/* Hồ sơ của chính người dùng: nhập 4 bước. Bước 1 (bản thân) bắt buộc đủ; bước 2, 3, 4 bỏ trống được, nhưng ô nào đã điền thì phải hợp lý. v: dữ liệu thô đang nhập; D.toi: hồ sơ đã xong; D.nhap: bản đang nhập dở */
const KHUNG=[['k0a','Tý, 0h–1h'],...Array.from({length:11},(_,i)=>['k'+(i+1),`${LICH.CHI[i+1]}, ${i*2+1}h–${i*2+3}h`]),['k0b','Tý, 23h–24h']];
const QH={bo:['Bố','nam'],me:['Mẹ','nu'],vo:['Vợ','nu'],chong:['Chồng','nam'],anh:['Anh','nam'],chi:['Chị','nu'],emt:['Em trai','nam'],emg:['Em gái','nu'],cont:['Con trai','nam'],cong:['Con gái','nu']};
const TENBUOC=['','Bản thân','Hôn nhân','Gia đình','Công việc'];
const nMoi=()=>({k:'d',d:'',m:'',y:'',nh:''}),vMoi=()=>({ten:'',gt:'',ngay:nMoi(),gio:'',gp:'',hn:'',cuoi:'',lyhon:'',ban:{gt:'',nam:''},bo:{tt:'',nam:''},me:{tt:'',nam:''},bc:{qh:'',nam:''},ace:{co:'',ds:[]},con:{co:'',ds:[]},viec:''});
// hồ sơ bản 1.5: ngày cưới, ngày ly hôn đầy đủ thành năm
const vCu=v=>{const r={...v};for(const k of ['cuoi','lyhon'])if(r[k]&&typeof r[k]==='object')r[k]=String(r[k].y||'');return r};
// chỉ nhận đúng những ô đã biết, dạng chữ
const sach=(mau,x)=>{const r={};for(const k in mau){const a=mau[k],b=x&&x[k];r[k]=typeof a==='string'?(typeof b==='string'?b.slice(0,60):a):Array.isArray(a)?(Array.isArray(b)?b.slice(0,30).map(z=>sach({qh:'',nam:'',mat:''},z)):[]):sach(a,b)}return r};
const nguyen=s=>/^\d+$/.test(String(s).trim())?+s:NaN;
const coNhuan=n=>n.k==='a'&&LICH.cacThang(nguyen(n.y)).some(t=>t.nhuan&&t.m===nguyen(n.m));
function doNgay(n){const L=LICH,[a,b,c]=[n.d,n.m,n.y].map(nguyen);if([a,b,c].some(isNaN))return {loi:'Nhập đủ ngày, tháng, năm.'};if(c<L.NAM_DAU||c>L.NAM_CUOI)return {loi:`Năm phải từ ${L.NAM_DAU} đến ${L.NAM_CUOI}.`};
 if(n.k==='d')return L.hopLe(a,b,c)?{j:L.jd(a,b,c)}:{loi:'Không có ngày này, kiểm tra lại ngày tháng.'};
 const nh=n.nh==='1'&&coNhuan(n),j=L.amSangDuong(a,b,c,nh);if(j!==null)return {j};const t=L.cacThang(c).find(x=>x.m===b&&x.nhuan===nh);return {loi:t&&a===30&&t.du===29?`Tháng ${b}${nh?' nhuận':''} âm năm ${c} chỉ có 29 ngày.`:'Không có ngày âm này, kiểm tra lại.'}}
const tuoiThat=(j,nay=LICH.bayGio().j)=>{const a=LICH.duong(j),b=LICH.duong(nay);return b.y-a.y-(b.m<a.m||(b.m===a.m&&b.d<a.d)?1:0)};
const laNho=v=>{const r=doNgay(v.ngay);return r.j!==undefined&&tuoiThat(r.j)<18};
/* boGio: giờ sinh để trống được (Hợp nhau) */
function loiNguoi(v,boGio){if(!v.gt)return 'Chọn giới tính.';const r=doNgay(v.ngay);if(r.loi)return 'Ngày sinh: '+r.loi;if(r.j>LICH.bayGio().j)return 'Ngày sinh đang ở tương lai.';if(!v.gio)return boGio?'':'Chọn giờ sinh, hoặc chọn "Không nhớ".';if(v.gio==='gio'&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(v.gp))return 'Nhập giờ phút sinh.';return v.gio==='gio'||v.gio==='khong'||KHUNG.some(k=>k[0]===v.gio)?'':'Chọn lại giờ sinh.'}
const gioLuu=v=>v.gio==='khong'?'':v.gio==='gio'?v.gp:v.gio;
function loiBuoc(v,b){const L=LICH,nay=L.bayGio().j,yn=L.duong(nay).y,sinh=doNgay(v.ngay),namSinh=sinh.j===undefined?0:L.am(sinh.j).y;
 const nam=(s,ai,tu=1850)=>{if(!String(s).trim())return '';const y=nguyen(s);return isNaN(y)?`Năm sinh của ${ai} chưa đúng.`:y<tu||y>yn?`Năm sinh của ${ai} chưa đúng.`:''};
 if(b===1)return v.ten.trim()?loiNguoi(v):'Nhập tên.';
 if(b===2){if(!ND_HC.hn[v.hn])return '';if(laNho(v))return v.hn==='docthan'?'':'Dưới 18 tuổi thì chọn Độc thân.';
  for(const [k,o,t] of [['kethon','cuoi','kết hôn'],['lyhon','lyhon','ly hôn']])if(v.hn===k&&v[o].trim()){const y=nguyen(v[o]);if(isNaN(y))return `Năm ${t} chưa đúng.`;if(y>yn)return `Năm ${t} đang ở tương lai.`;if(y-namSinh<14)return `Năm ${t} sớm quá so với năm sinh, kiểm tra lại.`}
  if(v.hn==='yeu'||v.hn==='timhieu'){const e=nam(v.ban.nam,'đối phương');if(e)return e;if(yn-nguyen(v.ban.nam)<18)return 'Phần này chỉ dành cho khi cả hai từ 18 tuổi.'}return ''}
 if(b===3){for(const [k,t] of [['bo','bố'],['me','mẹ']]){if(v[k].tt==='song'||v[k].tt==='mat'){const e=nam(v[k].nam,t);if(e)return e;if(namSinh-nguyen(v[k].nam)<10)return `Năm sinh của ${t} chưa hợp với năm sinh của mình.`}}
  if(v.hn==='kethon'){if(!['vo','chong'].includes(v.bc.qh)){if(v.bc.nam.trim())return 'Chọn vợ hoặc chồng.'}else{const t=QH[v.bc.qh][0].toLowerCase(),e=nam(v.bc.nam,t);if(e)return e;if(yn-nguyen(v.bc.nam)<18)return `Năm sinh của ${t} chưa đúng.`}}
  for(const [k,t,ds] of [['ace','anh, chị, em',['anh','chi','emt','emg']],...(laNho(v)?[]:[['con','con',['cont','cong']]])]){const o=v[k];if(o.co!=='co')continue;
   for(const p of o.ds){if(!p.qh&&!p.nam.trim())continue;if(!ds.includes(p.qh))return `Chọn quan hệ ở phần ${t}.`;const q=QH[p.qh][0].toLowerCase(),e=nam(p.nam,q);if(e)return e;const y=nguyen(p.nam);if((k==='con'&&y-namSinh<10)||(['anh','chi'].includes(p.qh)&&y>namSinh)||(p.qh.startsWith('em')&&y<namSinh))return `Năm sinh của ${q} chưa hợp với năm sinh của mình.`}}return ''}
 return ''}
/* phần không bắt buộc: các ô của từng bước, để bỏ qua hoặc xóa trắng */
const OBUOC={2:['hn','cuoi','lyhon','ban'],3:['bo','me','bc','ace','con'],4:['viec']},LUUYDU='Điền đầy đủ thì lá số tử vi càng chính xác.';
const xoaBuoc=(v,b)=>{const m=vMoi();for(const k of OBUOC[b]||[])v[k]=m[k]};
/* bước này đã điền gì chưa */
const coBuoc=(v,b)=>b===2?!!ND_HC.hn[v.hn]:b===4?!!ND_HC.viec[v.viec]:!!(v.bo.tt||v.me.tt||v.ace.co||v.con.co||v.bc.qh);
const buocLoi=v=>[1,2,3,4].find(b=>loiBuoc(v,b))||0;
function dungHoSo(v,id){for(const k of ['ace','con'])if(v[k].co==='co'){v[k].ds=v[k].ds.filter(p=>p.qh||p.nam.trim());if(!v[k].ds.length)v[k].co=''}const t=LICH.duong(doNgay(v.ngay).j),ten=v.ten.trim().replace(/\s+/g,' ');v.ten=ten;return {id:id||Date.now().toString(36),ten,goi:ten.split(' ').pop(),d:t.d,m:t.m,y:t.y,gt:v.gt,gio:gioLuu(v),v}}
/* Hồ sơ cũ (nhiều người, bản 1.4 trở về trước) thành bản nhập dở */
const tuCu=(h,v)=>Object.assign(v,{ten:h.ten,gt:h.gt,ngay:{k:'d',d:String(h.d),m:String(h.m),y:String(h.y),nh:''},gio:h.gio===''?'':h.gio.includes(':')?'gio':h.gio,gp:h.gio.includes(':')?h.gio:''});
function chuyenCu(d){if(Array.isArray(d.hoso)&&d.hoso.length&&!d.toi&&!d.nhap){d.cu=d.hoso;d.nhap={b:1,sua:false,v:tuCu(d.hoso.find(h=>h.id===d.dang)||d.hoso[0],vMoi())};(d.huong||[]).forEach(h=>{const p=d.cu.find(x=>x.id===h.hs);if(d.cu.length>1&&p&&p.id!==d.dang)h.ten=(h.ten+' ('+p.ten+')').slice(0,60)})}delete d.hoso;delete d.dang;delete d.ky;if(d.toi)d.toi.v=sach(vMoi(),vCu(d.toi.v));if(d.nhap){d.nhap.v=sach(vMoi(),vCu(d.nhap.v));d.nhap.b=Math.min(d.nhap.b,4)}return d}

const hs=()=>D.toi;
const gioCua=h=>h.gio===''?null:h.gio.includes(':')?+h.gio.split(':')[0]:h.gio==='k0a'?0:h.gio==='k0b'?23:+h.gio.slice(1)*2;
/* Người thân dùng để xem tuổi. caMat: lấy cả người đã mất */
function nguoiNha(p,caMat){const v=p.v,r=[],them=(id,qh,nam,mat)=>{if(QH[qh]&&+nam>0&&(!mat||caMat))r.push({id,qh,ten:QH[qh][0],nam:+nam,gt:QH[qh][1],mat:!!mat})};
 if(v.hn==='kethon')them('bc',v.bc.qh,v.bc.nam);if((v.hn==='yeu'||v.hn==='timhieu')&&!laNho(v)&&+v.ban.nam>0&&v.ban.gt)r.push({id:'ban',qh:'ban',ten:v.hn==='yeu'?'Người yêu':'Người đang tìm hiểu',nam:+v.ban.nam,gt:v.ban.gt,mat:false});
 for(const k of ['bo','me'])if(v[k].tt==='song'||v[k].tt==='mat')them(k,k,v[k].nam,v[k].tt==='mat');if(v.ace.co==='co')v.ace.ds.forEach((x,i)=>them('ace'+i,x.qh,x.nam,x.mat));if(v.con.co==='co'&&!laNho(v))v.con.ds.forEach((x,i)=>them('con'+i,x.qh,x.nam,x.mat));
 r.forEach(a=>{if(r.filter(b=>b.ten===a.ten).length>1)a.so=true});r.forEach(a=>{if(a.so)a.ten+=' '+a.nam});return r}

/* ---- Màn nhập ---- */
function batDau(){D.nhap={b:1,sua:false,v:vMoi()};luu();veHo();$('main').scrollTop=0;giuLui()}
function suaBuoc(b){D.nhap={b,sua:true,v:JSON.parse(JSON.stringify(D.toi.v))};luu();veHo();$('main').scrollTop=0;giuLui()}
function boSua(){D.nhap=null;luu();veHo();$('main').scrollTop=0}
const veLai=()=>{const y=$('main').scrollTop,a=document.activeElement,k=a&&a.dataset?a.dataset.k:'';veHo();$('main').scrollTop=y;if(k){const e=document.querySelector(`#ho [data-k="${k}"]`);e&&e.focus({preventScroll:true})}};
let soTen=0;
const chonMot=(ds,gt,f,cls='chip')=>{const n='r'+(++soTen);return tao('div',{class:cls,role:'radiogroup'},ds.map(([k,t])=>tao('label',{},tao('input',{type:'radio',name:n,value:k,checked:gt===k,'data-k':n+k,onchange:()=>f(k)}),tao('span',{},t))))};
const oChu=(ph,gt,f,max,p={})=>{const e=so(ph,gt,max);for(const k in p)e.setAttribute(k,p[k]);e.oninput=()=>{f(e.value);luu();xoaLoi()};return e};
const xoaLoi=()=>{const e=$('section.co .loi');if(e)e.textContent=''};
function oNgay(n,ten){const kq=tao('div',{class:'nhat',style:'margin-top:7px',role:'status'}),ck=tao('input',{type:'checkbox',checked:n.nh==='1',onchange:e=>{n.nh=e.target.checked?'1':'';luu();tinh()}}),nh=tao('label',{class:'gat'},'Tháng nhuận',ck);
 const tinh=()=>{const co=coNhuan(n);nh.style.display=co?'':'none';if(!co&&n.nh){n.nh='';ck.checked=false}const r=doNgay(n);if(r.j===undefined){kq.textContent=n.d&&n.m&&n.y.length===4?r.loi:'';return}const t=L.ngay(r.j);kq.textContent=n.k==='d'?`Âm lịch: ${t.am.d}/${t.am.m}${t.am.nhuan?' nhuận':''} năm ${t.ccNam} (${t.am.y})`:`Dương lịch: ${t.thu}, ${ngayChu(t)}`};
 const o=[['Ngày','d',2],['Tháng','m',2],['Năm','y',4]].map(([t,k,x])=>oChu(t,n[k],s=>{n[k]=s.trim();tinh()},x));
 const g=tao('fieldset',{},tao('legend',{},ten),chonMot([['d','Ngày dương'],['a','Ngày âm']],n.k,k=>{n.k=k;luu();tinh();xoaLoi()},'nhom'),tao('div',{class:'ba',style:'margin-top:9px'},o),nh,kq);tinh();return g}
const oNhan=(t,...c)=>tao('fieldset',{},tao('legend',{},t),...c);
const oNam=(o,k,ai)=>oChu('Năm sinh',o[k],s=>o[k]=s.trim(),4,{'aria-label':'Năm sinh của '+ai});
function oNguoi(v,nhanTen,boGio){const gp=tao('input',{type:'time',value:v.gp,'aria-label':'Giờ phút sinh',style:'margin-top:9px'+(v.gio==='gio'?'':';display:none'),oninput:e=>{v.gp=e.target.value;luu();xoaLoi()}});
 return [tao('label',{class:'o1'},tao('span',{},nhanTen),oChu('Ví dụ: Lan',v.ten,s=>v.ten=s,60,{inputmode:'text','aria-label':'Tên'})),
  oNhan('Giới tính',chonMot([['nam','Nam'],['nu','Nữ']],v.gt,k=>{v.gt=k;luu();xoaLoi()},'nhom')),oNgay(v.ngay,'Ngày sinh'),
  tao('label',{class:'o1'},tao('span',{},boGio?'Giờ sinh (có thể bỏ qua)':'Giờ sinh'),tao('select',{'aria-label':'Giờ sinh',onchange:e=>{v.gio=e.target.value;gp.style.display=v.gio==='gio'?'':'none';luu();xoaLoi()}},[['',boGio?'Không biết, bỏ qua':'Chọn giờ sinh'],['gio','Biết chính xác giờ phút'],...KHUNG,...(boGio?[]:[['khong','Không nhớ']])].map(([k,t])=>tao('option',{value:k,selected:k===v.gio},t))),gp),
  tao('p',{class:'nhat',style:'margin:-6px 0 14px'},boGio?'Biết giờ sinh thì luận sẽ chính xác hơn.':'Không nhớ giờ sinh thì không lập được lá số tử vi, các mục khác vẫn xem được.')]}
function thanBuoc(v,b){const dat=(o,k)=>x=>{o[k]=x;luu();veLai()};
 if(b===1){const cu=D.nhap.sua?[]:D.cu||[];return [cu.length>1?oNhan('Hồ sơ cũ nào là của mình?',chonMot(cu.map((h,i)=>[String(i),h.ten]),String(cu.findIndex(h=>h.ten===v.ten&&String(h.y)===v.ngay.y)),i=>{tuCu(cu[+i],v);luu();veLai()})):null,...oNguoi(v,'Tên')]}
 if(b===2){const nho=laNho(v),o=[oNhan('Tình trạng hôn nhân',chonMot(Object.entries(ND_HC.hn).filter(([k])=>!nho||k==='docthan'),v.hn,dat(v,'hn')))];
  if(nho)o.push(tao('p',{class:'nhat'},'Dưới 18 tuổi thì phần này chỉ có một lựa chọn.'));
  if(!nho&&['kethon','lyhon'].includes(v.hn)){const k=v.hn==='kethon'?'cuoi':'lyhon',t=k==='cuoi'?'Năm kết hôn':'Năm ly hôn';o.push(tao('label',{class:'o1'},tao('span',{},t),oChu('Ví dụ: 2020',v[k],s=>v[k]=s.trim(),4,{'aria-label':t})))}
  if(!nho&&(v.hn==='yeu'||v.hn==='timhieu'))o.push(oNhan('Giới tính của đối phương',chonMot([['nam','Nam'],['nu','Nữ']],v.ban.gt,k=>{v.ban.gt=k;luu();xoaLoi()},'nhom')),tao('label',{class:'o1'},tao('span',{},'Năm sinh của đối phương'),oNam(v.ban,'nam','đối phương')),luuYNam());return o}
 if(b===3){const cu=(D.cu||[]).filter(h=>!(h.ten===v.ten&&String(h.y)===v.ngay.y)),bm=(k,t)=>oNhan(t,chonMot([['song','Còn sống'],['mat','Đã mất'],['kr','Không rõ']],v[k].tt,dat(v[k],'tt')),v[k].tt&&v[k].tt!=='kr'?tao('div',{style:'margin-top:9px'},oNam(v[k],'nam',t.toLowerCase())):null);
  const nhom=(k,t,ds)=>{const o=v[k];return oNhan(t,chonMot([['co','Có'],['khong','Không có']],o.co,x=>{o.co=x;if(x==='co'&&!o.ds.length)o.ds.push({qh:'',nam:'',mat:''});luu();veLai()},'nhom'),o.co==='co'?[tao('div',{class:'ds',style:'margin-top:9px'},o.ds.map((p,i)=>tao('div',{class:'nguoi'},
    tao('select',{'aria-label':'Quan hệ',onchange:e=>{p.qh=e.target.value;luu();xoaLoi()}},[['','Chọn'],...ds.map(q=>[q,QH[q][0]])].map(([a,c])=>tao('option',{value:a,selected:a===p.qh},c))),oNam(p,'nam','người thứ '+(i+1)),
    tao('label',{class:'mat_'},tao('input',{type:'checkbox',checked:p.mat==='1',onchange:e=>{p.mat=e.target.checked?'1':'';luu()}}),'Đã mất'),tao('button',{class:'x','aria-label':'Bỏ người thứ '+(i+1),onclick:()=>{o.ds.splice(i,1);luu();veLai()}},'Bỏ')))),o.ds.length<30?tao('button',{class:'nut phu',style:'margin-top:9px',onclick:()=>{o.ds.push({qh:'',nam:'',mat:''});luu();veLai()}},'Thêm người'):null]:null)};
  return [cu.length?tao('div',{class:'bao',style:'margin:0 0 14px'},'Người trong hồ sơ cũ: '+cu.map(h=>`${h.ten} (${L.am(L.jd(h.d,h.m,h.y)).y})`).join(', ')+'. Nhập lại vào đúng chỗ bên dưới nếu là người nhà.'):null,luuYNam(),bm('bo','Bố'),bm('me','Mẹ'),
   v.hn==='kethon'?oNhan('Vợ hoặc chồng',chonMot([['vo','Vợ'],['chong','Chồng']],v.bc.qh,k=>{v.bc.qh=k;luu();xoaLoi()},'nhom'),tao('div',{style:'margin-top:9px'},oNam(v.bc,'nam','vợ hoặc chồng'))):null,
   nhom('ace','Anh, chị, em',['anh','chi','emt','emg']),laNho(v)?null:nhom('con','Con cái',['cont','cong'])]}
 return [oNhan('Tình trạng công việc',chonMot(Object.entries(ND_HC.viec),v.viec,k=>{v.viec=k;luu();xoaLoi()}))]}
const luuYNam=()=>tao('p',{class:'nhat',style:'margin:0 0 14px'},'Ai sinh tháng 1, tháng 2 mà trước Tết thì nhập lùi một năm, vì con giáp tính theo năm âm.');
function veNhap(){soTen=0;const {b,v,sua}=D.nhap,loi=tao('p',{class:'loi',role:'alert'});
 const tiep=()=>{const bao_=(t)=>{loi.textContent=t;loi.scrollIntoView({block:'center'})},e=loiBuoc(v,b);if(e)return bao_(e);
  if(!sua&&b<4){D.nhap.b++;luu();veHo();$('main').scrollTop=0;giuLui();return}
  const k=buocLoi(v);if(k){D.nhap.b=k;luu();veHo();$('main').scrollTop=0;const l=$('#ho .loi');l.textContent=loiBuoc(v,k);return}
  D.toi=dungHoSo(v,D.toi&&D.toi.id);D.nhap=null;delete D.cu;luu();capNhac();veHo();$('main').scrollTop=0;bao(sua?'Đã lưu.':'Xong hồ sơ. Mở danh mục, vào Tử vi trọn đời là xem được.')};
 tenRieng=sua?'Sửa: '+TENBUOC[b]:'';if(muc==='ho')capTren();$('#ho').replaceChildren(sua?'':tao('div',{class:'tiendo',role:'img','aria-label':`Bước ${b} trên 4`},[1,2,3,4].map(i=>tao('i',{class:i<=b?'roi':''}))),
  tao('div',{class:'khoi'},sua?null:tao('h2',{},`Bước ${b}/4: ${TENBUOC[b]}`),b>1?tao('div',{class:'bao',style:'margin:0 0 14px'},tao('b',{},'Không bắt buộc, bỏ qua cũng được. '),'Lưu ý: '+LUUYDU):null,thanBuoc(v,b),loi,tao('div',{class:'hang'},sua||b>1?tao('button',{class:'nut phu',onclick:()=>{if(sua)return boSua();D.nhap.b--;luu();veHo();$('main').scrollTop=0}},sua?'Bỏ sửa':'Quay lại'):null,tao('button',{class:'nut',onclick:tiep},sua||b===4?'Lưu':'Tiếp tục')),
   b>1?tao('button',{class:'nut phu',style:'margin-top:9px',onclick:()=>{xoaBuoc(v,b);if(sua){luu();veLai();return}tiep()}},sua?'Xóa trắng phần này':'Bỏ qua phần này'):null),
  tao('p',{class:'nhat',style:'margin:14px 4px 0'},(b===1?'Phần này cần điền hết. Ba phần sau không bắt buộc. ':'')+(sua?'':'Thoát giữa chừng vẫn còn phần đã nhập. ')+'Thông tin chỉ nằm trong máy này, không gửi đi đâu.'))}

/* ---- Màn xem ---- */
function chiTiet(h){const j=L.jd(h.d,h.m,h.y),n=L.ngay(j),na=L.napAm(n.am.y),gi=gioCua(h),nay=L.am(L.bayGio().j),r=[['Giới tính',h.gt==='nam'?'Nam':'Nữ'],['Ngày sinh',`${n.thu}, ${ngayChu(h)}`],['Âm lịch',`${n.am.d}/${n.am.m}${n.am.nhuan?' nhuận':''} năm ${n.ccNam}`],['Giờ sinh',gi===null?'Không nhớ':h.gio.includes(':')?h.gio+', giờ '+L.CHI[L.chiGio(gi)]:KHUNG.find(k=>k[0]===h.gio)[1]],['Tuổi âm (tuổi mụ)',nay.y-n.am.y+1+' tuổi'],['Mệnh',`${na.hanh} (${na.ten})`],['Cung phi',`${cungPhi(h)}, ${ND_PT.cung[cungPhi(h)][1]}`],['Can Chi ngày sinh',L.cc(L.canNgay(gi===23?j+1:j),L.chiNgay(gi===23?j+1:j))]],gc=[];
 if(gi!==null)r.push(['Can Chi giờ sinh',L.cc(L.canGio(j,gi),L.chiGio(gi))]);
 if(gi===null)gc.push('Chưa có giờ sinh nên chưa lập được lá số tử vi. Các mục khác vẫn xem được.');else if(!h.gio.includes(':'))gc.push('Giờ sinh chọn theo khung 2 tiếng. Nếu sinh sát giờ đổi khung thì lá số có thể lệch.');
 if(gi!==null&&h.y>=1960&&h.y<=1975)gc.push('Từ 1960 đến tháng 6/1975, đồng hồ ở miền Nam nhanh hơn bây giờ 1 tiếng. Sinh ở miền Nam lúc đó thì nên trừ 1 tiếng trước khi nhập.');
 if(gi===23)gc.push('Sinh từ 23h được tính sang ngày hôm sau theo Can Chi.');
 const lx=L.namLapXuan(j);if(lx!==n.am.y)gc.push(`Sinh giữa Tết và Lập xuân. Tính theo Tết là tuổi ${n.ccNam}, tính theo Lập xuân là ${L.cc(L.canNam(lx),L.chiNam(lx))}. App dùng tuổi theo Tết.`);
 return {r,gc}}
function veHo(){if(D.nhap)return veNhap();
 tenRieng='';if(muc==='ho')capTren();const p=hs(),g=[];
 if(!p)g.push(tao('div',{class:'khoi'},tao('p',{style:'margin:0 0 10px'},'Nhập một lần, các mục luận giải, chọn ngày, phong thủy tự xem theo hồ sơ này. Phần bản thân cần điền hết. Hôn nhân, gia đình, công việc không bắt buộc.'),tao('p',{class:'bao',style:'margin:0 0 10px'},'Lưu ý: '+LUUYDU),tao('p',{style:'margin:0 0 14px'},'Thông tin chỉ nằm trong máy này.'),tao('button',{class:'nut',onclick:batDau},'Bắt đầu nhập')));
 else{const v=p.v,c=chiTiet(p),nha=nguoiNha(p,true),phan=(b,ten,r,...x)=>tao('div',{class:'khoi'},tao('div',{class:'dau2'},tao('h2',{},ten),tao('button',{class:'x','aria-label':'Sửa phần '+TENBUOC[b],onclick:()=>suaBuoc(b)},'Sửa')),tao('div',{class:'hai',style:'gap:8px 12px'},r.flatMap(([a,z])=>[tao('span',{},a),tao('b',{},z)])),...x);
  const CHUAN='chưa điền năm sinh',hn=coBuoc(v,2)?[['Tình trạng',ND_HC.hn[laNho(v)?'docthan':v.hn]]]:[];if(v.hn==='kethon'&&v.cuoi)hn.push(['Năm kết hôn',v.cuoi]);if(v.hn==='lyhon'&&v.lyhon)hn.push(['Năm ly hôn',v.lyhon]);const nb=nha.find(x=>x.id==='ban');if(nb)hn.push(['Đối phương',`${nb.gt==='nam'?'Nam':'Nữ'}, sinh ${nb.nam}, tuổi ${L.CHI[L.chiNam(nb.nam)]}`]);
  const yn=L.duong(L.bayGio().j).y,ng=nha.filter(x=>x.id!=='ban').map(x=>[x.ten.replace(/ \d+$/,''),`${x.nam}, tuổi ${L.CHI[L.chiNam(x.nam)]}, `+(x.mat?'đã mất':`${yn-x.nam} tuổi`)]);for(const [k,t] of [['bo','Bố'],['me','Mẹ']])if(v[k].tt==='kr')ng.push([t,'Không rõ']);else if(v[k].tt&&!(+v[k].nam>0))ng.push([t,(v[k].tt==='mat'?'Đã mất, ':'Còn sống, ')+CHUAN]);if(v.hn==='kethon'&&QH[v.bc.qh]&&!(+v.bc.nam>0))ng.push([QH[v.bc.qh][0],T1(CHUAN)]);for(const k of laNho(v)?['ace']:['ace','con'])if(v[k].co==='co')v[k].ds.forEach(x=>{if(QH[x.qh]&&!(+x.nam>0))ng.push([QH[x.qh][0],(x.mat?'Đã mất, ':'')+(x.mat?CHUAN:T1(CHUAN))])});if(v.ace.co==='khong')ng.push(['Anh, chị, em','Không có']);if(!laNho(v)&&v.con.co==='khong')ng.push(['Con cái','Chưa có']);
  const trong=(b,ten,r)=>r.length?phan(b,ten,r):tao('div',{class:'khoi'},tao('div',{class:'dau2'},tao('h2',{},ten),tao('button',{class:'x','aria-label':'Điền phần '+TENBUOC[b],onclick:()=>suaBuoc(b)},'Điền')),tao('p',{class:'nhat',style:'margin:0'},'Chưa điền, không bắt buộc.')),o2=[[2,'Hôn nhân',hn],[3,'Gia đình',ng],[4,'Công việc',coBuoc(v,4)?[['Tình trạng',ND_HC.viec[v.viec]]]:[]]];
  g.push(phan(1,p.ten,c.r,c.gc.map(t=>tao('div',{class:'bao'},t))),o2.some(x=>!x[2].length)?tao('p',{class:'bao'},'Lưu ý: '+LUUYDU):null,...o2.map(x=>trong(...x)))}
 $('#ho').replaceChildren(...g.filter(Boolean))}

/* ---- Cài đặt ---- */
function veCaiDat(){const g=[];if(CN.co)g.push(khoiCn());g.push(khoiGoi());
 g.push(tao('div',{class:'khoi'},tao('h2',{},'Nền của app'),chonMot([['sang','Tranh Việt'],['toi','Đêm trăng'],['may','Theo máy']],D.nen||'sang',k=>{D.nen=k;luu();datNen();giuCuon(veCaiDat)},'nhom')));
 const gi=tao('input',{type:'time',value:D.gio,'aria-label':'Giờ nhắc',onchange:e=>{if(!e.target.value)return e.target.value=D.gio;D.gio=e.target.value;luu();datNhac()}});
 if(MAY)g.push(tao('div',{class:'khoi'},tao('h2',{},'Thông báo'),[['nhac','cknhac','Mỗi sáng: điểm ngày, việc nên làm, giờ tốt'],['nhacle','cknhacle','Mùng 1, Rằm: nhắc trước một ngày'],...(MAY.henTin?[['nhactin','cknhactin','Nhắc tưới cây phúc lúc 19:30']]:[])].map(([k,id,t])=>tao('label',{class:'gat'},t,tao('input',{type:'checkbox',id,checked:D[k],onchange:e=>{xinCho=k;if(e.target.checked)MAY.xinQuyen();else{D[k]=false;luu();k==='nhactin'?datTin():datNhac(true);veCaiDat()}}}))),D.nhac||D.nhacle?tao('label',{class:'o1',style:'margin:10px 0 0'},tao('span',{},'Giờ nhắc (giờ Việt Nam)'),gi):null));
 g.push(tao('div',{class:'khoi'},tao('h2',{},'Tiếng động và nhạc nền'),tao('label',{class:'gat'},'Tiếng động khi làm hộ',tao('input',{type:'checkbox',id:'cktieng',checked:D.tieng!==false,onchange:e=>{D.tieng=e.target.checked;luu();TIENG.dat();giuCuon(veCaiDat)}})),tao('label',{class:'gat'},'Nhạc nền nhỏ',tao('input',{type:'checkbox',id:'cknhacnen',checked:D.tieng!==false&&D.nhacnen!==false,disabled:D.tieng===false,onchange:e=>{D.nhacnen=e.target.checked;luu()}}))));
 g.push(theChuyen());
 if(MAY&&MAY.ghimO)g.push(tao('div',{class:'khoi'},tao('h2',{},'Ô lịch ngoài màn hình chính'),tao('p',{style:'margin:0 0 12px'},'Không cần mở app vẫn thấy ngày âm, điểm ngày và giờ tốt.'),tao('button',{class:'nut phu',onclick:()=>{if(!MAY.ghimO())bao('Nhấn giữ chỗ trống trên màn hình chính, chọn Tiện ích, rồi tìm tên app.')}},'Thêm ra màn hình')));
 if(WEB.co&&!WEB.daCai()&&(WEB.ios||WEB.and))g.push(tao('div',{class:'khoi'},tao('h2',{},'Dùng như app'),tao('p',{style:'margin:0 0 12px'},'Thêm ra màn hình chính để mở toàn màn hình, dùng được cả khi không có mạng.'),tao('button',{class:'nut phu',onclick:moCai},'Cài ra màn hình chính')));
 g.push(tao('div',{class:'khoi'},tao('h2',{},'Quyền riêng tư'),tao('p',{style:'margin:0 0 12px'},'Tên, ngày sinh, lời khấn chỉ nằm trong máy này.'),tao('button',{class:'nut phu',onclick:moRiengTu},'Xem chính sách quyền riêng tư')));
 if(DU)g.push(tao('p',{class:'nhat',style:'text-align:center;margin:16px 0 0'},'Phiên bản '+BAN.ten));
 if(!CN.co&&WEB.co)g.push(tao('p',{class:'nhat',style:'text-align:center;margin:16px 0 0'},'Phiên bản '+BAN.ten+', tự cập nhật khi có mạng.'));
 $('#cd').replaceChildren(...g)}

/* ---- Câu thêm theo hoàn cảnh của chính người dùng ---- */
function hoanCanhCung(ten){const p=hs();if(!p)return '';const v=p.v;if(ten==='Phu Thê')return laNho(v)||!coBuoc(v,2)?'':ND_HC.cung[ten][v.hn]+' '+ND_HC.khuyenHn[v.hn];if(ten==='Quan Lộc')return !coBuoc(v,4)?'':(ND_HC.cung[ten][v.viec]+' '+ND_HC.khuyenViec[v.viec]).trim();
 if(ten==='Phụ Mẫu'){const m=['bo','me'].filter(k=>v[k].tt==='mat');return m.length===2?'Bố mẹ đã mất: đọc phần này như nếp nhà và những điều mình được dạy.':m.length?`${QH[m[0]][0]} đã mất: đọc phần này cho cả lúc trước và bây giờ, và gần ${m[0]==='bo'?'mẹ':'bố'} hơn khi còn có thể.`:v.bo.tt==='song'&&v.me.tt==='song'?'Bố mẹ còn đủ: có dịp thì về thăm, gọi điện thường xuyên.':''}
 if(ten==='Tử Tức')return laNho(v)?'Còn nhỏ tuổi: đọc như chuyện các em và những gì mình làm ra.':v.con.co==='khong'?'Chưa có con: cung này còn nói về người trẻ quanh mình và việc mình gây dựng, không nói sẽ có con hay không.':'';
 if(ten==='Huynh Đệ')return v.ace.co==='khong'?'Không có anh chị em ruột: đọc cho anh em họ và bạn thân.':'';return ''}
if(typeof module!=='undefined')module.exports={doNgay,loiBuoc,vMoi,coNhuan};
