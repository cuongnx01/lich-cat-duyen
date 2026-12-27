'use strict';
/* Thiền hộ. nhip: [hít, giữ, thở, nghỉ] giây. mo: lời mở; giua: lời dẫn rải đều theo thời gian; ket: lời kết. de: dê làm gì: ngu, bat (bắt chước), nghich */
const ND_THIEN=(()=>{
 const TAP={hit:'Hít vào.',giu:'Giữ nhẹ.',tho:'Thở ra.'};
 const BAI={
 tho:{ten:'Thở cho nhẹ đầu',loi:'Lúc căng thẳng, đầu óc rối',nhom:'ich',nhip:[4,0,6,0],de:'ngu',canh:'chuasan',
  mo:['Chào bạn. Mình ngồi xuống đây cùng bạn một lát nhé.','Lưng thẳng nhưng đừng gồng. Hai vai thả xuống.','Mắt khép hờ, hoặc nhìn theo vòng tròn trên màn hình.'],
  giua:['Hít vào bằng mũi, bụng phồng nhẹ lên.','Thở ra chậm hơn lúc hít vào một chút.','Có ý nghĩ nào ghé qua thì chào nó, rồi quay về với hơi thở.','Để ý vai của bạn. Nếu nó đang nhô lên tai thì cho nó xuống nhà.','Thả lỏng hàm. Răng không cần cắn chặt cái gì cả.','Bạn không phải làm gì thêm. Thở thôi là đủ rồi.','Lần thở ra này, thả luôn một chuyện đang lo.','Nghe thử tiếng xung quanh, gần rồi xa.','Nếu lạc mất hơi thở, cứ bắt đầu lại. Không ai chấm điểm đâu.'],
  ket:['Mình sắp xong rồi. Hít một hơi thật đầy.','Cử động nhẹ ngón tay, ngón chân, rồi mở mắt ra.','Xong rồi đó. Đầu nhẹ hơn chút nào chưa?']},
 thalong:{ten:'Thả lỏng từ đầu tới chân',loi:'Mệt người, căng cơ sau một ngày dài',nhom:'ich',nhip:[4,0,6,0],de:'ngu',canh:'dongco',
  mo:['Bài này ngồi hay nằm đều được, miễn là thoải mái.','Mình sẽ đi một vòng khắp người, tới đâu thả lỏng tới đó.'],
  giua:['Bắt đầu từ trán. Cho các nếp nhăn nghỉ phép.','Hai mắt mềm ra, lưỡi rời khỏi vòm miệng.','Tới cổ và vai. Hít vào nhún vai lên, thở ra thả rơi xuống.','Hai cánh tay nặng dần, bàn tay mở ra.','Lồng ngực lên xuống nhẹ nhàng, không cần cố.','Bụng thả lỏng. Yên tâm, không ai nhìn đâu.','Lưng dưới và hông. Để ghế hay mặt đất đỡ giúp bạn.','Hai đùi, hai đầu gối, rồi bắp chân. Hôm nay chúng đi nhiều rồi.','Cuối cùng là bàn chân. Cảm ơn hai bạn chân nhé.'],
  ket:['Cả người đã được nghỉ một vòng.','Vươn vai một cái thật dài như con mèo.','Xong rồi. Uống một ngụm nước cho khỏe nhé.']},
 ngu:{ten:'Thiền cho dễ ngủ',loi:'Nằm mãi mà mắt vẫn mở',nhom:'ich',nhip:[4,0,7,1],de:'ngu',canh:'dem',dem:1,
  mo:['Tối rồi. Đặt điện thoại xuống cạnh gối, chỉ cần nghe thôi.','Hôm nay bạn làm được chừng đó là tốt lắm rồi.'],
  giua:['Thở ra thật dài, như thổi nhẹ cho ngọn nến lung lay mà không tắt.','Chuyện hôm nay để hôm nay. Chuyện mai, mai dậy tính.','Người bạn nặng dần, lún xuống giường.','Nếu còn nghĩ về công việc thì nhắc nó: ngoài giờ hành chính rồi.','Tưởng tượng một dòng suối nhỏ, chảy rất chậm trong đêm.','Đếm dê cũng được. Một con. Hai con. Con thứ ba đã ngủ mất rồi.','Không cần cố ngủ. Nằm nghỉ thế này đã là nghỉ rồi.'],
  ket:['Mình nói nhỏ lại nhé.','Chúc bạn ngủ ngon.']},
 covai:{ten:'Giãn cổ vai tại chỗ',loi:'Ngồi máy tính, cúi điện thoại nhiều',nhom:'ich',nhip:[4,0,5,0],de:'bat',canh:'phong',dong:1,
  mo:['Ngồi thẳng lưng, hai chân đặt chắc xuống sàn.','Làm thật chậm. Chỗ nào đau thì dừng, đừng cố.'],
  giua:['Hít vào nhún hai vai lên sát tai, thở ra thả rơi xuống.','Nghiêng đầu sang phải, tai hướng về vai. Giữ một nhịp thở.','Đổi bên. Nghiêng đầu sang trái, vai kia đừng nhấc lên.','Cúi cằm về phía ngực, cảm nhận phía sau cổ dài ra.','Xoay hai vai ra sau, vẽ vòng tròn thật to.','Đan hai tay, đẩy thẳng lên trần nhà như đang đỡ mây.','Quay đầu nhìn chậm sang phải, rồi sang trái. Có gì hay thì nhìn thêm.','Lắc nhẹ hai bàn tay cho rơi hết mỏi.'],
  ket:['Đưa đầu về giữa, hít vào thật sâu.','Xong rồi. Cứ ngồi lâu là đứng dậy đi lại vài bước nhé.']},
 sep:{ten:'Thiền xả giận sếp',loi:'Vừa họp xong, máu đang nóng',nhom:'hai',nhip:[4,0,6,0],de:'nghich',canh:'nui',
  mo:['Trước hết, đặt cái bàn phím xuống. Đừng gửi tin nhắn đó.','Ngồi thẳng lên. Bạn đang ở trên núi, trên này không có sóng, sếp gọi không được.'],
  giua:['Hít vào sự bình yên. Thở ra cái email lúc mười một giờ đêm.','Hít vào hoa thơm. Thở ra câu em làm lại giúp anh nhé.','Tưởng tượng chữ gấp đang nhỏ dần, nhỏ dần, rồi thành con kiến đi mất.','Nếu trong đầu hiện ra khuôn mặt sếp, cứ mỉm cười và cho sếp đội thêm cái mũ có tai thỏ.','Thở ra thật dài. Tiền thưởng chưa có nhưng không khí thì miễn phí.','Cơn giận giống như cuộc họp. Rồi cũng phải tan thôi.','Nhớ rằng sếp cũng có sếp. Vũ trụ rất công bằng.','Lần thở này gửi tặng đồng nghiệp ngồi cạnh. Họ cũng khổ lắm.'],
  ket:['Giờ bạn đã đủ bình tĩnh để trả lời: dạ, em nhận được rồi ạ.','Mở mắt ra. Bạn vẫn còn việc làm. Chúc mừng.']},
 tien:{ten:'Thiền hết tiền vẫn vui',loi:'Cuối tháng, ví mỏng hơn tờ giấy',nhom:'hai',nhip:[4,0,6,0],de:'nghich',canh:'ruong',
  mo:['Mời bạn ngồi xuống. Bài này không mất phí, nên cứ yên tâm.','Nhắm mắt lại. Khoan mở ứng dụng ngân hàng.'],
  giua:['Hít vào sự đủ đầy. Thở ra số dư tài khoản.','Ví nhẹ thì người cũng nhẹ. Đi lại nhanh hơn hẳn.','Mì gói cũng là một loại thiền: ba phút tĩnh lặng chờ nước ngấm.','Nếu nghĩ tới món đồ trong giỏ hàng, hãy vẫy tay chào nó. Hẹn gặp lại ngày lương về.','Tiền đi rồi tiền lại về. Chỉ là nó đi nhanh hơn lúc về một chút.','Hít vào thật sâu. Thứ quý nhất bạn đang dùng là không khí, và nó chưa tăng giá.','Hôm nay không tiêu gì cũng là một thắng lợi.','Biết ơn những người từng cho bạn vay. Và cầu mong họ tạm quên.'],
  ket:['Bài thiền kết thúc. Tài khoản không đổi, nhưng lòng nhẹ hơn.','Mở mắt ra, uống nước lọc đi. Nước lọc rẻ mà tốt.']},
 cuoi:{ten:'Thiền cười',loi:'Mặt đang xị, cần tí vui',nhom:'hai',nhip:[3,0,5,0],de:'bat',canh:'vuon',
  mo:['Bài này hơi kỳ, nên nếu đang ở chỗ đông người thì cười nhỏ thôi.','Cứ giả vờ cười trước. Lát nữa thành cười thật đấy.'],
  giua:['Nhếch mép phải lên một chút. Rồi nhếch nốt mép trái.','Hít vào, rồi thở ra bằng tiếng ha ha ha.','Tưởng tượng một con dê mặc com lê đi phỏng vấn, và nó đậu.','Giờ thở ra bằng tiếng hi hi hi. Nghe như đang giấu chuyện gì.','Nhớ lại lần gần nhất bạn cười chảy nước mắt.','Cười với chính mình một cái. Người này chịu đựng bạn lâu nhất đấy.','Thở ra bằng tiếng be be be. Dê bên cạnh sẽ hiểu.','Nếu thấy mình đang làm trò ngớ ngẩn thì đúng bài rồi.'],
  ket:['Giữ lại một nụ cười nhỏ, mang theo tới tối.','Xong rồi. Gặp ai đầu tiên thì cười với người đó nhé.']}};
 const CANH={chuasan:'Sân chùa',dongco:'Đồng cỏ',nui:'Đỉnh núi',ruong:'Đồng lúa',vuon:'Vườn cây',phong:'Trong nhà',dem:'Hồ đêm'},GIONG=[['Thiền Tâm Đức','Giọng nam trầm, chậm'],['Ngọc Huyền','Giọng nữ nhẹ'],['Mai Anh','Giọng nữ vui'],['Adam bựa','Giọng nam hài']];
 const LUU='Chỉ để thư giãn. Thấy chóng mặt thì dừng, thở như bình thường. Đừng làm khi đang lái xe. Đang chữa bệnh thì vẫn theo lời bác sĩ.';
 const DEBI=['Dậy đi bạn dê ơi.'];
 const cau=()=>[...new Set([...Object.values(TAP),...DEBI,...Object.values(BAI).flatMap(b=>[...b.mo,...b.giua,...b.ket])])];
 return {TAP,BAI,CANH,GIONG,LUU,DEBI,cau}})();
if(typeof module!=='undefined')module.exports=ND_THIEN;
