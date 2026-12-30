'use strict';
/* Tu Hành đã tách thành web và app riêng (cuongnx01.github.io/tu-hanh, mã nguồn /root/th). Ở đây chỉ còn: nút sang bên đó kèm cấp tu đang có, và màn xem link "rủ tu" cũ.
   Bản đầy đủ trước khi tách cất ở luu-tru/tu-hanh-13.10. KHÔNG xóa D.tu: người chưa chuyển vẫn cần nó. */
const TU_=Object.fromEntries(Object.keys(ND_TU).map(k=>['tu'+k,1]));let tuP='phat',tuTab='hieu',tuMo='',tuHen=0,tuKhung=0,tuPhien=0;
const TU=(()=>{const goc=()=>D.tu||(D.tu={p:'',d:{}}),st=(p=tuP)=>{const g=goc();return g.d[p]||{n:0,xp:0,j:0,xong:{},cd:-1,kj:0,kl:0,chuoi:0,cuoi:0,nk:[],bd:0,ngay:0}},can=n=>60+45*n,canh=n=>Math.min(8,Math.floor(n/3));
 /* sang ngày mới thì xóa việc cũ */
 const mo=(p=tuP)=>{const s=st(p),j=homNay();if(s.j!==j){s.j=j;s.xong={};s.cd=-1;s.cong=0;s.kl=0}return s};
 const ghi=(s,p=tuP)=>{goc().d[p]=s;goc().p=p;luu()};
 const thuong=s=>Math.min(50,Math.max(0,(s.chuoi||1)-1)*5);
 /* cộng tu vi; trong một cảnh giới thì tự lên tầng, qua cảnh giới mới phải vượt kiếp */
 function cong(d,p=tuP){const s=mo(p),j=homNay();if(s.cuoi!==j){s.chuoi=s.cuoi===j-1?(s.chuoi||0)+1:1;s.cuoi=j;s.ngay=(s.ngay||0)+1}const them=Math.round(d*(1+thuong(s)/100));s.xp+=them;let len=0;while(s.n<26&&s.n%3<2&&s.xp>=can(s.n)){s.xp-=can(s.n);s.n++;len++}ghi(s,p);return {them,len}}
 const choKiep=s=>s.n<27&&s.n%3===2&&s.xp>=can(s.n),man=s=>s.n>=27;
 const tenCap=(p,n)=>n>=27?`${ND_TU[p].canh[8][0]}, đã trọn đường`:`${ND_TU[p].canh[canh(n)][0]}, ${TANG[n%3].toLowerCase()}`;
 return {st,mo,ghi,can,canh,cong,choKiep,man,thuong,tenCap}})();
const VATTU={den:'den/hoasen_hong',la:'vat/la_gomo',la2:'vat/la_phongsinh',huong:'le/huong',nen:'le/nen',dai:'le/khandon'},anhVat=k=>VATTU[k]||'vat/'+k,vatO=(k,s=44)=>HV.dom(`<svg viewBox="0 0 100 100" width="${s}" height="${s}" aria-hidden="true">${A3.im(anhVat(k),4,4,92)}</svg>`);
const xemTu=(p,n)=>HV.dom(canhTu(p,n).replace('viewBox="0 0 360 460"','viewBox="0 116 360 316"'));
let demTu=0;
/* cảnh người tu: hào quang lớn dần, pháp bảo bay quanh */
function canhTu(p,n,o={}){const N=ND_TU[p],c=TU.canh(Math.min(n,26)),u='u'+(++demTu),m=N.mau,cao=c>=6?46:c>=4?26:c>=2?10:0,vo=p==='vo',ds=N.canh.slice(0,n>=27?9:c).slice(-5),r0=62+c*9,ai=NGUOIVE.toi();
 const dai=k=>`<circle r="${r0+k*22}" fill="none" stroke="${m}" stroke-width="${2.6-k*.5}" stroke-dasharray="${[ '10 9','3 11','22 14'][k%3]}" stroke-linecap="round" opacity="${.85-k*.18}"/>`;
 return `<svg class="tu_" viewBox="0 0 360 460" role="img" aria-label="${N.ten}, ${TU.tenCap(p,n)}"><defs><radialGradient id="${u}a"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".38" stop-color="${m}" stop-opacity=".6"/><stop offset="1" stop-color="${m}" stop-opacity="0"/></radialGradient></defs>${A3.nen(c>=5?N.nenC:N.nen)}
 <g transform="translate(180 ${318-cao})"><g class="hao"><circle r="${r0+58}" fill="url(#${u}a)" opacity="${(.34+c*.07).toFixed(2)}"/></g>${[...Array(Math.min(3,1+Math.floor(c/3)))].map((_,k)=>`<g class="xoay${k%2?' nguoc':''}">${dai(k)}</g>`).join('')}</g>
 <ellipse cx="180" cy="414" rx="${58-cao*.4}" ry="10" fill="#1a0a05" opacity=".3"/>${(p==='tien'||p==='dao')&&c>=1?`<g class="nhun_">${[[-46,8,30],[0,12,40],[44,8,32],[-20,16,30],[26,17,28]].map(([x,y,r])=>`<ellipse cx="${180+x}" cy="${404-cao+y}" rx="${r}" ry="${r*.42}" fill="#fff" opacity=".9"/>`).join('')}</g>`:p!=='vo'&&c>=1?A3.im('vat/hoasen',104,330-cao+6,152):''}
 <g class="${cao?'nhun_':''}"><g class="thotu" transform="translate(0 ${-cao})">${NGUOIVE.mot(ai,180,vo&&c<6?416:404,vo?1.42:1.36,vo&&!o.ngoi?'dung':'quy')}</g></g>
 <g transform="translate(180 ${300-cao})">${ds.map((x,i)=>{const a=-Math.PI/2+(i-(ds.length-1)/2)*.62;return `<g transform="translate(${(132*Math.cos(a)).toFixed(0)} ${(150*Math.sin(a)+10).toFixed(0)})"><g class="nhun_" style="animation-delay:-${i*.5}s">${A3.im(anhVat(x[4]),-25,-25,50)}</g></g>`}).join('')}</g><g class="chopset" opacity="0"><rect width="360" height="460" fill="#fff"/></g>${o.them||''}</svg>`}

