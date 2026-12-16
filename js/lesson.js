/**
 * Logic hiển thị trang chi tiết bài học
 */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof COURSE_DATA === "undefined") {
    console.error("Không tìm thấy dữ liệu khóa học (COURSE_DATA).");
    return;
  }

  // Lấy tham số 'id' từ URL (ví dụ: lesson.html?id=bai-1)
  const urlParams = new URLSearchParams(window.location.search);
  const lessonId = urlParams.get("id");

  const titleEl = document.getElementById("lesson-title");
  const metaEl = document.getElementById("lesson-meta");
  const placeholderEl = document.getElementById("lesson-placeholder");

  const chapter = COURSE_DATA.chapters.find((c) => c.items.some((item) => item.id === lessonId)) || COURSE_DATA.chapter;
  const items = chapter.items;
  const currentLesson = items.find((item) => item.id === lessonId);

  if (currentLesson) {
    // Cập nhật tiêu đề trang trên tab trình duyệt
    document.title = `${currentLesson.title} - ${COURSE_DATA.courseTitle}`;

    // Cập nhật thông tin trong trang
    if (metaEl) {
      const typeLabel = currentLesson.type === "boss" ? "Thử thách Boss" : `Bài ${currentLesson.number}`;
      metaEl.textContent = `Chương ${chapter.number} • ${typeLabel}`;
    }
    if (titleEl) {
      titleEl.textContent = currentLesson.title;
    }
    if (currentLesson.content) {
      showContent(currentLesson, placeholderEl.parentElement);
    } else if (placeholderEl) {
      placeholderEl.textContent = currentLesson.placeholder;
    }

    // Thêm nút "Bài tiếp theo" ở cuối trang nếu chưa phải bài cuối cùng
    const allItems = COURSE_DATA.chapters.flatMap((c) => c.items);
    const currentIdx = allItems.findIndex((item) => item.id === currentLesson.id);
    const nextItem = currentIdx >= 0 && currentIdx < allItems.length - 1 ? allItems[currentIdx + 1] : null;
    const footerEl = document.querySelector(".lesson-footer");
    if (nextItem && footerEl) {
      const nextLink = document.createElement("a");
      nextLink.href = `lesson.html?id=${encodeURIComponent(nextItem.id)}`;
      nextLink.className = "btn-next";
      nextLink.textContent = `Bài tiếp: ${nextItem.title} →`;
      footerEl.appendChild(nextLink);
    }
  } else {
    // Trường hợp không tìm thấy bài học theo id
    document.title = `Không tìm thấy bài học - ${COURSE_DATA.courseTitle}`;
    if (titleEl) {
      titleEl.textContent = "Không tìm thấy bài học";
    }
    if (metaEl) {
      metaEl.textContent = "Lỗi đường dẫn";
    }
    if (placeholderEl) {
      placeholderEl.textContent = "Bài học này không tồn tại hoặc liên kết đã bị thay đổi. Vui lòng quay lại danh sách.";
    }
  }
});

// Hiện nội dung bài, cảnh tương tác và nút "Đã hiểu"
function showContent(lesson, box) {
  const KEY = "vibecode_progress";
  document.querySelector(".container").classList.add("bai");
  box.className = "bai-content";
  const c2 = /^c[2-9]-/.test(lesson.id);
  if (c2 && lesson.type === "boss") {
    box.innerHTML = lesson.content;
    renderC2(lesson, box.querySelector("#scene"), () => {
      try {
        const list = JSON.parse(localStorage.getItem(KEY)) || [];
        if (!list.includes(lesson.id)) list.push(lesson.id);
        localStorage.setItem(KEY, JSON.stringify(list));
      } catch {}
    });
    return;
  }
  if (lesson.type === "boss") {
    box.innerHTML = lesson.content;
    renderBoss(box);
    return;
  }
  box.innerHTML = lesson.content + '<button id="done">Đã hiểu</button><p id="note" aria-live="polite"></p>';
  const scenes = { "bai-1": renderLessonScene, "bai-2": renderTerminal };
  scenes[lesson.id]?.(box.querySelector("#scene"));
  if (lesson.game) renderC2(lesson, box.querySelector("#scene"));
  if (lesson.quiz) renderQuiz(lesson, box.querySelector("#done"));

  const btn = box.querySelector("#done");
  const read = () => {
    try {
      const list = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  };
  const mark = () => {
    btn.textContent = "Đã hoàn thành bài này";
    btn.disabled = true;
  };
  if (read().includes(lesson.id)) mark();
  btn.addEventListener("click", () => {
    try {
      const list = read();
      if (!list.includes(lesson.id)) list.push(lesson.id);
      localStorage.setItem(KEY, JSON.stringify(list));
      mark();
    } catch {
      box.querySelector("#note").textContent = "Trình duyệt đang chặn lưu dữ liệu nên chưa lưu được tiến độ.";
    }
  });
}

// Bài tập nhỏ. Không lưu điểm.
function renderQuiz(lesson, before) {
  const questions = lesson.quiz;
  const make = (tag, text, className) => {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
  };
  const score = make("p", "");
  score.setAttribute("aria-live", "polite");
  const correct = new Set();
  before.before(make("h2", lesson.quizTitle));

  questions.forEach(([question, answer, why, options = ["Frontend", "API", "Backend"]], index) => {
    const card = make("div", "", "quiz-card");
    const row = make("div", "", "quiz-options");
    const result = make("p", "");
    result.setAttribute("aria-live", "polite");
    options.forEach((choice) => {
      const button = make("button", choice);
      button.addEventListener("click", () => {
        row.querySelectorAll("button").forEach((b) => (b.className = ""));
        const right = choice === answer;
        button.className = right ? "right" : "wrong";
        if (right) correct.add(index);
        else correct.delete(index);
        result.textContent = right ? "✓ Đúng. " + why : "✗ Chưa đúng, bạn thử lại nhé.";
        score.textContent = `Đã đúng ${correct.size}/${questions.length} câu.`;
      });
      row.append(button);
    });
    card.append(make("p", `${index + 1}. ${question}`), row, result);
    before.before(card);
  });
  before.before(score);
}
