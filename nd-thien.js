'use strict';
/* Thiền hộ. nhip: [hít, giữ, thở, nghỉ] giây. mo: lời mở; giua: lời dẫn rải đều theo thời gian; ket: lời kết. de: dê làm gì: ngu, bat (bắt chước), nghich */
const ND_THIEN=(()=>{
 const TAP={hit:'Hít vào.',giu:'Giữ nhẹ.',tho:'Thở ra.',nghi:'Nghỉ một nhịp.'};
 /* dặn cách ngồi trước khi vào bài; bài dễ ngủ thì nằm nên không dặn */
 const NGOI=['Ngồi khoanh chân cho thoải mái, lưng thẳng, hai bàn tay đặt trong lòng.','Khép mắt lại. Không cần nhìn màn hình, cứ nghe giọng mình dẫn là được.'];
 const BAI={
 tho:{ten:'Thở cho nhẹ đầu',loi:'Lúc căng thẳng, đầu óc rối',nhom:'ich',nhip:[4,0,6,0],canh:'chuasan',
  cach:['Hít vào bằng mũi bốn nhịp.','Thở ra chậm sáu nhịp.','Có ý nghĩ ghé qua thì để nó đi.'],
  mo:['Chào bạn. Mình ngồi xuống đây cùng bạn một lát nhé.','Lưng thẳng nhưng đừng gồng. Hai vai thả xuống.','Mắt khép hờ, hoặc nhìn theo vòng tròn trên màn hình.'],
  giua:['Hít vào bằng mũi, bụng phồng nhẹ lên.','Thở ra chậm hơn lúc hít vào một chút.','Có ý nghĩ nào ghé qua thì chào nó, rồi quay về với hơi thở.','Để ý vai của bạn. Nếu nó đang nhô lên tai thì cho nó xuống nhà.','Thả lỏng hàm. Răng không cần cắn chặt cái gì cả.','Bạn không phải làm gì thêm. Thở thôi là đủ rồi.','Lần thở ra này, thả luôn một chuyện đang lo.','Nghe thử tiếng xung quanh, gần rồi xa.','Nếu lạc mất hơi thở, cứ bắt đầu lại. Không ai chấm điểm đâu.'],
  ket:['Mình sắp xong rồi. Hít một hơi thật đầy.','Cử động nhẹ ngón tay, ngón chân, rồi mở mắt ra.','Xong rồi đó. Đầu nhẹ hơn chút nào chưa?']},
 thalong:{ten:'Thả lỏng từ đầu tới chân',loi:'Mệt người, căng cơ sau một ngày dài',nhom:'ich',nhip:[4,0,6,0],canh:'dongco',
  cach:['Để ý từng phần cơ thể, từ trán xuống chân.','Hít vào thấy chỗ đó, thở ra thả lỏng.','Nằm cũng được, miễn là thoải mái.'],
  mo:['Bài này ngồi hay nằm đều được, miễn là thoải mái.','Mình sẽ đi một vòng khắp người, tới đâu thả lỏng tới đó.'],
  giua:['Bắt đầu từ trán. Cho các nếp nhăn nghỉ phép.','Hai mắt mềm ra, lưỡi rời khỏi vòm miệng.','Tới cổ và vai. Hít vào nhún vai lên, thở ra thả rơi xuống.','Hai cánh tay nặng dần, bàn tay mở ra.','Lồng ngực lên xuống nhẹ nhàng, không cần cố.','Bụng thả lỏng. Yên tâm, không ai nhìn đâu.','Lưng dưới và hông. Để ghế hay mặt đất đỡ giúp bạn.','Hai đùi, hai đầu gối, rồi bắp chân. Hôm nay chúng đi nhiều rồi.','Cuối cùng là bàn chân. Cảm ơn hai bạn chân nhé.'],
  ket:['Cả người đã được nghỉ một vòng.','Vươn vai một cái thật dài như con mèo.','Xong rồi. Uống một ngụm nước cho khỏe nhé.']},
 ngu:{ten:'Thiền cho dễ ngủ',loi:'Nằm mãi mà mắt vẫn mở',nhom:'ich',nhip:[4,0,7,1],canh:'dem',dem:1,
  cach:['Nằm xuống, tắt đèn, đặt điện thoại cạnh gối.','Thở ra dài hơn hít vào.','Ngủ quên giữa chừng là thành công.'],
  mo:['Tối rồi. Đặt điện thoại xuống cạnh gối, chỉ cần nghe thôi.','Hôm nay bạn làm được chừng đó là tốt lắm rồi.'],
  giua:['Thở ra thật dài, như thổi nhẹ cho ngọn nến lung lay mà không tắt.','Chuyện hôm nay để hôm nay. Chuyện mai, mai dậy tính.','Người bạn nặng dần, lún xuống giường.','Nếu còn nghĩ về công việc thì nhắc nó: ngoài giờ hành chính rồi.','Tưởng tượng một dòng suối nhỏ, chảy rất chậm trong đêm.','Đếm dê cũng được. Một con. Hai con. Con thứ ba đã ngủ mất rồi.','Không cần cố ngủ. Nằm nghỉ thế này đã là nghỉ rồi.'],
  ket:['Mình nói nhỏ lại nhé.','Chúc bạn ngủ ngon.']},
dem:{ten:'Đếm hơi thở',loi:'Người mới tập, hay nghĩ lan man',nhom:'ich',nhip:[4,0,6,0],canh:'nui',cach:['Mỗi lần thở ra, đếm thầm một số.','Đếm từ một tới mười rồi quay lại từ đầu.','Lạc số thì nhẹ nhàng đếm lại từ một.'],
  mo:['Cách này dễ nhất, ai mới tập cũng làm được.','Mỗi lần thở ra thì đếm thầm một số. Tới mười thì quay lại từ đầu.'],
  giua:['Thở ra, đếm một. Lần sau đếm hai. Cứ thế, thong thả.','Đang đếm mà nghĩ sang chuyện khác là bình thường. Quay về số một.','Đừng cố thở sâu quá. Hơi thở tự nhiên là hơi thở đúng.','Số đếm giống như sợi dây. Cầm nhẹ thôi, đừng nắm chặt.','Nghe tiếng hơi thở đi qua mũi. Mát lúc vào, ấm lúc ra.','Đếm được tới mười rồi thì không cần mừng. Quay lại một, nhẹ như cũ.','Nếu tâm trí chạy đi chơi, cứ mỉm cười rồi gọi nó về.','Lưng vẫn thẳng, vai vẫn thả. Tiếp tục đếm nhé.'],
  ket:['Thôi không đếm nữa. Ngồi yên thêm một hơi thở.','Mở mắt ra từ từ. Đầu óc bây giờ gọn hơn lúc nãy rồi đó.']},
 vuong:{ten:'Thở vuông bốn nhịp',loi:'Hồi hộp, sắp thi, sắp nói trước đông người',nhom:'ich',nhip:[4,4,4,4],canh:'vuon',cach:['Hít vào bốn nhịp, giữ bốn nhịp.','Thở ra bốn nhịp, nghỉ bốn nhịp.','Khó chịu thì bỏ phần giữ hơi.'],
  mo:['Mình sẽ thở theo hình vuông: hít, giữ, thở, nghỉ, mỗi cạnh bốn nhịp.','Nếu giữ hơi thấy khó chịu thì bỏ qua, cứ hít vào thở ra là được.'],
  giua:['Tưởng tượng đang vẽ một hình vuông. Mỗi nhịp thở là một cạnh.','Giữ hơi nhẹ nhàng, như đang bưng một bát nước đầy.','Tim đập chậm lại từng chút. Bạn đang làm rất tốt.','Vẽ xong một hình thì vẽ hình tiếp theo, chồng đúng lên hình cũ.','Hai bàn tay mềm ra. Không có gì phải vội cả.','Chuyện sắp tới cứ để nó tới. Lúc này chỉ có bốn nhịp thở.'],
  ket:['Bỏ hình vuông đi, thở tự nhiên trở lại.','Bạn đã sẵn sàng hơn lúc nãy rồi. Mở mắt ra nhé.']},
 lanh:{ten:'Gửi lời lành',loi:'Đang giận ai, hoặc đang nhớ ai',nhom:'ich',nhip:[4,0,6,0],canh:'dongco',cach:['Gửi lời lành cho chính mình trước.','Rồi tới người mình thương, người mình giận.','Cuối cùng gửi cho tất cả mọi người.'],
  mo:['Bài này mình gửi đi vài lời lành. Bắt đầu từ chính mình.','Đặt chú ý vào giữa ngực, thở thật êm.'],
  giua:['Nói thầm với mình: mong cho tôi được bình an.','Mong cho tôi khỏe mạnh, và nhẹ nhàng với chính mình.','Nghĩ tới một người bạn thương. Mong cho người ấy được vui.','Nghĩ tới người bạn hay gặp mà chưa quen tên. Mong cho họ một ngày êm ả.','Giờ thử nghĩ tới người làm bạn bực. Chưa tha được cũng không sao, chỉ thở thôi.','Mong cho người ấy cũng bớt khổ, vì người đang khổ mới hay làm người khác khổ.','Cuối cùng, mong cho tất cả mọi người, mọi loài đều được yên lành.'],
  ket:['Giữ lại cảm giác ấm ở giữa ngực thêm một hơi thở.','Mở mắt ra. Hôm nay bạn đã làm một việc lành rồi.']},
 sep:{ten:'Thiền xả giận sếp',loi:'Vừa họp xong, máu đang nóng',nhom:'hai',nhip:[4,0,6,0],canh:'nui',
  cach:['Ngồi xuống, buông bàn phím.','Hít vào bình tĩnh, thở ra bực bội.','Nghe lời dẫn và cười là chính.'],
  mo:['Trước hết, đặt cái bàn phím xuống. Đừng gửi tin nhắn đó.','Ngồi thẳng lên. Bạn đang ở trên núi, trên này không có sóng, sếp gọi không được.'],
  giua:['Hít vào sự bình yên. Thở ra cái email lúc mười một giờ đêm.','Hít vào hoa thơm. Thở ra câu em làm lại giúp anh nhé.','Tưởng tượng chữ gấp đang nhỏ dần, nhỏ dần, rồi thành con kiến đi mất.','Nếu trong đầu hiện ra khuôn mặt sếp, cứ mỉm cười và cho sếp đội thêm cái mũ có tai thỏ.','Thở ra thật dài. Tiền thưởng chưa có nhưng không khí thì miễn phí.','Cơn giận giống như cuộc họp. Rồi cũng phải tan thôi.','Nhớ rằng sếp cũng có sếp. Vũ trụ rất công bằng.','Lần thở này gửi tặng đồng nghiệp ngồi cạnh. Họ cũng khổ lắm.'],
  ket:['Giờ bạn đã đủ bình tĩnh để trả lời: dạ, em nhận được rồi ạ.','Mở mắt ra. Bạn vẫn còn việc làm. Chúc mừng.']},
 tien:{ten:'Thiền hết tiền vẫn vui',loi:'Cuối tháng, ví mỏng hơn tờ giấy',nhom:'hai',nhip:[4,0,6,0],canh:'ruong',
  cach:['Nhắm mắt, quên số dư đi một lát.','Hít vào đủ đầy, thở ra lo lắng.','Bài này miễn phí hoàn toàn.'],
  mo:['Mời bạn ngồi xuống. Bài này không mất phí, nên cứ yên tâm.','Nhắm mắt lại. Khoan mở ứng dụng ngân hàng.'],
  giua:['Hít vào sự đủ đầy. Thở ra số dư tài khoản.','Ví nhẹ thì người cũng nhẹ. Đi lại nhanh hơn hẳn.','Mì gói cũng là một loại thiền: ba phút tĩnh lặng chờ nước ngấm.','Nếu nghĩ tới món đồ trong giỏ hàng, hãy vẫy tay chào nó. Hẹn gặp lại ngày lương về.','Tiền đi rồi tiền lại về. Chỉ là nó đi nhanh hơn lúc về một chút.','Hít vào thật sâu. Thứ quý nhất bạn đang dùng là không khí, và nó chưa tăng giá.','Hôm nay không tiêu gì cũng là một thắng lợi.','Biết ơn những người từng cho bạn vay. Và cầu mong họ tạm quên.'],
  ket:['Bài thiền kết thúc. Tài khoản không đổi, nhưng lòng nhẹ hơn.','Mở mắt ra, uống nước lọc đi. Nước lọc rẻ mà tốt.']},
 cuoi:{ten:'Thiền cười',loi:'Mặt đang xị, cần tí vui',nhom:'hai',nhip:[3,0,5,0],canh:'vuon',
  cach:['Giả vờ cười trước.','Hít vào, thở ra bằng tiếng cười.','Cười thật lúc nào không hay.'],
  mo:['Bài này hơi kỳ, nên nếu đang ở chỗ đông người thì cười nhỏ thôi.','Cứ giả vờ cười trước. Lát nữa thành cười thật đấy.'],
  giua:['Nhếch mép phải lên một chút. Rồi nhếch nốt mép trái.','Hít vào, rồi thở ra bằng tiếng ha ha ha.','Tưởng tượng một con dê mặc com lê đi phỏng vấn, và nó đậu.','Giờ thở ra bằng tiếng hi hi hi. Nghe như đang giấu chuyện gì.','Nhớ lại lần gần nhất bạn cười chảy nước mắt.','Cười với chính mình một cái. Người này chịu đựng bạn lâu nhất đấy.','Thở ra bằng tiếng be be be. Dê bên cạnh sẽ hiểu.','Nếu thấy mình đang làm trò ngớ ngẩn thì đúng bài rồi.'],
  ket:['Giữ lại một nụ cười nhỏ, mang theo tới tối.','Xong rồi. Gặp ai đầu tiên thì cười với người đó nhé.']}};
 const CANH={chuasan:'Sân chùa',dongco:'Đồng cỏ',nui:'Đỉnh núi',ruong:'Đồng lúa',vuon:'Vườn cây',phong:'Trong nhà',dem:'Hồ đêm'},GIONG=[['Thiền Tâm Đức','Giọng nam miền Bắc'],['Quang Sơn','Giọng nam miền Trung'],['Đức Trí','Giọng nam miền Nam'],['Mai Anh','Giọng nữ miền Bắc'],['Ngọc Trân','Giọng nữ miền Trung'],['Mỹ Duyên','Giọng nữ miền Nam']];
 const LUU='Chỉ để thư giãn. Thấy chóng mặt thì dừng, thở như bình thường. Đừng làm khi đang lái xe. Đang chữa bệnh thì vẫn theo lời bác sĩ.';
 const cau=()=>[...new Set([...Object.values(TAP),...NGOI,...Object.values(BAI).flatMap(b=>[...b.mo,...b.giua,...b.ket])])];
 return {TAP,BAI,CANH,GIONG,LUU,NGOI,cau}})();
if(typeof module!=='undefined')module.exports=ND_THIEN;
