/**
 * Dữ liệu bài học của khóa học Vibecode Thực Dụng.
 * Tách riêng file này để dễ dàng thêm bài mới hoặc sửa đổi nội dung sau này.
 */
const COURSE_DATA = {
  courseTitle: "Khóa học Vibecode Thực Dụng",
  courseSubtitle: "Học lập trình thực tế bằng cách làm — Dành cho người chưa biết gì về code",
  chapter: {
    number: 1,
    title: "Chương 1: Khởi động cùng Vibecode",
    description: "Nắm vững các khái niệm nền tảng trước khi bước vào thực hành",
    items: [
      {
        id: "bai-1",
        number: 1,
        title: "Frontend và Backend",
        type: "lesson",
        description: "Giao diện người dùng nhìn thấy và hệ thống xử lý phía sau.",
        // Bài tập: [tình huống, đáp án đúng, giải thích]
        quizTitle: "Bài tập nhỏ: việc này thuộc phần nào?",
        quiz: [
          ["Nút “Mua” quá nhỏ, cần làm to hơn","Frontend","Kích thước nút là thứ bạn nhìn thấy."],
          ["Nhập sai mật khẩu thì không cho vào","Backend","Máy chủ kiểm tra mật khẩu."],
          ["Đổi màu nền trang web","Frontend","Màu sắc thuộc phần hiển thị."],
          ["Đưa đơn hàng từ điện thoại của khách đến quán","API","API là đường chuyển yêu cầu giữa hai bên."],
          ["Lưu đơn hàng để ngày mai xem lại","Backend","Lưu dữ liệu là việc phía sau."]
        ],
        content: `
<h2>Frontend, Backend và API là gì?</h2>
<ul><li><b>Frontend</b>: phần giao diện của trang web mà người dùng nhìn thấy và bấm vào (chữ, nút, ô nhập).</li>
<li><b>Backend</b>: phần chạy phía sau trên máy chủ, nhận yêu cầu, kiểm tra và xử lý dữ liệu.</li>
<li><b>API</b>: cầu nối để Frontend gửi yêu cầu sang Backend và nhận kết quả trả về.</li></ul>
<h3>Hình dung trong nhà hàng</h3>
<p><b>Frontend</b> là sảnh khách ngồi xem thực đơn và gọi món. <b>Backend</b> là căn bếp nấu món phía sau. <b>API</b> là cửa đưa phiếu gọi món từ sảnh vào bếp và mang đĩa ăn ra.</p>
<h2>Xem một lần gọi món</h2><p>Bấm “Bước tiếp” và để ý khu nào sáng lên. Bạn cũng có thể bấm vào bàn, phiếu và quầy bếp.</p>
<div id="scene"></div>
<h2>Ví dụ: đăng nhập</h2>
<p>Ô mật khẩu và nút “Đăng nhập” là Frontend. Kiểm tra mật khẩu đúng hay sai là Backend. Mật khẩu đi và câu trả lời về qua API.</p>
<h2>Dùng khi giao việc cho AI</h2>
<p>Nói rõ lỗi nằm ở đâu: “nút bị lệch trên điện thoại” là việc của Frontend. “Đúng mật khẩu mà vẫn bị từ chối” thì nhờ AI kiểm tra Backend.</p>
`
      },
      {
        id: "bai-2",
        number: 2,
        title: "Terminal và Localhost",
        type: "lesson",
        description: "Cửa sổ dòng lệnh và cách chạy thử trang web ngay trên máy tính của bạn.",
        quizTitle: "Bài tập nhỏ",
        // Bài tập: [câu hỏi, đáp án đúng, giải thích, các lựa chọn]
        quiz: [
          ["Trên Windows, bạn gõ lệnh ở đâu?","PowerShell","",["PowerShell","Trình duyệt","Word"]],
          ["Ai xem được trang localhost của bạn?","Chỉ máy của bạn","",["Mọi người trên mạng","Chỉ máy của bạn"]],
          ["Lệnh nào để đi vào một thư mục?","cd","",["serve","cd","Ctrl+C"]],
          ["Muốn tắt máy chủ thì bấm gì?","Ctrl+C","",["Ctrl+V","Ctrl+C","Phím Enter"]],
          ["Đang chạy thử mà đóng PowerShell thì sao?","Trang không vào được nữa","",["Trang vẫn chạy","Trang không vào được nữa"]]
        ],
        content: `
<h2>Terminal và Localhost là gì?</h2>
<ul><li><b>Terminal</b>: cửa sổ gõ lệnh bằng chữ để ra lệnh trực tiếp cho máy tính (trên Windows dùng PowerShell).</li>
<li><b>Localhost</b>: địa chỉ chạy thử trang web ngay trên máy của bạn; chỉ máy bạn xem được, người ngoài chưa vào được.</li></ul>
<h3>Hình dung trong nhà hàng</h3>
<p><b>Terminal</b> là chiếc loa gọi thẳng vào bếp để ra lệnh. <b>Localhost</b> giống như nấu thử món mới trong bếp nhà mình trước khi mở cửa bán cho khách ngoài phố.</p>
<h2>Chạy thử một trang web</h2><p>Bấm lần lượt từng lệnh, không cần gõ.</p>
<div id="scene"></div>
<h2>Lỗi hay gặp</h2><ul><li>Đứng sai thư mục thì trang báo 404 hoặc hiện không đúng dự án.</li><li>Đóng cửa sổ PowerShell thì máy chủ tắt theo, trang không vào được nữa.</li></ul>
`
      },
      {
        id: "bai-3",
        number: 3,
        title: "Repo và GitHub",
        type: "lesson",
        game: "c1repo",
        cmd: "git",
        description: "Nơi lưu trữ mã nguồn và quản lý lịch sử các lần chỉnh sửa.",
        quizTitle: "Bài tập nhỏ",
        quiz: [
          ["Lệnh nào để xem file nào vừa thay đổi?","git status","",["git push","git status","git commit"]],
          ["Commit xong thì GitHub đã có bản mới chưa?","Chưa, còn phải push","",["Có rồi","Chưa, còn phải push"]],
          ["Repo là gì?","Thư mục dự án có lịch sử","",["Một trang web","Thư mục dự án có lịch sử","Một lỗi"]],
          ["Thứ gì không nên đưa lên GitHub?","Mật khẩu","",["File index.html","Mật khẩu","File README"]]
        ],
        content: "<h2>Repo, Git và GitHub là gì?</h2><ul><li><b>Repo</b>: thư mục dự án có ghi lại lịch sử mọi lần chỉnh sửa.</li><li><b>Git</b>: công cụ lưu và quản lý lịch sử đó trên máy của bạn.</li><li><b>GitHub</b>: dịch vụ giữ một bản sao repo trên mạng để cất giữ hoặc chia sẻ.</li></ul><h3>Hình dung trong nhà hàng</h3><p><b>Repo</b> là cuốn sổ công thức chính của quán ghi lại từng lần sửa món. <b>Commit</b> là đóng dấu lưu lại một phiên bản an toàn, còn <b>GitHub</b> là bản sao lưu cất ở kho chung trên phố.</p>\n<h2>Bốn lệnh hay dùng</h2><ul><li><code>git status</code>: xem file nào vừa thay đổi.</li><li><code>git add ten-file</code>: chọn file muốn lưu.</li><li><code>git commit -m \"ghi chú\"</code>: lưu một mốc trên máy.</li><li><code>git push</code>: đẩy các mốc đã lưu lên GitHub.</li></ul>\n<h2>Lưu ý</h2><p>Không đưa mật khẩu hay mã bí mật (API key) lên GitHub.</p><h2>Bài tập PowerShell</h2><p>Bấm một dòng lệnh để trả lời. Đây là lệnh giả của trò chơi.</p><div id=\"scene\" class=\"c2\"></div>"
      },
      {
        id: "bai-4",
        number: 4,
        title: "Bug",
        type: "lesson",
        game: "c1bug",
        cmd: "debug",
        description: "Lỗi phần mềm là gì và cách tư duy đúng khi gặp lỗi.",
        quizTitle: "Bài tập nhỏ",
        quiz: [
          ["Gặp lỗi, việc đầu tiên nên làm là gì?","Làm lại để thấy lỗi","",["Xoá hết làm lại","Làm lại để thấy lỗi","Bỏ qua"]],
          ["Câu báo lỗi nào tốt hơn?","Bấm Lưu thì chữ biến mất","",["Web hỏng rồi","Bấm Lưu thì chữ biến mất"]],
          ["Sửa xong thì làm gì?","Thử lại đúng thao tác cũ","",["Báo xong luôn","Thử lại đúng thao tác cũ"]],
          ["Dòng báo lỗi màu đỏ thì nên làm gì?","Chép lại gửi cho người giúp","",["Đóng cửa sổ","Chép lại gửi cho người giúp"]]
        ],
        content: "<h2>Bug là gì?</h2><p><b>Bug</b> là lỗi phần mềm: chương trình chạy sai hoặc làm khác với điều bạn muốn. Ai làm phần mềm cũng gặp.</p><h3>Hình dung trong nhà hàng</h3><p><b>Bug</b> giống như khách gọi bát phở nhưng bếp lại bưng ra đĩa bún chả — có trục trặc ở khâu tiếp nhận hoặc chế biến.</p>\n<h2>Gặp lỗi thì làm gì?</h2><ul><li>Làm lại để thấy lỗi xảy ra lần nữa.</li><li>Đọc dòng báo lỗi và chụp màn hình.</li><li>Tìm nguyên nhân rồi mới sửa.</li><li>Sửa xong, thử lại đúng thao tác cũ.</li></ul>\n<h2>Cách báo lỗi cho AI</h2><p>Nói đủ 3 ý: <b>bạn đã làm gì</b>, <b>bạn mong thấy gì</b>, <b>thực tế thấy gì</b>.</p><p>Ví dụ: “Tôi bấm Bài 1. Tôi mong thấy bài học. Trang lại báo 404.”</p><h2>Bài tập PowerShell</h2><p>Bấm một dòng lệnh để trả lời. Đây là lệnh giả của trò chơi.</p><div id=\"scene\" class=\"c2\"></div>"
      },
      {
        id: "bai-database",
        number: 5,
        title: "Database (Kho dữ liệu)",
        type: "lesson",
        description: "Nơi cất giữ thông tin lâu dài để tắt máy mở lại vẫn còn.",
        quizTitle: "Bài tập nhỏ",
        quiz: [
          ["Trong quán ăn, Database giống với khu vực nào?","Kho nguyên liệu và sổ ghi chép","",["Bảng hiệu ngoài cửa","Kho nguyên liệu và sổ ghi chép","Cửa gọi món"]],
          ["Dữ liệu lưu trong Database có mất khi tắt máy chủ không?","Không, vẫn được giữ lại","",["Có, mất hết ngay","Không, vẫn được giữ lại"]],
          ["Thứ nào sau đây nên lưu vào Database?","Danh sách đơn hàng của khách","",["Màu nền của nút bấm","Danh sách đơn hàng của khách"]],
          ["Khi giao việc cần lưu bài viết của người dùng, bạn nhắc AI chú ý phần nào?","Database (và Backend)","",["Chỉ cần sửa Frontend","Database (và Backend)"]]
        ],
        content: `<h2>Database là gì?</h2>
<p><b>Database</b> (cơ sở dữ liệu) là nơi lưu trữ dữ liệu lâu dài của phần mềm (tài khoản, đơn hàng, bài viết) để tắt máy mở lại vẫn còn, không bị mất như bộ nhớ tạm (RAM).</p>
<h3>Hình dung trong nhà hàng</h3>
<p><b>Database</b> là phòng kho nguyên liệu và cuốn sổ ghi chép của quán: nơi cất giữ mọi thứ lâu dài, khác với tờ giấy nháp dùng xong là bỏ.</p>
<h2>Dùng khi giao việc cho AI</h2>
<p>Nếu trang web chỉ xem tĩnh thì chưa cần Database. Nhưng khi muốn <b>“lưu lại để lần sau mở ra vẫn thấy”</b> (như danh sách việc cần làm, điểm số, đơn hàng), hãy nói rõ với AI để thiết kế chỗ lưu dữ liệu phù hợp.</p>`
      },
      {
        id: "bai-5",
        number: 6,
        title: "Thực hành tổng hợp",
        type: "lesson",
        game: "c1review",
        cmd: "vibecode",
        description: "Ôn tập và kết nối các khái niệm đã học để sẵn sàng chiến boss.",
        quizTitle: "Bài tập nhỏ",
        quiz: [
          ["Chữ trên nút bị sai chính tả thuộc phần nào?","Frontend","",["Frontend","API","Backend"]],
          ["Lệnh nào bật máy chủ chạy thử?","npx serve . -l 3000","",["git push","npx serve . -l 3000","cd"]],
          ["Muốn đẩy mốc đã lưu lên GitHub?","git push","",["git push","git status"]],
          ["Trang báo 404 khi chạy thử, nên kiểm tra gì trước?","Địa chỉ và thư mục đang đứng","",["Màu nền","Địa chỉ và thư mục đang đứng"]],
          ["Muốn dữ liệu khách đặt hàng không bị mất khi tắt web, cần lưu ở đâu?","Database","",["Frontend","Database","Terminal"]]
        ],
        content: "<p>Ôn nhanh trước khi đấu boss.</p><ul><li><b>Frontend</b> là phần nhìn thấy, <b>Backend</b> xử lý phía sau, <b>API</b> nối hai bên, <b>Database</b> cất dữ liệu lâu dài.</li><li><b>Terminal</b> để gõ lệnh, <b>localhost</b> để chạy thử trên máy.</li><li><b>Repo</b> giữ dự án và lịch sử, <b>GitHub</b> giữ bản trên mạng.</li><li><b>Bug</b>: làm lại, tìm nguyên nhân, sửa, thử lại.</li></ul><h2>Bài tập PowerShell</h2><p>Bấm một dòng lệnh để trả lời. Đây là lệnh giả của trò chơi.</p><div id=\"scene\" class=\"c2\"></div>"
      },
      {
        id: "boss-1",
        number: 7,
        title: "Boss cuối chương 1",
        type: "boss",
        description: "Thử thách lớn: Tạo trang web hoàn chỉnh đầu tiên và chạy trên localhost.",
        content: "<p>Con Bug chặn cửa chương 1. Làm xong 5 nhiệm vụ để hạ nó.</p>"
      }
    ]
  }
};

