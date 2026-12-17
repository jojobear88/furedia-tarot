// Dữ liệu 22 lá Major Arcana
window.TAROT_CARDS = [
  {
    id: 0, roman: "0", en: "The Fool", vi: "Chàng Khờ",
    astro: "Nguyên tố Khí · Sao Thiên Vương",
    up: ["Khởi đầu mới", "Tự do", "Hồn nhiên", "Phiêu lưu"],
    rev: ["Liều lĩnh", "Thiếu suy nghĩ", "Do dự", "Ngây thơ quá mức"],
    desc: "Lá bài mở đầu hành trình của bộ Ẩn Chính. Nhân vật bước đi thoải mái bên mép vực, phía trước là cánh cổng xoáy dẫn tới thế giới chưa biết, chú chó nhỏ theo sau như lời nhắc của bản năng. Chàng Khờ tượng trưng cho tâm hồn trong trẻo, sẵn sàng bước vào cuộc phiêu lưu mà không mang theo định kiến.",
    meaningUp: "Một chương mới đang mở ra. Hãy can đảm bước tới, tin vào trực giác và đón nhận điều mới mẻ với tinh thần cởi mở. Đây là thời điểm của niềm tin, sự tự do và những khả năng vô hạn.",
    meaningRev: "Bạn có thể đang hành động bốc đồng, bỏ qua rủi ro rõ ràng, hoặc ngược lại – sợ hãi đến mức không dám bắt đầu. Hãy cân nhắc kỹ hơn trước khi nhảy, nhưng đừng để nỗi sợ giữ chân mãi.",
    love: "Một mối quan hệ mới mẻ, vui tươi và không ràng buộc. Nếu đã có đôi, hãy cùng nhau thử những điều mới.",
    career: "Cơ hội cho dự án mới, công việc mới hoặc chuyển hướng táo bạo. Đừng ngại học lại từ đầu.",
    advice: "Hãy giữ tâm thế của người mới bắt đầu – tò mò, nhẹ nhàng và tin tưởng.",
    yesno: "Có"
  },
  {
    id: 1, roman: "I", en: "The Magician", vi: "Nhà Ảo Thuật",
    astro: "Sao Thủy",
    up: ["Ý chí", "Năng lực", "Hành động", "Sáng tạo"],
    rev: ["Thao túng", "Thiếu kế hoạch", "Tài năng bị lãng phí", "Lừa dối"],
    desc: "Nhà Ảo Thuật đứng trước bàn làm việc với đủ công cụ trong tay, biểu tượng vô cực sáng rực phía trên. Một tay hướng lên trời, một tay chỉ xuống đất – “trên sao dưới vậy”. Lá bài nói về khả năng biến ý tưởng thành hiện thực bằng ý chí và kỹ năng.",
    meaningUp: "Bạn đang có đủ nguồn lực, kỹ năng và sức mạnh để đạt được điều mình muốn. Đây là lúc tập trung ý chí và hành động – mọi thứ cần thiết đã ở trong tay bạn.",
    meaningRev: "Năng lực đang bị phân tán hoặc dùng sai mục đích. Hãy cẩn thận với người nói nhiều làm ít, hoặc chính bạn đang tự lừa mình. Cần lên kế hoạch rõ ràng hơn.",
    love: "Sự chủ động và sức hút cá nhân giúp bạn thu hút người khác. Hãy chân thành, đừng chỉ dùng lời nói khéo léo.",
    career: "Thời điểm tuyệt vời để khởi nghiệp, trình bày ý tưởng hoặc thể hiện kỹ năng. Bạn có thể thuyết phục người khác.",
    advice: "Hãy dùng mọi công cụ mình có và bắt tay vào làm ngay hôm nay.",
    yesno: "Có"
  },
  {
    id: 2, roman: "II", en: "The High Priestess", vi: "Nữ Tư Tế",
    astro: "Mặt Trăng",
    up: ["Trực giác", "Bí ẩn", "Tiềm thức", "Tĩnh lặng"],
    rev: ["Bí mật bị che giấu", "Phớt lờ trực giác", "Mất kết nối nội tâm", "Hời hợt"],
    desc: "Nữ Tư Tế ngồi tĩnh lặng giữa hai cột trụ B và J – ánh sáng và bóng tối – tay cầm cuốn sách tri thức. Bà là người canh giữ những bí ẩn, đại diện cho trực giác, tiềm thức và sự hiểu biết vượt lên trên lý trí.",
    meaningUp: "Câu trả lời nằm trong chính bạn. Hãy lắng nghe trực giác, quan sát nhiều hơn hành động, và để mọi chuyện tự hé lộ. Có những điều chưa đến lúc được biết.",
    meaningRev: "Bạn đang bỏ qua tiếng nói bên trong hoặc quá phụ thuộc vào ý kiến người khác. Có thể có bí mật hoặc thông tin bị che giấu xung quanh vấn đề.",
    love: "Sự hấp dẫn bí ẩn, những cảm xúc chưa nói thành lời. Hãy kiên nhẫn và tin vào cảm nhận của mình.",
    career: "Chưa nên vội vàng quyết định. Thu thập thông tin, giữ kín kế hoạch và tin vào linh cảm chuyên môn.",
    advice: "Hãy dành thời gian tĩnh lặng – thiền, viết nhật ký – để nghe rõ tiếng lòng.",
    yesno: "Chưa rõ"
  },
  {
    id: 3, roman: "III", en: "The Empress", vi: "Hoàng Hậu",
    astro: "Sao Kim",
    up: ["Sung túc", "Nuôi dưỡng", "Sáng tạo", "Nữ tính"],
    rev: ["Phụ thuộc", "Bế tắc sáng tạo", "Bỏ bê bản thân", "Kiểm soát quá mức"],
    desc: "Hoàng Hậu ngồi trên ngai giữa khu vườn hoa trái trĩu cành, phía sau là biểu tượng trái tim và dòng sông. Bà là hiện thân của Mẹ Thiên Nhiên – sự trù phú, sinh sôi, vẻ đẹp và tình yêu thương nuôi dưỡng.",
    meaningUp: "Một giai đoạn sung túc, màu mỡ và đầy sáng tạo. Hãy chăm sóc bản thân và những gì bạn đã gieo trồng – chúng đang đơm hoa kết trái. Tận hưởng cái đẹp và sự đủ đầy.",
    meaningRev: "Bạn có thể đang cho đi quá nhiều mà quên chăm sóc chính mình, hoặc cảm thấy cạn kiệt cảm hứng. Hãy quay lại kết nối với thiên nhiên và cơ thể.",
    love: "Tình yêu ấm áp, chăm sóc lẫn nhau; có thể báo hiệu sự gắn kết sâu sắc hoặc tin vui về gia đình.",
    career: "Dự án phát triển tốt, sáng tạo thăng hoa. Môi trường làm việc hài hòa, có kết quả hữu hình.",
    advice: "Hãy nuôi dưỡng bản thân như cách bạn nuôi dưỡng người khác.",
    yesno: "Có"
  },
  {
    id: 4, roman: "IV", en: "The Emperor", vi: "Hoàng Đế",
    astro: "Cung Bạch Dương",
    up: ["Quyền lực", "Kỷ luật", "Cấu trúc", "Bảo vệ"],
    rev: ["Độc đoán", "Cứng nhắc", "Thiếu kỷ luật", "Lạm quyền"],
    desc: "Hoàng Đế uy nghi trên ngai vàng, khoác áo choàng đỏ, tay cầm quyền trượng và quả cầu. Ông đại diện cho trật tự, luật lệ, sự ổn định và vai trò người lãnh đạo – người dựng nên nền móng vững chắc.",
    meaningUp: "Đây là lúc cần sự rõ ràng, kế hoạch và kỷ luật. Hãy nắm quyền chủ động, đặt ra ranh giới và xây dựng nền tảng vững chắc cho mục tiêu của bạn.",
    meaningRev: "Sự kiểm soát quá mức, cứng nhắc hoặc xung đột với người có quyền lực. Cũng có thể là thiếu kỷ luật khiến mọi thứ rối loạn.",
    love: "Một mối quan hệ ổn định, có cam kết; người kia đáng tin cậy nhưng có thể hơi khô khan. Cân bằng giữa lý trí và cảm xúc.",
    career: "Thăng tiến, vai trò quản lý, làm việc với cấp trên. Tổ chức và kế hoạch là chìa khóa.",
    advice: "Hãy đặt ra trật tự cho cuộc sống – một kế hoạch rõ ràng sẽ giúp bạn vững vàng.",
    yesno: "Có"
  },
  {
    id: 5, roman: "V", en: "The Hierophant", vi: "Giáo Hoàng",
    astro: "Cung Kim Ngưu",
    up: ["Truyền thống", "Niềm tin", "Học hỏi", "Người dẫn dắt"],
    rev: ["Phá vỡ khuôn mẫu", "Nổi loạn", "Giáo điều", "Tự do cá nhân"],
    desc: "Giáo Hoàng ngồi giữa đền thờ, tay giơ dấu ban phước, hai môn đệ quỳ phía dưới cùng những chiếc chìa khóa. Lá bài nói về tri thức được truyền thừa, các giá trị truyền thống, tổ chức và người thầy tinh thần.",
    meaningUp: "Hãy tìm đến lời khuyên của người có kinh nghiệm hoặc đi theo con đường đã được kiểm chứng. Học hỏi, tuân thủ nguyên tắc và giá trị chung sẽ mang lại lợi ích.",
    meaningRev: "Bạn đang muốn thoát khỏi khuôn khổ cũ và tìm con đường riêng. Hãy đặt câu hỏi với những quy tắc không còn phù hợp, nhưng đừng nổi loạn chỉ để nổi loạn.",
    love: "Mối quan hệ nghiêm túc, hướng tới cam kết, hôn nhân; được gia đình ủng hộ.",
    career: "Làm việc trong tổ chức lớn, học thêm, tìm người cố vấn. Tuân thủ quy trình sẽ có lợi.",
    advice: "Hãy khiêm tốn học hỏi từ người đi trước.",
    yesno: "Có"
  },
  {
    id: 6, roman: "VI", en: "The Lovers", vi: "Tình Nhân",
    astro: "Cung Song Tử",
    up: ["Tình yêu", "Hòa hợp", "Lựa chọn", "Giá trị"],
    rev: ["Mất cân bằng", "Bất hòa", "Lựa chọn sai", "Xa cách"],
    desc: "Hai người đứng cạnh nhau dưới sự chứng giám của thiên thần, một bên là cây trái, một bên là cây lửa. Lá bài nói về tình yêu, sự kết nối sâu sắc và đặc biệt là những lựa chọn quan trọng dựa trên giá trị của bản thân.",
    meaningUp: "Một sự kết nối hài hòa – trong tình cảm, hợp tác hoặc với chính mình. Bạn đứng trước một lựa chọn quan trọng: hãy chọn bằng trái tim và theo đúng giá trị của bạn.",
    meaningRev: "Có sự lệch pha, mâu thuẫn hoặc thiếu trung thực trong một mối quan hệ. Bạn có thể đang né tránh một lựa chọn hoặc chọn sai vì sợ hãi.",
    love: "Tình yêu đích thực, sự đồng điệu tâm hồn, quyết định tiến xa hơn trong mối quan hệ.",
    career: "Một quan hệ hợp tác tốt đẹp. Hãy chọn công việc phù hợp với giá trị sống của bạn.",
    advice: "Hãy trung thực với cảm xúc và chọn điều khiến bạn là chính mình.",
    yesno: "Có"
  },
  {
    id: 7, roman: "VII", en: "The Chariot", vi: "Cỗ Xe Chiến",
    astro: "Cung Cự Giải",
    up: ["Quyết tâm", "Chiến thắng", "Kiểm soát", "Tiến lên"],
    rev: ["Mất phương hướng", "Thiếu kiểm soát", "Hung hăng", "Trở ngại"],
    desc: "Người chiến binh đứng trên cỗ xe, điều khiển hai con thú một đen một trắng – hai lực đối lập – bằng ý chí chứ không bằng dây cương. Lá bài tượng trưng cho chiến thắng đạt được nhờ quyết tâm và sự làm chủ bản thân.",
    meaningUp: "Bạn sẽ vượt qua trở ngại bằng ý chí và sự tập trung. Hãy xác định mục tiêu rõ ràng và tiến thẳng tới – chiến thắng nằm trong tầm tay.",
    meaningRev: "Bạn đang bị kéo về nhiều hướng khác nhau, mất kiểm soát hoặc thiếu động lực. Hãy dừng lại để định hướng lại trước khi tiếp tục.",
    love: "Cần nỗ lực và chủ động để mối quan hệ tiến triển; vượt qua khác biệt để cùng tiến lên.",
    career: "Thành công nhờ quyết tâm, có thể có chuyến đi công tác hoặc bước tiến lớn.",
    advice: "Hãy giữ vững tay lái – tập trung vào một mục tiêu duy nhất.",
    yesno: "Có"
  },
  {
    id: 8, roman: "VIII", en: "Strength", vi: "Sức Mạnh",
    astro: "Cung Sư Tử",
    up: ["Can đảm", "Kiên nhẫn", "Dịu dàng", "Nội lực"],
    rev: ["Tự ti", "Mất bình tĩnh", "Yếu đuối", "Nghi ngờ bản thân"],
    desc: "Một người nhẹ nhàng vuốt ve con sư tử lửa, biểu tượng vô cực sáng trên đầu. Sức mạnh thật sự không đến từ bạo lực mà từ lòng trắc ẩn, sự kiên nhẫn và khả năng thuần hóa bản năng của chính mình.",
    meaningUp: "Bạn mạnh mẽ hơn bạn nghĩ. Hãy đối mặt với thử thách bằng sự bình tĩnh, kiên nhẫn và lòng tốt – sự mềm mỏng sẽ chinh phục được cả những điều khó khăn nhất.",
    meaningRev: "Bạn đang nghi ngờ bản thân hoặc để cảm xúc lấn át. Hãy dành thời gian hồi phục và nhắc mình về những gì bạn đã vượt qua.",
    love: "Tình yêu cần sự kiên nhẫn, bao dung. Sự dịu dàng sẽ hóa giải mâu thuẫn.",
    career: "Bạn đủ bản lĩnh để xử lý áp lực. Ứng xử khéo léo sẽ giúp bạn được tôn trọng.",
    advice: "Hãy mạnh mẽ một cách dịu dàng.",
    yesno: "Có"
  },
  {
    id: 9, roman: "IX", en: "The Hermit", vi: "Ẩn Sĩ",
    astro: "Cung Xử Nữ",
    up: ["Nội tâm", "Chiêm nghiệm", "Cô độc", "Tìm kiếm chân lý"],
    rev: ["Cô lập", "Cô đơn", "Trốn tránh", "Lạc lối"],
    desc: "Ẩn Sĩ khoác áo choàng, một mình đứng giữa núi tuyết, tay giơ cao chiếc đèn lồng chứa ngôi sao. Ông rút lui khỏi thế giới ồn ào để tìm ánh sáng bên trong – và trở thành ngọn đèn dẫn đường cho người khác.",
    meaningUp: "Đây là lúc lùi lại một bước, sống chậm và nhìn vào bên trong. Sự tĩnh lặng và cô độc có chủ đích sẽ mang đến cho bạn câu trả lời và sự minh triết.",
    meaningRev: "Bạn có thể đang tự cô lập quá mức hoặc né tránh việc nhìn lại bản thân. Hãy cân bằng giữa thời gian riêng và kết nối với mọi người.",
    love: "Cần khoảng lặng để hiểu mình muốn gì. Người độc thân nên tập trung yêu bản thân trước.",
    career: "Nghiên cứu, học sâu, làm việc độc lập. Tìm lời khuyên từ một người cố vấn giàu kinh nghiệm.",
    advice: "Hãy dành một khoảng thời gian một mình để lắng nghe chính mình.",
    yesno: "Chưa rõ"
  },
  {
    id: 10, roman: "X", en: "Wheel of Fortune", vi: "Bánh Xe Số Phận",
    astro: "Sao Mộc",
    up: ["Vận may", "Chu kỳ", "Bước ngoặt", "Định mệnh"],
    rev: ["Vận rủi", "Kháng cự thay đổi", "Mất kiểm soát", "Lặp lại sai lầm"],
    desc: "Bánh xe vĩ đại quay giữa bầu trời, bao quanh là bốn sinh vật thiêng ở bốn góc. Mọi thứ đều vận động theo chu kỳ – lên rồi xuống, mất rồi được. Lá bài nhắc rằng thay đổi là quy luật duy nhất không đổi.",
    meaningUp: "Bánh xe đang quay theo hướng có lợi cho bạn. Một bước ngoặt, cơ hội bất ngờ hoặc sự may mắn đang đến. Hãy nắm bắt khoảnh khắc này.",
    meaningRev: "Một giai đoạn không thuận lợi hoặc những điều nằm ngoài tầm kiểm soát. Hãy chấp nhận và rút ra bài học – bánh xe rồi sẽ lại quay.",
    love: "Định mệnh sắp đặt một cuộc gặp gỡ hoặc bước ngoặt trong mối quan hệ.",
    career: "Thay đổi tích cực, cơ hội mới xuất hiện đúng lúc. Hãy linh hoạt.",
    advice: "Hãy thuận theo dòng chảy và tận dụng thời cơ khi nó đến.",
    yesno: "Có"
  },
  {
    id: 11, roman: "XI", en: "Justice", vi: "Công Lý",
    astro: "Cung Thiên Bình",
    up: ["Công bằng", "Sự thật", "Nhân quả", "Trách nhiệm"],
    rev: ["Bất công", "Thiếu trung thực", "Né tránh trách nhiệm", "Thiên vị"],
    desc: "Người phán xử ngồi trên ngai, tay phải giơ cao thanh gươm sáng, tay trái cầm cán cân. Công Lý đại diện cho sự thật, luật nhân quả và những quyết định được đưa ra bằng lý trí sáng suốt.",
    meaningUp: "Sự công bằng sẽ được thực thi. Những gì bạn đã gieo sẽ được gặt. Hãy hành động trung thực, cân nhắc khách quan và chịu trách nhiệm với lựa chọn của mình.",
    meaningRev: "Có điều gì đó chưa công bằng hoặc bạn đang né tránh sự thật. Hãy thành thật với bản thân và người khác, đối diện với hậu quả để giải quyết dứt điểm.",
    love: "Mối quan hệ cần sự cân bằng cho – nhận. Sự thật sẽ được làm rõ.",
    career: "Hợp đồng, giấy tờ, vấn đề pháp lý thuận lợi nếu bạn minh bạch. Nỗ lực được ghi nhận xứng đáng.",
    advice: "Hãy công bằng với người khác và với chính mình.",
    yesno: "Chưa rõ"
  },
  {
    id: 12, roman: "XII", en: "The Hanged Man", vi: "Người Treo Ngược",
    astro: "Nguyên tố Nước · Sao Hải Vương",
    up: ["Buông bỏ", "Góc nhìn mới", "Tạm dừng", "Hy sinh"],
    rev: ["Trì hoãn", "Bế tắc", "Kháng cự", "Hy sinh vô ích"],
    desc: "Người đàn ông treo ngược trên cành cây bởi một chân, vầng hào quang tỏa sáng quanh đầu. Ông không đau khổ – ông tự nguyện tạm dừng để nhìn thế giới từ một góc khác và đạt tới sự giác ngộ.",
    meaningUp: "Đôi khi dừng lại là cách tốt nhất để tiến lên. Hãy buông bỏ sự kiểm soát, nhìn vấn đề từ góc độ khác – bạn sẽ thấy điều trước đây chưa từng thấy.",
    meaningRev: "Bạn đang mắc kẹt vì cố chấp hoặc trì hoãn mãi một quyết định. Hãy thôi chờ đợi và hành động, hoặc thôi níu kéo điều không còn phục vụ bạn.",
    love: "Mối quan hệ đang ở trạng thái chờ. Hãy thử đặt mình vào vị trí của người kia.",
    career: "Tạm dừng để đánh giá lại hướng đi. Chưa phải lúc thúc ép kết quả.",
    advice: "Hãy thay đổi góc nhìn – câu trả lời có thể nằm ở nơi bạn không ngờ.",
    yesno: "Chưa rõ"
  },
  {
    id: 13, roman: "XIII", en: "Death", vi: "Cái Chết",
    astro: "Cung Bọ Cạp",
    up: ["Kết thúc", "Chuyển hóa", "Tái sinh", "Thay đổi"],
    rev: ["Sợ thay đổi", "Níu kéo", "Trì trệ", "Kết thúc dang dở"],
    desc: "Kỵ sĩ mặc giáp đen cưỡi ngựa giữa thành phố đổ nát, lá cờ đen in hình bông hồng tung bay. Lá Cái Chết hiếm khi mang nghĩa đen – nó là biểu tượng của sự kết thúc một chu kỳ để điều mới có thể bắt đầu.",
    meaningUp: "Một chương đang khép lại. Hãy để cái cũ ra đi – một mối quan hệ, thói quen hay giai đoạn – để nhường chỗ cho sự tái sinh. Thay đổi này là cần thiết và có ý nghĩa.",
    meaningRev: "Bạn đang chống lại một thay đổi không thể tránh khỏi. Việc níu kéo chỉ kéo dài sự đau khổ. Hãy can đảm buông tay.",
    love: "Một giai đoạn kết thúc để mối quan hệ chuyển sang dạng mới sâu sắc hơn – hoặc để bạn bước tiếp.",
    career: "Thay đổi lớn: chuyển việc, tái cấu trúc, kết thúc dự án cũ. Hãy đón nhận khởi đầu mới.",
    advice: "Hãy để điều cũ ra đi một cách nhẹ nhàng.",
    yesno: "Không"
  },
  {
    id: 14, roman: "XIV", en: "Temperance", vi: "Tiết Chế",
    astro: "Cung Nhân Mã",
    up: ["Cân bằng", "Điều độ", "Kiên nhẫn", "Hòa hợp"],
    rev: ["Mất cân bằng", "Thái quá", "Vội vàng", "Xung đột"],
    desc: "Thiên thần một chân trên đất, một chân dưới nước, kiên nhẫn rót nước qua lại giữa hai chiếc cốc. Tiết Chế là nghệ thuật pha trộn những yếu tố đối lập để tạo nên sự hài hòa và chữa lành.",
    meaningUp: "Hãy tìm điểm cân bằng và đi con đường trung đạo. Sự kiên nhẫn, điều độ và khả năng kết hợp hài hòa các mặt của cuộc sống sẽ dẫn bạn tới bình an.",
    meaningRev: "Một khía cạnh nào đó trong đời sống đang thái quá hoặc thiếu hụt. Hãy chậm lại, tránh cực đoan và tìm lại nhịp điệu của mình.",
    love: "Mối quan hệ hài hòa, biết nhường nhịn; sự chữa lành sau tổn thương.",
    career: "Làm việc nhóm hiệu quả, kết hợp nhiều kỹ năng. Tiến bộ đều đặn, không vội.",
    advice: "Hãy làm mọi thứ ở mức vừa đủ – không quá ít, không quá nhiều.",
    yesno: "Có"
  },
  {
    id: 15, roman: "XV", en: "The Devil", vi: "Ác Quỷ",
    astro: "Cung Ma Kết",
    up: ["Ràng buộc", "Cám dỗ", "Nghiện ngập", "Vật chất"],
    rev: ["Giải thoát", "Phá xiềng", "Tỉnh ngộ", "Lấy lại quyền kiểm soát"],
    desc: "Ác Quỷ với đôi cánh dơi đứng trên bệ, dưới chân là những con người bị xiềng xích – nhưng sợi xích lỏng lẻo, họ có thể tự tháo ra. Lá bài nói về những ràng buộc do chính ta tạo nên: dục vọng, nỗi sợ, thói quen xấu.",
    meaningUp: "Bạn có thể đang bị trói buộc bởi một thói quen, mối quan hệ độc hại hoặc nỗi ám ảnh vật chất. Hãy nhận diện điều đang kiểm soát bạn – nhận ra là bước đầu tiên để thoát ra.",
    meaningRev: "Bạn đang dần thoát khỏi những ràng buộc cũ, tỉnh ngộ và lấy lại tự do. Hãy tiếp tục cắt bỏ những gì kéo bạn đi xuống.",
    love: "Sự hấp dẫn mạnh mẽ nhưng có thể là ghen tuông, chiếm hữu hoặc phụ thuộc. Hãy tỉnh táo.",
    career: "Cảm giác bị mắc kẹt vì tiền bạc hoặc áp lực. Cẩn thận với cám dỗ và thỏa hiệp sai trái.",
    advice: "Hãy nhìn thẳng vào điều đang trói buộc bạn – chìa khóa nằm trong tay bạn.",
    yesno: "Không"
  },
  {
    id: 16, roman: "XVI", en: "The Tower", vi: "Tòa Tháp",
    astro: "Sao Hỏa",
    up: ["Biến cố", "Sụp đổ", "Thức tỉnh", "Giải phóng"],
    rev: ["Tránh được tai họa", "Sợ thay đổi", "Trì hoãn điều tất yếu", "Biến đổi nội tâm"],
    desc: "Tia sét đánh trúng tòa tháp, con rồng lửa cuộn quanh, mọi thứ bốc cháy và sụp đổ. Tòa Tháp tượng trưng cho những cấu trúc dựng trên nền móng sai lầm buộc phải sụp đổ, để sự thật được phơi bày.",
    meaningUp: "Một biến cố bất ngờ có thể làm đảo lộn mọi thứ. Dù đau đớn, sự sụp đổ này giải phóng bạn khỏi ảo tưởng và cho phép xây dựng lại trên nền móng vững chắc hơn.",
    meaningRev: "Bạn có thể đang cố trì hoãn một thay đổi tất yếu, hoặc biến cố diễn ra âm thầm bên trong bạn. Đừng sợ để cái cũ sụp đổ.",
    love: "Sự thật bất ngờ được hé lộ, cú sốc trong mối quan hệ – nhưng giúp mọi thứ trở nên rõ ràng.",
    career: "Thay đổi đột ngột trong công việc. Hãy bình tĩnh và xem đây là cơ hội làm lại.",
    advice: "Khi mọi thứ sụp đổ, hãy giữ vững tâm và nhìn vào sự thật.",
    yesno: "Không"
  },
  {
    id: 17, roman: "XVII", en: "The Star", vi: "Ngôi Sao",
    astro: "Cung Bảo Bình",
    up: ["Hy vọng", "Chữa lành", "Cảm hứng", "Bình yên"],
    rev: ["Mất niềm tin", "Tuyệt vọng", "Mất phương hướng", "Thiếu cảm hứng"],
    desc: "Dưới bầu trời rực sáng một ngôi sao lớn và bảy ngôi sao nhỏ, người con gái quỳ bên dòng nước, rót nước xuống mặt hồ và mặt đất. Sau cơn bão của Tòa Tháp, Ngôi Sao mang đến sự bình yên, hy vọng và chữa lành.",
    meaningUp: "Hy vọng đã trở lại. Đây là giai đoạn chữa lành, đổi mới và đầy cảm hứng. Hãy tin vào tương lai và để ánh sáng dẫn đường – vũ trụ đang ủng hộ bạn.",
    meaningRev: "Bạn có thể đang mất niềm tin hoặc cảm thấy chán nản. Hãy nhớ rằng ngôi sao vẫn ở đó ngay cả khi mây che – hãy tìm lại điều khiến bạn hy vọng.",
    love: "Tình yêu trong trẻo, chữa lành vết thương cũ; một kết nối đầy hy vọng.",
    career: "Cảm hứng sáng tạo dồi dào, mục tiêu dài hạn rõ ràng. Danh tiếng tốt dần lan tỏa.",
    advice: "Hãy giữ niềm tin và ước mơ – mọi điều tốt đẹp đang đến.",
    yesno: "Có"
  },
  {
    id: 18, roman: "XVIII", en: "The Moon", vi: "Mặt Trăng",
    astro: "Cung Song Ngư",
    up: ["Ảo ảnh", "Lo âu", "Tiềm thức", "Mơ hồ"],
    rev: ["Sự thật lộ diện", "Vượt qua sợ hãi", "Giải tỏa", "Rõ ràng dần"],
    desc: "Trăng tròn soi xuống con đường quanh co giữa hai tòa tháp, con sói và con chó tru lên, con tôm bò lên từ mặt nước. Mặt Trăng là thế giới của giấc mơ, ảo giác, nỗi sợ vô hình và những điều chưa rõ ràng.",
    meaningUp: "Mọi thứ không như vẻ bề ngoài. Hãy cẩn trọng với ảo tưởng, thông tin sai lệch và những nỗi sợ không có cơ sở. Tin vào trực giác nhưng đừng vội kết luận.",
    meaningRev: "Màn sương đang tan dần, sự thật bắt đầu lộ diện. Bạn đang vượt qua nỗi sợ và nhìn mọi việc rõ ràng hơn.",
    love: "Có sự mơ hồ, hiểu lầm hoặc điều chưa được nói ra. Hãy trò chuyện thẳng thắn.",
    career: "Thông tin chưa đầy đủ – tránh ký kết vội. Cẩn thận với người thiếu minh bạch.",
    advice: "Hãy đi chậm trong bóng tối và tin vào ánh sáng bên trong.",
    yesno: "Không"
  },
  {
    id: 19, roman: "XIX", en: "The Sun", vi: "Mặt Trời",
    astro: "Mặt Trời",
    up: ["Niềm vui", "Thành công", "Rạng rỡ", "Sức sống"],
    rev: ["Niềm vui tạm thời", "Lạc quan quá mức", "Trì hoãn thành công", "Thiếu sức sống"],
    desc: "Mặt Trời rực rỡ trên cao, hoa hướng dương nở rộ, đứa trẻ vui tươi cưỡi ngựa trắng tung lá cờ đỏ. Đây là một trong những lá bài tích cực nhất – niềm vui thuần khiết, thành công và sự sống tràn đầy.",
    meaningUp: "Niềm vui, thành công và sự rõ ràng đang chiếu rọi cuộc sống của bạn. Mọi việc diễn ra suôn sẻ. Hãy tự tin tỏa sáng và chia sẻ niềm hạnh phúc với mọi người.",
    meaningRev: "Niềm vui vẫn ở đó nhưng bị che khuất tạm thời, hoặc bạn đang kỳ vọng quá cao. Hãy tìm lại đứa trẻ hồn nhiên trong mình.",
    love: "Hạnh phúc, ấm áp, gắn bó. Một giai đoạn rất đẹp trong tình yêu.",
    career: "Thành công, được công nhận, năng lượng dồi dào. Thời điểm tốt để tỏa sáng.",
    advice: "Hãy cho phép mình hạnh phúc trọn vẹn.",
    yesno: "Có"
  },
  {
    id: 20, roman: "XX", en: "Judgement", vi: "Phán Xét",
    astro: "Nguyên tố Lửa · Sao Diêm Vương",
    up: ["Thức tỉnh", "Tái sinh", "Tiếng gọi", "Tha thứ"],
    rev: ["Tự phán xét", "Nghi ngờ", "Bỏ lỡ tiếng gọi", "Hối tiếc"],
    desc: "Thiên thần thổi kèn từ trên mây, ánh sáng giáng xuống, những con người vươn tay đứng dậy. Phán Xét là khoảnh khắc thức tỉnh – nhìn lại quá khứ, tha thứ, và trả lời tiếng gọi để bước vào một phiên bản mới của chính mình.",
    meaningUp: "Một sự thức tỉnh quan trọng đang diễn ra. Hãy nhìn lại hành trình đã qua, rút bài học, tha thứ cho bản thân và đáp lại tiếng gọi sâu thẳm trong tâm hồn.",
    meaningRev: "Bạn có thể đang quá khắt khe với bản thân hoặc phớt lờ một tiếng gọi bên trong. Hãy buông bỏ mặc cảm và tin rằng mình xứng đáng với khởi đầu mới.",
    love: "Cơ hội làm lại, hàn gắn hoặc nhìn nhận rõ một mối quan hệ. Một quyết định quan trọng.",
    career: "Tìm thấy sứ mệnh thật sự, bước ngoặt trong sự nghiệp. Kết quả đánh giá xứng đáng.",
    advice: "Hãy lắng nghe tiếng gọi của tâm hồn và dám thay đổi.",
    yesno: "Có"
  },
  {
    id: 21, roman: "XXI", en: "The World", vi: "Thế Giới",
    astro: "Sao Thổ",
    up: ["Hoàn thành", "Viên mãn", "Thành tựu", "Trọn vẹn"],
    rev: ["Chưa trọn vẹn", "Thiếu kết thúc", "Trì hoãn", "Đường tắt"],
    desc: "Vòng nguyệt quế ôm lấy địa cầu, xung quanh là những sinh vật xoáy chuyển trong sự hòa hợp của các nguyên tố. Thế Giới là lá cuối cùng của Ẩn Chính – sự hoàn tất một chu trình lớn, viên mãn và hòa nhập với vũ trụ.",
    meaningUp: "Bạn đã hoàn thành một chặng đường quan trọng. Hãy ăn mừng thành tựu, cảm nhận sự trọn vẹn – và chuẩn bị cho một chu kỳ mới ở tầm cao hơn.",
    meaningRev: "Còn điều gì đó dang dở cần khép lại trước khi bước tiếp. Đừng đi đường tắt – hãy hoàn thiện nốt phần còn lại.",
    love: "Mối quan hệ viên mãn, trọn vẹn; có thể là cột mốc lớn như kết hôn hoặc về chung nhà.",
    career: "Hoàn thành dự án lớn, đạt mục tiêu, cơ hội vươn ra quốc tế.",
    advice: "Hãy trân trọng hành trình đã qua và tự hào về chính mình.",
    yesno: "Có"
  }
];

