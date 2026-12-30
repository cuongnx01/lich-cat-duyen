'use strict';
/* Lời của mục Xin quẻ hộ. Mọi câu trong c đều đã thu giọng. Mỗi kiểu có vài bản để đổi */
const ND_VUI={
xinque:{ten:'Xin quẻ hộ',vai:'Người đi xin quẻ hộ',hoi:[['an','Bình an cả năm'],['viec','Công việc'],['tien','Tiền bạc, làm ăn'],['tinh','Tình duyên'],['nha','Chuyện gia đình'],['khoe','Sức khỏe'],['thi','Học hành, thi cử'],['xa','Đi xa, đổi chỗ ở'],['dat','Mua bán nhà đất'],['khac','Chuyện riêng']],c:{
 mo:[['Đầu xuân năm mới, con về trước cửa chùa, thắp nén hương thơm, một lòng thành kính.'],['Con kính lạy chư Phật, chư vị Bồ Tát, hôm nay con về xin một lời soi sáng.']],
 giua:['Trong lòng con còn điều chưa tỏ, xin được mượn một quẻ đầu năm để soi lại mình.'],
 hoi:{an:'Con muốn hỏi năm nay cả nhà con có được bình an, đi đâu cũng tới nơi về tới chốn.',viec:'Con muốn hỏi về công việc, nên giữ chỗ đang làm hay tìm một hướng mới.',tien:'Con muốn hỏi về chuyện làm ăn, tiền bạc năm nay ra sao, nên mở rộng hay nên giữ.',tinh:'Con muốn hỏi về tình duyên, người con đợi có phải đang ở gần đây không.',nha:'Con muốn hỏi về chuyện trong nhà, làm sao để người một nhà bớt giận, thêm thương.',khoe:'Con muốn hỏi về sức khỏe, năm nay con cần giữ gìn điều gì nhất.',thi:'Con muốn hỏi về chuyện học hành, thi cử, công sức bỏ ra có được đền đáp.',xa:'Con muốn hỏi về chuyến đi xa sắp tới, nên đi ngay hay đợi thêm.',dat:'Con muốn hỏi về chuyện nhà đất, năm nay có hợp để mua bán, sửa sang.',khac:'Con có một chuyện riêng giấu trong lòng, xin quẻ này soi giúp con.'},
 ket:[['Quẻ lành con xin cố gắng thêm, quẻ chưa lành con xin sửa mình cho phải.','Con xin thành tâm nhận quẻ.'],['Dù quẻ nói điều gì, con cũng xin lắng nghe.','Con xin thành tâm nhận quẻ.']],
 roi:['Quẻ rơi rồi, nhặt lên xem nào.']}}
};
const LOC=['Tiền vào như nước, tiền ra nhỏ giọt.','Sức khỏe dồi dào, ăn ngon ngủ kỹ.','Gặp quý nhân, việc khó hóa dễ.','Nhà luôn có tiếng cười, đi xa vẫn mong về.','Học một biết mười, thi đâu trúng đó.','Người thương ở ngay trước mặt, nhớ ngẩng lên.','Buôn may bán đắt, khách cũ rủ khách mới.','Sếp hiền, việc vừa, lương tăng.','Bớt lo đi một nửa, vui thêm gấp đôi.','Trồng cây nào, cây ấy ra quả.','Đi đâu cũng gặp đèn xanh.','Nợ cũ trả xong, của để dành đầy thêm.','Cha mẹ khỏe, con cái ngoan.','Đúng người, đúng lúc, đúng cả chỗ hẹn.','Có việc hỷ, cả nhà cùng vui.','Giữ được bình tĩnh là giữ được lộc.','Mở hàng suôn sẻ, cả năm thuận tay.','Bạn cũ tìm về, bạn mới tử tế.','Chăm vận động, người nhẹ, lòng vui.','Điều mong lâu nay sắp có tin.','Năm nay ít cãi nhau, nhiều ăn chung.','Của đi thay người, người còn thì của lại về.','Cười nhiều hơn năm ngoái, đó là lộc to.','Làm chậm mà chắc, cuối năm nhìn lại thấy xa.'];
ND_VUI.moi=Object.keys(ND_VUI);
/* Câu cần thu giọng. Bộ đầu xuân thu đủ mọi giọng, các mục vui thu hai giọng, câu họ hàng hỏi thu theo người hỏi */
const XUAN=['xinque'];
const gomCau=k=>{const o=new Set(),di=x=>{if(typeof x==='string')o.add(x);else if(Array.isArray(x))x.forEach(di);else if(x)Object.values(x).forEach(di)},N=ND_VUI[k];di(N.c);if(N.cau)Object.values(N.cau).forEach(x=>o.add(x+'.'));return [...o]};
const cauXuan=()=>[...new Set(XUAN.flatMap(gomCau))],cauVui=()=>[...new Set(ND_VUI.moi.filter(k=>!XUAN.includes(k)&&!ND_VUI[k].an).flatMap(gomCau))];
if(typeof module!=='undefined')module.exports={ND_VUI,cau:cauVui,cauXuan};