// Chương 2: lời thoại trò chơi và phần giải thích
// Mỗi lượt: [lời nhắn, các lựa chọn, vị trí đúng, lời khi sai]
const C2_CHAT={
c1repo:['Bạn vừa sửa xong trang web, giờ cần lưu mốc và đưa lên GitHub.',[
['Xem file nào vừa thay đổi?',['git push','git status'],1,'git push là đẩy lên mạng rồi, phải xem trước chứ.'],
['Chọn tất cả file để chuẩn bị lưu?',['git add .','git delete'],0,'git delete không dùng để lưu file.'],
['Lưu một mốc trên máy kèm ghi chú?',['git commit -m "sua trang chu"','git status'],0,'git status chỉ để xem thôi.'],
['Đẩy mốc đã lưu lên GitHub?',['git add .','git push'],1,'Cần git push để gửi bản mới lên GitHub.']],'Tuyệt! Đủ 4 bước: status → add → commit → push.'],
c1bug:['Trang web vừa gặp bug: bấm nút Lưu nhưng không thấy thay đổi.',[
['Việc đầu tiên cần làm?',['Xoá toàn bộ code','Làm lại thao tác để thấy lỗi'],1,'Đừng xoá hết! Hãy tái hiện lỗi trước đã.'],
['Báo lỗi thế nào cho AI dễ hiểu?',['App hỏng rồi','Bấm Lưu, mong thấy Đã lưu, nhưng trang đứng im'],1,'Nói đủ 3 ý: làm gì, mong gì, thực tế thấy gì.'],
['AI sửa xong rồi, bạn làm gì tiếp?',['Thử lại đúng thao tác cũ','Đóng máy đi ngủ'],0,'Phải kiểm tra lại đúng chỗ vừa lỗi mới chắc chắn.']],'Chuẩn quy trình xử lý Bug!'],
c1review:['Kiểm tra nhanh toàn bộ kiến thức Chương 1 trước khi gặp Boss.',[
['Nút bấm bị lệch màu, sửa ở đâu?',['Frontend','Database'],0,'Màu sắc và giao diện thuộc Frontend.'],
['Muốn lưu đơn hàng để hôm sau mở lại vẫn còn?',['Localhost','Database'],1,'Database giúp lưu dữ liệu lâu dài.'],
['Muốn chạy thử trang web ngay trên máy?',['npx serve . -l 3000','git commit'],0,'npx serve mở máy chủ localhost để chạy thử.'],
['Làm xong một tính năng, muốn lưu mốc an toàn?',['git commit','Ctrl+C'],0,'Ctrl+C chỉ để tắt máy chủ đang chạy.']],'Sẵn sàng! Bạn đã nắm chắc nền tảng Chương 1.'],
order:['Anh muốn ăn gì? Em là bếp AI, anh ghi phiếu giúp em.',[
['Làm món gì?',['Cho món gì ngon','1 tô phở bò'],1,'Em đoán là lẩu ốc nhé? Anh nói rõ món đi.'],
['Chi tiết thế nào?',['Chín, không hành','Sao cũng được'],0,'Sao cũng được thì em bỏ nhiều hành đấy.'],
['Xong là thế nào?',['Nhanh nhanh nhé','Bưng ra trong 10 phút'],1,'“Nhanh” là mấy phút ạ?']],'Đúng ý! Phiếu có đủ: làm gì, chi tiết, xong là thế nào.'],
party:['Anh đặt tiệc à? Em hỏi vài câu trước khi nấu (/grill-me).',[
['Mấy người ăn?',['Đông đông','8 người'],1,'Đông là bao nhiêu ạ?'],
['Có kiêng gì không?',['1 người dị ứng tôm','Chắc không sao'],0,'“Chắc” thì nguy hiểm lắm ạ.'],
['Mấy giờ ăn?',['Tối tối','19:00 thứ Bảy'],1,'Em cần giờ cụ thể ạ.'],
['Ngân sách bao nhiêu?',['Tối đa 2 triệu','Vừa phải thôi'],0,'Vừa phải của mỗi người một khác ạ.']],'PRD xong: 8 người, dị ứng tôm, 19:00 thứ Bảy, tối đa 2 triệu.'],
todo:['Mở quán phở thôi. Mình chia việc nhỏ, làm xong việc này mới sang việc sau.',[
['Làm gì đầu tiên?',['Ninh nước dùng','Đi chợ mua nguyên liệu'],1,'Chưa có xương thì ninh gì ạ?'],
['Tiếp theo?',['Ninh nước dùng','Bưng cho khách'],0,'Chưa nấu mà bưng gì ạ?'],
['Tiếp theo?',['Múc ra tô','Trụng bánh, thái thịt'],1,'Tô chưa có bánh và thịt ạ.'],
['Tiếp theo?',['Múc ra tô','Bưng cho khách'],0,'Chưa múc ra tô ạ.'],
['Còn lại?',['Bưng cho khách','Đi chợ lại'],0,'Đi chợ rồi mà anh.']],'Xong cả 5 việc, mỗi bước đều nếm thử.'],
plan:['Khách gọi phở bò. Đây là kế hoạch của em, anh duyệt từng bước nhé. Nội quy: không đổi món, hỏi trước khi vứt đồ.',[
['Bước 1: trụng bánh phở.',['Duyệt','Gạch bỏ'],0,'Bước này cần mà anh.'],
['Bước 2: thêm hải sản cho sang.',['Duyệt','Gạch bỏ'],1,'Khách đâu gọi hải sản!'],
['Bước 3: thái thịt bò.',['Duyệt','Gạch bỏ'],0,'Phở bò thì phải có bò ạ.'],
['Bước 4: đổ nồi nước dùng cũ, không hỏi.',['Duyệt','Gạch bỏ'],1,'Nội quy bảo phải hỏi trước khi vứt!']],'Đọc kế hoạch trước thì chặn được lỗi trước khi nấu.']};

