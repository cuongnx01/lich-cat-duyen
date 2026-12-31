'use strict';
/* Hình của Cúng lễ: đồ lễ, nơi cúng, người làm lễ, bốn động tác. Ghép từ ảnh 3D có sẵn trong app, không cần mạng */
const DOLE=(()=>{
 /* khóa: [tên, nhóm, hàng từ trong ra 0..3, mặn] */
 const M={huong:['Bát hương','den',0],nen:['Đôi nến','den',0],dendau:['Đèn dầu','den',0],nensao:['Nến của sao','den',3],
  hoa:['Hoa tươi','hoa',1],hoacuc:['Hoa cúc','hoa',1],hoahong:['Hoa hồng','hoa',1],hoatrang:['Hoa trắng','hoa',1],sen:['Hoa sen','hoa',1],
  nguqua:['Mâm ngũ quả','qua',1],qua:['Trái cây','qua',1],chuoi:['Nải chuối','qua',1],duahau:['Dưa hấu','qua',1],buoi:['Bưởi','qua',1],dua:['Dừa xiêm','qua',1],mia:['Mía','qua',1],
  co:['Mâm cơm mặn','man',2,1],ga:['Gà luộc','man',2,1],heo:['Heo quay','man',2,1],tamsen:['Bộ tam sên','man',2,1],gio:['Giò, chả','man',2,1],nem:['Nem rán','man',2,1],canh:['Canh măng','man',2,1],thitkho:['Thịt kho trứng','man',2,1],ca:['Cá chép','man',2,1],com:['Bát cơm, trứng','man',2,1],trungluoc:['Trứng luộc','man',2,1],
  comchay:['Mâm cơm chay','chay',2],xoi:['Xôi','chay',2],che:['Chè','chay',2],oan:['Oản','chay',2],chao:['Cháo trắng','chay',2],xoi12:['12 phần xôi','chay',2],che12:['12 phần chè','chay',2],khoai:['Khoai, ngô','chay',2],bong:['Bỏng ngô','chay',2],
  banh:['Bánh kẹo','banh',2],banhtet:['Bánh chưng, tét','banh',2],banhtroi:['Bánh trôi, chay','banh',2],trungthu:['Bánh nướng, dẻo','banh',2],phuthe:['Bánh phu thê','banh',2],
  trau:['Trầu cau','ruou',3],ruou:['Rượu','ruou',3],ruounep:['Rượu nếp','ruou',3],tra:['Ấm trà','ruou',3],nuoc:['Nước sạch','ruou',3],caphe:['Cà phê','ruou',3],gao:['Gạo, muối','ruou',3],
  vang:['Tiền vàng','ma',3],thoivang:['Thỏi vàng giấy','ma',3],quanao:['Quần áo giấy','ma',3],ngua:['Ngựa giấy','ma',3],nhagiay:['Nhà giấy','ma',3],mu:['Mũ áo Táo quân','ma',1],
  anh:['Ảnh thờ','rieng',0],sao:['Bài vị sao','rieng',0],dochoi:['Đồ chơi trẻ con','rieng',3],xongnha:['Đồ xông nhà','rieng',3],khandon:['Khăn, chổi mới','rieng',3]};
 const NHOM={den:'Hương, đèn',hoa:'Hoa',qua:'Trái cây',man:'Đồ mặn',chay:'Đồ chay',banh:'Bánh',ruou:'Trầu, rượu, trà',ma:'Vàng mã',rieng:'Đồ riêng của lễ'};
 /* đọc danh sách cần chuẩn bị của lễ để biết sắm hình nào */
 const TU=[[/giò|chả/i,'gio'],[/nem|ram,/i,'nem'],[/canh măng/i,'canh'],[/thịt kho/i,'thitkho'],[/heo quay|lợn quay/i,'heo'],[/tam sên/i,'tamsen'],[/dưa hấu/i,'duahau'],[/oản/i,'oan'],[/mâm chay|cơm chay|lễ chay/i,'comchay'],[/bánh nướng|trung thu/i,'trungthu'],[/phu thê/i,'phuthe'],[/bỏng/i,'bong'],[/khoai|ngô luộc/i,'khoai'],[/^mía|, mía|cây mía/i,'mia'],[/bánh chưng|bánh tét/i,'banhtet'],[/quần áo giấy|đồ mã|quần áo quan/i,'quanao'],[/ngựa/i,'ngua'],[/cà phê/i,'caphe'],[/đồ chơi/i,'dochoi'],[/bồ kết|xông trầm/i,'xongnha'],[/khăn sạch|chổi mới/i,'khandon'],[/bưởi,|, bưởi/i,'buoi'],[/chuối/i,'chuoi'],[/cúc vàng/i,'hoacuc'],[/hoa trắng/i,'hoatrang'],[/hoa hồng/i,'hoahong'],[/chè(?! \p{L}*kho)/iu,'che'],[/^trà$|rượu, trà|trà, /i,'tra'],[/trứng luộc/i,'trungluoc'],[/gà luộc|gà trống/i,'ga'],[/tiền vàng|vàng mã/i,'vang'],[/xôi/i,'xoi'],[/bánh kẹo/i,'banh']];
 function sam(d,m,chay){const s=new Set(d.bay.flat());for(const t of [...d.sam,...d[m]])if(!/^(Đi |Nhiều nhà|Nhiều nơi|Người buôn|Miền|Tục|Ít nơi)/.test(t))for(const [r,k] of TU)if(r.test(t))s.add(k);if(s.has('co'))['canh','ga'].forEach(k=>s.has(k)&&k==='canh'&&s.delete(k));if(s.has('che12'))s.delete('che');if(s.has('xoi12'))s.delete('xoi');if(s.has('hoatrang')||s.has('hoahong')||s.has('sen')||s.has('hoacuc'))s.delete('hoa');if(chay){let man=0;for(const k of [...s])if(M[k]&&M[k][3]){s.delete(k);man=1}if(man)s.add('comchay')}return [...s].filter(k=>M[k])}
 /* trang trí */
 const TT={denlong:'Đèn lồng đỏ',caudoi:'Câu đối',rem:'Rèm nhung',daden:'Dây đèn',hac:'Đôi hạc đồng',dinh:'Đỉnh đồng',dao:'Cành đào',mai:'Cành mai',senlon:'Chậu sen',thamdo:'Thảm đỏ',hy:'Chữ hỷ',trang:'Rèm, hoa trắng'};
 function trangTri(d,noi,m){if(['nhaptrang','bon9','tram','caitang','mocua'].includes(d.id))return ['trang'];if(d.id==='tamo'||d.id==='thanhminh')return ['senlon'];const s=[];if(['tatnien','giaothua','mung1tet','hoavang','khaixuan','viatroi','viathantai','tao'].includes(d.id))s.push(m==='b'?'dao':'mai','denlong');if(['dayngo','anhoi','cuoi','dongphong'].includes(d.id))s.push('hy','denlong','thamdo');if(d.id==='trungthu')s.push('denlong','daden');if(['phatdan','vulan'].includes(d.id)||noi==='chua'||noi==='phat')s.push('senlon');if(['nha','nhatho','den'].includes(noi))s.push('hac','caudoi');if(['khaitruong','daythang','thoinoi','daycu','mungtho'].includes(d.id))s.push('denlong','thamdo');if(!s.length||['san','cua','song'].includes(noi)&&!s.includes('denlong'))s.push('dinh');return [...new Set(s)]}
 return {M,NHOM,TT,sam,trangTri}})();

