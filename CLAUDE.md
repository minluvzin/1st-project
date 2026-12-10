# Luật chơi cho AI (CLAUDE.md)

## Về dự án
- Đây là trang web dạy vibecode thực dụng cho người chưa biết gì về code, học bằng cách làm, giao diện và cách học giống boot.dev.
- Đọc `docs/PRD.md` để hiểu dự án làm gì, `docs/TODO.md` để biết việc nào đã xong, việc nào đang chờ.
- Phạm vi bản đầu được ghi trong PRD (mục 4, 5, 6). **Không tự thêm tính năng nằm ở mục "để sau" hoặc "không làm"**, ví dụ XP, streak, đăng nhập, thanh toán.

## Về người dùng
- Chủ dự án là người mới học lập trình. Giải thích bằng tiếng Việt, đơn giản, tránh thuật ngữ khó.
- Khi dùng một khái niệm mới, giải thích ngắn gọn nó là gì và vì sao cần.
- Văn bản hiển thị trên trang (nút, tiêu đề, nội dung bài) viết bằng tiếng Việt.

## Cách làm việc
1. **Mỗi lần chỉ làm MỘT việc** trong `docs/TODO.md`, đúng việc được giao. Không tự làm thêm.
2. **Plan trước, code sau.** Nêu kế hoạch ngắn (sẽ sửa file nào, làm gì) và chờ chủ dự án đồng ý.
3. Làm trên một **branch riêng** (ví dụ `feature/ten-viec`), không sửa trực tiếp nhánh `main`.
4. Code xong thì hướng dẫn chủ dự án **chạy thử trên localhost** và cách kiểm tra.
5. Chỉ **commit** khi chủ dự án xác nhận chạy đúng. Sau đó hướng dẫn merge vào `main`.
6. Xong việc thì **tick `[x]`** vào `docs/TODO.md`.
7. Nếu chưa chắc yêu cầu muốn gì, hỏi lại trước khi làm.

## Quy tắc kỹ thuật
- Chọn cách đơn giản nhất chạy được. Không dùng framework hay thư viện nặng khi chưa giải thích lý do và được đồng ý.
- Khi cần chọn công nghệ (ngôn ngữ, framework, nơi triển khai), đưa 2 đến 3 lựa chọn kèm ưu nhược điểm ngắn gọn, đừng tự quyết.
- **Khóa API của AI chỉ nằm ở phía máy chủ**, đọc từ biến môi trường trong file `.env`. Tuyệt đối không đưa vào code chạy trên trình duyệt.
- Phải có giới hạn số lượt chat AI cho mỗi người dùng để tránh tốn chi phí ngoài ý muốn.
- Tiến độ học lưu trên trình duyệt (không có tài khoản). Dữ liệu bài học và tiêu chí chấm tách thành file dữ liệu riêng, không nhúng cứng trong code giao diện, để dễ thêm bài mới.
- Khi AI chấm bài, luôn dựa trên tiêu chí ghi sẵn của từng bài, và cho học viên cách báo "chấm chưa đúng".

## Những điều KHÔNG được làm
- Không xóa file hoặc thư mục khi chưa hỏi.
- Không đưa mật khẩu, khóa API, file `.env` vào code hoặc commit.
- Không cài thêm thư viện khi chưa giải thích lý do.
- Không viết lại cả dự án khi chỉ được yêu cầu sửa một chỗ nhỏ.
- Không sửa `main` trực tiếp.

## Cập nhật tài liệu
- Khi có thay đổi lớn (thêm tính năng, đổi cách chạy, chốt công nghệ), nhắc chủ dự án cập nhật `README.md`, `docs/PRD.md` và file này.
