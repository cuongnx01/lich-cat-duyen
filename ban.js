'use strict';
// Số bản: 'so' tăng 1 mỗi lần phát hành, 'ten' là tên hiện cho người dùng. ra-ban.sh đọc hai số này.
const BAN={so:63,ten:'13.10'};
// Tệp nào hỏng hoặc thiếu thì đếm lại, để app Android biết mà quay về bản cũ
window.LOIBAN=0;
/* mạng yếu làm hỏng ảnh nào thì tự tải lại ảnh đó, tối đa 4 lần */
addEventListener('error',e=>{const t=e.target,g=t&&t.tagName;if(!/^(image|img)$/i.test(g||''))return;const n=+(t.dataset.lai||0),h=t.getAttribute(g==='image'?'href':'src')||'';if(n>=4||/^(data|blob):/.test(h))return;t.dataset.lai=n+1;setTimeout(()=>{if(t.isConnected)t.setAttribute(g==='image'?'href':'src',h.replace(/[?&]lai=\d+/,'')+(h.includes('?')?'&':'?')+'lai='+(n+1))},600*(n+1)**2)},true);
addEventListener('error',e=>{if(!/^(image|img)$/i.test((e.target||{}).tagName||''))window.LOIBAN++},true);
