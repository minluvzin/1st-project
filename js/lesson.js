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

  const items = COURSE_DATA.chapter?.items || [];
  const currentLesson = items.find((item) => item.id === lessonId);

  if (currentLesson) {
    // Cập nhật tiêu đề trang trên tab trình duyệt
    document.title = `${currentLesson.title} - ${COURSE_DATA.courseTitle}`;

    // Cập nhật thông tin trong trang
    if (metaEl) {
      const typeLabel = currentLesson.type === "boss" ? "Thử thách Boss" : `Bài ${currentLesson.number}`;
      metaEl.textContent = `Chương ${COURSE_DATA.chapter.number} • ${typeLabel}`;
    }
    if (titleEl) {
      titleEl.textContent = currentLesson.title;
    }
    if (placeholderEl) {
      placeholderEl.textContent = currentLesson.placeholder;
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