/* ---- Người làm lễ ---- */
/* Mỗi người có các dáng đứng yên: d0 d1 d2 d3 vái nhìn từ sau, w1 bước đi, q0…q4 quỳ rồi lạy, d0n q0n q4n d3n nhìn từ trước, th ngồi thiền, ni ngồi chắp tay, g0 g1 gõ mõ, f0 đứng nói, cd chân dung.
   Các dáng xếp chồng, style.css cho hiện lần lượt nên thành cử động */
const NGUOIVE=(()=>{
 /* tên, nữ, nhóm */
 const HET={ong:['Ông',0,'gd'],ba:['Bà',1,'gd'],bo:['Bố',0,'gd'],me:['Mẹ',1,'gd'],anh:['Anh trai',0,'gd'],chi:['Chị gái',1,'gd'],emt:['Em trai',0,'gd'],emg:['Em gái',1,'gd'],
  co:['Cô',1,'hh'],di:['Dì',1,'hh'],chu:['Chú',0,'hh'],bac:['Bác trai',0,'hh'],bacg:['Bác gái',1,'hh'],cau:['Cậu',0,'hh'],mo:['Mợ',1,'hh'],thim:['Thím',1,'hh'],
  hxong:['Ông hàng xóm',0,'hx'],hxba:['Bà hàng xóm',1,'hx'],hxanh:['Anh hàng xóm',0,'hx'],hxchi:['Chị hàng xóm',1,'hx'],hxemt:['Em trai hàng xóm',0,'hx'],hxemg:['Em gái hàng xóm',1,'hx'],
  hsnam:['Học sinh nam',0,'nn'],hsnu:['Học sinh nữ',1,'nn'],svnam:['Sinh viên nam',0,'nn'],svnu:['Sinh viên nữ',1,'nn'],shipper:['Shipper áo cam',0,'nn'],xeom:['Xe ôm áo xanh lá',0,'nn'],taxi:['Tài xế taxi áo xanh ngọc',0,'nn'],garan:['Nhân viên gà rán',0,'nn'],garan2:['Nhân viên quán gà',1,'nn'],anxin:['Người ăn xin',0,'nn'],nganhang:['Nhân viên ngân hàng',1,'nn'],vanphong:['Dân văn phòng',0,'nn'],pt:['PT phòng gym',0,'nn'],daubep:['Đầu bếp',0,'nn'],bacsi:['Bác sĩ',1,'nn'],cogiao:['Cô giáo',1,'nn'],congnhan:['Công nhân',0,'nn'],nongdan:['Bác nông dân',1,'nn'],suthay:['Sư thầy',0,'nn']},
  NHOM={gd:'Gia đình',hh:'Họ hàng',hx:'Hàng xóm',nn:'Nghề nghiệp'},DU=new Set(A3SO.co5||[]),CHON=Object.fromEntries(Object.entries(HET).filter(([k])=>DU.has(k)));
 /* nhân vật cũ người dùng đã chọn trước đây chuyển sang người mới gần nhất */
 const CU={xanh:'bo',reu:'chu',do:'me',hong:'co',nau:'ong',lam:'hxong',tim:'ba',nau2:'hxba',tnnam:'bac',tnnu:'bacg',thnam:'hxanh',thnu:'hxchi',betrai:'emt',begai:'emg'},
  /* người gần nhất đang có: đúng mã, đúng nhóm và giới, rồi đúng giới */
  tim=k=>{k=CU[k]||k;if(CHON[k])return k;const x=HET[k],ds=Object.keys(CHON);return x&&(ds.find(z=>HET[z][1]===x[1]&&HET[z][2]===x[2])||ds.find(z=>HET[z][1]===x[1]))||ds[0]};
 const toi=()=>D.nguoile&&HET[CU[D.nguoile]||D.nguoile]?tim(D.nguoile):tim((hs()||{}).gt==='nu'?'chi':'anh'),nu=()=>!!CHON[toi()][1];
 const cung=()=>[...new Set((D.cungle||[]).filter(k=>HET[CU[k]||k]).map(tim))].filter(k=>k!==toi()).slice(0,7),TOIDA=8;
 const PM=68,h=(k,x,y,s,o='')=>{const [w,c,ax,ay]=A3SO.ng[k]||[.8,1.7,.4,1.6];return A3.im('ng/'+k,x-ax*s,y-ay*s,w*s,c*s,o)};
 const BO={dung:['d0','d1','d2','d3'],quy:['q0','q1','q2','q3','q4'],ngoi:['ni'],thien:['th'],di:['w1','w1']},KD={dung:'dung',quy:'quy',ngoi:'ngoi',thien:'thien',di:'di'};
 /* một người, gốc toạ độ ở chân */
 const mot=(m,x,y,k,dang='dung',tr=0)=>{m=tim(m);const s=PM*k,d=KD[dang]||'dung',nho=(A3SO.ng[m+'_d0']||[0,1.7])[1]/1.75;return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="${(-.04*s).toFixed(1)}" rx="${((d==='quy'?.34:d==='ngoi'||d==='thien'?.48:.30)*s*nho).toFixed(1)}" ry="${(.10*s*nho).toFixed(1)}" fill="#1a0a05" opacity=".30"/><g class="nl nl-${d}" style="--tr:${tr.toFixed(2)}s">${BO[d].map((f,i)=>`<g class="f${i}"${i?' opacity="0"':''}>${d==='di'&&i?`<g transform="scale(-1 1)">${h(m+'_'+f,0,0,s)}</g>`:h(m+'_'+f,0,0,s)}</g>`).join('')}</g></g>`};
 /* cả đoàn: người khấn ở chỗ đầu, người có mặt vào các chỗ sau. cho: [[x,y,k]]; người đứng gần vẽ sau */
 const doan=(cho,dang,ds)=>(ds||[toi(),...cung()]).slice(0,cho.length).map((m,i)=>[cho[i],m,i]).sort((a,b)=>a[0][1]-b[0][1]).map(([[x,y,k],m,i])=>mot(m,x,y,k,Array.isArray(dang)?dang[i?1:0]:dang,i*.11)).join('');
 const MAU=(i)=>{const t=toi();return i?[...new Set((nu()?['bo','ba','svnam','co','ong']:['me','hxba','svnu','chu','chi']).map(tim))].filter(x=>x!==t)[(i-1)%4]||t:t};
 const NG={chap:'d0n',vai:'d3n',quy:'q0n',lay:'q4n'},cg=()=>tim(nu()?'me':'bo');
 const ngang=k=>`<svg viewBox="0 0 100 98" aria-hidden="true"><ellipse cx="50" cy="91" rx="26" ry="5" fill="#1a0a05" opacity=".2"/>${h(cg()+'_'+NG[k],50,92,k==='chap'||k==='vai'?50:62)}</svg>`;
 const quyNgang=(x,y,s)=>`<ellipse cx="${x}" cy="${y-3}" rx="${.36*s}" ry="${.08*s}" fill="#1a0a05" opacity=".25"/>`+h(toi()+'_q0n',x,y,s);
 const hinh=m=>`<svg class="cdung" viewBox="0 0 100 100" aria-hidden="true">${A3.im('ng/'+tim(m)+'_cd',0,0,100,100)}</svg>`;
 return {mot,doan,ngang,quyNgang,CHON,HET,NHOM,tim,toi,cung,nu,hinh,h,TOIDA,dang:(k,i)=>`<svg viewBox="-34 -112 68 116" aria-hidden="true">${mot(MAU(i),0,0,.92,k)}</svg>`}})();
/* chọn người làm lễ: app chỉ để sẵn một người khấn, ai có mặt thì người dùng tự thêm. Chia bốn nhóm cho dễ tìm */
let nhomNg='';
function bangNguoi(ve,them,o={}){const N=NGUOIVE,g=tao('div',{class:'cho nguoichon'}),dau=tao('p',{class:'nhat',style:'margin:0 0 12px'}),tab=tao('div',{class:'tabs nhomng',role:'group','aria-label':'Nhóm nhân vật'}),nh=Object.keys(N.NHOM).filter(k=>Object.values(N.CHON).some(x=>x[2]===k));if(!nh.includes(nhomNg)||!them)nhomNg=N.CHON[N.toi()][2];
 const nap=()=>{const co=N.cung();dau.textContent=them?`Đã có ${co.length+1}/${N.TOIDA} người, tính cả người khấn. Bấm để thêm, bấm lại để bỏ.`:o.mota||'Người này đứng trước bát hương, khấn thay cả nhà.';
  tab.replaceChildren(...nh.map(k=>tao('button',{'aria-pressed':String(k===nhomNg),onclick:()=>{nhomNg=k;nap()}},N.NHOM[k])));
  g.replaceChildren(...Object.entries(N.CHON).filter(([k,x])=>x[2]===nhomNg&&(!them||k!==N.toi())).map(([k,[t]])=>tao('button',{'aria-pressed':String(them?co.includes(k):k===N.toi()),onclick:()=>{if(them){if(co.includes(k))D.cungle=co.filter(x=>x!==k);else if(co.length>=N.TOIDA-1)return bao(`Nhiều nhất ${N.TOIDA} người trong một buổi lễ.`);else D.cungle=[...co,k];luu();nap();ve()}else{const cu=N.toi();D.cungle=co.map(x=>x===k?cu:x);D.nguoile=k;luu();dong();ve()}}},HV.dom(N.hinh(k)),tao('span',{},t))))};nap();
 mo(tao('h1',{},them?'Thêm người có mặt':o.tua||'Chọn người khấn'),dau,...(nh.length>1?[tab]:[]),g,tao('button',{class:'nut',style:'margin-top:14px',onclick:dong},them?'Xong':'Đóng'))}
const khoiNguoi=(ve,o={})=>{const N=NGUOIVE,co=o.mot?[]:N.cung();return tao('div',{class:'khoi'},tao('div',{class:'dau2'},tao('h2',{},o.ten||'Người làm lễ'),o.mot?null:tao('span',{class:'the'},`${co.length+1} người`)),tao('div',{class:'cho nguoichon'},tao('button',{'aria-pressed':'true',onclick:()=>bangNguoi(ve,false,o)},HV.dom(N.hinh(N.toi())),tao('span',{},N.CHON[N.toi()][0]),tao('small',{},o.vai||'Người khấn, bấm để đổi')),co.map(k=>tao('button',{'aria-label':`Bỏ ${N.CHON[k][0]}`,onclick:()=>{D.cungle=co.filter(x=>x!==k);luu();ve()}},HV.dom(N.hinh(k)),tao('span',{},N.CHON[k][0]),tao('small',{},'Bấm để bỏ'))),o.mot||co.length>=N.TOIDA-1?null:tao('button',{class:'themng',onclick:()=>bangNguoi(ve,true)},tao('b',{'aria-hidden':'true'},'+'),tao('span',{},'Thêm người'),tao('small',{},'Vợ chồng, con cái, ông bà'))),
 o.dang?tao('div',{style:'margin-top:12px'},chonMot([['','Theo lễ'],['dung','Đứng'],['quy','Quỳ']],D.dangle==='ngoi'?'':D.dangle||'',v=>{D.dangle=v;luu();ve()},'nhom')):null)};

/* ---- Nơi cúng ---- */
const CANHLE=(()=>{let dem_=0;
 const NOI=['nha','nhatho','phat','thap','san','cua','hang','chua','den','mo','dat','song','xe'];
 /* mặt bàn bốn bậc nằm đúng chỗ này trong mọi cảnh nền: [y, cỡ món], bề rộng từng bậc */
 const HH=[[217.4,52],[241.3,52],[267.7,55],[297.3,56]],rong=[206,226,246,268];
 const im=A3.im,TRONG=new Set(['nha','nhatho','phat','thap']);
 const denL=(x,y,s)=>`<g transform="translate(${x} ${y})"><g class="dungdua">${im('le/denlong',-s/2,-s*.12,s)}</g></g>`;
 function sauBan(tt,noi){const o=[];
  if(tt.has('rem')&&TRONG.has(noi))o.push(im('tt/rem',-46,-14,176),`<g transform="translate(360 0) scale(-1 1)">${im('tt/rem',-46,-14,176)}</g>`);
  if(tt.has('trang'))o.push(im('tt/trang',-10,-150,380));
  if(tt.has('daden'))o.push(im('tt/daden',-12,-168,384));
  if(tt.has('caudoi')&&!['nhatho','den'].includes(noi))o.push(im('tt/caudoi',-46,84,136),im('tt/caudoi',270,84,136));
  if(tt.has('hy'))o.push(im('tt/hy',138,26,84));
  if(tt.has('denlong'))o.push(denL(34,18,72),denL(326,18,72));return o.join('')}
 function truocBan(tt){const o=[],y=366,b=(k,x,s,lat)=>lat?`<g transform="translate(${2*x} 0) scale(-1 1)">${im('tt/'+k,x-s/2,y-s*.92,s)}</g>`:im('tt/'+k,x-s/2,y-s*.92,s);
  if(tt.has('thamdo'))o.push('<path d="M112 362H248L290 460H70z" fill="#9c1420"/><path d="M112 362 70 460M248 362 290 460" stroke="#e0a63c" stroke-width="3"/><path d="M112 362H248L252 372H108z" fill="#000" opacity=".18"/>');
  const cay=tt.has('dao')||tt.has('mai');
  if(cay)o.push(b(tt.has('dao')?'dao':'mai',30,112),b(tt.has('mai')?'mai':'dao',330,112,1));
  if(tt.has('senlon'))o.push(b('senlon',cay?66:32,72),b('senlon',cay?294:328,72,1));
  if(tt.has('hac')){const x=cay||tt.has('senlon')?68:28;o.push(b('hac',x,82),b('hac',360-x,82,1))}
  if(tt.has('dinh'))o.push(b('dinh',tt.has('hac')||cay||tt.has('senlon')?300:326,66));return o.join('')}
 /* lửa, khói để riêng, bật tắt và cử động được */
 const lua=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle r="15" cy="-5" fill="#ffb347" opacity=".22" class="lua0"/><g class="lua"><path d="M0-17C6-8 5 0 0 3-5 0-6-8 0-17z" fill="#ffab2e"/><path d="M0-11C3-6 3 0 0 2-3 0-3-6 0-11z" fill="#fff6c8"/></g></g>`;
 const khoi=(x,y)=>`<g transform="translate(${x} ${y})" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="3.500" stroke-linecap="round"><path class="khoih" d="M0 0c-8-12 8-20 0-34s6-20 0-32"/><path class="khoih k2" d="M4 0c8-14-6-20 2-36s-8-18-2-30"/></g>`;
 function monVe(k,x,y,s){const X=x-s/2,Y=y-s*.92;
  if(k==='nen')return im('le/nen1',X,Y,s)+lua(x,Y+s*.185,s*.0165);
  if(k==='huong')return im('le/huong',X,Y,s)+`<g class="lua0"><circle cx="${(X+s*.445).toFixed(1)}" cy="${(Y+s*.115).toFixed(1)}" r="1.500" fill="#ff7a2c"/><circle cx="${(X+s*.51).toFixed(1)}" cy="${(Y+s*.06).toFixed(1)}" r="1.500" fill="#ff7a2c"/></g>`+khoi(x,Y+s*.05);
  return im('le/'+k,X,Y,s)}
 /* o: noi, dem, do:[khóa], tt:[khóa], nen_: số nến của sao, nguoi:[[ai,dáng]], dot */
 function ve(o){const u='l'+(++dem_),noi=NOI.includes(o.noi)?o.noi:'san',tt=new Set(o.tt||[]),h=[[],[],[],[]];
  for(const k of o.do||[]){const m=DOLE.M[k];if(!m||k==='nensao')continue;if(k==='nen'){h[0].unshift('nen');h[0].push('nen')}else h[m[2]].push(k)}
  const giua=a=>{const i=a.indexOf('huong');if(i<0)return a;const b=a.filter(x=>x!=='huong'&&x!=='nen'),n=a.includes('nen'),q=b.length>>1;return [...(n?['nen']:[]),...b.slice(0,q),'huong',...b.slice(q),...(n?['nen']:[])]};h[0]=giua(h[0]);
  /* hàng có bát hương: bát hương luôn đúng chính giữa, món khác chia đều hai bên, đôi nến ngoài cùng */
  const hangGiua=(a,y,s0)=>{const co=a.includes('nen'),m=a.filter(x=>x!=='huong'&&x!=='nen'),q=Math.ceil(m.length/2),n=2*(q+(co?1:0))+1,b=Math.min(rong[0]/n,66),s=Math.max(24,Math.min(s0,b*1.16)),o=[monVe('huong',180,y,s)];m.forEach((k,i)=>{const j=(i>>1)+1;o.push(monVe(k,180+(i%2?j:-j)*b,y,s))});if(co)o.push(monVe('nen',180-(q+1)*b,y,s),monVe('nen',180+(q+1)*b,y,s));return o.join('')};
  const mon=h.map((a,i)=>{const [y,s0]=HH[i],n=a.length;if(a.includes('huong'))return hangGiua(a,y,s0);const b=Math.min(rong[i]/Math.max(n,1),66),s=Math.max(24,Math.min(s0,b*1.16));return a.map((k,q)=>monVe(k,180+(q-(n-1)/2)*b,y,s)).join('')}).join('');
  const sao=(o.do||[]).includes('nensao')?[...Array(Math.min(27,o.nen_||9))].map((_,i,a)=>{const x=180+(i-(a.length-1)/2)*Math.min(17,280/a.length),y=313,s=26;return im('le/nen1',x-s/2,y-s*.92,s)+lua(x,y-s*.92+s*.185,s*.0165)}).join(''):'';
  /* o.nguoi: dáng của người khấn. Người có mặt đứng hai bên rồi lùi ra sau */
  const dk=o.nguoi?D.dangle||o.nguoi:'',CHO=[[180,438,1.10],[108,441,1.02],[252,441,1.02],[42,445,1],[318,445,1],[143,458,1.02],[217,458,1.02],[75,459,1]].filter((x,i)=>!(o.dot&&i===4)),hang=dk?NGUOIVE.doan(o.dot?[...CHO,[290,452,.98]]:CHO,dk):'';
  const dot=`<g class="hoa">${im('vat/lohoa',290,384,72)}<g class="lua" transform="translate(326 411)"><path d="M-3-54C12-38 18-26 12-8H-14C-20-24-9-36-3-54z" fill="#ff8a3c" opacity=".92"/><path d="M0-38C8-27 9-18 6-8H-7C-10-20-3-26 0-38z" fill="#ffd75e"/></g></g>`;
  return `<svg class="canhle" viewBox="${o.gon===2?'0 84 360 250':o.gon?'0 0 360 336':'0 0 360 460'}" role="img" aria-label="${o.nhan||'Bàn lễ đã bày'}"><defs><radialGradient id="${u}s"><stop offset="0" stop-color="#ffd98a" stop-opacity=".42"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>${A3.nen('c'+noi+(o.dem?'_d':'_n'))}${sauBan(tt,noi)}<ellipse class="sang" cx="180" cy="200" rx="170" ry="100" fill="url(#${u}s)"/>${truocBan(tt)}${mon}${sao}${o.gon?'':hang+(o.dot?dot:'')}</svg>`}
 return {ve}})();