// Các kiểu trải bài
window.TAROT_SPREADS = {
  daily3: {
    name: "Trải bài 3 lá trong ngày",
    positions: [
      { title: "Năng lượng hôm nay", hint: "Bầu không khí và chủ đề chính chi phối ngày của bạn." },
      { title: "Thử thách", hint: "Điều bạn cần lưu tâm hoặc vượt qua trong ngày." },
      { title: "Lời khuyên", hint: "Hướng hành động giúp ngày hôm nay trọn vẹn nhất." }
    ]
  },
  question3: {
    name: "Trải bài 3 lá: Quá khứ – Hiện tại – Tương lai",
    positions: [
      { title: "Quá khứ", hint: "Những gì đã dẫn tới tình huống hiện tại." },
      { title: "Hiện tại", hint: "Bản chất của vấn đề ở thời điểm này." },
      { title: "Tương lai", hint: "Xu hướng phát triển nếu mọi việc tiếp tục như hiện nay." }
    ]
  },
  celtic: {
    name: "Trải bài Celtic Cross (10 lá)",
    positions: [
      { title: "Hiện tại", hint: "Trung tâm của vấn đề – tình hình hiện tại của bạn." },
      { title: "Thử thách", hint: "Trở ngại hoặc yếu tố đang cắt ngang, cần vượt qua." },
      { title: "Nền tảng", hint: "Gốc rễ sâu xa, nguyên nhân tiềm ẩn của vấn đề." },
      { title: "Quá khứ gần", hint: "Sự việc vừa qua và đang dần rời đi." },
      { title: "Mục tiêu", hint: "Điều bạn hướng tới, kết quả tốt nhất có thể đạt được." },
      { title: "Tương lai gần", hint: "Điều sắp xảy ra trong thời gian tới." },
      { title: "Bản thân", hint: "Thái độ, cách bạn nhìn nhận và ứng xử với vấn đề." },
      { title: "Môi trường", hint: "Ảnh hưởng của người xung quanh và hoàn cảnh bên ngoài." },
      { title: "Hy vọng & Lo sợ", hint: "Những mong đợi và nỗi sợ thầm kín trong bạn." },
      { title: "Kết quả", hint: "Kết cục có khả năng xảy ra nhất." }
    ]
  }
};
