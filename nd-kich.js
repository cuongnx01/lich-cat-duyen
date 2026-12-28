'use strict';
const KICHMO='doino,xagian,khocho,doiho,doho,totinh,thido,xinnghi,xongnha,mungtuoi,donnha,tientao,trahoi,giaothua,xinque'.split(','); // các mục đã thu đủ giọng, được phép diễn bản mới
/* Kịch bản các tiểu phẩm Làm hộ đầu xuân và Làm hộ cho vui.
   Mỗi câu: ai|nét mặt|dáng|hiệu ứng|lời. ai: * nhân vật chính (giọng người dùng chọn, thu cả hai giọng), A B C G O J các chú Dê, N nam, F nữ, T ông Táo, X cá chép, H họ hàng (giọng theo người hỏi)
   mo: màn mở; xen: chen giữa các câu của người dùng, mỗi cụm một lần đối đáp; chon: ba nút cho người xem chọn; ket: kết theo nút */
const GIONGK={A:'Adam bựa',B:'Quốc Tuấn',C:'Thái Sơn',G:'Kim Thanh',O:'Quang Sơn',N:'Hải Đăng',F:'Ngọc Huyền',T:'Quốc Tuấn',X:'Adam bựa'};
const ND_KICH={
doino:{mo:[
 ['*|khinh|khoanh||Alo, có ai ở nhà không? Đèn bật, tivi kêu, mà sao im re thế này?','N||||Dạ chủ nhà đi vắng rồi ạ. Em là… em là cái tủ lạnh.','*|ngau|chi|zoom|Tủ lạnh mà biết nói à? Thế tủ lạnh ra đây, mình nói chuyện tiền điện.'],
 ['*|cuoi|noi||Ai vừa khoe ảnh lẩu nướng, trà sữa, du lịch ba miền thế nhỉ?','N||||Ơ, ảnh đấy em mượn trên mạng, chứ em có đi đâu.','*|khinh|khoanh||Thế lúc hỏi vay tiền, em cũng mượn lời trên mạng à?'],
 ['*|ngau|noi|coc|Cốc cốc cốc! Dịch vụ nhắc nợ tận cửa, miễn phí đi lại đây.','N||||Dạ nhà em có đặt gì đâu ạ.','*|cuoi|chi||Có đặt đấy. Đặt niềm tin của người ta xuống, rồi quên luôn.']],
xen:[
 ['N||||Ơ, điện thoại em hết pin từ tháng trước.','*|khinh|vuot||Hết pin mà vẫn thả tim ảnh người yêu cũ lúc hai giờ sáng?'],
 ['N||||Em chuyển rồi mà. Chuyển trong tâm.','*|cau|chi||Ngân hàng chưa nhận được tâm, chỉ nhận được số thôi em.'],
 ['N||||Đợi em trúng số, em trả gấp đôi.','*|ngac|dung|rung|Khoan! Em mua vé số bằng tiền của người ta đấy à?'],
 ['N||||Tháng này em kẹt quá, vừa mua cái điện thoại mới.','*|khinh|khoanh||À, kẹt giữa điện thoại cũ và điện thoại mới.'],
 ['N||||Anh em với nhau, tiền bạc gì tầm này.','*|gian|dam|rung|Ừ, anh em! Nên hồi vay mới không bắt em cầm cố con mèo!'],
 ['N||||Em quên mất, trí nhớ em kém lắm.','*|khinh|vuot||Thế mà sinh nhật thần tượng nhớ không sót người nào.']],
chon:['Nhìn chằm chằm','Kể khổ','Cho trả góp'],ket:[
 [['*|gian|khoanh|zoom|Không nói nữa. Đứng đây nhìn, nhìn tới khi nào ví em tự mở.','N||||Thôi thôi em chuyển! Nhìn gì mà lạnh cả sống lưng!','*|ngac|nhay|tien,giay|Ting ting! Trả thật à? Tôi còn chưa chuẩn bị tinh thần!'],
  ['*|gian|khoanh|zoom|Nhìn vào mắt tôi đây. Trong này có hai chữ, chữ đầu là trả.','N||||Em… em còn đúng hai nghìn với tờ phiếu giảm giá gà rán.','*|cuoi|vuot|tien|Hai nghìn thì cầm. Phiếu gà rán thì… cũng cầm luôn.']],
 [['*|buon|khoc|le|Tôi cũng khổ lắm em ơi, ba bữa nay ăn mì gói, mà gói mì cũng là đi xin.','N||||Trời ơi đừng khóc, em khóc theo bây giờ! Em trả, em trả!','*|cuoi|nhay|tien,giay|Nín rồi! Diễn mười năm trong nghề, chưa hụt vai nào.'],
  ['*|buon|khoc|le|Con ở nhà hỏi: bố ơi, tiền mình đi đâu? Tôi biết trả lời sao đây?','N||||Khổ thế cơ à? Thế hay là… em cho vay ít nhé?','*|ngac|dung|rung|Khoan đã. Ai đang đòi ai đấy?']],
 [['*|cuoi|noi||Thôi chia nhỏ ra cho dễ nuốt: mỗi ngày bớt một cốc trà sữa.','N||||Bớt trà sữa thì em sống sao nổi!','*|ngau|chi||Sống khỏe hơn, da đẹp hơn, lại hết nợ. Ba cái lợi, tư vấn miễn phí.','N||||Dạ chốt! Đầu tháng em chuyển.','*|khinh|khoanh|giay|Ghi lại rồi nhé. Đầu tháng này, chứ không phải đầu thai.'],
  ['*|ngau|vuot||Trả góp nhé: tháng này trả tiền, tháng sau trả lãi bằng một bữa phở.','N||||Phở tái hay phở chín ạ?','*|yeu|nhay|tim,giay|Hỏi thế là có thành ý! Đặc biệt, thêm quả trứng!']]]},

xagian:{mo:[
 ['*|ngau|khoanh||Ai chọc bạn? Khai ra đây, để tôi lên danh sách.','*|cau|chi||Bực mà để trong bụng là lên mụn đấy. Xả!'],
 ['*|gian|dam|rung|Nhịn một lần thì nghĩ mãi, lùi một bước thì càng nghĩ càng tức!','*|ngau|chi||Vào việc luôn, khỏi khởi động!'],
 ['*|khinh|vuot||Người ta bảo giận quá mất khôn. Không sao, khôn để mai dùng.','*|gian|dam|rung|Hôm nay dùng tay!']],
don:{goi:['*|gian|dam||Cú này tặng ông sếp giao việc lúc năm giờ chiều thứ sáu!','*|gian|dam||Cú này cho người bảo năm phút nữa tới, mà còn đang tắm!','*|gian|dam||Cú này cho hóa đơn điện, nó lớn nhanh hơn cả trẻ con!','*|gian|dam||Cú này cho ai ăn vụng hộp sữa chua có ghi tên!','*|gian|dam||Cú này cho câu: tự nghĩ xem mình sai ở đâu!','*|gian|dam||Cú này cho hàng xóm hát hò lúc nửa đêm, mà lại hát sai lời!'],
 bat:['*|gian|dam||Choang! Cho cái hạn chót dời từ tuần sau thành tối nay!','*|gian|dam||Choang! Cho nhóm nhắn tin chín mươi chín tin, mà không ai trả lời câu mình hỏi!','*|gian|dam||Choang! Cho người chen hàng còn quay lại hỏi: đang xếp hàng à?','*|gian|dam||Choang! Cho cái mạng chỉ yếu đúng lúc mình cần!','*|gian|dam||Choang! Cho câu: tùy, sao cũng được!','*|gian|dam||Choang! Cho người mượn sạc, rồi mượn luôn cả đời!'],
 het:['*|gian|nhay||Á á á! Lương chưa về mà tiền nhà đã tới!','*|gian|nhay||Trời ơi! Sao cuối tuần ngắn thế!','*|gian|nhay||Tôi muốn nghỉ hưu!','*|gian|nhay||Ai lấy cái bật lửa của tôi thì trả lại đây!']},
vong:['N||||Về… về… vẫn chưa về…','N||||Ngắn thế… ngắn thế… mai thứ hai rồi…','N||||Hưu… hưu… còn ba mươi năm nữa…','N||||Đây… đây… trong túi quần ấy…'],
het:[
 ['*|cuoi|nhay|giay,no|Phù! Bực còn không phần trăm, sức còn một phần trăm, vừa đủ đi ăn phở!'],
 ['*|yeu|vuot|sao|Xong! Người ta không biết gì, nhà mình không vỡ cái nào, chỉ có mình là nhẹ. Quá lãi!'],
 ['*|khinh|khoanh|giay|Mai ai chọc nữa thì quay lại đây. Tôi mở cửa cả ngày lễ.']]},

doiho:{mo:[
 ['*|khinh|khoanh||Từ giờ phút này, bên này chính thức dỗi. Ai hỏi thì bảo là không sao.','N||||Ơ, sao thế?','*|gian|chi|rung|Đấy! Biết là sao rồi mà còn hỏi!'],
 ['N||||Tối nay ăn gì nhỉ?','*|khinh|khoanh||Gì cũng được.','N||||Thế ăn bún nhé?','*|cau|chi||Không.','N||||Thế ăn lẩu?','*|gian|dam|rung|Không! Đã bảo là gì cũng được mà!'],
 ['*|buon|khoc|le|Người ta cắt hai phân tóc mà không ai nhận ra. Hai phân đấy!','N||||Có thấy mà, tưởng… mới gội đầu.','*|gian|dam|rung|Thôi, dỗi thêm hai phân nữa!']],
xen:[
 ['N||||Xin lỗi mà.','*|khinh|khoanh||Xin lỗi vì cái gì?'],
 ['N||||Vì… vì mọi thứ?','*|gian|chi||Mọi thứ là những thứ gì? Kể từng thứ một!'],
 ['N||||Thế có đói không?','*|khinh|vuot||Không đói. Mà ai mời gà rán thì cũng không từ chối.'],
 ['N||||Dỗi tới bao giờ để còn biết đường sắp lịch?','*|cau|khoanh||Còn tùy thái độ. Từ nãy tới giờ mới được ba điểm.']],
chon:['Tặng trà sữa','Ôm một cái','Nói lý lẽ'],ket:[
 [['N|||trasua|Trà sữa đây, đủ trân châu, bảy mươi phần trăm đường.','*|khinh|khoanh||Đừng tưởng một cốc trà sữa là xong… Trân châu đen hay trắng?','N||||Cả hai.','*|yeu|nhay|tim,giay|Thôi được, hết dỗi! Bảo hành tới lúc hết cốc nhé!']],
 [['N||||Thôi lại đây ôm một cái.','*|cau|chi||Không ôm! Đứng đấy! Mà… đứng xa thế thì ôm kiểu gì?','*|yeu|nhun|tim|Ôm ba giây thôi nhé. Một… một phẩy một… một phẩy hai…']],
 [['N||||Nhưng xét về lý thì mình đúng mà.','*|gian|dam|rung,toi|À! Về lý! Được, tối nay mời cái lý ra ghế dài ngủ cùng nhé!','N||||Mình sai rồi! Lý cũng sai luôn!','*|cuoi|khoanh|sao,giay|Biết thế là tốt. Nhớ nhé: ai dỗi trước thì người đó đúng.']]]},

doho:{mo:[
 ['F||disau||Đừng nói chuyện với tôi!','*|ngac|dung|rung|Ôi, nhiệt độ phòng vừa giảm mười độ, phải mặc thêm áo.','*|ngau|vuot||Không sao, tôi tốt nghiệp ngành dỗ người, trượt mỗi môn im lặng.'],
 ['F||disau||Không sao, tôi ổn.','*|ngac|dung|rung|Báo động đỏ! Chữ ổn này nguy hiểm hơn cả chữ không!','*|gian|chi||Cả đội bình tĩnh! Mang gấu bông ra, mang trà sữa ra!'],
 ['*|buon|noi||Nghe nói ở đây có người buồn. Tôi đi bộ ba cây số tới, mòn hết cả móng.','F||disau||Ai mượn?','*|cuoi|noi||Không ai mượn. Tại đáng yêu quá nên tự tới.']],
xen:[
 ['F||disau||Hứ!','*|cuoi|vuot||Hứ một cái là còn thương. Chỉ sợ không thèm hứ.'],
 ['F||disau||Đi ra chỗ khác!','*|khinh|noi||Dạ ra rồi ạ. Ra chỗ khác, của cùng một căn phòng.'],
 ['F||disau||Quà này mấy tiền?','*|ngau|vuot||Tình cảm không tính bằng tiền. Nhưng hóa đơn thì tôi có giữ.']],
chon:['Nhảy một bài','Tặng quà','Nhận hết lỗi'],ket:[
 [['*|cuoi|nhay|nhac,giay|Xem đây! Điệu nhảy mười năm tu luyện, nhìn xong cấm dỗi!','F||||Phì… nhảy xấu quá!','*|cuoi|nhay|no|Cười rồi! Biên bản ghi rõ: hết dỗi từ giây phút này!']],
 [['*|yeu|dua|qua,tim|Hộp nhỏ này là lời xin lỗi, còn hộp to bên kia là đồ ăn.','F||||Thế mở hộp to trước.','*|cuoi|nhay|giay|Biết ngay! Đường tới trái tim đi qua dạ dày, đèn xanh rồi!']],
 [['*|buon|khoc|le|Lỗi của tôi, lỗi của ông hàng xóm, lỗi của thời tiết, tôi nhận hết!','F||||Thời tiết thì liên quan gì?','*|khinh|vuot||Trời đẹp thế này mà để người ta buồn, thì là lỗi của trời.','F||||Dẻo mỏ. Thôi, tha!','*|yeu|nhay|tim,giay|Tha rồi nhé! Tôi chụp lại bằng mắt rồi đấy!']]]},

totinh:{mo:[
 ['*|ngau|vuot||Hít sâu. Kịch bản đâu… thôi chết, cầm nhầm hóa đơn tiền điện.','F||||Dê tìm ai đấy?','*|yeu|dung|tim|Tìm… tìm đúng người rồi ạ.'],
 ['*|ngac|noi||Tránh đường, tránh đường! Hàng dễ vỡ: một trái tim, chưa bóc tem!','F||||Tôi có đặt gì đâu?','*|yeu|dua|tim|Người gửi trả trước rồi. Trả bằng ba đêm mất ngủ.'],
 ['*|khinh|khoanh||Có người nhờ nói một câu, mà nhát tới mức đang nấp sau cái cây kia kìa.','F||||Cây nào cơ?','*|cuoi|chi||Cái cây đang run lẩy bẩy ấy!']],
xen:[
 ['F||||Ơ… thật không đấy?','*|ngau|vuot||Thật hơn cả giá xăng.'],
 ['F||||Thế người ấy có gì nào?','*|cuoi|noi||Có tấm lòng, có xe, xe đạp, và có niềm tin vào ngày lĩnh lương.'],
 ['F||||Sao không tự nói?','*|khinh|vuot||Tự nói rồi, mà nói với cái gương. Cái gương nó đồng ý luôn.']],
chon:['Thả tim đầy trời','Quỳ xuống','Hát một câu'],ket:[
 [['*|yeu|nhay|tim,tim,phao|Thả! Cả trời tim này là của bạn, quét dọn để người ấy lo!','F||||Ngại quá… cho tôi nghĩ một chút.','*|cuoi|vuot|sao|Cứ nghĩ thoải mái, người ấy đợi được. Đợi quen rồi mà.']],
 [['*|yeu|nhun|tim|Dê quỳ đây… Khoan, đầu gối vừa kêu cái rắc.','F||||Trời ơi, có sao không?','*|cuoi|noi|tim,giay|Không sao, đau vì tình là đau đẹp. Còn câu trả lời thì bạn cứ từ từ nhé.']],
 [['*|cuoi|nhay|nhac|Là la là… thương là thương, nhớ là nhớ, nợ thì từ từ trả!','F||||Câu cuối là sao?','*|khinh|vuot|tim,phao|Dạ, lạc sang bài khác. Tóm lại: có người thương bạn thật lòng.']]]},

thido:{mo:[
 ['*|ngau|khoanh||Đề thi đâu, ra đây nói chuyện!','O|cau|noi||Trật tự! Bút để trên bàn, phao để ngoài cửa.','*|ngac|dung||Phao gì ạ? Con biết bơi mà thầy.'],
 ['*|buon|khoc|le|Tối qua học bốn mươi trang, sáng ra còn nhớ đúng… số trang.','O|khinh|vuot||Thế bốn mươi trang ấy viết gì?','*|ngac|dung|rung|Dạ… trang nào cũng có chữ ạ.'],
 ['*|cuoi|noi||Bí quyết thi đỗ: ngủ sớm, ăn sáng, và đừng tin đứa bảo chưa học gì.','O|cuoi|vuot||Đúng! Đứa bảo chưa học gì toàn được chín phẩy tám.']],
xen:[
 ['O|ngau|chi||Câu một: học tài hay thi phận?','*|ngau|vuot||Dạ học tài, còn phận thì con nhờ ông bà phù hộ thêm.'],
 ['O|khinh|noi||Câu hai: quên công thức thì làm sao?','*|cuoi|chi||Dạ, nhớ lại lúc cô viết nó ở góc nào của bảng ạ.'],
 ['O|cau|chi||Câu ba: đang thi mà buồn ngủ thì sao?','*|khinh|vuot||Dạ, nghĩ tới học phí kỳ sau là tỉnh luôn ạ.']],
chon:['Xin vía thủ khoa','Chăm học thật','Khấn tổ tiên'],ket:[
 [['*|yeu|dua|sao|Vía này là vía thủ khoa, xin nhẹ tay, đừng xin hết của người ta.','O|cuoi|noi|chu:ĐỖ!,phao,giay|Vía phải đi cùng bài làm nhé. Thầy chấm: đỗ!']],
 [['*|gian|dam|rung|Học! Tắt điện thoại, bật đèn bàn, hôm nay ta với đề thi một mất một còn!','O|ngac|noi|chu:MƯỜI ĐIỂM,phao,giay|Lạ nhỉ? Không quay cóp, không xin vía, mà điểm lại cao thế!']],
 [['*|buon|khoc||Các cụ ơi, con không xin đề, con chỉ xin lúc khoanh bừa thì khoanh trúng.','O|cau|chi||Các cụ nhắn: học đi! Hồi xưa các cụ có được khoanh đâu!','*|cuoi|nhay|chu:ĐỖ!,giay,phao|Dạ con học đây! Các cụ độ con đoạn khó nhất nhé!']]]},

xinnghi:{mo:[
 ['*|buon|khoc||Khụ khụ… sếp ơi, em ốm quá, nói không ra hơi.','B|khinh|khoanh||Ốm mà nhắn tin nhanh thế, còn đủ cả dấu chấm than?','*|ngac|dung|rung|Dạ… em ốm từ cổ trở lên thôi ạ.'],
 ['B|cau|chi||Tháng này nhà em cưới bốn đám rồi đấy.','*|ngac|dung||Dạ, lần này là đám cưới của con mèo ạ.','B|gian|dam|rung|Con mèo nhà em cưới năm lần rồi!'],
 ['*|ngau|vuot||Luật ghi rõ: người lao động được nghỉ. Câu này em thuộc nhất.','B|khinh|khoanh||Thế câu làm xong việc đúng hạn ở trang nào?','*|ngac|dung||Dạ, trang ấy em… chưa đọc tới ạ.']],
xen:[
 ['B|khinh|chi||Nghỉ rồi thì việc ai làm?','*|cuoi|noi||Dạ, việc ngồi chờ em ạ. Nó ngoan lắm, không đi đâu cả.'],
 ['B|cau|khoanh||Điện thoại có mở không đấy?','*|khinh|vuot||Dạ mở, nhưng sóng ở quê em hay đi ngủ sớm.'],
 ['B|ngau|noi||Nghỉ để làm gì?','*|buon|khoc||Dạ, để nhớ xem lần cuối mình thấy mặt trời là khi nào ạ.']],
chon:['Năn nỉ','Hứa hẹn','Đứng im nhìn sếp'],ket:[
 [['*|buon|khoc|le|Sếp ơi, cái ghế ở công ty nhớ em hơn cả mẹ em nhớ em rồi.','B|buon|khoc|le|Thôi… anh cũng ba năm chưa về quê.','B|yeu|nhay|dau,giay|Duyệt! Duyệt cả anh nữa, hai thầy trò cùng nghỉ!']],
 [['*|cuoi|noi||Em nghỉ một ngày, về em làm bằng hai!','B|khinh|vuot||Lần nào cũng hứa thế, giờ em nợ anh bốn mươi ngày rồi.','B|cuoi|dam|dau,rung|Thôi duyệt! Nhớ trả nợ dần nhé!']],
 [['*|khinh|khoanh|zoom|Em không nói gì nữa. Em chỉ đứng đây, và nhìn.','B|cau|dung||Nhìn gì mà nhìn? Áp lực quá!','B|ngac|dam|dau,giay|Rồi rồi, duyệt! Đừng nhìn nữa, anh sợ!']]]},

khocho:{mo:[
 ['*|buon|khoc|le,mua|Để đấy tôi khóc cho! Tôi tốt nghiệp trường khóc thuê, loại giỏi.'],
 ['*|buon|khoc|le,mua|Hu hu hu! Chưa biết chuyện gì, nhưng cứ khóc trước cho chắc.'],
 ['*|ngau|vuot||Khóc có ba mức: rơm rớm, sụt sùi, và vỡ đập.','*|buon|khoc|le,mua|Hôm nay mình dùng mức ba!']],
xen:[
 ['N||||Ai khóc mà nước ngập sang cả nhà tôi thế?','*|buon|khoc|le,ngap|Xin lỗi bác, bác xắn quần lên hộ cháu, sắp có sóng đấy!'],
 ['N|||ca|Khóc nhỏ thôi, cá nhà tôi bơi ra đường rồi!','*|gian|chi|ngap|Cá bơi kệ cá, người ta đang buồn có kế hoạch!']],
chon:['Đưa khăn giấy','Khóc cùng','Kể chuyện cười'],ket:[
 [['N||||Khăn giấy đây, cả thùng luôn.','*|khinh|vuot||Một thùng thôi à? Thế để tôi khóc tiết kiệm lại.','*|cuoi|nhay|can,giay|Ơ, hết nước mắt rồi! Khóc xong thấy đói, mà đói là sắp hết buồn!']],
 [['N||||Cho tôi khóc ké với, tháng này tôi cũng mệt.','*|ngac|dung||Khoan, bác khóc to hơn cả tôi, thế ai là khách?','*|yeu|noi|can,tim|Đấy, hóa ra ai cũng có chuyện. Khóc chung một tí, nhẹ hẳn đi.']],
 [['N||||Có con cá đi thi bơi mà bị trượt, vì nó… đi bộ.','*|buon|khoc|le|Hu hu… chuyện nhạt quá, tôi khóc to hơn luôn!','*|cuoi|nhay|can,giay|Ha ha! Ơ, cười mất rồi. Thôi hết ca, mai ai buồn lại gọi!']]]},

xongnha:{mo:[
 ['A|khinh|khoanh|quet|Dừng lại! Máy quét vía đây, ai nặng vía mời quay xe.','A|ngac|chi|sao|Vía lành chín mươi tám phần trăm! Còn hai phần trăm là… đang đói.','G|cuoi|noi||Thế thì vào nhanh, bánh chưng vừa vớt!'],
 ['G|cau|khoanh||Ai đấy? Đòi nợ thì để ra giêng, chúc Tết thì mời vào!','A|ngau|chi|quet|Báo cáo cô: khách hợp tuổi, nhẹ vía, tay không cầm hóa đơn.','G|cuoi|noi|giay|Không có hóa đơn là quý lắm rồi. Mời vào, mời vào!'],
 ['A|ngau|noi||Quy định xông nhà: chân phải vào trước, miệng cười trước, tủ lạnh thì xem sau.','G|cuoi|noi||Cả năm nay nhờ cả vào bước chân này đấy nhé!']],
xen:[
 ['G|yeu|noi|tien|Ôi câu này hay! Chúc lại lần nữa để cô ghi âm nào!'],
 ['A|cuoi|nhay|sao|Cây đào vừa nở thêm ba bông kìa!'],
 ['G|ngac|dung|rung|Cái tủ lạnh nó vừa rung lên vì sướng!'],
 ['A|khinh|vuot|tien|Tiền vào như nước! Mà vòi nước nhà này đang yếu, chúc to lên chút nữa!']],
chon:['Nhận lì xì','Ăn bánh chưng','Xin về sớm'],ket:[
 [['G|cuoi|dua|lixi|Lộc xông nhà đây. Đừng mở vội, mở ra là… thấy ít đấy.','A|khinh|khoanh||Cháu soi rồi: hai nghìn, nhưng là hai nghìn có tình cảm.','G|cuoi|nhay|phao,giay|Cả nhà cười rồi, thế là hên cả năm!']],
 [['G|yeu|dua||Ăn góc này, góc này nhiều thịt!','A|ngac|chi||Khoan, đây là miếng bánh thứ bảy trong ngày của khách rồi!','G|cuoi|noi|giay,phao|Kệ! Khách no thì nhà ấm, ăn thêm miếng nữa!']],
 [['G|gian|chi|rung|Về là về thế nào? Xông xong thì rửa hộ cô chồng bát đã!','A|cuoi|nhay|giay,phao|Phong tục mới đấy: ai xông nhà thì xông luôn cả bếp!']]]},

mungtuoi:{mo:[
 ['G|ngac|noi||Ôi vẽ chuyện! Có lấy đâu, cất đi, cất đi!','A|khinh|khoanh||Miệng bảo không lấy, mà túi áo mở sẵn từ bao giờ rồi?'],
 ['A|cuoi|noi||Nghe tiếng phong bì sột soạt từ đầu ngõ, cháu chạy một mạch tới đây!','G|khinh|khoanh||Tai thính thế, sao gọi rửa bát thì không nghe?']],
giang:['G|cau|chi|rung|Không lấy! Đã bảo không là không!','G|gian|chi||Cầm về! Giận bây giờ đấy!','G|khinh|dung||Thôi… để tạm đây, lát trả lại nhé.','G|cuoi|nhay|tien,lixi|Giữ hộ thôi đấy nhé! Giữ tới Tết sau!'],
ket0:[
 ['A|cuoi|noi|giay|Chốt sổ: giằng co bốn hiệp, lì xì thắng tuyệt đối!','G|yeu|noi|tim|Đùa thôi, ít nhiều gì thì nhớ tới nhau là quý rồi.'],
 ['A|buon|khoc|le|Ngày xưa mẹ cháu cũng bảo giữ hộ. Hai mươi năm rồi, cháu vẫn đang đợi.','G|cuoi|noi|giay|Mẹ cháu giữ thành cơm cháu ăn rồi đấy!']]},

donnha:{mo:[
 ['C|khinh|khoanh||Cháu xin nhận phần khó nhất: đứng chỉ tay.','G|gian|chi|rung|Nhà này ai không cầm chổi thì không cầm đũa!','C|ngac|dung||Dạ cháu làm ngay! Có cái chổi nào nhẹ nhất không ạ?'],
 ['G|cau|khoanh||Bụi dày thế này, viết được cả bài văn lên mặt tủ.','C|cuoi|chi||Để cháu viết: nhà em sạch đẹp.','G|gian|dam|rung|Viết xong thì lau!']],
xen:[
 ['C|ngac|chi|sao|Thư tình dưới gầm tủ! Gửi từ năm lớp tám, người nhận giờ có hai con rồi.'],
 ['C|buon|khoc|le|Tờ vé số này trúng giải đặc biệt… của ngày hôm trước.'],
 ['C|khinh|vuot||Chiếc tất thứ mười một, không chiếc nào có đôi. Nhà này nuôi rết à?'],
 ['C|cuoi|nhay|giay|Cái điều khiển tivi đây rồi! Cả nhà tìm nó từ mùa bóng năm ngoái!'],
 ['C|yeu|noi|tien|Năm mươi nghìn trong túi quần cũ! Đây là lúc đẹp nhất của việc dọn nhà.'],
 ['C|ngac|dung|rung|Hộp này nằm trong tủ lạnh từ Tết trước. Nó vừa chớp mắt với cháu!']],
chon:['Kiểm tra bụi','Mở hạt dưa ăn mừng','Giữ sạch tới mùng ba'],ket:[
 [['G|khinh|chi|zoom|Để cô quệt tay xem còn bụi không… Ơ, sạch thật!','C|cuoi|nhay|giay,sao|Sạch tới mức giờ không ai dám đi dép vào nhà nữa!']],
 [['G|cuoi|noi|giay|Sạch rồi! Thưởng mỗi người một đĩa hạt dưa.','C|ngac|dung|vo,rung|Rắc… ơ… vỏ hạt dưa rơi khắp nhà rồi cô ơi!','G|gian|dam|rung|Quét lại từ đầu!']],
 [['C|ngau|khoanh||Từ giờ tới mùng ba: cấm thở mạnh, cấm ăn bánh quy.','G|cuoi|noi|sao,giay|Nhà sạch thì mát, bát sạch thì… cháu rửa nhé!']]]},

tientao:{mo:[
 ['T||||Khoan khoan! Đọc trước cho ta nghe, xem có nói xấu ta không đã.','X||||Nói trước nhé: năm nay vé lên trời tăng giá rồi đấy.'],
 ['X|||rung|Em đình công! Bay ba tầng mây, mà thưởng có mỗi vụn bánh mì!','T||||Thôi nào, về ta xin cho cái hồ rộng hơn.','X||||Hồ nước ấm, có chỗ nằm, thì em chở!']],
xen:[
 ['T||||Khoan, thế còn vụ nửa đêm ai mở nồi thịt kho ăn vụng?','X||||Em thấy rồi! Em ở trong chậu, ngay cạnh cái tủ lạnh mà.'],
 ['T||||Cả năm cãi nhau bốn mươi hai lần, làm lành bốn mươi ba lần. Dư một lần, tốt!'],
 ['T||||Tiền điện tháng sáu cao nhất xóm. Ta đứng trong bếp mà còn thấy lạnh.'],
 ['X||||Đoạn này đọc nhỏ thôi, mây có tai đấy!']],
chon:['Tâu thật hết','Nói giảm nói tránh','Biếu ông hộp mứt'],ket:[
 [['T||||Thần xin tâu: nhà này hay quên tắt đèn, nhưng chưa bao giờ quên chờ cơm nhau.','X|||giay,phao|Câu này hay! Cho nhà này điểm mười luôn đi ạ!']],
 [['T||||Thần xin tâu: nhà này… cơ bản là ổn.','X|||giay|Cơ bản! Nghe là biết đang giấu chuyện nồi thịt kho rồi!']],
 [['T||||Mứt gừng à? Hối lộ thế này là… ta xin nhận.','X|||giay,rung|Thế còn phần em? Không có là em bơi giật lùi đấy!']]]},

giaothua:{mo:[
 ['C|ngac|noi||Nhanh lên! Sắp sang năm mới mà tôi chưa kịp thành người mới!','G|khinh|khoanh||Năm ngoái cũng hứa thành người mới, xong mỗi cái áo là mới.'],
 ['B|buon|vuot||Năm cũ ơi, đi thong thả, nhớ mang theo cả mấy khoản nợ nhé.','A|cuoi|noi||Nợ nó không đi đâu. Nó là đứa chung thủy nhất!']],
sau:[
 ['A|cuoi|nhay|giay,no|Năm mới rồi! Ai còn giận nhau thì ôm nhau một cái, mai dỗi lại từ đầu!'],
 ['C|cuoi|nhay|giay|Điều ước đầu tiên của tôi: mai được ngủ tới trưa!'],
 ['G|yeu|noi|tim|Chúc mừng năm mới! Về nhà đi con, mẹ để phần cơm rồi.']]},

xinque:{mo:['O|cuoi|noi||Xin quẻ thì lòng phải thành, tay phải đều, còn bụng thì đừng réo to quá.','O|ngau|vuot||Mỗi ngày một quẻ thôi nhé. Hỏi nhiều quá, quẻ cũng bối rối.'],lac:['O|ngac|chi||Lắc đi nào! Rơi một thẻ thôi, rơi cả ống là phải ngồi xếp lại đấy!','O|cuoi|noi||Lắc nhẹ thôi, thẻ nó còn đang ngủ.'],
 tot:['O|cuoi|nhun||Quẻ đẹp! Nhưng đẹp mấy thì mai vẫn phải dậy đúng giờ nhé.','O|yeu|noi||Quẻ sáng thế này, thầy cũng muốn xin ké một góc.'],vua:['O|khinh|vuot||Quẻ vừa vừa. Đời người ta cũng sống nhờ những ngày vừa vừa đấy.','O|cuoi|noi||Không cao không thấp, thế là đỡ chóng mặt.'],xau:['O|yeu|noi||Quẻ chỉ nhắc nhẹ thôi. Đi chậm lại, ăn no vào, rồi đâu có đó.','O|cuoi|nhun||Biết trước chỗ có ổ gà thì mình đi vòng, thế là quẻ tốt rồi!']},

trahoi:{don:[
 ['Con nhà người ta bằng tuổi cháu, giờ có hai nhóc rồi đấy.',['Dạ, cháu mừng cho bạn ấy ạ.','Dạ, con nhà người ta giỏi thế, tiếc là lại ở nhà người ta ạ.','Dạ, thế năm nay cô bác có định sinh thêm không ạ?']],
 ['Ngày xưa bằng tuổi cháu là có nhà rồi.',['Dạ, cháu đang cố ạ.','Dạ, ngày xưa hai chỉ vàng mua được cái nhà, giờ mua được cái cửa ạ.','Dạ, hay cho cháu mượn lại cái nhà ngày xưa ấy với ạ?']],
 ['Dạo này trông già đi đấy nhé.',['Dạ, cháu sẽ ngủ sớm hơn ạ.','Dạ, cháu già đều theo họ nhà mình, giống tốt lắm ạ.','Dạ, còn câu hỏi thì vẫn trẻ như năm ngoái ạ!']],
 ['Thưởng Tết được mấy tháng lương?',['Dạ, đủ mua quà biếu cả nhà ạ.','Dạ, thưởng ghé qua nhà cháu uống chén nước rồi đi luôn ạ.','Dạ, cho cháu xem sổ tiết kiệm nhà mình trước đi ạ!']],
 ['Uống đi, không uống là không nể nhau!',['Dạ, cháu còn lái xe, cháu xin nâng cốc nước ngọt ạ.','Dạ, vì nể nên cháu giữ lá gan này để về thăm nhà mình dài dài ạ.','Dạ, nể thì cháu rót, mà bà nội đang nhìn sang đây kìa!']],
 ['Học ngành ấy ra thì làm được gì?',['Dạ, ra làm người tử tế ạ.','Dạ, ra chuyên trả lời câu hỏi ngày Tết, nghề này đang thiếu người ạ.','Dạ, ra sửa điện thoại mỗi lần nhà mình bấm nhầm đấy ạ!']]],
 thua:['Thôi… để xuống bếp xem nồi canh thế nào đã.','Đứa này khá! Lì xì đây, khỏi hỏi nữa.','Năm sau phải chuẩn bị câu hỏi kỹ hơn mới được.'],
 nut:['Đỡ hiền','Cà khịa','Phản đòn']}};
