# PRD — Khóa học Vibecode cho người chưa biết gì (v0.1)

## 1. Dự án làm gì, cho ai
Một website học vibecode cho người chưa biết gì về code. Mỗi bài có một cảnh **nhà hàng tương tác** để nhìn và bấm vào (hình dung thuật ngữ), rồi một phần **thực hành với khung chat AI** và AI chấm đạt/không đạt. Bản đầu dành cho chính tôi và vài người bạn thử.

## 2. Vấn đề nó giải quyết
Đọc chữ về thuật ngữ vibecode (frontend, backend, repo, terminal...) khó hình dung. Cần thứ nhìn thấy, bấm được và làm thử ngay.

## 3. Dữ liệu của app
- **Bài học:** mã bài, chương, tiêu đề, thuật ngữ chính, nội dung giải thích, khu vực nhà hàng được tô sáng, đề thực hành, tiêu chí chấm.
- **Tiến độ (lưu trong trình duyệt, không đăng nhập):** bài nào đã hoàn thành, boss đã đạt chưa.
- **Lịch sử chat:** v1 không lưu, mỗi bài chat bắt đầu mới.

## 4. Bản v1 PHẢI có
- Chương 1 gồm 5 bài: (1) Frontend và Backend, (2) Terminal và Localhost, (3) Repo và GitHub, (4) Bug, (5) Thực hành tổng hợp; cộng 1 boss cuối chương.
- Cảnh nhà hàng tương tác: bấm vào từng khu thì hiện thuật ngữ tương ứng (gợi ý ban đầu: phòng khách = frontend, bếp = backend, kho = database, phiếu gọi món = API, sổ công thức = repo; cần đối chiếu với cách bài viết gốc ví von).
- Khung chat AI để thực hành, AI chấm đạt/không đạt kèm phản hồi.
- Lộ trình bài học với thanh tiến độ.
- Lưu tiến độ trong trình duyệt.

## 5. Để sau (chưa làm ở v1)
- Các chương sau (API, MCP, skill, agent, plan mode, /grill-me, PRD...).
- Tài khoản đăng nhập, lưu tiến độ giữa các thiết bị.
- XP, level, chuỗi ngày học.
- Lưu lịch sử chat.

## 6. Xong v1 khi
- Đã hoàn thành Chương 1 (5 bài + Boss), hệ thống chat AI thực tế, và cơ chế chấm bài tự động. Người dùng đã có thể học hết chương 1 và vượt qua Boss.

## 7. Câu hỏi mở (cần chốt trước khi nối AI thật)
- **Cách gọi AI cho khung chat và chấm bài:** cần dùng một dịch vụ AI miễn phí. Khóa API đặt thẳng trong trang web thì lộ ra; cần một cách an toàn (ví dụ qua một lớp trung gian miễn phí). Hạn mức miễn phí cần kiểm tra lại trước khi chọn.
- **Nội dung thật của từng bài:** viết bằng lời mới dựa trên chủ đề trong bài viết gốc, đối chiếu khi cần.
- **Boss cuối chương 1:** gợi ý là học viên nhờ AI tạo trang web một nút bấm, chạy trên localhost rồi dán kết quả cho AI chấm.