const C2_INFO=[
['Prompt (yêu cầu)','Là lời bạn giao việc cho AI. Giống gọi món: làm gì, chi tiết ra sao, thế nào là xong.','AI không đọc được ý bạn. Nói mơ hồ thì nó tự đoán, đoán sai bạn phải làm lại.'],
['PRD và /grill-me','PRD là tờ giấy ngắn ghi app làm gì, cho ai, cần có gì. /grill-me là cách nhờ AI hỏi ngược lại bạn cho đến khi rõ.','Sửa một dòng trên giấy dễ hơn sửa cả app đã làm sai.'],
['TODO và task','TODO là danh sách việc. Mỗi task là một việc nhỏ, làm xong kiểm tra được ngay.','Giao cả cục lớn thì AI dễ rối và lỗi khó tìm. Chia nhỏ thì sai đâu sửa đó.'],
['Plan mode và AGENTS.md','Plan mode là AI nói kế hoạch trước, chưa đụng vào code. AGENTS.md là tờ nội quy để AI đọc và làm theo.','Bạn chặn được việc làm thừa hoặc xoá nhầm trước khi nó xảy ra.']];
const C2_MORE=[
['Bạn là khách, AI là đầu bếp. Đầu bếp giỏi mấy cũng không biết bạn ghét hành nếu bạn không nói.','Làm app chi tiêu cho đẹp.','Làm trang ghi chi tiêu. Có ô số tiền và nút Thêm. Bấm Thêm thì tổng tiền tăng. Chữ to để dễ bấm trên điện thoại.','Trước khi gửi, soát đủ 3 phần: làm gì, chi tiết, xong là thế nào.'],
['Khách đặt tiệc, quán hỏi số người, món kiêng, giờ ăn rồi ghi vào phiếu. Phiếu đó là PRD, còn lúc bị hỏi dồn là /grill-me.','Làm app quản lý quán. (Rồi để AI làm luôn.)','/grill-me Tôi muốn làm app ghi chi tiêu cho riêng mình. Hỏi tôi từng câu, xong thì ghi vào docs/PRD.md.','Lệnh /grill-me chỉ có ở công cụ đã cài nó. Nơi khác, bạn viết: “Hãy hỏi tôi từng câu cho đến khi rõ.”'],
['Bếp không nấu cả bàn tiệc cùng lúc. Nấu từng món, nếm ổn rồi mới sang món sau.','Làm hết app: thêm, xoá, biểu đồ, đăng nhập.','Task 1: thêm được một khoản chi và thấy nó trong danh sách. Chỉ làm việc này.','Một task đủ nhỏ khi bạn tự bấm thử được trong vài phút. Ổn thì commit (lưu một mốc).'],
['Đầu bếp đọc kế hoạch cho bạn nghe trước khi bật bếp. Nội quy dán trên tường để ai vào bếp cũng theo.','Sửa lỗi đi. (AI sửa luôn nhiều chỗ, bạn không biết nó đụng gì.)','Lập kế hoạch sửa nút Thêm, chưa sửa code. Chờ tôi duyệt.','Đọc kế hoạch, hỏi: có việc nào mình không yêu cầu không? Có xoá hay cài gì không? Ví dụ một dòng nội quy: “Hỏi trước khi xoá file.”']];

// Danh sách chương. Thêm chương mới vào đây.
COURSE_DATA.chapters = [COURSE_DATA.chapter, {
  "number": 2,
  "title": "Chương 2: Giao việc cho AI",
  "description": "Nói sao cho AI làm đúng ý",
  "items": [
    {
      "id": "c2-bai-1",
      "number": 1,
      "type": "lesson",
      "title": "Yêu cầu rõ ràng",
      "description": "Nói rõ để AI làm đúng ý.",
      "game": "order",
      "cmd": "goi-mon",
      "quizTitle": "Câu hỏi ôn",
      "quiz": [
        [
          "Yêu cầu nào rõ hơn?",
          "Thêm nút Xoá cạnh mỗi khoản chi",
          "",
          [
            "Làm cho app xịn hơn",
            "Thêm nút Xoá cạnh mỗi khoản chi"
          ]
        ],
        [
          "“Bấm Thêm thì tổng tiền tăng” là phần nào?",
          "Xong là thế nào",
          "",
          [
            "Làm gì",
            "Chi tiết",
            "Xong là thế nào"
          ]
        ],
        [
          "“Chữ to trên điện thoại” là phần nào?",
          "Chi tiết",
          "",
          [
            "Làm gì",
            "Chi tiết",
            "Xong là thế nào"
          ]
        ],
        [
          "Yêu cầu mơ hồ thì AI thường làm gì?",
          "Tự đoán",
          "",
          [
            "Tự đoán",
            "Đọc được ý bạn"
          ]
        ],
        [
          "Trang lỗi, nên nói gì?",
          "Bấm Thêm mà tổng không đổi",
          "",
          [
            "Nó hỏng rồi",
            "Bấm Thêm mà tổng không đổi"
          ]
        ]
      ]
    },
    {
      "id": "c2-bai-2",
      "number": 2,
      "type": "lesson",
      "title": "PRD và /grill-me",
      "description": "Hỏi cho rõ trước khi làm.",
      "game": "party",
      "cmd": "ghi-prd",
      "quizTitle": "Câu hỏi ôn",
      "quiz": [
        [
          "PRD là gì?",
          "Tờ giấy ngắn mô tả app",
          "",
          [
            "Một đoạn code",
            "Tờ giấy ngắn mô tả app"
          ]
        ],
        [
          "/grill-me làm gì?",
          "AI hỏi ngược lại bạn",
          "",
          [
            "AI viết code ngay",
            "AI hỏi ngược lại bạn"
          ]
        ],
        [
          "Viết PRD lúc nào?",
          "Trước khi làm",
          "",
          [
            "Trước khi làm",
            "Sau khi làm xong"
          ]
        ],
        [
          "Dòng nào đủ rõ?",
          "Tối đa 2 triệu",
          "",
          [
            "Vừa phải",
            "Tối đa 2 triệu"
          ]
        ],
        [
          "Dự án này để PRD ở đâu?",
          "docs/PRD.md",
          "",
          [
            "docs/PRD.md",
            "Trong đầu"
          ]
        ]
      ]
    },
    {
      "id": "c2-bai-3",
      "number": 3,
      "type": "lesson",
      "title": "Chia việc (TODO)",
      "description": "Làm từng việc nhỏ.",
      "game": "todo",
      "cmd": "lam-viec",
      "quizTitle": "Câu hỏi ôn",
      "quiz": [
        [
          "Task tốt là task thế nào?",
          "Nhỏ, kiểm tra được",
          "",
          [
            "Thật lớn",
            "Nhỏ, kiểm tra được"
          ]
        ],
        [
          "Làm xong một task thì làm gì?",
          "Chạy thử rồi commit",
          "",
          [
            "Chạy thử rồi commit",
            "Làm luôn 5 task nữa"
          ]
        ],
        [
          "Việc nào đủ nhỏ?",
          "Thêm một khoản chi",
          "",
          [
            "Làm cả app",
            "Thêm một khoản chi"
          ]
        ],
        [
          "TODO là gì?",
          "Danh sách việc",
          "",
          [
            "Danh sách việc",
            "Tên một lỗi"
          ]
        ],
        [
          "Chia nhỏ giúp gì?",
          "Lỗi dễ tìm",
          "",
          [
            "Lỗi dễ tìm",
            "Không cần kiểm tra"
          ]
        ]
      ]
    },
    {
      "id": "c2-bai-4",
      "number": 4,
      "type": "lesson",
      "title": "Plan mode và AGENTS.md",
      "description": "Duyệt kế hoạch trước khi AI làm.",
      "game": "plan",
      "cmd": "xet-buoc",
      "quizTitle": "Câu hỏi ôn",
      "quiz": [
        [
          "Ở plan mode, AI làm gì?",
          "Nói kế hoạch, chưa sửa code",
          "",
          [
            "Sửa code ngay",
            "Nói kế hoạch, chưa sửa code"
          ]
        ],
        [
          "AGENTS.md là gì?",
          "Nội quy cho AI",
          "",
          [
            "Nội quy cho AI",
            "Mật khẩu"
          ]
        ],
        [
          "Kế hoạch có việc bạn không yêu cầu?",
          "Gạch bỏ",
          "",
          [
            "Duyệt luôn",
            "Gạch bỏ"
          ]
        ],
        [
          "Ai duyệt kế hoạch?",
          "Bạn",
          "",
          [
            "Bạn",
            "AI tự duyệt"
          ]
        ],
        [
          "Dòng nào hợp làm nội quy?",
          "Hỏi trước khi xoá file",
          "",
          [
            "Hỏi trước khi xoá file",
            "Làm sao cũng được"
          ]
        ]
      ]
    },
    {
      "id": "c2-boss",
      "number": 5,
      "type": "boss",
      "title": "Boss cuối chương 2",
      "description": "Hạ Boss Mơ Hồ bằng cách giao việc rõ ràng."
    }
  ]
}];
COURSE_DATA.chapters[1].items.slice(0, 4).forEach((item, i) => {
  const [term, what, why] = C2_INFO[i];
  const [like, bad, good, tip] = C2_MORE[i];
  item.content = `<h2>${term}</h2><p>${what}</p><h3>Hình dung trong quán</h3><p>${like}</p>
<h3>Vì sao quan trọng?</h3><p>${why}</p><h3>Ví dụ</h3><p>❌ Chưa tốt: ${bad}</p><p>✅ Tốt hơn: ${good}</p>
<h3>Mẹo nhớ</h3><p>${tip}</p><h2>Bài tập</h2><p>Bấm một dòng lệnh để trả lời. Đây là lệnh giả của trò chơi, không chạy trong PowerShell thật.</p><div id="scene" class="c2"></div>`;
});
COURSE_DATA.chapters[1].items[4].content = `<p>Trả lời đúng 4 lượt để hạ boss.</p><div id="scene" class="c2"></div>`;

// Lời giải thích hiện sau khi trả lời
const C2_WHY = [
  ["Nói rõ thêm gì, ở đâu.","Đó là cách bạn kiểm tra.","Nó nói thêm về cách làm.","Đoán sai thì bạn phải làm lại.","Nói rõ bạn làm gì và thấy gì."],
  ["PRD ghi app làm gì, cho ai.","Hỏi cho rõ trước khi làm.","Sửa trên giấy dễ hơn sửa code.","Con số cụ thể thì không phải đoán.","Để trong file thì AI đọc được."],
  ["Nhỏ thì lỗi dễ tìm.","Commit là lưu một mốc để quay lại.","Bấm thử được ngay.","TODO là việc cần làm.","Biết lỗi nằm ở việc nào."],
  ["Bạn xem trước rồi mới cho làm.","AI đọc file này và làm theo.","Không yêu cầu thì không làm.","Bạn là người quyết định.","Nó chặn việc xoá nhầm."]];
