'use strict';
const KICHMO='xinque'.split(','); // các mục đã thu đủ giọng, được phép diễn bản mới
/* Kịch bản các tiểu phẩm Làm hộ đầu xuân và Làm hộ cho vui.
   Mỗi câu: ai|nét mặt|dáng|hiệu ứng|lời. ai: * nhân vật chính (giọng người dùng chọn, thu cả hai giọng), A B C G O J các chú Dê, N nam, F nữ, T ông Táo, X cá chép, H họ hàng (giọng theo người hỏi)
   mo: màn mở; xen: chen giữa các câu của người dùng, mỗi cụm một lần đối đáp; chon: ba nút cho người xem chọn; ket: kết theo nút */
const GIONGK={A:'Thiền Tâm Đức',B:'Thiền Tâm Đức',C:'Thiền Tâm Đức',G:'Thiền Tâm Đức',O:'Thiền Tâm Đức',N:'Thiền Tâm Đức',F:'Thiền Tâm Đức',T:'Thiền Tâm Đức',X:'Thiền Tâm Đức'};
const ND_KICH={
xinque:{mo:['O|cuoi|noi||Xin quẻ thì lòng phải thành, tay phải đều, còn bụng thì đừng réo to quá.','O|ngau|vuot||Mỗi ngày một quẻ thôi nhé. Hỏi nhiều quá, quẻ cũng bối rối.'],lac:['O|ngac|chi||Lắc đi nào! Rơi một thẻ thôi, rơi cả ống là phải ngồi xếp lại đấy!','O|cuoi|noi||Lắc nhẹ thôi, thẻ nó còn đang ngủ.'],
 tot:['O|cuoi|nhun||Quẻ đẹp! Nhưng đẹp mấy thì mai vẫn phải dậy đúng giờ nhé.','O|yeu|noi||Quẻ sáng thế này, thầy cũng muốn xin ké một góc.'],vua:['O|khinh|vuot||Quẻ vừa vừa. Đời người ta cũng sống nhờ những ngày vừa vừa đấy.','O|cuoi|noi||Không cao không thấp, thế là đỡ chóng mặt.'],xau:['O|yeu|noi||Quẻ chỉ nhắc nhẹ thôi. Đi chậm lại, ăn no vào, rồi đâu có đó.','O|cuoi|nhun||Biết trước chỗ có ổ gà thì mình đi vòng, thế là quẻ tốt rồi!']}};
/* mọi câu cần thu: [giọng, câu]. * thu cả hai giọng của mục vui; H thu bốn giọng họ hàng */
const tachK=s=>{const a=s.split('|');return {v:a[0],n:a[1],d:a[2],x:a[3]?a[3].split(','):[],t:a.slice(4).join('|')}};
const cauKich=()=>{const o=[],di=x=>{if(typeof x==='string'){if(/^[*A-Z]\|/.test(x)){const z=tachK(x);if(z.v==='*')for(const g of ['Thiền Tâm Đức','Mai Anh'])o.push([g,z.t]);else o.push([GIONGK[z.v],z.t])}}else if(Array.isArray(x))x.forEach(di);else if(x&&typeof x==='object')Object.values(x).forEach(di)};for(const [k,v] of Object.entries(ND_KICH))if(k!=='trahoi')di(v);
 return o};
if(typeof module!=='undefined')module.exports={ND_KICH,cauKich,GIONGK};
