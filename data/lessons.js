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
        placeholder: "Nội dung bài học 'Terminal và Localhost' đang được biên soạn..."
      },
      {
        id: "bai-3",
        number: 3,
        title: "Repo và GitHub",
        type: "lesson",
        description: "Nơi lưu trữ mã nguồn và quản lý lịch sử các lần chỉnh sửa.",
        placeholder: "Nội dung bài học 'Repo và GitHub' đang được biên soạn..."
      },
      {
        id: "bai-4",
        number: 4,
        title: "Bug",
        type: "lesson",
        description: "Lỗi phần mềm là gì và cách tư duy đúng khi gặp lỗi.",
        placeholder: "Nội dung bài học 'Bug' đang được biên soạn..."
      },
      {
        id: "bai-5",
        number: 5,
        title: "Thực hành tổng hợp",
        type: "lesson",
        description: "Ôn tập và kết nối các khái niệm đã học để sẵn sàng chiến boss.",
        placeholder: "Nội dung bài học 'Thực hành tổng hợp' đang được biên soạn..."
      },
      {
        id: "boss-1",
        number: 6,
        title: "Boss cuối chương 1",
        type: "boss",
        description: "Thử thách lớn: Tạo trang web hoàn chỉnh đầu tiên và chạy trên localhost.",
        placeholder: "Nội dung thử thách 'Boss cuối chương 1' đang được biên soạn..."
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