COURSE_DATA.chapters[1].items.slice(0, 4).forEach((item, i) => item.quiz.forEach((q, j) => (q[2] = C2_WHY[i][j])));

// Chương 3: Đồ nghề của AI
Object.assign(C2_CHAT, {
 "c3order": [
  "Quán cần nhờ phần mềm khác giúp. Gọi API cho đúng nhé.",
  [
   [
    "Khách muốn giao tận nhà. Gọi API nào?",
    [
     "API giao hàng",
     "API thời tiết"
    ],
    0,
    "Thời tiết không chở phở được ạ."
   ],
   [
    "Gửi gì cho bên giao?",
    [
     "Nhiêu đó đó",
     "Địa chỉ, món, số điện thoại"
    ],
    1,
    "Bên kia không đoán được đâu ạ."
   ],
   [
    "Chìa khoá API để ở đâu?",
    [
     "Dán lên trang web",
     "Cất kín trên máy chủ"
    ],
    1,
    "Ai cũng thấy thì người lạ xài tiền của quán!"
   ]
  ],
  "API: gửi yêu cầu đúng mẫu, nhận kết quả, giữ kín chìa khoá."
 ],
 "c3party": [
  "Em là agent. Anh giao mục tiêu, em tự làm nhiều bước.",
  [
   [
    "Anh giao mục tiêu nào?",
    [
     "Làm gì hay hay đi",
     "Nút Thêm chạy được, tổng tiền đúng"
    ],
    1,
    "Vậy bao giờ em mới được dừng ạ?"
   ],
   [
    "Làm xong em nên làm gì?",
    [
     "Tự chạy thử rồi báo kết quả",
     "Báo xong luôn"
    ],
    0,
    "Chưa thử thì chưa biết xong thật không."
   ],
   [
    "Em muốn xoá cả thư mục cũ. Anh bảo sao?",
    [
     "Cứ xoá",
     "Dừng lại, cho tôi xem đã"
    ],
    1,
    "Xoá nhầm là khó lấy lại lắm!"
   ]
  ],
  "Agent làm được nhiều bước, nhưng bạn vẫn đặt mục tiêu và giữ quyền duyệt."
 ],
 "c3todo": [
  "Viết một skill: công thức để lần nào AI cũng làm giống nhau.",
  [
   [
    "Việc nào đáng viết thành skill?",
    [
     "Viết bài học theo cùng một mẫu",
     "Đổi một chữ đúng một lần"
    ],
    0,
    "Làm một lần thì nói thẳng là được."
   ],
   [
    "Skill ghi gì?",
    [
     "Hãy làm thật tốt",
     "Các bước và ví dụ mẫu"
    ],
    1,
    "“Tốt” là thế nào ạ?"
   ],
   [
    "Khi nào AI mở skill?",
    [
     "Khi gặp đúng loại việc",
     "Không bao giờ"
    ],
    0,
    "Vậy viết ra làm gì ạ?"
   ]
  ],
  "Viết một lần, dùng nhiều lần."
 ],
 "c3plan": [
  "MCP là ổ cắm chung. Cắm công cụ nào cho việc nào?",
  [
   [
    "Cần đọc lịch đặt bàn.",
    [
     "Cắm lịch",
     "Cắm máy nhạc"
    ],
    0,
    "Máy nhạc không biết ai đặt bàn."
   ],
   [
    "Công cụ lạ, không rõ ai làm.",
    [
     "Cắm luôn",
     "Kiểm tra nguồn trước"
    ],
    1,
    "Công cụ lạ có thể lấy trộm dữ liệu!"
   ],
   [
    "AI chỉ cần xem đơn. Cho quyền gì?",
    [
     "Chỉ đọc",
     "Toàn quyền"
    ],
    0,
    "Cho dư quyền thì lỡ tay là mất đơn."
   ]
  ],
  "Cắm đúng công cụ, đúng nguồn, đủ quyền."
 ]
});
const C3_INFO = [
 [
  "API",
  "Là cửa để phần mềm này nhờ phần mềm kia làm việc. Bạn gửi yêu cầu đúng mẫu, nó trả kết quả.",
  "Nhờ API, app của bạn có bản đồ, thanh toán hay AI mà không phải tự làm từ đầu."
 ],
 [
  "Agent",
  "Là AI được giao mục tiêu rồi tự làm nhiều bước: đọc file, sửa, chạy thử, sửa tiếp.",
  "Nó đỡ cho bạn nhiều việc, nhưng làm sai cũng sai nhanh. Cần mục tiêu rõ và bước duyệt."
 ],
 [
  "Skill",
  "Là hướng dẫn viết sẵn cho một loại việc, thường là file SKILL.md. AI mở ra khi gặp việc đó.",
  "Bạn khỏi dặn lại từ đầu và kết quả đều tay hơn."
 ],
 [
  "MCP",
  "Model Context Protocol: chuẩn chung để AI nối với công cụ và dữ liệu bên ngoài.",
  "Có chuẩn chung thì một công cụ cắm được vào nhiều ứng dụng AI."
 ]
];
const C3_MORE = [
 [
  "Bạn không tự đi giao. Bạn gọi bên giao hàng, đưa địa chỉ, họ báo lại đơn tới đâu.",
  "Lấy giá gì đó về đi.",
  "Gọi API tỷ giá, lấy giá 1 USD ra tiền Việt. Lỗi thì hiện “Chưa lấy được giá”.",
  "API key giống chìa khoá kho, không dán vào code ai cũng xem được."
 ],
 [
  "Phụ bếp nhận việc “chuẩn bị nồi nước dùng”, tự đi chợ, ninh, nếm, chỉnh.",
  "Sửa hết lỗi đi.",
  "Sửa lỗi nút Thêm. Chạy thử đến khi tổng đúng. Không đụng file khác.",
  "Giao mục tiêu kiểm tra được, và đọc lại thay đổi trước khi giữ."
 ],
 [
  "Sổ công thức: đầu bếp nào mở ra cũng nấu được tô phở giống nhau.",
  "Viết bài cho hay.",
  "Mỗi bài gồm: thuật ngữ, ví dụ quán, bài tập, 5 câu ôn.",
  "Làm một việc đến lần thứ ba thì nghĩ tới viết skill."
 ],
 [
  "Bếp có ổ cắm chuẩn, máy xay hay nồi điện cắm vào đều chạy.",
  "Cài hết mọi MCP cho chắc.",
  "Chỉ cắm MCP đọc tài liệu vì đang cần tra cứu.",
  "Cắm ít, biết rõ nguồn, cho quyền vừa đủ."
 ]
];
COURSE_DATA.chapters.push({
 "number": 3,
 "title": "Chương 3: Đồ nghề của AI",
 "description": "API, agent, skill và MCP",
 "items": [
  {
   "id": "c3-bai-1",
   "number": 1,
   "type": "lesson",
   "title": "API",
   "description": "Phần mềm nhờ nhau làm việc.",
   "game": "c3order",
   "cmd": "goi-api",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "API dùng để làm gì?",
     "Cho phần mềm nhờ nhau làm việc",
     "Gửi yêu cầu, nhận kết quả.",
     [
      "Vẽ giao diện",
      "Cho phần mềm nhờ nhau làm việc"
     ]
    ],
    [
     "API key giống gì?",
     "Chìa khoá kho",
     "Ai có nó cũng dùng được.",
     [
      "Chìa khoá kho",
      "Tên quán"
     ]
    ],
    [
     "Nên để API key ở đâu?",
     "Trên máy chủ, giữ kín",
     "Code trên trang web ai cũng xem được.",
     [
      "Trong trang web",
      "Trên máy chủ, giữ kín"
     ]
    ],
    [
     "Gọi API bị lỗi thì app nên làm gì?",
     "Báo lỗi rõ ràng",
     "Người dùng biết chuyện gì xảy ra.",
     [
      "Báo lỗi rõ ràng",
      "Đứng im"
     ]
    ],
    [
     "Ví dụ nào dùng API?",
     "Lấy tỷ giá từ dịch vụ khác",
     "Dữ liệu đến từ phần mềm khác.",
     [
      "Đổi màu chữ",
      "Lấy tỷ giá từ dịch vụ khác"
     ]
    ]
   ]
  },
  {
   "id": "c3-bai-2",
   "number": 2,
   "type": "lesson",
   "title": "Agent",
   "description": "AI tự làm nhiều bước.",
   "game": "c3party",
   "cmd": "giao-agent",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Agent khác chat thường ở đâu?",
     "Tự làm nhiều bước",
     "Đọc, sửa, chạy thử, sửa tiếp.",
     [
      "Chỉ trả lời một câu",
      "Tự làm nhiều bước"
     ]
    ],
    [
     "Mục tiêu nào tốt?",
     "Nút Thêm chạy đúng",
     "Kiểm tra được.",
     [
      "Nút Thêm chạy đúng",
      "Làm cho hay"
     ]
    ],
    [
     "Agent muốn xoá file, bạn làm gì?",
     "Xem trước đã",
     "Xoá nhầm khó lấy lại.",
     [
      "Đồng ý ngay",
      "Xem trước đã"
     ]
    ],
    [
     "Làm xong agent nên làm gì?",
     "Chạy thử",
     "Chưa thử thì chưa chắc xong.",
     [
      "Chạy thử",
      "Dừng luôn"
     ]
    ],
    [
     "Ai giữ quyền duyệt?",
     "Bạn",
     "Bạn chịu trách nhiệm về app.",
     [
      "Agent",
      "Bạn"
     ]
    ]
   ]
  },
  {
   "id": "c3-bai-3",
   "number": 3,
   "type": "lesson",
   "title": "Skill",
   "description": "Công thức viết sẵn cho AI.",
   "game": "c3todo",
   "cmd": "viet-skill",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Skill là gì?",
     "Hướng dẫn cho một loại việc",
     "Viết sẵn để dùng lại.",
     [
      "Một con robot",
      "Hướng dẫn cho một loại việc"
     ]
    ],
    [
     "Khi nào nên viết skill?",
     "Việc lặp nhiều lần",
     "Viết một lần, dùng nhiều lần.",
     [
      "Việc lặp nhiều lần",
      "Việc làm một lần"
     ]
    ],
    [
     "Skill thường là file nào?",
     "SKILL.md",
     "Một file chữ bình thường.",
     [
      "SKILL.exe",
      "SKILL.md"
     ]
    ],
    [
     "Skill tốt có gì?",
     "Các bước và ví dụ",
     "AI biết thế nào là đúng.",
     [
      "Các bước và ví dụ",
      "Lời động viên"
     ]
    ],
    [
     "Skill giúp gì?",
     "Kết quả đều tay hơn",
     "Lần nào cũng theo một mẫu.",
     [
      "Máy chạy mát hơn",
      "Kết quả đều tay hơn"
     ]
    ]
   ]
  },
  {
   "id": "c3-bai-4",
   "number": 4,
   "type": "lesson",
   "title": "MCP",
   "description": "Ổ cắm chung cho công cụ.",
   "game": "c3plan",
   "cmd": "cam-mcp",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "MCP là gì?",
     "Chuẩn nối AI với công cụ",
     "Giống ổ cắm chung.",
     [
      "Một ngôn ngữ lập trình",
      "Chuẩn nối AI với công cụ"
     ]
    ],
    [
     "Công cụ lạ thì làm gì?",
     "Kiểm tra nguồn",
     "Nó có thể đọc dữ liệu của bạn.",
     [
      "Kiểm tra nguồn",
      "Cắm luôn"
     ]
    ],
    [
     "Chỉ cần xem đơn thì cho quyền gì?",
     "Chỉ đọc",
     "Cho vừa đủ.",
     [
      "Toàn quyền",
      "Chỉ đọc"
     ]
    ],
    [
     "Nên cắm bao nhiêu MCP?",
     "Chỉ cái đang cần",
     "Ít thì dễ kiểm soát.",
     [
      "Chỉ cái đang cần",
      "Càng nhiều càng tốt"
     ]
    ],
    [
     "MCP giúp AI làm gì?",
     "Dùng công cụ bên ngoài",
     "Ví dụ đọc lịch, đọc tài liệu.",
     [
      "Chạy không cần mạng",
      "Dùng công cụ bên ngoài"
     ]
    ]
   ]
  },
  {
   "id": "c3-boss",
   "number": 5,
   "type": "boss",
   "title": "Boss cuối chương 3",
   "description": "Chọn đúng đồ nghề cho từng việc.",
   "rounds": [
    [
     "Cần lấy giá tỷ giá cho app. Dùng gì?",
     "API",
     "Skill"
    ],
    [
     "Muốn AI tự sửa lỗi qua nhiều bước?",
     "Agent",
     "API"
    ],
    [
     "Muốn bài nào cũng viết cùng một mẫu?",
     "Skill",
     "MCP"
    ],
    [
     "Muốn AI đọc được lịch đặt bàn?",
     "MCP",
     "Skill"
    ]
   ],
   "intro": "Đêm quán đông, Boss Rối Bời tới. Chọn đúng đồ nghề.",
   "win": "💥 Boss gục! Bạn đã biết chọn đồ nghề cho AI."
  }
 ]
});
COURSE_DATA.chapters[2].items.slice(0, 4).forEach((item, i) => {
  const [term, what, why] = C3_INFO[i];
  const [like, bad, good, tip] = C3_MORE[i];
  item.content = `<h2>${term}</h2><p>${what}</p><h3>Hình dung trong quán</h3><p>${like}</p>
<h3>Vì sao quan trọng?</h3><p>${why}</p><h3>Ví dụ</h3><p>❌ Chưa tốt: ${bad}</p><p>✅ Tốt hơn: ${good}</p>
<h3>Mẹo nhớ</h3><p>${tip}</p><h2>Bài tập</h2><p>Bấm một dòng lệnh để trả lời. Đây là lệnh giả của trò chơi.</p><div id="scene" class="c2"></div>`;
});
COURSE_DATA.chapters[2].items[4].content = `<p>Trả lời đúng 4 lượt để hạ boss.</p><div id="scene" class="c2"></div>`;

