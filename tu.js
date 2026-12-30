'use strict';
/* Giữ màn hình sáng trong lúc thiền. Mục Tu Hành đã bỏ khỏi app này (30/12/2026), nay chỉ còn ở cuongnx01.github.io/tu-hanh */
let khoaSang=null;const sangMan=b=>{if(MAY&&MAY.giuSang){MAY.giuSang(b);return}try{if(b&&navigator.wakeLock)navigator.wakeLock.request('screen').then(k=>{khoaSang=k},()=>{});else if(khoaSang){khoaSang.release();khoaSang=null}}catch(e){}};
