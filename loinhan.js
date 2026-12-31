'use strict';
/* Có mạng hay không, nhận ra lời nặng lòng, và giọng điệu của lời người dùng viết. Mọi thứ chạy trong máy, không gửi đi đâu. */
/* DU: bản đủ, mọi giọng, hình và bộ đọc nằm sẵn trong app, không dùng mạng (bản CH Play) */
const DU=!!(window.May&&window.May.du),CHPLAY='https://play.google.com/store/apps/details?id=com.cuongnx.lichviet';
const coMang=()=>DU?true:MAY&&MAY.coMang?MAY.coMang():navigator.onLine!==false;
/* ---- Lời nặng lòng: có dấu hiệu nguy hiểm thì dừng cuộc vui, đưa chỗ giúp ---- */
const NGUY=/tự tử|tự sát|tự vẫn|quyên sinh|kết liễu|muốn chết|chết quách|chết đi cho|không muốn sống|chẳng muốn sống|ko muốn sống|k muốn sống|hết muốn sống|sống làm gì nữa|rạch tay|tự làm đau|tự hại|muốn biến mất mãi/i;
function lo(t){if(!NGUY.test(t||''))return false;NGHE.dung();mo(tao('h1',{},'Dừng lại một chút nhé'),tao('p',{},'Đọc những lời bạn viết, thấy bạn đang rất nặng lòng. Bạn không phải chịu một mình.'),tao('p',{},'Bạn có đang nghĩ tới việc làm đau mình không? Nếu có, hãy gọi ngay cho một người thân, nhờ họ tới ở cạnh bạn.'),tao('div',{class:'bao'},tao('p',{style:'margin:0 0 8px'},tao('b',{},'096 306 1414'),' là đường dây nóng Ngày Mai, có người lắng nghe. Không gọi được thì thử lại sau.'),tao('p',{style:'margin:0'},tao('b',{},'115'),' là cấp cứu, gọi khi đang nguy hiểm.')),tao('button',{class:'nut',style:'margin-top:14px',onclick:dong},'Tôi đã đọc'));return true}

const GIONGVAN=[['hai',/haha|hihi|hehe|=\)\)|:\)\)|vcl|đùa|cười|ế quá|ế chồng|ế vợ|trúng số|xổ số|crush|đẹp trai|giàu sụ|nhậu/i],['buon',/mất rồi|đã mất|qua đời|nhớ (mẹ|bố|ba|ông|bà|em|anh|con)|khóc|đau|buồn|cô đơn|chia tay|ung thư|bệnh nặng|tuyệt vọng|mệt mỏi/i],['tinh',/yêu|thương|vợ|chồng|người ấy|hạnh phúc|bên nhau/i]];
const giongVan=t=>(GIONGVAN.find(x=>x[1].test(t||''))||['thuong'])[0];
/* tự chọn giọng: lỗi làm người ta đau thì nghiêm túc, chuyện sinh hoạt thì hài */
const hoaDau=t=>t.charAt(0).toUpperCase()+t.slice(1);
const giongLoi=l=>NANG.test(l)||(!/haha|hihi|=\)\)|đùa/i.test(l)&&/khóc|buồn lắm|tổn thương|thất vọng|phản bội|nằm viện|bệnh|xúc phạm|bỏ rơi|vô ơn|bố mẹ buồn|mẹ buồn|bố buồn|nói dối|lừa/i.test(l))?'nghiem':'hai';
