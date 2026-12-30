'use strict';
/* 64 quẻ của mục Xin quẻ hộ. Lối xin quẻ thẻ ở đình chùa Việt Nam: tên quẻ thuần Việt, thơ lục bát, lời giải viết riêng cho app. Ô thứ ba để trống (trước là câu Hán Việt, đã bỏ).
   Mỗi dòng: tên | bậc 1 đẹp nhất tới 4 | (bỏ trống) | câu sáu | câu tám | ý | nên | tránh */
const QUE64=`Rồng Gặp Mây|1||Rồng bay gặp hội mây trời|Tự mình đứng vững thì đời nâng lên|Vận đang lên cao, sức mình đủ để cầm lái việc lớn.|Bắt tay vào việc đã ấp ủ lâu nay|Tự mãn, coi thường việc nhỏ
Đất Hiền|1||Đất hiền chở nặng bao la|Chậm mà nhường nhịn, việc nhà cũng xong|Mềm mỏng, bền bỉ sẽ được việc hơn là tranh phần đi trước.|Đi theo người có kinh nghiệm, làm đều tay|Nóng vội giành quyết định
Mầm Đội Đất|3||Mầm non đội đất mà lên|Lúc đầu có khó, về bên nắng vàng|Khởi đầu vất vả là chuyện thường, qua đoạn này đường thoáng dần.|Chia việc nhỏ ra, nhờ người giúp|Bỏ cuộc ngay lúc mới bắt đầu
Suối Đầu Nguồn|3||Suối non mới chảy đầu nguồn|Hỏi thầy hỏi bạn, chớ buồn chưa hay|Việc còn mơ hồ vì mình chưa biết đủ, học thêm là sáng ra.|Hỏi người đi trước, đọc kỹ rồi hãy ký|Giấu dốt, đoán bừa
Mây Chờ Mưa|2||Mây dày mưa sắp tới nơi|Cơm no ngủ kỹ, đợi trời rồi đi|Chưa tới lúc nhưng sắp tới, chờ đúng thì được trọn.|Chuẩn bị sẵn, giữ sức khỏe|Sốt ruột làm dở dang
Đôi Dòng Nước|4||Hai dòng mỗi nẻo chia đôi|Bớt lời hơn thiệt, tự rồi cũng êm|Dễ có chuyện cãi cọ, thắng lời mà mất tình thì vẫn là thua.|Nói rõ ngay từ đầu, ghi ra giấy|Tranh hơn thua, kiện tụng cho bõ tức
Câu Hò Chung|2||Việc to cần một người lo|Trên dưới cùng một câu hò là xong|Việc cần nhiều người chung sức, có người đứng ra thì thành.|Phân việc rõ ràng, giữ kỷ luật|Ôm hết một mình
Suối Về Sông|1||Suối khe tìm đến với sông|Kết người tử tế, việc không lo gì|Có người muốn đi cùng mình, tìm đúng bạn thì mọi việc nhẹ.|Chủ động mở lời, giữ chữ tín|Chần chừ quá lâu
Gió Tầng Mây|3||Gió còn lùa giữa tầng mây|Của dành từng chút, có ngày thành to|Được từng chút một, chưa lớn ngay nhưng chắc.|Để dành, học thêm một nghề nhỏ|Mong một bước giàu ngay
Qua Cầu Hẹp|2||Qua cầu hẹp bước nhẹ nhàng|Giữ lời giữ lễ, đường quang mở dần|Việc hơi hiểm nhưng cư xử khéo thì qua êm.|Lễ phép, cẩn thận từng lời|Đùa quá trớn với người trên
Đất Trời Giao Hòa|1||Trời cao đất thấp giao hòa|Khó đi dễ tới, hoa ra đầy cành|Quẻ rất đẹp, trên dưới thuận nhau, việc khó hóa dễ.|Làm việc lớn, hàn gắn chuyện cũ|Ỷ lúc thuận mà quên phòng lúc khó
Cửa Cài Then|4||Cửa cài then đóng chưa thông|Giữ mình cho sạch, hết đông tới hè|Lúc này nói chưa ai nghe, giữ mình rồi sẽ mở.|Thu gọn chi tiêu, làm cho tốt phần mình|Cố chen vào chỗ không hợp
Bếp Lửa Chung|1||Bếp chung lửa ấm quanh nhà|Bạn bè góp sức, việc ra tiếng cười|Hợp người hợp ý, việc chung dễ thành.|Rủ người cùng làm, nói thật lòng|Bè phái, nói xấu sau lưng
Nắng Đỉnh Trời|1||Nắng lên giữa đỉnh trời trong|Của nhiều biết sẻ, trong lòng càng vui|Đang lúc sung túc, càng chia sẻ càng bền.|Giúp người, đầu tư cho sức khỏe|Khoe của, tiêu quá tay
Núi Nhường Đất|1||Núi cao nằm dưới đất bằng|Càng khiêm nhường lại càng thăng tiến nhiều|Khiêm tốn mà việc gì cũng thuận, người ta tự nâng mình lên.|Nhận phần khó, nhường phần khen|Kể công
Sấm Đầu Xuân|2||Sấm xuân gọi đất dậy thì|Lòng vui việc nhẹ, bước đi rộn ràng|Tinh thần phấn chấn, có tin vui, nên khởi động.|Bắt đầu việc mới, gặp gỡ bạn bè|Vui quá quên việc chính
Thuyền Xuôi Nước|2||Nước trôi thuyền cũng xuôi theo|Thuận người mà giữ tay chèo của ta|Thuận theo hoàn cảnh sẽ nhẹ, miễn không đánh mất mình.|Linh hoạt đổi cách làm|Cố chấp, hoặc ai bảo gì cũng nghe
Mái Nhà Dột|3||Nhà xưa mái dột lâu rồi|Xắn tay sửa lại, nắng ngồi bên hiên|Có việc cũ để lâu thành hỏng, sửa ngay thì vẫn kịp.|Dọn nợ cũ, sửa thói quen xấu|Đổ lỗi cho người trước
Triều Lên Bờ|1||Triều lên nước ghé tận bờ|Vận may đang tới, đừng chờ mới lo|Cơ hội đang đến gần, ai sẵn sàng thì đón được.|Chủ động gặp người, nhận việc|Để qua tháng này rồi tính
Gió Qua Đồng|3||Gió qua mặt đất bao la|Nhìn cho thật kỹ rồi ta hãy làm|Lúc này nên quan sát hơn là quyết, nhìn rõ sẽ thấy đường.|Hỏi nhiều phía, đi xem tận nơi|Nghe một tai đã quyết
Gỡ Miếng Xương|3||Vướng xương thì phải cắn qua|Nói ra cho rõ, việc nhà mới xuôi|Có vướng mắc ở giữa, phải giải quyết thẳng thắn mới thông.|Nói thẳng mà nhẹ lời|Né tránh, để bụng
Nắng Tô Núi|2||Nắng chiều tô núi thêm hoa|Đẹp ngoài chẳng quý bằng là đẹp trong|Hình thức giúp thêm, nhưng cái gốc mới giữ được lâu.|Chăm chút hồ sơ, ăn mặc gọn gàng|Chạy theo vẻ ngoài
Cây Trụi Lá|4||Lá rơi cành trụi mùa đông|Gốc còn thì chớ nản lòng, sẽ xanh|Đang lúc hao hụt, giữ được gốc là thắng.|Giữ sức khỏe, giữ người thân, giữ chữ tín|Đầu tư lớn, quyết việc to
Sấm Cuối Đông|2||Đông tàn một tiếng sấm ran|Đường về đã thấy xuân sang trước nhà|Điều đã mất đang quay lại, vận bắt đầu hồi.|Làm lại từ đầu, nối lại tình cũ|Đi vào đúng lỗi cũ
Trời Quang Mây|2||Trời trong chẳng gợn bóng mây|Lòng ngay thì bước chân này cũng ngay|Làm thật thì được thật, không cần tính toán xa xôi.|Sống thẳng, giữ lời|Mưu mẹo, mong của trời cho
Núi Ôm Trời|1||Núi kia ôm cả khoảng trời|Học thêm giữ sức, đợi thời hãy bay|Đang tích lũy rất tốt, tới lúc sẽ bật lên mạnh.|Học hành, tích của, rèn sức|Bung ra khi chưa đủ
Giữ Miệng Giữ Lời|3||Miệng ăn miệng nói giữ gìn|Thân khỏe lòng sạch, niềm tin tự về|Để ý hai việc: ăn gì vào, nói gì ra.|Ăn uống điều độ, nói lời hay|Nói lúc đang giận, ăn uống bừa bãi
Xà Nhà Cong|4||Xà cong vì gánh nặng đầy|Đặt bớt xuống đất, nhờ tay bạn bè|Đang gánh quá sức, đặt bớt xuống không phải là thua.|Nhờ người giúp, bỏ bớt việc|Cố thêm một chút nữa
Sóng Nước Sâu|4||Nước sâu lớp lớp sóng dồn|Giữ lòng cho vững, qua cồn thấy quê|Khó nối khó, nhưng nước nào rồi cũng tìm được lối ra.|Đi chậm, giữ bình tĩnh, có người đi cùng|Liều một phen
Hai Vầng Sáng|2||Hai vầng sáng nối tiếp nhau|Đèn soi cho rõ trước sau hãy làm|Đầu óc sáng, việc cần sự rõ ràng thì rất thuận.|Học thi, ký kết, trình bày ý tưởng|Nóng tính, bùng lên rồi tắt
Hồ Trên Núi|1||Hồ nằm trên đỉnh núi cao|Lòng mở thì gió phương nào cũng vui|Có sự đồng cảm, tình cảm dễ nảy nở.|Lắng nghe, nói lời thương|Ép người khác theo ý mình
Trăng Rằm|1||Trăng kia cứ tháng lại tròn|Bền lòng thì đá cũng mòn thành gương|Giữ đều đặn lâu dài là thắng, không cần đổi mới liên tục.|Giữ thói quen tốt, giữ lời hứa|Đứng núi này trông núi nọ
Lùi Một Bước|3||Lùi chân một bước mà hay|Núi xa vẫn đó, đợi ngày ta lên|Lùi một bước lúc này là khôn, không phải là thua.|Nghỉ ngơi, rời chỗ thị phi|Cố ăn thua
Dê Húc Giậu|2||Dê non húc giậu hăng say|Sừng mắc thì nghỉ, đợi tay gỡ dần|Sức đang mạnh, nhưng mạnh quá dễ mắc kẹt.|Dùng sức đúng chỗ, hỏi ý người khác|Húc bừa về phía trước
Mặt Trời Lên|1||Mặt trời ló rạng nơi nơi|Đi lên từng bước, người người đều trông|Đang tiến lên, được người trên để ý.|Nhận việc mới, thể hiện khả năng|Giành công của người khác
Trăng Nấp Mây|4||Trăng khuya nấp dưới tầng mây|Giữ đèn trong áo, đợi ngày gió yên|Lúc này nên kín đáo, giữ ánh sáng cho mình đã.|Im lặng làm việc, tin vào mình|Khoe tài, cãi lý với người nóng
Bếp Hồng|1||Bếp hồng gió thổi khói thơm|Nhà êm bắt đầu từ cơm mỗi ngày|Chuyện nhà là gốc của mọi chuyện, nhà ấm thì ngoài thuận.|Ăn cơm chung, chia việc nhà|Mang bực ở ngoài về nhà
Lửa Với Nước|3||Lửa lên nước xuống hai đường|Khác nhau vẫn quý, vẫn thương được mà|Ý kiến trái nhau, nhưng việc nhỏ vẫn làm chung được.|Tìm điểm giống nhau trước|Bắt người ta phải giống mình
Đèo Cao|4||Đèo cao nước chặn lối đi|Quay về sửa bước, vội chi hỡi người|Đường trước đang bí, quay lại xem mình rồi chọn lối khác.|Hỏi người có kinh nghiệm, đổi hướng|Đâm đầu đi tiếp
Mưa Rào Tan|1||Mưa rào sấm dậy một cơn|Nút thắt đã gỡ, giận hờn cũng tan|Rắc rối sắp được gỡ, lòng nhẹ hẳn đi.|Tha thứ, trả nợ, dọn việc tồn|Khơi lại chuyện đã qua
Sẻ Cho Nhau|3||Bớt đi một chút cho mình|Thêm ra một chút nghĩa tình cho nhau|Bớt cái không cần thì được cái quý hơn.|Bớt chi tiêu, bớt giận|Tiếc của, tiếc lời
Gió Giục Mầm|1||Gió đưa sấm giục mầm lên|Giúp người một việc, phúc bền về sau|Đang được thêm, càng cho đi càng nhận lại.|Làm việc thiện, mở rộng việc đang làm|Chỉ nghĩ phần mình
Nước Sát Trời|3||Nước dâng tới sát chân trời|Nói ngay cho rõ, một lời là xong|Tới lúc phải dứt khoát, để lâu càng khó.|Quyết một lần cho gọn|Vừa muốn dứt vừa tiếc
Gió Bất Chợt|3||Gió đâu bất chợt ghé qua|Gặp thì vui đấy, kỹ mà hãy thân|Có cuộc gặp bất ngờ, vui nhưng nên tìm hiểu kỹ.|Giữ khoảng cách vừa phải|Tin ngay người mới quen, nhất là chuyện tiền
Hồ Giữa Đồng|1||Đồng xanh nước tụ thành hồ|Người đông thì chớ hồ đồ chuyện chung|Người và của đang tụ về, hợp việc đông vui.|Họp mặt, làm việc chung, cúng lễ gia tiên|Để chuyện tiền chung không rõ ràng
Cây Non Vươn|1||Cây non trong đất vươn lên|Mỗi ngày một tấc, đến bên mây trời|Lên từng chút đều đặn, chắc chắn tới nơi.|Kiên trì, tìm người dìu dắt|Đốt cháy giai đoạn
Hồ Khô Đợi Mưa|4||Hồ khô đáy nứt đợi mưa|Khó này rồi sẽ như xưa, vững lòng|Đang bí, nói ít người hiểu, nhưng ý chí còn là còn đường.|Giữ sức, giữ lòng, nhờ một người tin cậy|Than thở khắp nơi, vay nóng
Giếng Làng|2||Giếng làng nước vẫn trong veo|Thả gầu cho khéo, giàu nghèo đều vui|Tài năng mình có sẵn, chỉ cần dùng cho tới.|Làm tới nơi tới chốn, chia sẻ hiểu biết|Bỏ dở lúc sắp xong
Tằm Nhả Kén|2||Tằm già nhả kén thay thân|Đổi cho đúng lúc, mười phần đều hay|Tới lúc thay đổi, đổi có chuẩn bị thì tốt lên hẳn.|Đổi việc, đổi thói quen khi đã sẵn sàng|Đổi vì giận
Nồi Đồng Cơm Thơm|1||Nồi đồng lửa đượm cơm thơm|Việc vào đúng bếp, sớm hôm đủ đầy|Ổn định, no đủ, có vị trí xứng đáng.|Củng cố việc đang làm, đãi người hiền|Tham việc quá sức
Tiếng Sấm Vang|3||Sấm vang giật nảy cả người|Qua cơn sợ ấy, miệng cười lại tươi|Có chuyện giật mình nhưng không hại, tỉnh ra lại hay.|Kiểm tra lại mọi thứ, bình tĩnh|Hoảng lên rồi quyết vội
Non Cao Đứng Lặng|3||Non cao đứng lặng giữa mây|Biết dừng đúng chỗ là tay biết làm|Dừng lại đúng lúc quý hơn đi thêm.|Nghỉ ngơi, làm xong việc trước mắt|Ôm thêm việc mới
Nhạn Về Ngàn|1||Nhạn bay từng chặng về ngàn|Đường xa chẳng vội, nhẹ nhàng mà lên|Tiến dần từng bước mà vững, hợp chuyện cưới hỏi, lập nghiệp.|Đi đúng thứ tự, đủ thủ tục|Nhảy cóc
Thuyền Hoa|4||Thuyền hoa vội bến chưa quen|Nghĩ xa một chút, đỡ phen lỡ làng|Dễ vội vì cảm xúc, nghĩ xa thêm một bước thì tránh được tiếc.|Hỏi ý người nhà, cho mình thêm thời gian|Quyết chuyện lớn lúc đang say mê
Nắng Giữa Trưa|1||Giữa trưa nắng đổ rỡ ràng|Đầy rồi hãy nhớ dành sang buổi chiều|Đang ở lúc rực rỡ nhất, nhớ để dành cho mai sau.|Thu hoạch, trả ơn, để dành|Nghĩ rằng lúc nào cũng thế
Quán Trọ Khuya|3||Quán khuya khách trọ dừng chân|Xứ người ăn ở ân cần thì yên|Đang ở chỗ lạ, việc lạ, mềm mỏng thì có người giúp.|Đi xa học hỏi, giữ giấy tờ cẩn thận|Lớn tiếng ở nơi lạ
Gió Qua Kẽ Lá|2||Gió len qua kẽ lá dày|Nói mềm mà thấm, việc ngày một thông|Nhẹ nhàng mà kiên trì sẽ thuyết phục được người khó.|Nói nhỏ nhẹ, nhắc lại nhiều lần|Do dự mãi không quyết
Hai Hồ Nối Nước|1||Hai hồ nối nước cười vang|Có người trò chuyện, đường càng thêm vui|Niềm vui tới từ bạn bè, lời nói đem lại may.|Gặp bạn cũ, nói lời hay|Hứa vui rồi quên
Thuyền Lại Trôi|2||Gió xua băng giá trên sông|Giận hờn tan hết, thuyền lòng lại trôi|Điều đông cứng đang tan ra, xa cách sẽ gần lại.|Mở lời làm lành, đi đâu đó một chuyến|Giữ khư khư chuyện cũ
Tre Già Có Đốt|2||Tre già có đốt mới cao|Tiêu chơi có mực, lúc nào cũng dư|Có chừng mực thì bền, biết đủ thì dư.|Lập sổ chi tiêu, ngủ đúng giờ|Khắt khe quá với mình và người
Gió Mặt Hồ|1||Gió lùa mặt nước hồ trong|Thật lòng thì cá dưới sông cũng gần|Lòng thật cảm được người, việc khó cũng qua.|Nói thật, giữ lời|Hứa điều mình không làm được
Chim Tìm Cành|3||Chim bay thấp dễ tìm cành|Việc nhỏ làm kỹ, để dành việc to|Hợp việc nhỏ, làm cẩn thận hơn mức cần một chút.|Làm gọn việc vặt, kiểm tra kỹ|Với quá cao
Cơm Vừa Chín|1||Cơm vừa chín tới nước sôi|Xong rồi vẫn giữ, chớ ngồi ngủ quên|Việc đã thành, giờ là lúc giữ cho bền.|Rà lại lần cuối, cảm ơn người giúp|Chủ quan khi vừa xong
Cáo Qua Sông|2||Cáo con gần tới bờ sông|Đuôi còn chớm ướt, vững lòng bước thêm|Gần xong mà chưa xong, còn một đoạn nữa là tới.|Làm nốt phần cuối cho kỹ|Mừng sớm`.split('\n').map((s,i)=>{const x=s.split('|');return {n:i+1,ten:x[0],bac:+x[1],tho:[x[3],x[4]],y:x[5],nen:x[6],tranh:x[7]}});
const BACQUE=['','Thượng thượng','Thượng','Trung thượng','Trung'];
/* câu thầy đọc khi quẻ rơi */
const docQue=q=>`Quẻ ${q.ten}. ${q.tho[0]}, ${q.tho[1].charAt(0).toLowerCase()+q.tho[1].slice(1)}.`;
/* luận sẵn theo điều hỏi, dùng khi không có mạng */
const LUANQ={
 an:['Quẻ này cười hiền: năm nay bình an gõ cửa, nhớ ra mở kẻo nó sang nhà hàng xóm.','ăn ngủ đúng giờ, cười nhiều hơn hôm qua một cái','ôm việc thiên hạ về lo hộ rồi mất ngủ thay họ'],
 viec:['Quẻ nói đường công danh đang bật đèn xanh, chỉ chờ bạn thôi ngủ gật ở vạch dừng.','chọn một việc quan trọng nhất, làm xong rồi hãy khoe','nhận mười việc một lúc rồi xin lỗi cả mười người'],
 tien:['Quẻ thấy tiền đang trên đường tới, hơi kẹt xe một chút nhưng có tới.','ghi lại tiền vào tiền ra, để biết ví thủng ở chỗ nào','chốt đơn lúc nửa đêm và tin lời hứa lãi cao'],
 tinh:['Quẻ báo duyên đang lấp ló ngoài cửa, tóc tai gọn gàng vào là vừa.','chủ động nhắn trước một câu tử tế, kèm một cái hẹn cụ thể','đoán ý nhau cả tuần rồi giận vì đoán sai'],
 nha:['Quẻ thấy bếp nhà bạn sắp thơm, tiếng cười sắp to hơn tiếng tivi.','rủ cả nhà ăn một bữa không điện thoại','thắng một cuộc cãi nhau mà thua cả bữa cơm'],
 khoe:['Quẻ khen bạn còn khỏe lắm, chỉ có cái ghế với cái điện thoại là đang giữ chân bạn.','đi bộ mỗi ngày, ngủ sớm, thấy khác thường thì đi khám ngay','tự làm bác sĩ bằng ba bài trên mạng'],
 thi:['Quẻ thấy bút của bạn đang có lửa, giám thị nhớ mang quạt.','ôn kỹ phần chắc điểm trước, ngủ đủ trước ngày thi','học tủ một chương rồi thắp hương cho chín chương còn lại'],
 xa:['Quẻ nói đường xa rộng mở, vali thì nên hẹp lại.','chốt lịch sớm, giấy tờ để một túi, báo người nhà','tới sân bay mới nhớ ra hộ chiếu ở nhà'],
 dat:['Quẻ thấy mảnh đất cũng đang ngóng chủ, nhưng nó ưa người đọc kỹ giấy tờ.','xem tận nơi hai lần, một lần nắng, một lần mưa','đặt cọc vì người bán nói còn đúng một căn'],
 khac:['Điều bạn hỏi quẻ nghe rồi, quẻ gật đầu và còn nháy mắt.','bước một bước nhỏ ngay hôm nay, bước sau tự hiện ra','hỏi thêm mười người cho tới khi có người nói đúng ý mình']};
if(typeof module!=='undefined')module.exports={QUE64,cau:()=>QUE64.map(docQue)};