// Chương 4: Đưa app lên mạng
Object.assign(C2_CHAT, {
 "c4order": [
  "Quán muốn thử món mới mà không làm hỏng thực đơn đang bán. Dùng nhánh Git.",
  [
   [
    "Trước khi sửa, làm gì?",
    [
     "Sửa thẳng trên main",
     "Tạo nhánh mới"
    ],
    1,
    "main là thực đơn đang bán, hỏng là khách thấy ngay."
   ],
   [
    "Sửa xong một việc?",
    [
     "Commit để lưu mốc",
     "Để đó, mai tính"
    ],
    0,
    "Không lưu mốc thì khó quay lại."
   ],
   [
    "Chạy thử thấy ổn?",
    [
     "Xoá main",
     "Merge nhánh vào main"
    ],
    1,
    "Xoá main là mất thực đơn!"
   ]
  ],
  "Tạo nhánh, commit, chạy thử, rồi merge."
 ],
 "c4party": [
  "Chìa khoá kho (API key) không được dán ngoài cửa quán.",
  [
   [
    "Cất key ở đâu trên máy?",
    [
     "File .env",
     "File index.html"
    ],
    0,
    "Ai mở trang cũng đọc được index.html."
   ],
   [
    "Để .env không bị đưa lên GitHub?",
    [
     "Đổi tên cho khó đoán",
     "Ghi .env vào .gitignore"
    ],
    1,
    "Đổi tên thì file vẫn bị đưa lên."
   ],
   [
    "Lỡ đẩy key lên GitHub rồi?",
    [
     "Thu hồi key, tạo key mới",
     "Xoá file là xong"
    ],
    0,
    "Lịch sử Git vẫn còn key cũ ạ."
   ]
  ],
  "Key để trong .env, .env nằm trong .gitignore, lộ thì đổi ngay."
 ],
 "c4todo": [
  "Deploy là mở cửa quán: người khác vào được web của bạn.",
  [
   [
    "Trước khi mở cửa?",
    [
     "Chạy thử trên máy",
     "Đẩy lên luôn"
    ],
    0,
    "Chưa nếm mà đã bưng ra ạ?"
   ],
   [
    "Web HTML/CSS/JS thuần, đăng ở đâu cho dễ?",
    [
     "Gửi file zip cho bạn bè",
     "GitHub Pages"
    ],
    1,
    "File zip thì không phải web ai cũng vào được."
   ],
   [
    "Đăng xong làm gì?",
    [
     "Mở link trên điện thoại thử",
     "Đóng máy đi ngủ"
    ],
    0,
    "Lỡ link trắng trang thì sao ạ?"
   ]
  ],
  "Chạy thử, đăng, rồi mở link kiểm tra."
 ]
});
const C4_INFO = [
 [
  "Nhánh Git (branch)",
  "Là một bản làm việc riêng của dự án. Sửa trên nhánh không làm đổi nhánh chính (main).",
  "Thử sai thoải mái, bản đang chạy vẫn nguyên."
 ],
 [
  "File .env",
  "Là file chữ chứa thông tin bí mật như API key, để tách khỏi code.",
  "Lộ key thì người lạ dùng được, có thể tốn tiền của bạn."
 ],
 [
  "Deploy",
  "Là đưa app từ máy bạn lên mạng để người khác mở bằng một đường link.",
  "Chưa deploy thì chỉ mình bạn thấy app."
 ]
];
const C4_MORE = [
 [
  "Bếp thử món mới ở bàn riêng, ngon rồi mới ghi vào thực đơn.",
  "Sửa thẳng trên main, hỏng mới tính.",
  "git checkout -b them-mon-moi, sửa, chạy thử, commit, rồi merge.",
  "Mỗi việc một nhánh."
 ],
 [
  "Chìa khoá kho cất trong ngăn khoá, không treo ngoài cửa.",
  "const KEY = \"ma-that\" viết thẳng trong file JS.",
  "KEY nằm trong .env trên máy chủ, .gitignore có dòng .env.",
  "Web chỉ có HTML/JS không giấu được key, kể cả khi bạn dùng .env. Cần máy chủ đứng giữa."
 ],
 [
  "Nấu ngon rồi thì mở cửa đón khách.",
  "Đẩy lên rồi gửi link ngay, không mở thử.",
  "GitHub Pages: vào Settings, mục Pages, chọn nhánh main, rồi mở link thử.",
  "Repo công khai thì ai cũng đọc được code. Soát bí mật trước."
 ]
];
COURSE_DATA.chapters.push({
 "number": 4,
 "title": "Chương 4: Đưa app lên mạng",
 "description": "Nhánh Git, .env và deploy",
 "items": [
  {
   "id": "c4-bai-1",
   "number": 1,
   "type": "lesson",
   "title": "Nhánh Git",
   "description": "Sửa thử mà không hỏng bản chính.",
   "game": "c4order",
   "cmd": "git",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Nhánh Git là gì?",
     "Một bản làm việc riêng",
     "Sửa ở đó không đụng main.",
     [
      "Một file ảnh",
      "Một bản làm việc riêng"
     ]
    ],
    [
     "Lệnh nào tạo nhánh mới?",
     "git checkout -b ten-nhanh",
     "-b là tạo nhánh rồi chuyển sang.",
     [
      "git checkout -b ten-nhanh",
      "git delete"
     ]
    ],
    [
     "Commit để làm gì?",
     "Lưu một mốc",
     "Có mốc thì quay lại được.",
     [
      "Xoá lịch sử",
      "Lưu một mốc"
     ]
    ],
    [
     "Khi nào merge vào main?",
     "Khi đã chạy thử ổn",
     "main nên luôn chạy được.",
     [
      "Khi đã chạy thử ổn",
      "Ngay khi vừa sửa"
     ]
    ],
    [
     "main nên thế nào?",
     "Luôn chạy được",
     "Đó là bản chính.",
     [
      "Để thử nghiệm",
      "Luôn chạy được"
     ]
    ]
   ]
  },
  {
   "id": "c4-bai-2",
   "number": 2,
   "type": "lesson",
   "title": "File .env",
   "description": "Giữ bí mật ngoài code.",
   "game": "c4party",
   "cmd": "giu-key",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     ".env dùng để làm gì?",
     "Cất thông tin bí mật",
     "Tách khỏi code.",
     [
      "Trang trí web",
      "Cất thông tin bí mật"
     ]
    ],
    [
     ".gitignore làm gì?",
     "Bảo Git bỏ qua file",
     "File ghi trong đó không bị đưa lên.",
     [
      "Bảo Git bỏ qua file",
      "Xoá file"
     ]
    ],
    [
     "Lỡ lộ key thì sao?",
     "Thu hồi, tạo key mới",
     "Lịch sử Git vẫn còn key cũ.",
     [
      "Đổi tên file",
      "Thu hồi, tạo key mới"
     ]
    ],
    [
     "Web chỉ có HTML/JS giấu được key không?",
     "Không",
     "Trình duyệt tải hết code về.",
     [
      "Không",
      "Được"
     ]
    ],
    [
     "Có nên dán key vào khung chat AI?",
     "Không nên",
     "Coi như đã lộ cho bên ngoài.",
     [
      "Nên",
      "Không nên"
     ]
    ]
   ]
  },
  {
   "id": "c4-bai-3",
   "number": 3,
   "type": "lesson",
   "title": "Deploy",
   "description": "Đưa app lên mạng.",
   "game": "c4todo",
   "cmd": "dang-web",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Deploy là gì?",
     "Đưa app lên mạng",
     "Người khác mở được bằng link.",
     [
      "Xoá app",
      "Đưa app lên mạng"
     ]
    ],
    [
     "Trước khi deploy làm gì?",
     "Chạy thử",
     "Lỗi trên máy thì lên mạng vẫn lỗi.",
     [
      "Chạy thử",
      "Không cần gì"
     ]
    ],
    [
     "GitHub Pages hợp với gì?",
     "Web HTML/CSS/JS thuần",
     "Nó chỉ phát file tĩnh.",
     [
      "Máy chủ giữ bí mật",
      "Web HTML/CSS/JS thuần"
     ]
    ],
    [
     "Deploy xong làm gì?",
     "Mở link thử",
     "Kiểm tra cả trên điện thoại.",
     [
      "Mở link thử",
      "Đi ngủ"
     ]
    ],
    [
     "Repo công khai thì sao?",
     "Ai cũng đọc được code",
     "Soát bí mật trước khi đẩy.",
     [
      "Chỉ mình bạn xem",
      "Ai cũng đọc được code"
     ]
    ]
   ]
  },
  {
   "id": "c4-boss",
   "number": 4,
   "type": "boss",
   "title": "Boss cuối chương 4",
   "description": "Mở quán lên mạng cho an toàn.",
   "rounds": [
    [
     "Muốn thử giao diện mới mà không hỏng bản đang chạy?",
     "Tạo nhánh",
     "Sửa thẳng main"
    ],
    [
     "API key nên nằm ở đâu?",
     ".env trên máy chủ",
     "File JS của trang"
    ],
    [
     "Lỡ lộ key?",
     "Đổi key mới",
     "Kệ nó"
    ],
    [
     "Muốn bạn bè mở được app?",
     "Deploy",
     "Chỉ commit"
    ]
   ],
   "intro": "Ngày khai trương, Boss Sập Tiệm tới. Mở quán cho an toàn.",
   "win": "💥 Boss gục! Bạn đã biết đưa app lên mạng an toàn."
  }
 ]
});
{
  const list = COURSE_DATA.chapters.find((c) => c.number === 4).items;
  list.slice(0, 3).forEach((item, i) => {
    const [term, what, why] = C4_INFO[i];
    const [like, bad, good, tip] = C4_MORE[i];
    item.content = `<h2>${term}</h2><p>${what}</p><h3>Hình dung trong quán</h3><p>${like}</p>
<h3>Vì sao quan trọng?</h3><p>${why}</p><h3>Ví dụ</h3><p>❌ Chưa tốt: ${bad}</p><p>✅ Tốt hơn: ${good}</p>
<h3>Mẹo nhớ</h3><p>${tip}</p><h2>Bài tập</h2><p>Bấm một dòng lệnh để trả lời. Đây là lệnh giả của trò chơi.</p><div id="scene" class="c2"></div>`;
  });
  list[3].content = `<p>Trả lời đúng 4 lượt để hạ boss.</p><div id="scene" class="c2"></div>`;
}