const NHATU='https://cuongnx01.github.io/tu-hanh/';
/* cấp tu đang có ở app này: [phái, số liệu] */
const dangTu=()=>Object.entries((D.tu||{}).d||{}).filter(([k,s])=>ND_TU[k]&&s&&(s.bd||s.n||s.xp));
/* mở Tu Hành, mang theo cấp tu, tên, nhân vật trong chính đường link, không qua máy chủ nào */
async function moTuHanh(){let m='';if(dangTu().length)try{const d={tu:D.tu,ten:tenMinh(),gt:(hs()||{}).gt||'',c:D.nguoile||'',g:(D.nghe||{}).gt||''};m=(await taoLink('c',d)).split('#')[1]}catch(e){/* không nén được thì mở không kèm */}
 if(MAY){if(MAY.moNgoai)return MAY.moNgoai(m);return MAY.guiChu&&MAY.guiChu(NHATU+(m?'#'+m:''))}location.href=NHATU+(m?'#'+m:'')}
/* giữ màn hình sáng, mục Ngồi thiền hộ cũng dùng */
let khoaSang=null;const sangMan=b=>{if(MAY&&MAY.giuSang){MAY.giuSang(b);return}try{if(b&&navigator.wakeLock)navigator.wakeLock.request('screen').then(k=>{khoaSang=k},()=>{});else if(khoaSang){khoaSang.release();khoaSang=null}}catch(e){}};
const thoiTu=()=>{},luiTu=()=>false,tuCong=()=>{};
function vaoTu(){sang('tu')}
function veTu(){const ds=dangTu(),p=(D.tu||{}).p,[k,s]=ds.find(x=>x[0]===p)||ds[0]||['phat',null];
 $('#tu').replaceChildren(...[tao('div',{class:'lecanh thap tuxem'},xemTu(k,s?s.n:14)),tao('h1',{style:'text-align:center;font-size:24px;margin:14px 0 4px'},'Tu Hành đã có app riêng'),tao('p',{style:'text-align:center;margin:0'},'Vẫn đủ sáu phái, chín cảnh giới, ba trò vượt kiếp, hình và giọng như cũ.'),
  ds.length?tao('div',{class:'khoi'},tao('h2',{},'Cấp tu của bạn'),tao('ul',{class:'dsy',style:'margin:0'},ds.map(([k,s])=>tao('li',{},`${ND_TU[k].ten}: ${TU.tenCap(k,s.n)}`)))):null,
  tao('button',{class:'nut',style:'margin-top:14px',onclick:moTuHanh},ds.length?'Mang cấp tu sang và tu tiếp':'Mở Tu Hành'),
  tao('p',{class:'nhat',style:'text-align:center;margin:10px 4px 0'},ds.length?'Cấp tu, tên và những dòng đã viết đi theo bạn, không qua máy chủ nào. Ở đây vẫn giữ một bản.':'Dùng ngay trên web, hoặc tải app Android ở trang đó.')].filter(Boolean))}
/* ---- Màn xem link rủ tu ---- */
function xemTuLink(d){const p=coX(ND_TU,d.p,'phat'),n=Math.min(27,Math.max(0,Math.floor(+d.n)||0)),ten=chuX(d.t,60),cu=D.nguoile;if(typeof d.c==='string')D.nguoile=d.c;const s=canhTu(p,n);D.nguoile=cu;return [tao('h1',{style:'text-align:center;margin:12px 0 10px'},`${ten||'Một người bạn'} rủ bạn cùng tu`),tao('div',{class:'lecanh'},HV.dom(s)),tao('div',{class:'khoi',style:'text-align:center'},tao('h2',{},`${ND_TU[p].ten}: ${TU.tenCap(p,n)}`),tao('p',{style:'margin:0'},ND_TU[p].huong)),tao('button',{class:'nut',style:'margin-top:14px',onclick:()=>moTuHanh()},'Vào tu thử')].filter(Boolean)}
