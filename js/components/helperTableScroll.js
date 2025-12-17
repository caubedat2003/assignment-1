export function syncHeaderBodyScroll() {
  const headerScroll = document.querySelector(".table-header-scroll-area");
  const bodyScroll = document.querySelector(".table-body-scroll-area");

  if (!headerScroll || !bodyScroll) return;

  let syncing = false;
  // Header -> Body
  headerScroll.addEventListener("scroll", () => {
    if (syncing) return;
    syncing = true;
    bodyScroll.scrollLeft = headerScroll.scrollLeft;
    requestAnimationFrame(() => (syncing = false));
  });

  // Body -> Header
  bodyScroll.addEventListener("scroll", () => {
    if (syncing) return;
    syncing = true;
    headerScroll.scrollLeft = bodyScroll.scrollLeft;
    requestAnimationFrame(() => (syncing = false));
  });
}
