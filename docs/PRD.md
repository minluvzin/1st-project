# PRD – Trang học vibecode thực dụng

> Bản nháp, tổng hợp từ các câu trả lời của bạn. Chỗ nào chưa đúng ý thì sửa trực tiếp.

## 1. Ý tưởng trong một câu
Một trang web dạy vibecode cho người chưa biết gì về code, học bằng cách làm giống boot.dev, nhưng mục tiêu là thực dụng: học viên biết dùng AI để tự biến ý tưởng thành công cụ, theo quy trình làm việc cụ thể (xem mục 9).

## 2. Vấn đề cần giải quyết
Người mới muốn tự làm công cụ bằng AI nhưng không biết bắt đầu từ đâu, không có quy trình, nên dễ giao việc quá lớn, để AI làm lan man và mất kiểm soát khi code hỏng.

## 3. Người dùng
- Bản đầu: chính bạn và vài người bạn dùng thử.
- Đối tượng học: người chưa biết gì về code.

## 4. Tính năng bắt buộc (bản đầu tiên)
- Lộ trình bài học và thanh tiến độ.
- Trang bài học: nội dung ngắn kèm khung chat AI ngay trong trang. Học viên ra lệnh và thấy kết quả tại chỗ.
- AI chấm kết quả theo tiêu chí của từng bài và góp ý.
- Bài thử thách cuối chương (boss).
- Lưu tiến độ ngay trên trình duyệt, không cần đăng nhập.
- Khóa đầu tiên: học viên tự làm ra một công cụ nhỏ dùng được (ví dụ theo dõi chi tiêu hoặc danh sách việc).

## 5. Tính năng để sau
- Điểm kinh nghiệm (XP) và cấp độ.
- Chuỗi ngày học liên tiếp (streak).
- Đăng nhập bằng email, đồng bộ tiến độ giữa nhiều máy.
- Mở công khai cho nhiều người, thanh toán.

## 6. Việc KHÔNG làm (ở bản đầu)
- Không có tài khoản người dùng.
- Không có thanh toán.
- Không làm nhiều khóa học cùng lúc, chỉ một khóa đầu.

## 7. Thế nào là "xong"?
Một người bạn chưa biết code vào trang, học hết khóa đầu, qua bài boss, và có trong tay một công cụ nhỏ chạy được. Tải lại trang thì tiến độ vẫn còn.

## 8. Công nghệ dự kiến (đề xuất, chưa chốt)
Một trang web đơn giản kèm một máy chủ nhỏ để gọi AI. Nhờ AI đề xuất cách đơn giản nhất khi bắt đầu làm.

## 9. Quy trình làm việc mà trang dạy
1. Mỗi dự án một thư mục, một repo trên GitHub.
2. Làm rõ ý tưởng bằng cách để AI phỏng vấn, chốt thành `docs/PRD.md`.
3. Viết `CLAUDE.md` để AI nắm luật chơi của dự án.
4. Chia việc thành danh sách trong `docs/TODO.md`, mỗi việc một checkbox, mỗi lần chỉ giao AI một việc.
5. Với từng việc: Plan → làm trên branch → test trên localhost → commit → merge.
6. Xong việc thì tick vào TODO, rồi mở chat mới cho việc tiếp theo.
7. Định kỳ bảo AI cập nhật `README.md` và `CLAUDE.md`.

## 10. Lưu ý kỹ thuật và rủi ro
- Khóa API của AI phải nằm ở phía máy chủ, không để trong code chạy trên trình duyệt.
- Mỗi lượt chat tốn chi phí, nên đặt giới hạn số lượt mỗi người.
- Mỗi bài cần tiêu chí chấm cụ thể để AI chấm ổn định.
- AI chấm có thể sai, cần nút báo "chấm chưa đúng" hoặc cho thử lại.
- Đổi máy hoặc xóa dữ liệu trình duyệt sẽ mất tiến độ.

## 11. Câu hỏi còn mở
- Trang viết bằng tiếng Việt hoàn toàn? một vài thuật ngữ nên dùng tiếng anh thì giữ 
- Khóa đầu có bao nhiêu bài và mỗi bài dạy gì? hãy giúp người đọc hình dung ra các công cụ có chức năng và nhiệm vụ gì trong bức tranh tổng thể
- Dùng công cụ AI nào, và triển khai (hosting) ở đâu? tôi cũng không biết, tôi không có kinh nghiệm mà, bạn gợi ý luôn đi dựa theo tiêu chí của tôi
