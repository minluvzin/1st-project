# TODO

Làm tuần tự. Mỗi task là một lát nhỏ chạy được. Làm phần giả lập trước, nối AI thật sau, để không tốn lượt miễn phí khi còn đang dựng khung.

- [x] 1. Khung trang: trang chủ, danh sách chương 1 (5 bài + boss) với thanh tiến độ. Dữ liệu bài học đặt trong một file riêng, nội dung tạm là chữ giữ chỗ.
- [x] 2. Cảnh nhà hàng tương tác (một hình đơn giản): bấm vào từng khu thì hiện tên thuật ngữ và một câu giải thích.
- [x] 3. Bài 1 (Frontend và Backend) hoàn chỉnh: nội dung, cảnh nhà hàng, nút "đã hiểu" lưu tiến độ trong trình duyệt.
- [ ] 4. (TẠM HOÃN, chưa có trong code) Khung chat AI đã kết nối với AI thật.
- [ ] 5. (TẠM HOÃN, chưa có trong code) Đã chốt và kết nối AI thật vào khung chat.
- [ ] 6. (TẠM HOÃN, chưa có trong code) AI chấm bài thực hành của bài 1 hoàn tất.
- [x] 7. Đã hoàn thành các bài 2, 3, 4, 5 của chương 1.
- [x] 8. Boss cuối chương 1 hoàn tất.
- [x] 10. Hoàn thành Chương 2: Cửa sổ PowerShell (bài 1-4) và trận đấu Boss.
- [x] 11. Chuẩn bị nội dung và khung cho Chương 3.

## Các chương còn lại
Làm từ trên xuống. Chủ dự án đã chọn làm Chương 7 trước; mục 4, 5, 6 ở trên tạm hoãn.

- [ ] 16. Chương 7: Dùng AI miễn phí của Google để tự đánh giá sản phẩm (LÀM NGAY, chờ duyệt phương án). Không cần API key, không cần máy chủ.
- [ ] 12. Chương 4: Đưa app lên mạng (chờ duyệt bản xem thử docs/xemthu/chuong4-xemthu.html). Bài: nhánh Git; .env; deploy GitHub Pages; Boss.
- [ ] 13. Cho 1–2 người chưa biết code chơi thử, sửa chỗ họ kẹt.
- [ ] 14. Chương 5: Khi app bị lỗi (đề xuất). Bài: đọc báo lỗi; Console F12; tái hiện lỗi; báo lỗi cho AI; Boss.
- [ ] 15. Chương 6: Tự làm app ghi chi tiêu (đề xuất). Bài: ý tưởng và PRD; chia TODO; localStorage; deploy và xin góp ý; Boss.

### Mẫu và cách làm Chương 4–6
- Mỗi bài: giải thích chi tiết (ví dụ quán, vì sao quan trọng, ví dụ tốt/chưa tốt), bài tập PowerShell kiểu pixel, 5 câu ôn. Boss pixel 4 lượt, 3 mạng.
- Phương án, duyệt, xem thử, duyệt, rồi mới vào code trên nhánh feature/chuong-N.
- Dữ liệu trong data/lessons.js (theo mẫu Chương 3): mã c4-bai-1, c4-boss; khoá C2_CHAT có tiền tố chương (c4order); boss có rounds, intro, win.
- js/lesson.js đang nhận /^c[23]-/: thêm chương mới thì sửa thành /^c[2-9]-/.
- Giữ mã bài cũ và khoá vibecode_progress.
- Kiểm tra bằng cách chơi hết bài và Boss trên localhost, không chỉ node --check.

## Bài học tới giờ
(Ghi ngắn bài học đáng đưa vào AGENTS.md.)
-làm bản xem thử và duyệt phương án trước, rồi mới đưa code vào dự án.
