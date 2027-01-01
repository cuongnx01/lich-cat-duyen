'use strict';
/* địa chỉ web: đang mở ở đâu thì lấy ở đó, trong app thì lấy địa chỉ chính */
const GOCWEB=/\.github\.io$/.test(location.hostname)?new URL('./',location.href.split('#')[0]).href:'https://cuongnx01.github.io/lich-dinh-mui-2027-tron-bo/';
// Số bản: 'so' tăng 1 mỗi lần phát hành, 'ten' là tên hiện cho người dùng. ra-ban.sh đọc hai số này.
const BAN={so:85,ten:'18.5'};
// Tệp nào hỏng hoặc thiếu thì đếm lại, để app Android biết mà quay về bản cũ
window.LOIBAN=0;
/* mạng yếu làm hỏng ảnh nào thì tự tải lại ảnh đó, tối đa 4 lần */
addEventListener('error',e=>{const t=e.target,g=t&&t.tagName;if(!/^(image|img)$/i.test(g||''))return;const n=+(t.dataset.lai||0),h=t.getAttribute(g==='image'?'href':'src')||'';if(n>=4||/^(data|blob):/.test(h))return;t.dataset.lai=n+1;setTimeout(()=>{if(t.isConnected)t.setAttribute(g==='image'?'href':'src',h.replace(/[?&]lai=\d+/,'')+(h.includes('?')?'&':'?')+'lai='+(n+1))},600*(n+1)**2)},true);
addEventListener('error',e=>{if(!/^(image|img)$/i.test((e.target||{}).tagName||''))window.LOIBAN++},true);
/* Trình duyệt cũ (Chrome dưới 84) không có khoảng cách trong hàng ngang: gắn dấu kg để style.css bù */
(()=>{const d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute';d.append(document.createElement('i'),document.createElement('i'));document.documentElement.append(d);if(d.scrollHeight!==1)document.documentElement.classList.add('kg');d.remove()})();
/* Máy Android có bộ trình duyệt cũ (Chrome dưới 92) thiếu vài lệnh: bù vào để app không trắng màn */
(()=>{const bu=(o,k,f)=>{if(o&&!o[k])Object.defineProperty(o,k,{value:f,writable:true,configurable:true})},rc=function(...a){while(this.lastChild)this.removeChild(this.lastChild);this.append(...a)};
for(const C of [Element,Document,DocumentFragment])bu(C.prototype,'replaceChildren',rc);
const at=function(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return n<0||n>=this.length?undefined:this[n]};bu(Array.prototype,'at',at);bu(String.prototype,'at',at);
bu(String.prototype,'replaceAll',function(a,b){return a instanceof RegExp?this.replace(a,b):typeof b==='function'?this.split(a).reduce((x,y)=>x+b(a)+y):this.split(a).join(b)})})();
