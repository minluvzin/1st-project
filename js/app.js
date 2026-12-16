/**
 * Logic hiển thị trang chủ và thanh tiến độ học tập
 */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof COURSE_DATA === "undefined") {
    console.error("Không tìm thấy dữ liệu khóa học (COURSE_DATA).");
    return;
  }

  // Khóa lưu trữ tiến độ trong localStorage
  const STORAGE_KEY = "vibecode_progress";

  /**
   * Đọc danh sách ID các bài đã hoàn thành từ localStorage
   * @returns {string[]} Mảng ID các bài đã hoàn thành
   */
  function getCompletedLessonIds() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      console.warn("Lỗi khi đọc dữ liệu từ localStorage:", err);
      return [];
    }
  }

  /**
   * Tránh lỗi bảo mật khi chèn text vào HTML (XSS prevention)
   */
  function escapeHtml(str) {
    if (!str) return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // 1. Cập nhật thông tin tiêu đề khóa học và chương
  const courseTitleEl = document.getElementById("course-title");
  const courseSubtitleEl = document.getElementById("course-subtitle");
  const chapterBadgeEl = document.getElementById("chapter-badge");
  const chapterTitleEl = document.getElementById("chapter-title");
  const chapterDescEl = document.getElementById("chapter-desc");

  if (courseTitleEl && COURSE_DATA.courseTitle) {
    courseTitleEl.textContent = COURSE_DATA.courseTitle;
  }
  if (courseSubtitleEl && COURSE_DATA.courseSubtitle) {
    courseSubtitleEl.textContent = COURSE_DATA.courseSubtitle;
  }

  const chapter = COURSE_DATA.chapter;
  if (chapterBadgeEl && chapter.number) {
    chapterBadgeEl.textContent = `Chương ${chapter.number}`;
  }
  if (chapterTitleEl && chapter.title) {
    chapterTitleEl.textContent = chapter.title;
  }
  if (chapterDescEl && chapter.description) {
    chapterDescEl.textContent = chapter.description;
  }

  // 2. Cập nhật thanh tiến độ từ localStorage
  const items = COURSE_DATA.chapters.flatMap((c) => c.items);
  const completedIds = getCompletedLessonIds();
  const completedCount = items.filter(item => completedIds.includes(item.id)).length;
  const totalItems = items.length;

  const progressTextEl = document.getElementById("progress-text");
  const progressBarEl = document.getElementById("progress-bar");
  const progressContainerEl = document.getElementById("progress-bar-container");

  if (progressTextEl) {
    progressTextEl.textContent = `${completedCount}/${totalItems} mục đã hoàn thành`;
  }

  const percentage = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;
  if (progressBarEl) {
    progressBarEl.style.width = `${percentage}%`;
  }
  if (progressContainerEl) {
    progressContainerEl.setAttribute("aria-valuenow", completedCount.toString());
    progressContainerEl.setAttribute("aria-valuemax", totalItems.toString());
  }

  // Hiện màn chúc mừng khi hoàn thành toàn bộ khóa học
  if (totalItems > 0 && completedCount === totalItems) {
    const progressCard = document.querySelector(".progress-card");
    if (progressCard) {
      const banner = document.createElement("section");
      banner.className = "course-complete-banner";
      banner.setAttribute("aria-label", "Chúc mừng hoàn thành khóa học");
      banner.innerHTML = `
        <h2>🎉 Chúc mừng! Bạn đã hoàn thành cả 6 chương</h2>
        <p>Bạn đã vượt qua toàn bộ ${totalItems} bài học và thử thách Boss. Giờ bạn đã có đủ nền tảng để tự tin làm việc cùng AI và xây dựng ứng dụng đầu tiên.</p>
        <div class="home-actions">
          <a class="btn-next" href="glossary.html">Tra cứu Từ điển thuật ngữ</a>
          <a class="btn-back" href="scene.html">Xem lại Nhà hàng thuật ngữ</a>
        </div>
      `;
      progressCard.after(banner);
    }
  }

  // 3. Render danh sách các mục bài học
  const itemListEl = document.getElementById("item-list");
  if (!itemListEl) return;

  itemListEl.innerHTML = "";

  // Chương 2 trở đi: tự tạo khối riêng bên dưới
  const lists = [itemListEl];
  COURSE_DATA.chapters.slice(1).forEach((c) => {
    const section = document.createElement("section");
    section.className = "chapter-section";
    section.innerHTML = `<div class="chapter-header"><span class="chapter-badge">Chương ${c.number}</span><h2 class="chapter-title">${escapeHtml(c.title)}</h2><p class="chapter-desc">${escapeHtml(c.description)}</p></div><nav class="item-list"></nav>`;
    document.querySelector("main").append(section);
    lists.push(section.querySelector("nav"));
  });

  COURSE_DATA.chapters.forEach((c, idx) => {
    const listEl = lists[idx];
    c.items.forEach((item) => {
      const isCompleted = completedIds.includes(item.id);
      const isBoss = item.type === "boss";

      const card = document.createElement("a");
      card.href = `lesson.html?id=${encodeURIComponent(item.id)}`;
      card.className = `item-card${isBoss ? " is-boss" : ""}${isCompleted ? " is-done" : ""}`;

      card.innerHTML = `
        <div class="item-index" aria-label="Mục số ${item.number}">
          ${isCompleted ? "✓" : item.number}
        </div>
        <div class="item-info">
          <div class="item-title-row">
            <span class="item-title">${escapeHtml(item.title)}</span>
            ${isBoss ? '<span class="item-tag-boss">Boss</span>' : ""}
            ${isCompleted ? '<span class="item-tag-done">Đã xong</span>' : ""}
          </div>
          <div class="item-desc">${escapeHtml(item.description)}</div>
        </div>
        <span class="item-arrow" aria-hidden="true">→</span>
      `;

      listEl.appendChild(card);
    });
  });
});