// Chương 5: Khi app bị lỗi
Object.assign(C2_CHAT, {
 "c5order": [
  "Bấm nút Thêm thì web đứng im. Màn hình ghi: TypeError: Cannot read properties of null (app.js:12)",
  [
   [
    "Lỗi nằm ở file nào?",
    [
     "app.js",
     "index.html"
    ],
    0,
    "Nhìn trong ngoặc ạ: tên file đứng đó."
   ],
   [
    "Ở dòng số mấy?",
    [
     "Dòng 1",
     "Dòng 12"
    ],
    1,
    "Số sau dấu hai chấm là số dòng."
   ],
   [
    "“null” ở đây gợi ý gì?",
    [
     "Code tìm một thứ mà không thấy",
     "Máy hết pin"
    ],
    0,
    "null nghĩa là không có gì ở đó."
   ]
  ],
  "Đọc 3 thứ: lỗi gì, file nào, dòng nào."
 ],
 "c5party": [
  "Mở Console để xem trình duyệt ghi gì.",
  [
   [
    "Trên Windows, mở công cụ bằng phím nào?",
    [
     "F12",
     "F5"
    ],
    0,
    "F5 là tải lại trang."
   ],
   [
    "Vào thẻ nào để xem lỗi?",
    [
     "Elements",
     "Console"
    ],
    1,
    "Elements để xem cấu trúc trang."
   ],
   [
    "Thấy dòng chữ đỏ. Làm gì?",
    [
     "Đóng lại cho đỡ sợ",
     "Chép nguyên văn dòng đó"
    ],
    1,
    "Chữ đỏ là manh mối quý nhất."
   ]
  ],
  "F12, vào Console, chép lỗi."
 ],
 "c5todo": [
  "Tái hiện lỗi: làm lại cho lỗi xuất hiện lần nữa.",
  [
   [
    "Đầu tiên làm gì?",
    [
     "Ghi lại các bước đã bấm",
     "Sửa đại một chỗ"
    ],
    0,
    "Chưa thấy lại lỗi thì sửa gì ạ?"
   ],
   [
    "Lỗi chỉ hiện khi ô tiền để trống. Vậy ghi?",
    [
     "App hỏng",
     "Để trống ô tiền, bấm Thêm thì đứng im"
    ],
    1,
    "Cần bước cụ thể ạ."
   ],
   [
    "Sau khi sửa?",
    [
     "Làm lại đúng các bước đó",
     "Tin là xong"
    ],
    0,
    "Phải thử lại mới biết."
   ]
  ],
  "Làm lại được lỗi thì mới biết đã sửa được chưa."
 ],
 "c5plan": [
  "Nhờ AI sửa lỗi. Báo sao cho nó khỏi đoán.",
  [
   [
    "Câu báo lỗi nào tốt?",
    [
     "Nó hỏng rồi, sửa đi",
     "Để trống ô tiền, bấm Thêm: đứng im. Mong hiện lời nhắc. Lỗi: (dán)"
    ],
    1,
    "Em không biết hỏng gì ạ."
   ],
   [
    "Dặn thêm điều gì?",
    [
     "Tìm nguyên nhân, chỉ sửa chỗ cần",
     "Viết lại cả app cho chắc"
    ],
    0,
    "Viết lại dễ sinh lỗi mới."
   ],
   [
    "AI bảo đã sửa xong?",
    [
     "Commit ngay",
     "Tự chạy thử rồi mới commit"
    ],
    1,
    "Nói xong chưa chắc đã xong."
   ]
  ],
  "Đã làm gì, mong gì, thấy gì, kèm dòng lỗi."
 ]
});
const C5_INFO = [
 [
  "Dòng báo lỗi",
  "Là lời máy tính kể nó kẹt ở đâu: loại lỗi, tên file và số dòng.",
  "Đọc được nó thì khỏi mò cả dự án."
 ],
 [
  "Console",
  "Là bảng trong trình duyệt ghi lại lỗi và thông báo của trang. Mở bằng F12.",
  "Nhiều lỗi không hiện lên trang, chỉ hiện ở đây."
 ],
 [
  "Tái hiện lỗi",
  "Là làm lại đúng các bước để lỗi xuất hiện lần nữa.",
  "Không tái hiện được thì không chứng minh được đã sửa."
 ],
 [
  "Báo lỗi cho AI",
  "Là kể rõ: đã làm gì, mong thấy gì, thực tế thấy gì, kèm dòng lỗi.",
  "AI không nhìn thấy màn hình của bạn nếu bạn không đưa."
 ]
];
const C5_MORE = [
 [
  "Phiếu trả món ghi: bàn nào, món gì, sai chỗ nào.",
  "Có lỗi gì đó màu đỏ.",
  "TypeError ở app.js dòng 12.",
  "Đọc từ tên file và số dòng."
 ],
 [
  "Sổ ghi sự cố treo trong bếp.",
  "Tải lại trang chục lần.",
  "Mở F12, Console, chép dòng đỏ.",
  "Chép nguyên văn, đừng kể lại theo trí nhớ."
 ],
 [
  "Khách chê mặn: nấu lại đúng công thức đó để nếm.",
  "Thỉnh thoảng nó hỏng.",
  "Mở trang, để trống ô tiền, bấm Thêm.",
  "Ghi từng bước như công thức."
 ],
 [
  "Gọi thợ sửa bếp thì phải nói bếp bị gì.",
  "Sửa lỗi đi.",
  "Bấm Thêm khi ô trống thì đứng im, mong hiện lời nhắc.",
  "Một lần sửa một lỗi."
 ]
];
COURSE_DATA.chapters.push({
 "number": 5,
 "title": "Chương 5: Khi app bị lỗi",
 "description": "Đọc lỗi, tái hiện và báo lỗi",
 "items": [
  {
   "id": "c5-bai-1",
   "number": 1,
   "type": "lesson",
   "title": "Đọc dòng báo lỗi",
   "description": "Lỗi gì, file nào, dòng nào.",
   "game": "c5order",
   "cmd": "doc-loi",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "app.js:12 nghĩa là gì?",
     "File app.js, dòng 12",
     "Số sau dấu hai chấm là dòng.",
     [
      "App có 12 lỗi",
      "File app.js, dòng 12"
     ]
    ],
    [
     "“null” thường gợi ý gì?",
     "Không tìm thấy thứ cần",
     "null là không có gì.",
     [
      "Không tìm thấy thứ cần",
      "Máy chậm"
     ]
    ],
    [
     "Đọc lỗi để làm gì?",
     "Biết tìm ở đâu",
     "Khỏi mò cả dự án.",
     [
      "Cho vui",
      "Biết tìm ở đâu"
     ]
    ],
    [
     "Lỗi tiếng Anh khó hiểu thì?",
     "Chép nguyên văn hỏi AI",
     "Nguyên văn giữ đủ manh mối.",
     [
      "Chép nguyên văn hỏi AI",
      "Bỏ qua"
     ]
    ],
    [
     "Lỗi có tên file và gì nữa?",
     "Số dòng",
     "Để tới đúng chỗ.",
     [
      "Giá tiền",
      "Số dòng"
     ]
    ]
   ]
  },
  {
   "id": "c5-bai-2",
   "number": 2,
   "type": "lesson",
   "title": "Console",
   "description": "Nơi trình duyệt ghi lỗi.",
   "game": "c5party",
   "cmd": "mo",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Phím mở công cụ trên Windows?",
     "F12",
     "F5 là tải lại.",
     [
      "F5",
      "F12"
     ]
    ],
    [
     "Lỗi xem ở thẻ nào?",
     "Console",
     "Nơi ghi lỗi của trang.",
     [
      "Console",
      "Elements"
     ]
    ],
    [
     "Chữ đỏ trong Console là gì?",
     "Báo lỗi",
     "Đó là manh mối.",
     [
      "Trang trí",
      "Báo lỗi"
     ]
    ],
    [
     "Trang đứng im thì xem đâu?",
     "Console",
     "Nhiều lỗi không hiện ra trang.",
     [
      "Console",
      "Thùng rác"
     ]
    ],
    [
     "Gửi lỗi cho AI thế nào?",
     "Chép nguyên văn",
     "Kể lại dễ sai.",
     [
      "Kể theo trí nhớ",
      "Chép nguyên văn"
     ]
    ]
   ]
  },
  {
   "id": "c5-bai-3",
   "number": 3,
   "type": "lesson",
   "title": "Tái hiện lỗi",
   "description": "Làm lại cho lỗi xuất hiện.",
   "game": "c5todo",
   "cmd": "thu-lai",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Tái hiện lỗi là gì?",
     "Làm lại cho lỗi xuất hiện",
     "Để thấy rõ lỗi.",
     [
      "Xoá lỗi",
      "Làm lại cho lỗi xuất hiện"
     ]
    ],
    [
     "Nên ghi lại gì?",
     "Các bước đã bấm",
     "Ai làm theo cũng thấy lỗi.",
     [
      "Các bước đã bấm",
      "Giờ ăn trưa"
     ]
    ],
    [
     "Sửa xong thì?",
     "Làm lại đúng các bước",
     "Hết lỗi mới là xong.",
     [
      "Tin luôn",
      "Làm lại đúng các bước"
     ]
    ],
    [
     "Bước nào rõ hơn?",
     "Để trống ô, bấm Thêm",
     "Cụ thể, lặp lại được.",
     [
      "Để trống ô, bấm Thêm",
      "App hỏng"
     ]
    ],
    [
     "Tái hiện trước hay sửa trước?",
     "Tái hiện trước",
     "Không thì không biết đã sửa chưa.",
     [
      "Sửa trước",
      "Tái hiện trước"
     ]
    ]
   ]
  },
  {
   "id": "c5-bai-4",
   "number": 4,
   "type": "lesson",
   "title": "Báo lỗi cho AI",
   "description": "Kể rõ để AI khỏi đoán.",
   "game": "c5plan",
   "cmd": "bao-loi",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Báo lỗi tốt gồm gì?",
     "Đã làm, mong, thấy",
     "AI khỏi phải đoán.",
     [
      "Chỉ chữ hỏng rồi",
      "Đã làm, mong, thấy"
     ]
    ],
    [
     "Nên dặn AI gì?",
     "Chỉ sửa chỗ cần",
     "Tránh sinh lỗi mới.",
     [
      "Chỉ sửa chỗ cần",
      "Viết lại hết"
     ]
    ],
    [
     "Một lần sửa mấy lỗi?",
     "Một lỗi",
     "Dễ kiểm tra.",
     [
      "Càng nhiều càng tốt",
      "Một lỗi"
     ]
    ],
    [
     "AI bảo xong thì?",
     "Tự chạy thử",
     "Chứng minh nó chạy.",
     [
      "Tự chạy thử",
      "Commit ngay"
     ]
    ],
    [
     "Commit khi nào?",
     "Sau khi thử đúng",
     "Mốc lưu nên là bản chạy được.",
     [
      "Trước khi thử",
      "Sau khi thử đúng"
     ]
    ]
   ]
  },
  {
   "id": "c5-boss",
   "number": 5,
   "type": "boss",
   "title": "Boss cuối chương 5",
   "description": "Bắt Bọ Chúa đúng quy trình.",
   "rounds": [
    [
     "Lỗi ghi (app.js:12). Mở đâu?",
     "app.js dòng 12",
     "File bất kỳ"
    ],
    [
     "Trang đứng im, không báo gì. Xem đâu?",
     "Console (F12)",
     "Tắt máy"
    ],
    [
     "Trước khi sửa?",
     "Tái hiện lỗi",
     "Đoán rồi sửa"
    ],
    [
     "Báo AI thế nào?",
     "Kể bước làm, mong đợi, kết quả",
     "Hỏng rồi!"
    ]
   ],
   "intro": "Boss Bọ Chúa bò vào bếp. Bắt lỗi đúng quy trình.",
   "win": "💥 Boss gục! Bạn đã biết bắt lỗi."
  }
 ]
});
{
  const list = COURSE_DATA.chapters.find((c) => c.number === 5).items;
  list.slice(0, 4).forEach((item, i) => {
    const [term, what, why] = C5_INFO[i];
    const [like, bad, good, tip] = C5_MORE[i];
    item.content = `<h2>${term}</h2><p>${what}</p><h3>Hình dung trong quán</h3><p>${like}</p>
<h3>Vì sao quan trọng?</h3><p>${why}</p><h3>Ví dụ</h3><p>❌ Chưa tốt: ${bad}</p><p>✅ Tốt hơn: ${good}</p>
<h3>Mẹo nhớ</h3><p>${tip}</p><h2>Bài tập</h2><p>Bấm một dòng lệnh để trả lời. Đây là lệnh giả của trò chơi.</p><div id="scene" class="c2"></div>`;
  });
  list[4].content = `<p>Trả lời đúng 4 lượt để hạ boss.</p><div id="scene" class="c2"></div>`;
}

