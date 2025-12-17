document.addEventListener("DOMContentLoaded", function () {
  const sidebar = document.querySelector(".sidebar");
  const collapseBtn = document.querySelector(".sidebar-collapse-area");
  const collapseIcon = collapseBtn?.querySelector(".icon");
  const collapseText = collapseBtn?.querySelector(".sidebar-content");
  const sidebarContents = document.querySelectorAll(
    ".sidebar-item .sidebar-content"
  );

  let isCollapsed = false;

  // Hàm toggle sidebar
  function toggleSidebar() {
    if (!sidebar) return;

    isCollapsed = !isCollapsed;

    if (isCollapsed) {
      // Thu gọn sidebar
      sidebar.style.width = "56px";
      sidebar.style.minWidth = "56px";

      // Ẩn text trong các menu items
      sidebarContents.forEach((content) => {
        content.style.opacity = "0";
        content.style.width = "0";
        content.style.overflow = "hidden";
      });

      // Ẩn text nút Thu gọn
      if (collapseText) {
        collapseText.style.opacity = "0";
        collapseText.style.width = "0";
      }

      // Đổi icon sang mũi tên phải
      if (collapseIcon) {
        collapseIcon.classList.remove("icon-sb-left-arrow");
        collapseIcon.classList.add("icon-arrow-right");
      }

      // Thêm class collapsed
      sidebar.classList.add("collapsed");
    } else {
      // Mở rộng sidebar
      sidebar.style.width = "233px";
      sidebar.style.minWidth = "233px";

      // Hiện text trong các menu items
      sidebarContents.forEach((content) => {
        content.style.opacity = "1";
        content.style.width = "auto";
        content.style.overflow = "visible";
      });

      // Hiện text nút Thu gọn
      if (collapseText) {
        collapseText.style.opacity = "1";
        collapseText.style.width = "auto";
      }

      // Đổi icon sang mũi tên trái
      if (collapseIcon) {
        collapseIcon.classList.remove("icon-arrow-right");
        collapseIcon.classList.add("icon-sb-left-arrow");
      }

      // Xóa class collapsed
      sidebar.classList.remove("collapsed");
    }
  }

  // Gán sự kiện click cho nút Thu gọn
  if (collapseBtn) {
    collapseBtn.addEventListener("click", toggleSidebar);
  }
});
