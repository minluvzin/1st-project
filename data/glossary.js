/**
 * Dữ liệu Từ điển thuật ngữ Chương 1–6.
 * Mỗi thuật ngữ giải thích cô đọng trong 1 câu.
 */
const GLOSSARY_DATA = [
  {
    chapter: "Chương 1: Khởi động cùng Vibecode",
    terms: [
      ["Frontend", "Phần giao diện của trang web mà người dùng trực tiếp nhìn thấy và bấm vào."],
      ["Backend", "Phần hệ thống chạy phía sau trên máy chủ để xử lý yêu cầu và dữ liệu."],
      ["API", "Cầu nối giúp Frontend và Backend gửi yêu cầu và trả kết quả cho nhau."],
      ["Terminal", "Cửa sổ gõ lệnh bằng chữ để ra lệnh trực tiếp cho máy tính (trên Windows là PowerShell)."],
      ["Localhost", "Địa chỉ chạy thử trang web ngay trên máy của bạn mà người ngoài chưa truy cập được."],
      ["Repo", "Thư mục dự án có lưu lại lịch sử mọi lần chỉnh sửa."],
      ["Git", "Công cụ ghi nhớ và quản lý lịch sử các mốc chỉnh sửa trên máy tính."],
      ["GitHub", "Dịch vụ lưu trữ bản sao repo trên mạng để cất giữ và chia sẻ."],
      ["Database", "Kho lưu trữ dữ liệu lâu dài của phần mềm để tắt máy mở lại vẫn còn."],
      ["Bug", "Lỗi khiến phần mềm chạy sai hoặc làm khác với mong muốn."]
    ]
  },
  {
    chapter: "Chương 2: Giao việc cho AI",
    terms: [
      ["Prompt", "Câu yêu cầu bạn viết để giao việc rõ ràng cho AI làm theo."],
      ["PRD", "Bản mô tả ngắn gọn mục tiêu, đối tượng và phạm vi tính năng của sản phẩm."],
      ["/grill-me", "Lệnh nhờ AI hỏi vặn ngược lại bạn cho đến khi ý tưởng thật rõ ràng."],
      ["TODO / Task", "Danh sách chia nhỏ công việc thành từng bước cụ thể để làm và kiểm tra từng phần."],
      ["Plan mode", "Chế độ bắt AI trình bày kế hoạch từng bước để bạn duyệt trước khi sửa code."],
      ["AGENTS.md", "Tệp nội quy chung để AI đọc và tuân thủ xuyên suốt dự án."]
    ]
  },
  {
    chapter: "Chương 3: Đồ nghề của AI",
    terms: [
      ["API Key", "Mã khóa bí mật dùng để xác thực khi gọi dịch vụ AI hoặc dữ liệu bên ngoài."],
      ["Agent", "Trợ lý AI có khả năng tự đọc file, chạy lệnh và chỉnh sửa code để hoàn thành mục tiêu."],
      ["Skill", "Tài liệu hướng dẫn chuyên môn đóng gói sẵn để AI biết cách làm chuẩn một loại việc."],
      ["MCP", "Chuẩn kết nối giúp AI giao tiếp an toàn với công cụ và dữ liệu bên ngoài."]
    ]
  },
  {
    chapter: "Chương 4: Đưa app lên mạng",
    terms: [
      ["Branch (Nhánh Git)", "Không gian làm việc tách riêng để thử nghiệm tính năng mới mà không làm hỏng bản chính."],
      ["File .env", "Tệp lưu giữ mật khẩu và API key bí mật trên máy, không bao giờ đẩy lên GitHub."],
      ["Deploy", "Quá trình đưa trang web từ máy cá nhân lên mạng Internet để mọi người dùng được."]
    ]
  },
  {
    chapter: "Chương 5: Khi app bị lỗi",
    terms: [
      ["Dòng báo lỗi", "Thông báo do hệ thống in ra chỉ rõ tên lỗi và vị trí file đang gặp sự cố."],
      ["Console", "Bảng nhật ký của trình duyệt giúp xem lỗi chạy ngầm khi trang web trục trặc."],
      ["Tái hiện lỗi", "Thực hiện lại đúng các bước cũ để thấy lỗi xảy ra chắc chắn trước khi sửa."]
    ]
  },
  {
    chapter: "Chương 6: Tự làm app đầu tiên",
    terms: [
      ["Lát cắt nhỏ", "Phiên bản tối giản nhất nhưng chạy được trọn vẹn một tính năng chính."],
      ["localStorage", "Bộ nhớ cục bộ ngay trong trình duyệt giúp lưu dữ liệu đơn giản mà chưa cần máy chủ."]
    ]
  }
];