/* mọi câu cần thu: [giọng, câu]. * thu cả hai giọng của mục vui; H thu bốn giọng họ hàng */
const tachK=s=>{const a=s.split('|');return {v:a[0],n:a[1],d:a[2],x:a[3]?a[3].split(','):[],t:a.slice(4).join('|')}};
const cauKich=()=>{const o=[],di=x=>{if(typeof x==='string'){if(/^[*A-Z]\|/.test(x)){const z=tachK(x);if(z.v==='*')for(const g of ['Adam bựa','Mai Anh'])o.push([g,z.t]);else o.push([GIONGK[z.v],z.t])}}else if(Array.isArray(x))x.forEach(di);else if(x&&typeof x==='object')Object.values(x).forEach(di)};for(const [k,v] of Object.entries(ND_KICH))if(k!=='trahoi')di(v);
 const H=['Kim Thanh','Ngọc Huyền','Thái Sơn','Quốc Tuấn'],T=ND_KICH.trahoi;for(const [q,r] of T.don){H.forEach(g=>o.push([g,q]));r.forEach(t=>o.push(['Adam bựa',t]))}T.thua.forEach(t=>H.forEach(g=>o.push([g,t])));return o};
if(typeof module!=='undefined')module.exports={ND_KICH,cauKich,GIONGK};
