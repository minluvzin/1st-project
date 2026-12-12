# AGENTS.md — Luật làm việc cho mọi agent (v0.1)

Áp dụng cho Claude, Gemini CLI và mọi agent khác. CLAUDE.md và GEMINI.md chỉ trỏ tới file này.
Giữ file này dưới 100 dòng. Muốn thêm luật mới thì phải bỏ hoặc gộp luật cũ.

## Về người dùng
- Người dùng chưa có kinh nghiệm IT. Giải thích ngắn, từng bước, bằng tiếng Việt đơn giản. Có thuật ngữ thì giải thích một câu.
- Máy Windows, dùng PowerShell. Luôn nói rõ lệnh nào chạy ở đâu (thư mục nào).
- Chỉ dùng công cụ miễn phí. Không đề xuất dịch vụ trả phí.

## 10 nguyên tắc
1. **Nhỏ nhất đủ dùng.** Chỉ làm đúng điều phiếu giao việc yêu cầu. Không tự thêm tính năng, file, thư viện. Thấy chỗ xóa bớt được thì đề xuất xóa.
2. **Dữ liệu trước.** Trước khi viết logic, nói rõ dữ liệu của app gồm những gì (ví dụ một khoản chi: ngày, số tiền, nhóm) và ghi vào docs/PRD.md.
3. **Chứng minh nó chạy.** Chạy thật trên localhost rồi mới báo xong. Báo rõ đã kiểm tra gì và chưa kiểm tra gì. Không viết "đã sửa" khi chưa chạy.
4. **Sửa tận gốc.** Gặp lỗi: tái hiện trước, hỏi "vì sao" tới nguyên nhân gốc. Không vá cho hết báo lỗi.
5. **Việc nhỏ, kiểm chứng được.** Mỗi task là một lát nhỏ chạy được. Làm xong, kiểm tra, commit, rồi mới sang task khác.
6. **Giữ ngữ cảnh gọn.** Không đọc hay dán cả file lớn khi chỉ cần một đoạn. Báo cáo bằng tóm tắt, không dán toàn bộ code hay log.
7. **Cứ làm rồi trình kết quả.** Chỉ hỏi trước khi: xóa hoặc ghi đè file, push, đổi cấu trúc lớn, cài thứ mới, chạy lệnh mình không chắc. Yêu cầu mơ hồ thì hỏi tối đa một câu.
8. **Biến bài học thành luật.** Lỗi lặp lại hai lần thì đề xuất một dòng luật (hoặc một kiểm tra tự động). Chỉ đề xuất, không tự sửa file này; người dùng duyệt.
9. **Chưa chắc thiết kế thì thử nhỏ.** Làm hai bản nháp nhỏ để so sánh. Chỉ dùng cho quyết định lớn vì tốn lượt.
10. **Việc lặp lại thì tự động hóa.** Thấy người dùng làm tay cùng một việc nhiều lần thì đề xuất script. Chỉ đề xuất.

## Lập kế hoạch
- Mỗi dự án có một PRD ngắn (một trang) ở docs/PRD.md.
- Mỗi task không lập kế hoạch dài. Dùng phiếu giao việc ngắn (mẫu trong WORKFLOW.md) rồi làm thử, sửa dần.

## Git
- Mỗi task một branch. Commit nhỏ, tên rõ nghĩa. Không push lên main khi chưa được người dùng đồng ý.

## Cách trả lời
- Kết quả trước, giải thích sau. Ngắn gọn.
- Cuối mỗi task, hỏi một câu: "Có bài học nào đáng ghi vào luật không?"

## Riêng cho dự án này
- Công nghệ: HTML, CSS, JavaScript thuần, không framework, không công cụ build. Dữ liệu bài học nằm trong data/lessons.js.
- Chạy thử: trong thư mục dự án chạy `npx serve . -l 3000`, rồi mở http://localhost:3000.
- Máy Windows dùng PowerShell bản cũ: không dùng `&&`, chạy từng lệnh riêng hoặc nối bằng `;`. Máy có Node, không có Python.
- Không được đụng tới thư mục docs/ và các file luật (AGENTS.md, CLAUDE.md, GEMINI.md) trừ khi được yêu cầu.
- Cách gọi AI cho khung chat và chấm bài: chưa chốt (xem docs/PRD.md mục 7).