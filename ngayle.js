'use strict';
/* Trang riêng của từng ngày lễ: lễ này là gì, sự tích, nên, kiêng, món ăn, nút làm ngay, gửi thiệp. Lời nằm ở nd-le.js */
let leMo=0,leCuon=0,leVe='';
const moLe=j=>{leCuon=$('main').scrollTop;leMo=j;veLe();dauTrang();giuLui()};
function dongLe(){leMo=0;veLe();$('main').scrollTop=leCuon;giuLui()}
/* sang Văn khấn, Cúng hộ rồi bấm lùi là về lại đúng trang lễ này */
const leKhan=id=>{khanSua=null;khanTim='';khanTu='';khanMuc=id;khanAi=ND_CUNG.D[id].ai==='to'?'to':'than';sang('khan');leVe=id};
function veMotLe(){
 const j=leMo,h=L.bayGio().j,n=L.ngay(j),ds=n.le.filter(t=>ND_LE[t]),dsLe=(t,a,k)=>tao('div',{class:'khoi'},tao('h2',{},t),tao('ul',{class:'lemuc'+(k?' '+k:'')},a.map(x=>tao('li',{},x))));
 $('#dsle').replaceChildren(...[tao('div',{class:'dautrang'},tao('button',{'aria-label':'Quay lại',onclick:dongLe},'‹'),tao('h1',{},n.le.join(', '))),
  ...ds.flatMap((t,i)=>{const o=ND_LE[t],c=o.cung&&ND_CUNG.D[o.cung];return [
   tao('div',{class:'khoi ledau'},tao('img',{src:A3.u(o.h),alt:'',width:140,height:140}),ds.length>1?tao('h2',{},t):null,i?null:tao('p',{class:'lengay'},`${n.thu}, ${n.d}/${n.m}/${n.y}`),i?null:tao('p',{class:'nhat',style:'margin:0'},`${n.am.d}/${n.am.m}${n.am.nhuan?' nhuận':''} âm lịch`+(j>=h?`, ${conNgay(j-h)}`:', đã qua'))),
   tao('div',{class:'khoi'},tao('h2',{},'Lễ này là gì'),tao('p',{style:'margin:0'},o.la)),
   tao('div',{class:'khoi'},nutChu(o.tk||'Sự tích'),tao('div',{class:'bai'+(D.chuto?' to_':'')},tao('p',{style:'margin:0'},o.tich))),
   dsLe('Nên làm gì',o.nen,'lnen'),dsLe('Kiêng gì',o.kieng,'lkieng'),dsLe('Món ăn ngày này',o.mon,'lmon'),
   tao('div',{class:'khoi'},tao('h2',{},'Làm ngay'),c?tao('p',{class:'nhat',style:'margin:0 0 10px'},`Lễ cúng: ${c.ten}`):null,
    c?tao('button',{class:'nut',onclick:()=>leKhan(o.cung)},'Sắm lễ và văn khấn'):null,c?tao('button',{class:'nut phu',style:'margin-top:9px',onclick:()=>nhoCung(o.cung)},'Cúng hộ'):null,
    tao('button',{class:'nut'+(c?' phu':''),style:c?'margin-top:9px':'',onclick:()=>moThiepLe(t,j)},o.tt||'Gửi thiệp chúc'))]}),
  tao('button',{class:'nut phu',style:'margin-top:14px',onclick:()=>{J=j;sang('nay')}},'Xem ngày này trong lịch'),
  ghiChu('Sự tích kể theo truyện xưa, mỗi vùng có thể kể khác nhau. Điều kiêng là tục dân gian, để tham khảo.')].filter(Boolean))}
/* ---- Thiệp chúc ngày lễ ---- */
const tenLeThiep=(t,j)=>ND_LE[t].tet?`Chúc mừng năm mới ${ccN(t==='Giao thừa'?L.am(j).y+1:L.am(j).y)}`:t;
async function veThiepLe(o,vuong){return giayAnh(vuong,async({W,H:h,khoi,svg,v})=>{const hh=(k,x,y,w)=>svg(`<svg viewBox="0 0 100 100">${A3.im(k,0,0,100)}</svg>`,x,y,w,w),k=v?300:600;
 if(!v){await hh('vat/hoano',64,70,190);await hh('vat/hoano2',W-254,70,190)}await hh(o.h,W/2-k/2,v?58:150,k);let y=v?372:800;
 y=khoi(o.dau,90,y,W-180,v?64:150,v?48:76,800,'#b3261e','center')+(v?14:36);if(o.gui)y=khoi('Gửi '+o.gui,90,y,W-180,v?48:80,v?34:50,600,'#a06a08','center')+(v?14:36);
 khoi(o.loi,110,y,W-220,h-y-(v?o.ky?230:160:o.ky?360:230),v?38:58,600,'#4a1f18','center');if(o.ky)khoi(o.ky,110,h-(v?196:316),W-220,v?54:86,v?36:56,800,'#b3261e','center')})}
function moThiepLe(t,j){const o=ND_LE[t],e=tao('textarea',{class:'vietkhan',rows:4,maxlength:300,'aria-label':'Lời trên thiệp',placeholder:'Viết lời của bạn'}),o1=(nhan,ph,v,max)=>{const i=tao('input',{type:'text',maxlength:max,placeholder:ph,'aria-label':nhan,value:v,autocomplete:'off'});return [i,tao('label',{class:'nhanthiep'},nhan,i)]},[gui,gui_]=o1('Gửi tới ai','Ví dụ: '+o.den,'',40),[ky,ky_]=o1('Người gửi','Tên của bạn',hs()?hs().goi||hs().ten:'',40),loi=tao('p',{class:'loi',role:'alert'});
 const chon=tao('div',{class:'loithiep'},o.chuc.map((c,i)=>tao('button',{'aria-pressed':String(!i),onclick:()=>{e.value=c;[...chon.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))}},c)));e.value=o.chuc[0];e.oninput=()=>{loi.textContent='';[...chon.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(o.chuc[k]===e.value)))};
 mo(tao('h1',{},o.tt||'Gửi thiệp chúc'),tao('p',{class:'nhat',style:'margin:0 0 10px'},`${tenLeThiep(t,j)}. Chọn một lời có sẵn hoặc tự viết.`),chon,e,loi,gui_,ky_,
  tao('button',{class:'nut',style:'margin-top:14px',onclick:()=>{const l=e.value.trim();if(!l){loi.textContent='Viết vài chữ cho thiệp đã nhé.';return e.focus()}moAnh({ve:veThiepLe,h:o.h,dau:tenLeThiep(t,j),gui:gonChu(gui.value),loi:l,ky:gonChu(ky.value)},'thiep-'+tepTen(t),`${tenLeThiep(t,j)}: ${l}`)}},'Xem thiệp và gửi'),tao('button',{class:'nut phu',style:'margin-top:9px',onclick:dong},'Đóng'))}
