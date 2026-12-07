/**
 * Lightbox xem ảnh cưới (hỗ trợ phím mũi tên, ESC và vuốt trên mobile)
 */
window.WeddingLightbox = (function () {
  let photos = [];
  let index = 0;
  let touchStartX = 0;

  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lb-img");
  const counter = document.getElementById("lb-counter");
  const caption = document.getElementById("lb-caption");

  function render() {
    const item = photos[index];
    if (!item) return;
    img.src = item.src;
    img.alt = item.caption || `Ảnh cưới ${index + 1}`;
    counter.textContent = `${index + 1} / ${photos.length}`;
    caption.textContent = item.caption || "";
  }

  function open(i) {
    index = i;
    render();
    lb.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }

  function close() {
    lb.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }

  function step(delta) {
    if (!photos.length) return;
    index = (index + delta + photos.length) % photos.length;
    render();
  }

  function init(albumPhotos) {
    photos = albumPhotos || [];

    document.getElementById("lb-close").addEventListener("click", close);
    document.getElementById("lb-prev").addEventListener("click", () => step(-1));
    document.getElementById("lb-next").addEventListener("click", () => step(1));

    lb.addEventListener("click", (e) => {
      if (e.target === lb) close();
    });

    lb.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lb.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) step(diff > 0 ? -1 : 1);
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  return { init, open, close };
})();
