# AGENTS.md – Luật làm việc chung cho mọi AI

Áp dụng cho Gemini CLI, OpenCode, Claude và mọi agent khác. Giữ file này dưới 100 dòng.

## Về dự án & Người dùng
- Dự án: Trang web dạy vibecode thực dụng cho người chưa biết code (học bằng cách làm, giống boot.dev).
- Đọc `docs/PRD.md` (mục tiêu, phạm vi) và `docs/TODO.md` (việc đã xong / đang chờ) trước khi làm.
- Người dùng chưa có kinh nghiệm IT: giải thích bằng tiếng Việt đơn giản, ngắn gọn, có thuật ngữ mới thì giải thích một câu. Văn bản hiển thị trên web viết bằng tiếng Việt.
- Khi viết giải thích thuật ngữ trong bài học: giải thích thuật ngữ cô đọng, đúng giáo trình trước, rồi mới lấy ví dụ tương ứng trong nhà hàng.
- Máy Windows dùng PowerShell bản cũ: không dùng `&&`, chạy từng lệnh riêng hoặc nối bằng `;`. Máy có Node, không có Python.

## 10 nguyên tắc làm việc
1. **Nhỏ nhất đủ dùng.** Chỉ làm đúng 1 việc trong `docs/TODO.md` được giao. Không tự thêm tính năng nằm ở mục "để sau" hoặc "không làm" (XP, streak, đăng nhập, thanh toán).
2. **Plan trước, code sau.** Nêu kế hoạch ngắn (sửa file nào, làm gì) và chờ chủ dự án đồng ý.
3. **Dữ liệu trước & Tách biệt.** Dữ liệu bài học nằm trong `data/lessons.js`, không nhúng cứng vào giao diện. Tiến độ lưu trên trình duyệt.
4. **Chứng minh nó chạy.** Chạy thử bằng `npx serve . -l 3000` tại `http://localhost:3000` và chỉ cách kiểm tra rồi mới báo xong.
5. **Sửa tận gốc.** Tái hiện lỗi trước, tìm nguyên nhân gốc, không viết lại cả dự án khi chỉ sửa chỗ nhỏ.
6. **Giữ ngữ cảnh gọn.** Không đọc/dán cả file lớn khi chỉ cần một đoạn. Khi cuộc trò chuyện quá dài, hãy gợi ý người dùng dùng `/compact`.
7. **An toàn & Bảo mật.** Không xóa file khi chưa hỏi. Không đưa mật khẩu, API key, file `.env` vào code hay commit.
8. **Git chuẩn.** Mỗi task một branch riêng (`feature/ten-viec`), không sửa trực tiếp `main`. Chỉ commit khi đã chạy thử đúng.
9. **Cập nhật tiến độ & Bàn giao.** Xong việc thì tick `[x]` vào `docs/TODO.md`. Khi người dùng gõ `/handoff` hoặc đổi AI, ghi lại trạng thái hiện tại vào `docs/HANDOFF.md`.
10. **Biến bài học thành luật.** Lỗi lặp lại 2 lần thì đề xuất thêm 1 dòng luật, chờ người dùng duyệt.

## Cách trả lời
- Kết quả trước, giải thích sau. Ngắn gọn.
- Cuối mỗi task, hỏi một câu: "Có bài học nào đáng ghi vào luật không?"