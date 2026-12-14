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
<p>Đi ăn phở, bạn ngồi ở sảnh, gọi món, rồi chờ. Bạn không cần vào bếp. Trang web cũng chia như vậy.</p>
<h2>Xem một lần gọi món</h2><p>Bấm “Bước tiếp” và để ý khu nào sáng lên. Bạn cũng có thể bấm vào bàn, phiếu và quầy bếp.</p>
<div id="scene"></div>
<h2>Ba từ cần nhớ</h2>
<ul><li><b>Frontend</b> (sảnh): phần bạn nhìn thấy và bấm được, như chữ, nút, ô nhập.</li>
<li><b>Backend</b> (bếp): phần chạy phía sau, nhận yêu cầu, xử lý, lưu dữ liệu.</li>
<li><b>API</b> (cửa gọi món): đường để hai bên gửi yêu cầu và trả kết quả.</li></ul>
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
<p><b>Terminal</b> là cửa sổ để bạn gõ lệnh, bảo máy tính làm việc. Trên Windows, bạn dùng PowerShell.</p>
<p><b>Localhost</b> là trang web chạy thử ngay trên máy bạn, người ngoài chưa vào được. Giống nấu thử ở nhà trước khi mở quán.</p>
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
        description: "Nơi lưu trữ mã nguồn và quản lý lịch sử các lần chỉnh sửa.",
        quizTitle: "Bài tập nhỏ",
        quiz: [
          ["Lệnh nào để xem file nào vừa thay đổi?","git status","",["git push","git status","git commit"]],
          ["Commit xong thì GitHub đã có bản mới chưa?","Chưa, còn phải push","",["Có rồi","Chưa, còn phải push"]],
          ["Repo là gì?","Thư mục dự án có lịch sử","",["Một trang web","Thư mục dự án có lịch sử","Một lỗi"]],
          ["Thứ gì không nên đưa lên GitHub?","Mật khẩu","",["File index.html","Mật khẩu","File README"]]
        ],
        content: "<p><b>Repo</b> là thư mục dự án có ghi lại lịch sử chỉnh sửa. <b>GitHub</b> là nơi giữ một bản repo trên mạng. Công cụ ghi lịch sử tên là <b>Git</b>.</p>\n<h2>Bốn lệnh hay dùng</h2><ul><li><code>git status</code>: xem file nào vừa thay đổi.</li><li><code>git add ten-file</code>: chọn file muốn lưu.</li><li><code>git commit -m \"ghi chú\"</code>: lưu một mốc trên máy.</li><li><code>git push</code>: đẩy các mốc đã lưu lên GitHub.</li></ul>\n<p>Commit giống lưu màn trong trò chơi: làm hỏng thì còn mốc để quay về.</p><h2>Lưu ý</h2><p>Không đưa mật khẩu hay mã bí mật (API key) lên GitHub.</p>"
      },
      {
        id: "bai-4",
        number: 4,
        title: "Bug",
        type: "lesson",
        description: "Lỗi phần mềm là gì và cách tư duy đúng khi gặp lỗi.",
        quizTitle: "Bài tập nhỏ",
        quiz: [
          ["Gặp lỗi, việc đầu tiên nên làm là gì?","Làm lại để thấy lỗi","",["Xoá hết làm lại","Làm lại để thấy lỗi","Bỏ qua"]],
          ["Câu báo lỗi nào tốt hơn?","Bấm Lưu thì chữ biến mất","",["Web hỏng rồi","Bấm Lưu thì chữ biến mất"]],
          ["Sửa xong thì làm gì?","Thử lại đúng thao tác cũ","",["Báo xong luôn","Thử lại đúng thao tác cũ"]],
          ["Dòng báo lỗi màu đỏ thì nên làm gì?","Chép lại gửi cho người giúp","",["Đóng cửa sổ","Chép lại gửi cho người giúp"]]
        ],
        content: "<p><b>Bug</b> là lỗi: phần mềm làm khác với điều bạn muốn. Ai làm phần mềm cũng gặp.</p>\n<h2>Gặp lỗi thì làm gì?</h2><ul><li>Làm lại để thấy lỗi xảy ra lần nữa.</li><li>Đọc dòng báo lỗi và chụp màn hình.</li><li>Tìm nguyên nhân rồi mới sửa.</li><li>Sửa xong, thử lại đúng thao tác cũ.</li></ul>\n<h2>Cách báo lỗi cho AI</h2><p>Nói đủ 3 ý: <b>bạn đã làm gì</b>, <b>bạn mong thấy gì</b>, <b>thực tế thấy gì</b>.</p><p>Ví dụ: “Tôi bấm Bài 1. Tôi mong thấy bài học. Trang lại báo 404.”</p>"
      },
      {
        id: "bai-5",
        number: 5,
        title: "Thực hành tổng hợp",
        type: "lesson",
        description: "Ôn tập và kết nối các khái niệm đã học để sẵn sàng chiến boss.",
        quizTitle: "Bài tập nhỏ",
        quiz: [
          ["Chữ trên nút bị sai chính tả thuộc phần nào?","Frontend","",["Frontend","API","Backend"]],
          ["Lệnh nào bật máy chủ chạy thử?","npx serve . -l 3000","",["git push","npx serve . -l 3000","cd"]],
          ["Muốn đẩy mốc đã lưu lên GitHub?","git push","",["git push","git status"]],
          ["Trang báo 404 khi chạy thử, nên kiểm tra gì trước?","Địa chỉ và thư mục đang đứng","",["Màu nền","Địa chỉ và thư mục đang đứng"]],
          ["Bạn bè có mở được localhost trên máy bạn từ nhà họ không?","Không","",["Có","Không"]]
        ],
        content: "<p>Ôn nhanh trước khi đấu boss.</p><ul><li><b>Frontend</b> là phần nhìn thấy, <b>Backend</b> xử lý phía sau, <b>API</b> nối hai bên.</li><li><b>Terminal</b> để gõ lệnh, <b>localhost</b> để chạy thử trên máy.</li><li><b>Repo</b> giữ dự án và lịch sử, <b>GitHub</b> giữ bản trên mạng.</li><li><b>Bug</b>: làm lại, tìm nguyên nhân, sửa, thử lại.</li></ul>"
      },
      {
        id: "boss-1",
        number: 6,
        title: "Boss cuối chương 1",
        type: "boss",
        description: "Thử thách lớn: Tạo trang web hoàn chỉnh đầu tiên và chạy trên localhost.",
        content: "<p>Con Bug chặn cửa chương 1. Làm xong 5 nhiệm vụ để hạ nó.</p>"
      }
    ]
  }
};

// Đảm bảo hoạt động tốt trong trình duyệt lẫn môi trường kiểm tra nếu cần
if (typeof window !== "undefined") {
  window.COURSE_DATA = COURSE_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = COURSE_DATA;
}