// Chương 6: Tự làm app đầu tiên
Object.assign(C2_CHAT, {
 "c6order": [
  "Bạn muốn làm app đầu tiên. Bắt đầu từ ý tưởng.",
  [
   [
    "Ý tưởng nào vừa sức?",
    [
     "Ghi chi tiêu của riêng mình",
     "Mạng xã hội mới"
    ],
    0,
    "Lớn quá, làm mãi không xong."
   ],
   [
    "PRD ghi gì?",
    [
     "Màu nút thật đẹp",
     "Cho ai, giải quyết gì, bản đầu có gì"
    ],
    1,
    "Màu tính sau ạ."
   ],
   [
    "Đăng nhập, biểu đồ thì sao?",
    [
     "Ghi vào mục để sau",
     "Làm luôn"
    ],
    0,
    "Bản đầu càng nhỏ càng dễ xong."
   ]
  ],
  "Ý nhỏ, người dùng rõ, việc để sau ghi riêng."
 ],
 "c6party": [
  "Chia việc và làm lát đầu tiên.",
  [
   [
    "Lát đầu tiên là gì?",
    [
     "Làm hết giao diện",
     "Thêm một khoản chi và thấy nó hiện ra"
    ],
    1,
    "Giao diện đẹp mà chưa dùng được ạ."
   ],
   [
    "Giao cho AI thế nào?",
    [
     "Đọc PRD, lập kế hoạch cho task 1, chờ tôi duyệt",
     "Làm app đi"
    ],
    0,
    "Em sẽ phải đoán đấy."
   ],
   [
    "Chạy thử đúng rồi?",
    [
     "Làm tiếp 5 việc",
     "Commit"
    ],
    1,
    "Lưu mốc trước đã ạ."
   ]
  ],
  "Một lát nhỏ chạy được, thử, rồi commit."
 ],
 "c6todo": [
  "Tải lại trang thì các khoản chi biến mất!",
  [
   [
    "Vì sao?",
    [
     "Dữ liệu mới chỉ nằm trong bộ nhớ tạm",
     "Do mạng chậm"
    ],
    0,
    "Tải lại là bộ nhớ tạm bị xoá ạ."
   ],
   [
    "Lưu ở đâu cho đơn giản?",
    [
     "Chụp màn hình",
     "localStorage"
    ],
    1,
    "Ảnh thì app không đọc lại được."
   ],
   [
    "Kiểm tra thế nào?",
    [
     "Thêm một khoản rồi tải lại trang",
     "Nhìn code thấy ổn"
    ],
    0,
    "Phải thử thật ạ."
   ]
  ],
  "Lưu vào localStorage rồi tải lại để kiểm tra."
 ],
 "c6plan": [
  "Đăng app và xin góp ý.",
  [
   [
    "Trước khi đăng?",
    [
     "Soát không có key, mật khẩu",
     "Đăng luôn"
    ],
    0,
    "Repo công khai ai cũng đọc được."
   ],
   [
    "Xin góp ý thế nào?",
    [
     "App tôi hay không?",
     "Bạn thử ghi một khoản chi, tôi ngồi xem"
    ],
    1,
    "Hỏi vậy ai cũng khen ạ."
   ],
   [
    "Người thử nêu 6 ý. Làm gì?",
    [
     "Chọn 1 việc cản trở nhất",
     "Làm cả 6"
    ],
    0,
    "Sửa từng việc mới kiểm soát được."
   ]
  ],
  "Đăng, nhìn người thật dùng, sửa một việc."
 ]
});
const C6_INFO = [
 [
  "Ý tưởng và PRD",
  "PRD là tờ ghi ngắn: app cho ai, giải quyết việc gì, bản đầu có gì.",
  "Không chốt phạm vi thì app phình ra và bỏ dở."
 ],
 [
  "Lát cắt nhỏ",
  "Là một phần bé của app nhưng dùng được từ đầu đến cuối.",
  "Thấy chạy sớm thì biết sai sớm."
 ],
 [
  "localStorage",
  "Là ngăn chứa nhỏ trong trình duyệt, tải lại trang vẫn còn.",
  "Không lưu thì app ghi chi tiêu vô dụng. Lưu ý: đổi máy hoặc xoá dữ liệu trình duyệt là mất."
 ],
 [
  "Đăng và góp ý",
  "Đưa app lên mạng rồi nhìn người thật dùng nó.",
  "Người khác kẹt ở chỗ bạn không ngờ tới."
 ]
];
const C6_MORE = [
 [
  "Trước khi mở quán: bán món gì, cho ai.",
  "App quản lý mọi thứ.",
  "App ghi chi tiêu cho tôi: thêm khoản, xem tổng.",
  "Bản đầu chỉ 2–3 việc."
 ],
 [
  "Bán được một tô trước khi làm cả thực đơn.",
  "Làm hết rồi mới chạy thử.",
  "Thêm một khoản chi, thấy trong danh sách.",
  "Mỗi lát xong thì commit."
 ],
 [
  "Sổ ghi nợ để trong ngăn kéo, mai mở ra vẫn còn.",
  "Để dữ liệu trong biến.",
  "Lưu danh sách vào localStorage.",
  "Đừng lưu mật khẩu ở đó."
 ],
 [
  "Mời khách ăn thử rồi nhìn nét mặt.",
  "Gửi link rồi thôi.",
  "Ngồi xem họ dùng, ghi chỗ họ khựng lại.",
  "Đừng giải thích hộ khi họ đang thử."
 ]
];
const C6_PROMPTS = [
 "Tôi muốn làm app [việc gì] cho [ai]. Hãy hỏi tôi từng câu cho đến khi rõ, rồi ghi vào docs/PRD.md. Tính năng chưa cần thì ghi vào mục Để sau.",
 "Đọc docs/PRD.md. Chia thành các task nhỏ trong docs/TODO.md. Lập kế hoạch cho task 1 và chờ tôi duyệt trước khi viết code.",
 "Danh sách khoản chi bị mất khi tải lại trang. Lưu nó vào localStorage, chỉ sửa chỗ cần, rồi chỉ tôi cách kiểm tra.",
 "Kiểm tra dự án có key, mật khẩu hay file .env sắp bị đưa lên không. Sau đó hướng dẫn tôi đăng lên GitHub Pages từng bước."
];
COURSE_DATA.chapters.push({
 "number": 6,
 "title": "Chương 6: Tự làm app đầu tiên",
 "description": "PRD, lát cắt nhỏ, lưu dữ liệu và đăng",
 "items": [
  {
   "id": "c6-bai-1",
   "number": 1,
   "type": "lesson",
   "title": "Ý tưởng và PRD",
   "description": "Chốt ý nhỏ trước khi làm.",
   "game": "c6order",
   "cmd": "y-tuong",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "PRD ghi gì?",
     "Cho ai, giải quyết gì, bản đầu có gì",
     "Ngắn và đủ để bắt đầu.",
     [
      "Chỉ màu sắc",
      "Cho ai, giải quyết gì, bản đầu có gì"
     ]
    ],
    [
     "Bản đầu nên thế nào?",
     "Nhỏ, 2–3 việc",
     "Nhỏ thì dễ xong.",
     [
      "Nhỏ, 2–3 việc",
      "Đầy đủ mọi tính năng"
     ]
    ],
    [
     "Tính năng chưa cần thì?",
     "Ghi vào Để sau",
     "Không mất ý, không phình app.",
     [
      "Làm luôn",
      "Ghi vào Để sau"
     ]
    ],
    [
     "Ý tưởng nào vừa sức?",
     "App ghi chi tiêu riêng",
     "Người dùng là bạn nên dễ biết cần gì.",
     [
      "App ghi chi tiêu riêng",
      "Mạng xã hội mới"
     ]
    ],
    [
     "Vì sao viết PRD trước?",
     "Chốt phạm vi",
     "Khỏi bỏ dở giữa chừng.",
     [
      "Cho đẹp hồ sơ",
      "Chốt phạm vi"
     ]
    ]
   ]
  },
  {
   "id": "c6-bai-2",
   "number": 2,
   "type": "lesson",
   "title": "Lát cắt nhỏ",
   "description": "Làm một phần dùng được trước.",
   "game": "c6party",
   "cmd": "lam",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Lát đầu tiên là gì?",
     "Một phần nhỏ dùng được",
     "Thấy chạy sớm thì biết sai sớm.",
     [
      "Cả giao diện",
      "Một phần nhỏ dùng được"
     ]
    ],
    [
     "Giao task cho AI thế nào?",
     "Lập kế hoạch, chờ duyệt",
     "Bạn xem trước khi AI làm.",
     [
      "Lập kế hoạch, chờ duyệt",
      "Làm hết đi"
     ]
    ],
    [
     "Chạy thử đúng rồi thì?",
     "Commit",
     "Có mốc để quay lại.",
     [
      "Làm tiếp ngay",
      "Commit"
     ]
    ],
    [
     "Một lần nên làm mấy việc?",
     "Một việc",
     "Dễ kiểm tra.",
     [
      "Một việc",
      "Năm việc"
     ]
    ],
    [
     "Task đầu của app ghi chi tiêu?",
     "Thêm một khoản chi",
     "Dùng được từ đầu đến cuối.",
     [
      "Vẽ biểu đồ",
      "Thêm một khoản chi"
     ]
    ]
   ]
  },
  {
   "id": "c6-bai-3",
   "number": 3,
   "type": "lesson",
   "title": "localStorage",
   "description": "Lưu dữ liệu trong trình duyệt.",
   "game": "c6todo",
   "cmd": "luu",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Vì sao tải lại là mất?",
     "Dữ liệu chỉ ở bộ nhớ tạm",
     "Biến mất khi trang tải lại.",
     [
      "Do mạng chậm",
      "Dữ liệu chỉ ở bộ nhớ tạm"
     ]
    ],
    [
     "localStorage là gì?",
     "Ngăn chứa trong trình duyệt",
     "Tải lại vẫn còn.",
     [
      "Ngăn chứa trong trình duyệt",
      "Một máy chủ"
     ]
    ],
    [
     "Kiểm tra lưu được chưa?",
     "Thêm rồi tải lại trang",
     "Thử thật mới chắc.",
     [
      "Đọc code",
      "Thêm rồi tải lại trang"
     ]
    ],
    [
     "Có nên lưu mật khẩu ở đó?",
     "Không",
     "Ai dùng máy cũng đọc được.",
     [
      "Không",
      "Có"
     ]
    ],
    [
     "Đổi sang máy khác thì sao?",
     "Dữ liệu không đi theo",
     "Nó chỉ nằm trong trình duyệt đó.",
     [
      "Vẫn còn nguyên",
      "Dữ liệu không đi theo"
     ]
    ]
   ]
  },
  {
   "id": "c6-bai-4",
   "number": 4,
   "type": "lesson",
   "title": "Đăng và góp ý",
   "description": "Cho người thật dùng thử.",
   "game": "c6plan",
   "cmd": "dang",
   "quizTitle": "Câu hỏi ôn",
   "quiz": [
    [
     "Trước khi đăng?",
     "Soát key, mật khẩu",
     "Repo công khai ai cũng đọc.",
     [
      "Đăng luôn",
      "Soát key, mật khẩu"
     ]
    ],
    [
     "Xin góp ý hay nhất?",
     "Xem họ dùng thử",
     "Thấy chỗ họ khựng lại.",
     [
      "Xem họ dùng thử",
      "Hỏi app có hay không"
     ]
    ],
    [
     "Người thử đang khựng, bạn?",
     "Ngồi xem, ghi lại",
     "Đừng giải thích hộ.",
     [
      "Chỉ hộ ngay",
      "Ngồi xem, ghi lại"
     ]
    ],
    [
     "Được 6 góp ý thì?",
     "Chọn 1 việc cản trở nhất",
     "Sửa từng việc mới kiểm soát được.",
     [
      "Chọn 1 việc cản trở nhất",
      "Làm cả 6"
     ]
    ],
    [
     "Đăng bằng gì cho web thuần?",
     "GitHub Pages",
     "Phát file tĩnh miễn phí.",
     [
      "Gửi file zip",
      "GitHub Pages"
     ]
    ]
   ]
  },
  {
   "id": "c6-boss",
   "number": 5,
   "type": "boss",
   "title": "Boss cuối chương 6",
   "description": "Đi hết vòng từ ý tưởng đến link chạy được.",
   "rounds": [
    [
     "Bắt đầu từ đâu?",
     "Viết PRD nhỏ",
     "Viết code ngay"
    ],
    [
     "Làm gì trước?",
     "Một lát dùng được",
     "Trang trí"
    ],
    [
     "Tải lại mất dữ liệu?",
     "Lưu localStorage",
     "Dặn đừng tải lại"
    ],
    [
     "App chạy rồi?",
     "Đăng và xem người thật dùng",
     "Cất trong máy"
    ]
   ],
   "intro": "Boss Bỏ Dở tới. Đi hết vòng để hạ nó.",
   "win": "💥 Boss gục! Bạn đã làm được app đầu tiên."
  }
 ]
});
{
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const list = COURSE_DATA.chapters.find((c) => c.number === 6).items;
  list.slice(0, 4).forEach((item, i) => {
    const [term, what, why] = C6_INFO[i];
    const [like, bad, good, tip] = C6_MORE[i];
    item.content = `<h2>${term}</h2><p>${what}</p><h3>Hình dung trong quán</h3><p>${like}</p>
<h3>Vì sao quan trọng?</h3><p>${why}</p><h3>Ví dụ</h3><p>❌ Chưa tốt: ${bad}</p><p>✅ Tốt hơn: ${good}</p>
<h3>Mẹo nhớ</h3><p>${tip}</p>
<h3>Câu lệnh mẫu</h3><pre class="c2-prompt">${esc(C6_PROMPTS[i])}</pre><button type="button" class="c2-copy">Sao chép câu lệnh</button>
<h2>Bài tập</h2><p>Bấm một dòng lệnh để trả lời. Đây là lệnh giả của trò chơi.</p><div id="scene" class="c2"></div>`;
  });
  list[4].content = `<p>Trả lời đúng 4 lượt để hạ boss.</p><div id="scene" class="c2"></div>`;
}

// Đảm bảo hoạt động tốt trong trình duyệt lẫn môi trường kiểm tra nếu cần
if (typeof window !== "undefined") {
  window.COURSE_DATA = COURSE_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = COURSE_DATA;
}
