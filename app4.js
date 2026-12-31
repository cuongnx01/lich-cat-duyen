'use strict';
/* Hôm nay của bạn, Xem tuổi hợp nhau, Theo tháng, Cúng lễ, ảnh chia sẻ. Tính hết trên máy, không cần mạng */
const kep=(n,a,b)=>Math.max(a,Math.min(b,n)),bam=(...x)=>{let h=2166136261;for(const c of x.join('|')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const mucDiem=d=>d>=78?3:d>=66?2:d>=54?1:0;
const theDiem=d=>tao('span',{class:'the '+['xau','','vua','tot'][mucDiem(d)]},ND_MOI.nhan[mucDiem(d)]);
/* nhóm tuổi: nho dưới 18, tre 18–30, trung 31–50, lon từ 51 */
const nhomTuoi=p=>{const t=tuoiCua(p);return t<18?'nho':t<=30?'tre':t<=50?'trung':'lon'};
const MATNHOM={nho:['hoc','gd','sk'],tre:['tc','gd','cv','tt','sk'],trung:['cv','sk','tt','gd','tc'],lon:['sk','gd','tt','cv']};
const CACMAT=p=>{const n=nhomTuoi(p),nghi=(p.toi&&p.v.viec==='nh')||tuoiCua(p)>=65;return MATNHOM[n].filter(k=>!(k==='cv'&&nghi))};
/* Mặt Trăng ở nhà thứ mấy thì thêm bớt cho từng mặt */
const TRANGDIEM={tc:[3,0,2,2,6,-1,6,3,1,-1,3,-4],gd:[0,0,3,6,3,0,2,0,1,-2,6,-2],cv:[3,1,2,-3,0,5,2,0,2,7,2,-5],hoc:[3,0,6,0,2,4,1,2,6,3,2,-3],tt:[1,6,0,1,-3,2,1,2,0,4,1,-3],sk:[1,0,0,2,3,6,0,-2,2,-2,0,1]};
const VIECMAT={tc:'cuoi',cv:'nhanviec',tt:'khaitruong',hoc:'nhaphoc'};
const hanhNgay=c=>['Thủy','Thổ','Mộc','Mộc','Thổ','Hỏa','Hỏa','Thổ','Kim','Kim','Thổ','Thủy'][c];
/* a so với b: 'cung' | 'duoc' (b sinh a) | 'cho' (a sinh b) | 'thang' (a khắc b) | 'thua' (b khắc a) */
const quanHanh=(a,b)=>{const [x,y,z]=ND_PT.sinh[a];return a===b?'cung':b===x?'duoc':b===y?'cho':b===z?'thang':'thua'};
const nhoLap=new Map();
function laSo(p){const g=gioCua(p);if(g===null)return null;const k=[p.d,p.m,p.y,p.gt,g].join();if(!nhoLap.has(k)){if(nhoLap.size>12)nhoLap.clear();nhoLap.set(k,TUVI.lap(p,g))}return nhoLap.get(k)}
/** Điểm và lời ngắn cho một ngày của một người. Có giờ sinh thì dựa vào lá số, không có thì dựa vào tuổi, mệnh và Mặt Trăng. */
function ngayCua(p,j){
 const s=laSo(p),nam=namAm(p),x=NGAYTOT.xem(j),tt=NGAYTOT.tuoi(x,nam),lon=NGAYTOT.phamLon(x).length,nha=(HOANGDAO.cung(HOANGDAO.trang(j,12))-HOANGDAO.cua(p).c+12)%12,ds=CACMAT(p),tr=L.TRUC.indexOf(x.n.truc),nho=conNho(p);
 const qh={cung:3,duoc:7,cho:-2,thang:3,thua:-6}[quanHanh(L.napAm(nam).hanh,hanhNgay(x.chi))],chung=(tt===2?7:tt===1?5:tt<0?-11:0)+(x.hoang?3:-3)+(s?qh*.4:qh),c=s&&s.o[cungNgay(s,p.gt,j)],lay=i=>diemCung(s,s.o[o12(c.chi+i)]);
 const d={};for(const k of ds){let v=61+chung+TRANGDIEM[k][nha]*1.4+(((bam(j,k,nam)%7)-3));const q=VIECMAT[k]&&ND_NGAY.viec.find(z=>z.id===VIECMAT[k]);if(q)v+=q.d[tr]*2.5;if(lon&&(k==='cv'||k==='tt'))v-=4;if(k==='sk'&&x.n.truc==='Trừ')v+=4;
  if(s)v+=kep((k==='gd'?(lay(1)+lay(11))/2:lay({tc:10,cv:4,hoc:4,tt:8,sk:7}[k]))*7-3,-14,18);d[k]=v}
 const tb=ds.reduce((a,k)=>a+d[k],0)/ds.length,tong=kep(Math.round(s?55.35+13.33*diemNgay(s,p.gt,j,x,tt,lon):tb),36,96);
 for(const k of ds)d[k]=kep(Math.round(d[k]+(tong-tb)*.6),32,97);
 const loi={};for(const k of ds){const m=(k==='tc'&&p.toi&&['docthan','lyhon','goa'].includes(p.v.hn)?ND_MOI.mat.tc1:ND_MOI.mat[k])[1][mucDiem(d[k])];loi[k]=m[bam(j,k,p.d,p.m)%m.length]}
 const ct=L.chiNam(nam),gio=gioCon(j,x.n.gio).filter(g=>o12(g-ct)!==6).map(g=>[g,(NGAYTOT.tamhop(g,ct)?3:NGAYTOT.luchop(g,ct)?2:0)+(g>=4&&g<=9?2:g===3||g===10?1:-3)]).sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0];
 const lt=t=>nho?locTre(t):t,sd=s?saoDoc(s,c).ds.map(([t])=>ND_LS.ngay[t]):[],nen=[...sd.map(z=>z.nen),ND_HD.nha[nha][6]].map(lt).filter(Boolean),tranh=[...(tt<0&&!nho?['Khởi sự việc lớn, vì ngày xung tuổi']:[]),...sd.map(z=>z.tranh),ND_HD.nha[nha][7]].map(lt).filter(Boolean),mo_=ND_MOI.mo[mucDiem(tong)];
 const mau=ND_PT.mau[L.napAm(nam).hanh][0].split(', ');
 return {j,x,tong,ds,d,loi,mo:mo_[bam(j,p.d,p.y)%mo_.length],gio:gio?gio[0]:null,xung:gioCon(j,[o12(ct+6)])[0],nen:nen[0]||'Làm xong việc nhỏ trước',tranh:tranh[0]||'Thức khuya',mau:mau[bam(j,'mau')%mau.length],nha,tt}}

/* ---- Hình vẽ nhỏ ---- */
const svg=(t,p={},...c)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in p)e.setAttribute(k,p[k]);e.append(...c);return e};
const vong=(d,co=92)=>{const r=40,c=2*Math.PI*r,t=svg('text',{x:50,y:51,'text-anchor':'middle','dominant-baseline':'central',class:'vs'});t.textContent=d;return svg('svg',{viewBox:'0 0 100 100',width:co,height:co,class:'vong m'+mucDiem(d),role:'img','aria-label':d+' trên 100'},svg('circle',{cx:50,cy:50,r,class:'vn'}),svg('circle',{cx:50,cy:50,r,class:'vd','stroke-dasharray':`${c*d/100} ${c}`,transform:'rotate(-90 50 50)'}),t)};
const hinh=d=>svg('svg',{viewBox:'0 0 24 24','aria-hidden':'true'},svg('path',{d}));
const HINH={tc:'M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 3-2 6.500-9 11.500z',gd:'M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6',cv:'M4 8h16v11H4zM9 8V5h6v3M4 13h16',hoc:'M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14',tt:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15 9c-.6-1-1.700-1.500-3-1.500-1.700 0-3 .9-3 2.200 0 3 6 1.600 6 4.600 0 1.300-1.300 2.200-3 2.200-1.400 0-2.500-.6-3-1.600M12 6v12',sk:'M3 12h4l2-6 4 12 2.500-6H21',
 lich:'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4',nen:'M12 3c2 2.500 2 4 0 6-2-2-2-3.500 0-6zM10 9h4v8h-4zM6 21h12M8 17h8v4H8z',nam:'M12 3l2.600 5.600 6 .7-4.500 4.100 1.200 6L12 16.400 6.700 19.400l1.200-6L3.400 9.300l6-.7z',tv:MUCLUAN[0][3],hd:MUCLUAN[1][3],ban:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.500 8.500l-2 5-5 2 2-5z',chiase:'M12 15V4M8 7.500 12 4l4 3.500M6 11H5v9h14v-9h-1'};

/* ---- Thẻ Hôm nay của bạn ---- */
const chao=()=>{const h=L.bayGio().h;return h<11?'Chào buổi sáng':h<13?'Chào buổi trưa':h<18?'Chào buổi chiều':'Chào buổi tối'};
const docKy=j=>{const p=hs();lgMuc='tv';AI.luan={p:{...p,toi:true}};lgTab='ngay';lgNg=kep(j-L.bayGio().j,0,30);sang('luan')};
function theCuaBan(j){
 const nay=L.bayGio().j;if(j<nay)return null;const p=hs();
 if(!p)return tao('div',{class:'khoi cuaban'},tao('h2',{},'Hôm nay của riêng bạn'),tao('p',{style:'margin:0 0 13px'},'Nhập hồ sơ một lần, mỗi sáng app chấm điểm ngày và chỉ giờ đẹp nhất cho bạn.'),tao('button',{class:'nut',onclick:()=>{if(!D.nhap)batDau();sang('ho')}},D.nhap?'Nhập tiếp hồ sơ':'Nhập hồ sơ'));
 const q={...p,toi:true},r=ngayCua(q,j),hn=j===nay;
 return tao('div',{class:'khoi cuaban'},tao('div',{class:'cbd'},vong(r.tong),tao('div',{},tao('span',{class:'nhat'},hn?`${chao()}, ${p.goi}`:`Ngày này với ${p.goi}`),tao('h2',{},hn?r.mo:ND_MOI.nhan[mucDiem(r.tong)]))),namVong(r.ds,r.d,r.loi),
  tao('div',{class:'giodep'},r.gio===null?'Hết giờ đẹp hôm nay':`Giờ đẹp nhất: ${L.khungGio(r.gio)}`),
  gapNho('Nên làm, nên tránh, màu hợp',null,tao('p',{},tao('b',{},'Nên: '),r.nen),tao('p',{},tao('b',{class:'do'},'Tránh: '),r.tranh),tao('p',{},tao('b',{},'Màu hợp: '),r.mau)),
  j-nay<=30?tao('div',{class:'hang'},tao('button',{class:'nut',onclick:()=>docKy(j)},'Đọc kỹ'),tao('button',{class:'nut phu vuongn',style:'flex:1','aria-label':'Chia sẻ',onclick:()=>anhNgay(q,r)},hinh(HINH.chiase),'Khoe')):null)}

/* ---- Lối tắt theo tuổi ---- */
function choCon(){lgViec='cuoi';AI.ngay={f:{v:{ten:'',gt:'',ngay:nMoi(),gio:'khong',gp:''},nhac:'Nhập thông tin con, cháu sắp cưới. Năm sinh của người kia nhập ở bước sau.'}};sang('ngay')}
/* 'nam' là lối vào cũ của Vận năm, nay là phần Theo tháng trong Tử vi trọn đời */
const vaoLuan=k=>{const th=k==='nam';if(th)k='tv';lgMuc=k;AI.luan=hs()&&k!=='hop'?{p:{...hs(),toi:true}}:{};lgTab=th?'thang':k==='tv'?'so':'ngay';lgNg=0;sang('luan')};
const namVan=()=>{const a=L.am(L.bayGio().j);return Math.min(a.m>=10?a.y+1:a.y,L.NAM_CUOI)};
const LOITAT={hop:()=>['Xem tuổi hợp nhau','Tình yêu, bạn bè, làm ăn','tc',()=>vaoLuan('hop')],nam:()=>['Từng tháng '+namVan(),'Đủ 12 tháng','nam',()=>vaoLuan('nam')],tv:()=>['Tử vi trọn đời','12 cung, các giai đoạn','tv',()=>vaoLuan('tv')],
 ngay:()=>['Chọn ngày','Khai trương, ký kết, xây sửa','lich',()=>vaoMuc('ngay')],con:()=>['Cưới cho con cháu','Chọn ngày hợp hai tuổi','lich',choCon],khan:()=>['Rằm, mùng 1','Sắm lễ và văn khấn','nen',()=>vaoMuc('khan')],ban:()=>['Hướng nhà, ban công','Hướng hợp, cách khắc phục','ban',()=>vaoMuc('ban')]};
const TATNHOM={nho:['hop','tv','ngay','khan'],tre:['hop','tv','nam','khan'],trung:['ngay','nam','ban','tv'],lon:['con','khan','nam','tv']};
const HTAT={con:'con',khan:'khan',ban:'ban',ngay:'ngay'};
const loiTat=()=>{const p=hs();return tao('div',{class:'tat'},(p?TATNHOM[nhomTuoi(p)]:['hop','khan','ngay','tv']).map(k=>{const [t,,,f]=LOITAT[k]();return tao('button',{class:'n-'+k,onclick:f},tao('b',{},t),k==='nam'?HV.dom(HV.giap(L.chiNam(namVan()),74)):tranh(HTAT[k]||k,82))}))};

/* ---- Sắp tới ---- */
const conNgay=n=>n===0?'hôm nay':n===1?'ngày mai':`còn ${n} ngày`;
function sapToi(){
 const j=L.bayGio().j,ds=dipToi(),r=[],hang=(n,t,m,f)=>r.push([n,tao('button',{class:'muc',onclick:f},tao('div',{class:'lichnho'},tao('b',{},String(L.duong(n).d)),tao('span',{},'Th '+L.duong(n).m)),tao('div',{},tao('b',{},t),tao('span',{class:'nhat'},m)),tao('span',{class:'the vua'},T1(conNgay(n-j))))]);
 const c=ds.find(x=>['mung1','ram'].includes(x[0]));if(c){const a=L.am(c[1]);hang(c[1],c[0]==='ram'?`Rằm tháng ${L.THANG[a.m]}`:`Mùng 1 tháng ${L.THANG[a.m]}`,'Sắm lễ, văn khấn',()=>{khanMuc=c[0];sang('khan')})}
 for(let i=1;i<=45&&L.trong(j+i);i++){const l=L.le(j+i).filter(t=>!t.startsWith('Mùng 1 Tết')&&!(c&&c[1]===j+i));if(l.length){hang(j+i,l[0],L.THU[L.ngay(j+i).w],()=>{J=j+i;sang('nay')});break}}
 const t=ds.find(x=>x[0]==='mung1tet');if(t&&t[1]-j<=120&&t[1]>j){const y=L.am(t[1]).y;hang(t[1],`Tết ${L.cc(L.canNam(y),L.chiNam(y))}`,`Tử vi từng tháng ${y} đã xem được`,()=>vaoLuan('nam'))}
 const p=hs();if(p&&nhomTuoi(p)==='trung'){const v=ND_NGAY.viec.find(x=>x.id==='kyket');for(let i=1;i<=40&&L.trong(j+i);i++)if(NGAYTOT.cham(j+i,v,[{ten:'',nam:namAm(p)}]).muc===3){hang(j+i,'Ngày đẹp cho việc lớn','Ký kết, giao dịch, hợp tuổi',()=>{J=j+i;sang('nay')});break}}
 return tao('div',{class:'khoi'},tao('h2',{},'Sắp tới'),tao('div',{class:'ds'},r.sort((a,b)=>a[0]-b[0]).map(x=>x[1])))}

/* ---- Xem tuổi hợp nhau ---- */
const HANCU={Khảm:'Bắc',Cấn:'Đông Bắc',Chấn:'Đông',Tốn:'Đông Nam',Ly:'Nam',Khôn:'Tây Nam',Đoài:'Tây',Càn:'Tây Bắc'};
const TRONG={tv:{tc:{menh:.25,can:.2,chi:.3,phi:.25,so:.35},vc:{menh:.25,can:.1,chi:.25,phi:.4,so:.4},ban:{menh:.25,can:.25,chi:.5,phi:0,so:.35},lam:{menh:.35,can:.2,chi:.35,phi:.1,so:.35},gd:{menh:.3,can:.25,chi:.45,phi:0,so:.35}},hd:{tc:{hd:.4,nt:.22,nhip:.1,trang:.28},vc:{hd:.4,nt:.22,nhip:.1,trang:.28},ban:{hd:.45,nt:.3,nhip:.1,trang:.15},lam:{hd:.4,nt:.2,nhip:.3,trang:.1},gd:{hd:.35,nt:.25,nhip:.1,trang:.3}}};
/* Lớp lá số: chỉ có khi biết giờ sinh của cả hai */
const chiHop=(za,zb)=>za===zb?'cung':NGAYTOT.xung(za,zb)?'xung':NGAYTOT.tamhop(za,zb)?'tam':NGAYTOT.luchop(za,zb)?'luc':(za+zb)%12===7?'hai':'thuong';
const cungHop=(s,loai)=>s.o.find(c=>c.ten===ND_MOI.soCung[loai]);
function soHop(s,t,loai){const N=ND_MOI,k=chiHop(s.menh,t.menh),d=(diemCung(s,cungHop(s,loai))+diemCung(t,cungHop(t,loai)))/2,m=mucCua(d);
 return ['so',kep(Math.round({tam:90,luc:88,cung:77,thuong:66,hai:52,xung:46}[k]*.55+kep(64+d*13,38,96)*.45),36,95),N.so[k][0],`Mệnh ở ${L.CHI[s.menh]} và Mệnh ở ${L.CHI[t.menh]}. ${N.so[k][1]} Cung ${N.soCung[loai]} của hai người nói về ${ND_TV.cung[N.soCung[loai]]}. ${N.soMuc[m]}`]}
/* Hai cách xem riêng, không trộn. tv: mệnh, can, con giáp, cung phi. hd: góc hai cung, nguyên tố, nhịp, Mặt Trăng.
   a, b: {nam (âm), gt, cung (hoàng đạo hoặc null), tr (cung Mặt Trăng lúc sinh, null nếu ngày ấy Trăng đổi cung)} */
function tinhHop(a,b,loai,cach='tv'){
 const N=ND_MOI,T=TRONG[cach][loai],o=[],kq=()=>{const w=o.reduce((s,x)=>s+T[x[0]],0),tong=Math.round(o.reduce((s,x)=>s+x[1]*T[x[0]],0)/w),xep=[...o].sort((x,y)=>y[1]-x[1]);return {tong,muc:tong>=82?3:tong>=68?2:tong>=56?1:0,o,manh:xep[0],yeu:xep[xep.length-1],cach}};
 if(cach==='hd'){const A=ND_HD.cung[a.cung],B=ND_HD.cung[b.cung],e=(d=>Math.min(d,12-d))(Math.abs(a.cung-b.cung)),[t,x]=ND_HD.cap[e];o.push(['hd',[80,70,87,50,96,56,79][e],t,`${A.ten} và ${B.ten}. ${x}`]);
  const n=A.nt===B.nt?'cung':NHOMNT[A.nt]===B.nt?'ban':['LửaNước','NướcLửa','ĐấtKhí','KhíĐất'].includes(A.nt+B.nt)?'khac':'lech';o.push(['nt',{cung:90,ban:88,lech:60,khac:48}[n],N.nt[n][0],`${A.nt} và ${B.nt}. ${N.nt[n][1]}`]);
  const h=A.nh===B.nh?A.nh:'khac';o.push(['nhip',{'mở đầu':60,'giữ vững':62,'linh hoạt':74,khac:80}[h],N.nhip[h][0],`${T1(A.nh)} và ${B.nh}. ${N.nhip[h][1]}`]);
  if(Number.isInteger(a.tr)&&Number.isInteger(b.tr)){const g=(d=>Math.min(d,12-d))(Math.abs(a.tr-b.tr)),k=[0,2,4].includes(g)?'hop':[3,6].includes(g)?'cang':'thuong';o.push(['trang',[90,66,86,50,95,62,56][g],N.trang[k][0],`Trăng ở ${ND_HD.cung[a.tr].ten} và ${ND_HD.cung[b.tr].ten}. ${N.trang[k][1]}`])}
  return kq()}
 const ha=L.napAm(a.nam).hanh,hb=L.napAm(b.nam).hanh,q=quanHanh(ha,hb),ca=L.canNam(a.nam),cb=L.canNam(b.nam),za=L.chiNam(a.nam),zb=L.chiNam(b.nam),dc=Math.abs(ca-cb);
 const m=q==='cung'?'cung':q==='duoc'||q==='cho'?'sinh':'khac';o.push(['menh',{sinh:92,cung:76,khac:46}[m],N.menh[m][0],`${ha} và ${hb}: ${N.menh[m][1]}`]);
 const c=dc===5?'hop':dc===6&&Math.min(ca,cb)<4?'xung':'thuong';o.push(['can',{hop:94,thuong:68,xung:44}[c],N.can[c][0],`${L.CAN[ca]} và ${L.CAN[cb]}. ${N.can[c][1]}`]);
 const z=chiHop(za,zb);o.push(['chi',{tam:96,luc:93,cung:75,thuong:66,hai:48,xung:38}[z],N.chi[z][0],`Tuổi ${L.CHI[za]} và tuổi ${L.CHI[zb]}. ${N.chi[z][1]}`]);
 if(T.phi){const pa=BATTRACH.cung(a.nam,a.gt),pb=BATTRACH.cung(b.nam,b.gt),k=BATTRACH.sao(pa,HANCU[pb]);o.push(['phi',{'Sinh khí':96,'Diên niên':94,'Thiên y':89,'Phục vị':78,'Họa hại':56,'Lục sát':49,'Ngũ quỷ':43,'Tuyệt mệnh':37}[k],k,`Cung ${pa} và cung ${pb}. ${N.phi[k]}`])}
 if(a.ls&&b.ls)o.push(soHop(a.ls,b.ls,loai));
 return kq()}
let hopLoai='',hopB=null,hopV=null,hopCach='tv',namCach='tv';
/* nút đổi cách xem: theo tử vi hay theo cung hoàng đạo */
const cungHD=p=>p.d?HOANGDAO.cua(p).c:null,trangHD=p=>{if(!p.d)return null;const j=L.jd(p.d,p.m,p.y),a=HOANGDAO.cung(HOANGDAO.trang(j,0)),b=HOANGDAO.cung(HOANGDAO.trang(j,24));return a===b?a:null};
const tre18=x=>x.d?tuoiThat(L.jd(x.d,x.m,x.y))<18:L.duong(L.bayGio().j).y-x.nam<18;
function veHop(p){
 const nho=conNho(p),ds=Object.keys(ND_MOI.loai).filter(k=>!nho||k==='ban'||k==='gd');if(!ds.includes(hopLoai))hopLoai=nho?'ban':coDoiCua(p)?'vc':({tre:'tc',trung:'tc',lon:'gd'})[nhomTuoi(p)];
 const hd=hopCach==='hd',chon=[tao('div',{class:'khoi'},tao('h2',{},'Muốn là gì của nhau?'),chonMot(ds.map(k=>[k,ND_MOI.loai[k][0]]),hopLoai,k=>{hopLoai=k;giuCuon(veLuan)}))],lai=t=>tao('button',{class:'nut phu',onclick:()=>{hopB=hopV=null;veLuan();dauTrang()}},t);
 if(!hopB)return [...chon,...formB(p)];
 if(['tc','vc'].includes(hopLoai)&&tre18(hopB))return [...chon,tao('div',{class:'khoi'},tao('p',{style:'margin:0 0 12px'},`${hopB.goi} chưa đủ 18 tuổi nên không xem tình yêu, vợ chồng. Có thể xem bạn bè hoặc người trong nhà.`),lai('Chọn người khác'))];
 const A={nam:namAm(p),gt:p.gt,cung:cungHD(p),tr:trangHD(p),ls:laSo(p)},B={nam:hopB.nam,gt:hopB.gt,cung:cungHD(hopB),tr:trangHD(hopB),ls:laSo(hopB)},r=tinhHop(A,B,hopLoai,hopCach),N=ND_MOI,k=N.kqHop[r.muc],ta=p.goi==='Người này'?'Người thứ nhất':p.goi,tb=hopB.goi,mat=(t,x)=>tao('div',{},tao('i',{class:'tron'},HV.dom(hd?HV.cung(x.cung,72):HV.giap(L.chiNam(x.nam),72))),tao('b',{},t),tao('span',{class:'nhat'},hd?ND_HD.cung[x.cung].ten:'Tuổi '+L.CHI[L.chiNam(x.nam)])),[M,Y]=hd?[N.manhhd,N.yeuhd]:[N.manh,N.yeu],lt=z=>nho?locTre(z):z;
 return [...chon,tao('div',{class:'khoi hopkq'},tao('div',{class:'hai2'},mat(ta,A),vong(r.tong,96),mat(tb,B)),tao('h2',{style:'text-align:center;font-size:22px;margin:8px 0 6px'},k[0]),tao('p',{style:'margin:0'},k[1]),
   tao('div',{class:'hang',style:'margin-top:14px'},tao('button',{class:'nut',onclick:()=>anhHop(ta,tb,A,B,r)},'Chia sẻ ảnh'),tao('button',{class:'nut phu',onclick:()=>guiLink(()=>linkHop(p,A),`${ta} rủ bạn xem hai người hợp nhau bao nhiêu điểm.`,`Bên này ra ${r.tong} điểm: ${k[0]}.`)},DU?'Rủ người khác xem':'Gửi link rủ người khác')),tao('div',{class:'hang',style:'margin-top:9px'},lai('Người khác'))),
  tao('div',{class:'khoi noi hainut'},tao('div',{class:'lk'},tao('b',{},'Hợp nhất ở đâu'),tao('p',{},M[hopLoai][r.manh[0]])),tao('div',{class:'lk'},tao('b',{class:'do'},'Dễ vướng ở đâu'),tao('p',{},Y[hopLoai][r.yeu[0]]))),
  tao('div',{class:'khoi'},tao('h2',{},r.o.length+' lớp để nhìn'),r.o.map(([l,d,t,x])=>tao('details',{},tao('summary',{},tao('b',{},N.lop[l]),tao('span',{class:'the '+(d>=82?'tot':d>=66?'vua':d<50?'xau':'')},t)),tao('div',{class:'noi'},tao('p',{},x))))),
  tao('div',{class:'khoi noi'},tao('h2',{},'Hiểu tính từng người'),[[ta,A],[tb,B]].map(([t,x])=>{if(!hd){const na=L.napAm(x.nam);return [tao('h3',{},t),tao('p',{},N.giap[L.chiNam(x.nam)]),tao('p',{class:'nhat'},`Sinh năm ${ccN(x.nam)}, mệnh ${na.ten}, hành ${na.hanh}.`)]}
   const h=ND_HD.cung[x.cung],q=lt(({tc:h.tc,vc:h.tc,lam:h.cv})[hopLoai]||ND_HD.them[x.cung][0]);return [tao('h3',{},t),tao('p',{},`${h.ten}. ${lt(h.manh)} ${lt(h.yeu)}`),q?tao('p',{},tao('b',{},({tc:'Khi yêu. ',vc:'Khi yêu. ',lam:'Khi làm việc. '})[hopLoai]||'Với người thân, bạn bè. '),q):null,tao('p',{},tao('b',{},'Khi căng thẳng. '),lt(ND_HD.them[x.cung][1]))].filter(Boolean)}).flat()),
  !hd&&A.ls&&B.ls?tao('div',{class:'khoi noi'},tao('h2',{},'Đọc theo lá số hai người'),[[ta,A],[tb,B]].map(([t,x])=>{const c=cungHop(x.ls,hopLoai),q=saoDoc(x.ls,c),i=TUVI.TEN.indexOf(c.ten);return [tao('h3',{},t),tao('p',{},tao('b',{},`Cung ${c.ten}, ${q.muon?'mượn ':''}sao ${q.ds.map(([z])=>z).join(', ')}. `),lt(q.ds.map(([z,g])=>{const w=ND_LS.sao[z].c[i];return typeof w==='string'?w:w[tot_(g)]}).join(' '))||'Giữ nếp quan tâm nhau mỗi ngày.')]}).flat()):null,
  !hd&&!(A.ls&&B.ls)?ghiChu(`Chưa có giờ sinh của ${[!A.ls&&ta,!B.ls&&tb].filter(Boolean).join(' và ')} nên chưa đọc được lớp lá số. Có giờ sinh cả hai thì luận sẽ chính xác hơn.`):null,
  hd?tao('div',{class:'khoi noi'},tao('h2',{},'Làm người kia vui'),tao('p',{},N.vui[B.cung]),A.cung!==B.cung?tao('p',{},N.vui[A.cung]):null):null,
  tao('div',{class:'khoi noi'},lietKe('Nên làm cùng nhau',N.cungLam[hopLoai])),ghiChu((hd?r.o.length<4?'Hôm một trong hai người sinh ra, Mặt Trăng đổi cung nên lớp Mặt Trăng được bỏ qua. ':'Tính theo Mặt Trời và Mặt Trăng lúc sinh của hai người. ':'Tính theo năm sinh âm lịch: mệnh, can, con giáp'+(TRONG.tv[hopLoai].phi?', cung phi':'')+(A.ls&&B.ls?', và lá số theo giờ sinh':'')+'. ')+'Để tham khảo và giải trí. Hợp hay không vẫn do cách hai người đối xử với nhau.')]}
/* Người kia: bắt buộc giới tính và ngày, tháng, năm sinh; tên và giờ sinh bỏ qua được */
function formB(p){
 const kh=[p.ten,p.d,p.m,p.y].join();if(!hopV||hopV.kh!==kh)hopV={kh,v:{ten:'',gt:'',ngay:nMoi(),gio:'',gp:''}};const v=hopV.v,loi=tao('p',{class:'loi',role:'alert'});
 return [tao('div',{class:'khoi'},tao('h2',{},'Người kia'),oNguoi(v,'Tên hoặc cách gọi (có thể bỏ trống)',true),loi,
   tao('button',{class:'nut',onclick:()=>{const e=loiNguoi(v,true);if(e){loi.textContent=e;loi.scrollIntoView({block:'center'});return}
    const j=doNgay(v.ngay).j,t=L.duong(j);hopB={goi:v.ten.trim().replace(/\s+/g,' ')||'Người kia',d:t.d,m:t.m,y:t.y,gt:v.gt,gio:gioLuu(v),nam:L.am(j).y};veLuan();dauTrang();giuLui()}},'Xem hai người'))]}

/* ---- Theo năm, Theo tháng ---- */
const SAONAM={nam:['Mộc Đức','La Hầu','Thổ Tú','Thủy Diệu','Thái Bạch','Thái Dương','Vân Hớn','Kế Đô','Thái Âm'],nu:['Thủy Diệu','Kế Đô','Vân Hớn','Mộc Đức','Thái Âm','Thổ Tú','La Hầu','Thái Dương','Thái Bạch']};
/* sao chiếu mệnh nâng hay ép mặt nào, dùng khi chưa có giờ sinh để lập lá số */
const SAOMAT={'La Hầu':{cv:-7,sk:-3,hoc:-4},'Kế Đô':{gd:-5,tc:-6,sk:-2},'Thái Bạch':{tt:-9,sk:-2},'Vân Hớn':{cv:-4,sk:-4,hoc:-3},'Thổ Tú':{gd:-5,tc:-2},'Thái Dương':{cv:8,tt:4,hoc:5},'Thái Âm':{tt:6,tc:5,gd:4},'Mộc Đức':{gd:6,tc:6,sk:3},'Thủy Diệu':{tt:5,cv:3,hoc:3,tc:-2}};
const saoNam=(nam,gt,y)=>SAONAM[gt][(y-nam+1)%9];
const quanChi=(a,b)=>a===b?'cung':NGAYTOT.xung(a,b)?'xung':NGAYTOT.tamhop(a,b)?'tam':NGAYTOT.luchop(a,b)?'luc':(a+b)%12===7?'hai':'thuong';
function tinhNam(p,y,gon){
 const s=laSo(p),nam=namAm(p),tuoi=y-nam+1,ct=L.chiNam(nam),nho=nhoO(p,y),j0=L.bayGio().j,sao=tuoi>=10?saoNam(nam,p.gt,y):null,qc=quanChi(ct,L.chiNam(y)),hn=quanHanh(L.napAm(nam).hanh,L.napAm(y).hanh),xk=ND_NGAY.viec.find(v=>v.id===(nho?'nhaphoc':'khaitruong')),dc={tam:9,luc:7,cung:-3,xung:-10,hai:-5,thuong:0};
 const goc=(sao?ND_MOI.saoNam[sao][0]*4:0)+dc[qc]*.6+{duoc:6,cho:-1,cung:4,thang:3,thua:-5}[hn],th=s?tieuHan(s,p.gt,y):null,dCung=c=>{const l=i=>s.o[o12(c+i)];return diemCung(s,l(0))*.5+diemCung(s,l(4))*.25+diemCung(s,l(8))*.25};
 const thang=(gon?[]:L.cacThang(y)).filter(t=>t.j+t.du>j0).map(t=>{const q=quanChi(ct,(t.m+1)%12),c=s?o12(th-(s.thang-1)+s.h+(t.m-1)):null;
  const diem=kep(Math.round(62+goc*.5+dc[q]+(s?kep(dCung(c)*8-3,-14,18):0)+(bam(y,t.m,nam)%5-2)),34,95),dep=[];
  for(let j=Math.max(t.j,j0+1);j<t.j+t.du&&L.trong(j);j++){const z=NGAYTOT.cham(j,xk,[{ten:'',nam}]);if(z.muc>=2&&!NGAYTOT.phamLon(z.x).length)dep.push([z.s,j])}dep.sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
  return {...t,q,c,diem,dep:dep.slice(0,3).map(x=>x[1]).sort((a,b)=>a-b)}});
 const tong=kep(Math.round(62+goc+(s?kep(dCung(th)*8-3,-14,18):0)),36,95);
 return {goc,dc,s,nam,tuoi,sao,qc,hn,th,thang,tong,nho,y,tt:NGAYTOT.namTuoi(nam,y).map(x=>x[0])}}
/* Lời riêng cho người đã có gia đình: bỏ chuyện cưới hỏi, ra mắt */
const CHOVC=[['cầu hôn hoặc bàn chuyện cưới trong tháng này','nhìn lại chặng đường đã đi cùng nhau'],['Rất đẹp cho cưới hỏi, ăn hỏi, làm lành.','Rất đẹp để làm mới tình cảm, làm lành.'],['Định ngày, ra mắt, làm mới lời hứa với nhau.','Làm mới lời hứa với nhau, chụp một tấm ảnh hai người.'],['Để tính sĩ diện át niềm vui.','Vì sĩ diện mà không chịu mở lời trước.'],['Áp lực chuyện cưới, chuyện con, chuyện tiền','Áp lực chuyện con, chuyện nhà, chuyện tiền'],['Hợp cưới, dọn về chung, đón tin con cái.','Hợp sửa sang chỗ ở, đón tin con cái.'],['Lo tiệc tới kiệt sức.','Lo việc nhà tới kiệt sức.'],['đưa nhau về ra mắt','đưa nhau về thăm hai bên']];
/* Chi tiết một tháng ở mục Theo tháng: may xấu ra sao, vì sao, rồi từng mặt có dự báo, nên làm, nên tránh */
function loiThang(p,r,t,y){
 const T=ND_THANG[t.m],nho=r.nho,lt=x=>nho?locTre(x):x,s=r.s,mk=matKy(p,y),ds=nho?['hoc','sk']:['cv','tt','tc','sk'].filter(k=>k!=='cv'||mk.includes('cv')),IK={cv:4,hoc:4,tt:8,tc:10,sk:7},o=[],nen=r.goc*.3+r.dc[t.q]*.7;
 const d=s?diemMat(s,t.c,ds,nen,t.diem,y,t.m):canDiem(ds,Object.fromEntries(ds.map(k=>[k,61+nen+(bam(p.d,p.m,p.y,y,t.m,k)%19-9)])),t.diem),cu=s?s.o[t.c].ten:'',may=ND_MAY[mucDiem(t.diem)],[tu,xui]=s?ND_CUNGTHANG[cu]:ND_CHITHANG[t.q],b=(n,x,do_)=>x?tao('p',{},tao('b',{class:do_?'do':''},n+' '),x):null,qh=ND_MOI.thangChi[t.q];
 o.push(tao('p',{},lt(T.canh)||'Tháng nên giữ nếp ăn ngủ và học đều.'),tao('h3',{},'Tháng này may hay xấu'),b('Khả năng gặp may: '+may[0].toLowerCase()+'.',may[1]),b('May từ đâu.',lt(tu.replace(/^May (nằm ở|tới từ|ở) /,(m,z)=>z==='tới từ'?'Từ ':z==='nằm ở'?'Ở ':'Ở ')).replace(/^./,c=>c.toUpperCase())),b('Dễ xui ở đâu.',lt(xui),1),b(`Tuổi ${L.CHI[L.chiNam(r.nam)]} với tháng này.`,lt(qh[(t.m+y)%qh.length])));
 for(const k of ds){const m=mucDiem(d[k]),i=Math.min(2,m),q=s&&s.o[o12(t.c+IK[k])],dq=q?diemCung(s,q):0,sao=q?saoDoc(s,q).ds.find(([,g])=>tot_(g)===(i?0:1)):null;let u,v,x;
  if(k==='hoc')[u,v,x]=[T.hoc,'',''];else{let c=T[k==='tc'&&motMinh(p)?'tc1':k][i];if(k==='tc'&&coDoiCua(p))for(const [a,z] of CHOVC)c=c.replace(a,z);[u,v,x]=c.split('|')}
  const rieng=sao&&k!=='hoc'?lt(k==='sk'?ND_LS.sao[sao[0]].van.sk:ND_LS.sao[sao[0]].van[k][i?0:1]):'';if(nho&&k==='sk'){u=lt(u);v=lt(v);x=lt(x)}
  o.push(tao('div',{class:'matthang'},tao('div',{class:'dau2',style:'margin:14px 0 4px'},tao('h3',{style:'margin:0'},ND_MOI.mat[k][0]),theDiem(d[k])),u||rieng?tao('p',{},[u,rieng].filter(Boolean).join(' ')):null,b('Nên:',v),b('Tránh:',x,1),q&&(i===2&&dq>=.8||i===0&&dq<-.1)?tao('p',{class:'nhat'},T1(canCu(s,q,i===2,k))+'.'):null))}
 const cv=[],nay=L.bayGio().j,g=j=>{const z=L.duong(j);return `${z.d}/${z.m}`};for(let j=Math.max(t.j,nay+1);j<t.j+t.du&&L.trong(j);j++)if(NGAYTOT.tuoi(NGAYTOT.xem(j),r.nam)<0)cv.push(j);
 if(t.dep.length||cv.length)o.push(tao('h3',{},'Ngày trong tháng (dương lịch)'),t.dep.length?b(nho?'Hợp việc học:':'Ngày đẹp cho việc lớn:',t.dep.map(g).join(', ')+'.'):null,cv.length?b(nho?'Ngày xung tuổi:':'Ngày xung tuổi, đừng làm việc lớn:',cv.slice(0,4).map(g).join(', ')+'.',1):null);
 return o}
/* ---- Lưu và chia sẻ tệp ảnh (hình vẽ nằm ở app6.js) ---- */
const tepAnh=u=>{const b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Blob([a],{type:'image/png'})};
function luuAnh(u,ten){if(MAY&&MAY.luuAnh){MAY.luuAnh(u.split(',')[1],ten+'.png');return}const a=tao('a',{href:URL.createObjectURL(tepAnh(u)),download:ten+'.png'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);daLuuAnh(true,'mục Tải xuống')}
async function guiAnh(u,ten,loi){if(MAY&&MAY.chiaSe)return MAY.chiaSe(u.split(',')[1],loi);const f=new File([tepAnh(u)],ten+'.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]}))return await navigator.share({files:[f],text:loi})}catch(e){if(e.name==='AbortError')return}luuAnh(u,ten)}
window.daLuuAnh=(ok,noi)=>{bao(ok?'Đã lưu ảnh ✓':'Máy không lưu được ảnh. Thử nút Chia sẻ.');const n=document.querySelector('#hop [data-luu]'),t=document.querySelector('#hop .daluu');if(n){n.textContent=ok?'Đã lưu ✓':'Lưu ảnh';n.disabled=false;n.classList.toggle('roi',!!ok)}if(t){t.hidden=!ok;if(ok)setTimeout(()=>t.scrollIntoView({block:'nearest'}),0);if(ok)t.textContent=`Đã lưu ảnh. Mở ${noi||'Thư viện ảnh, thư mục '+TENAPP()} để xem.`}};

/* ---- Thông báo sáng và ô lịch ngoài màn hình ---- */
const nhacLe=j=>{const a=L.am(j),b=L.trong(j+1)?L.am(j+1):null;return a.d===1?'Hôm nay mùng 1.':a.d===15?'Hôm nay Rằm.':b&&b.d===1?'Mai là mùng 1, chiều nay sắm lễ được.':b&&b.d===15?'Mai là Rằm, chiều nay sắm lễ được.':''};
function loiRieng(p,j){const r=ngayCua(p,j),k=[...r.ds].sort((a,b)=>r.d[b]-r.d[a])[0];return {r,k,cau:`${r.tong} điểm. ${r.mo}. ${ND_MOI.mat[k][0]}: ${r.loi[k]} Tránh: ${r.tranh[0].toLowerCase()+r.tranh.slice(1)}.`+(r.gio===null?'':` Giờ tốt nhất ${L.khungGio(r.gio)}.`)}}
function duLieuO(){const p=hs()&&{...hs(),toi:true},j=L.bayGio().j,o={};for(let i=0;i<400&&L.trong(j+i);i++){const n=L.ngay(j+i),x=i<45&&p?ngayCua(p,j+i):null;o[j+i]=[n.thu+(n.m<10?`, tháng ${n.m}`:`, th. ${n.m}`),String(n.d),`${n.am.d}/${n.am.m}${n.am.nhuan?' nhuận':''} âm, ${n.ccNgay}`,x?`${x.tong} điểm. ${x.mo}`:n.le[0]||nhacLe(j+i)||`Trực ${n.truc}`,'Giờ tốt '+(x&&x.gio!==null?L.khungGio(x.gio):n.gio.filter(c=>c>=4&&c<=9).slice(0,2).map(L.khungGio).join(', '))]}return o}
const capO=()=>{if(MAY&&MAY.datO)setTimeout(()=>{try{MAY.datO(JSON.stringify(duLieuO()))}catch(e){/* ô lịch giữ dữ liệu cũ */}},700)};
