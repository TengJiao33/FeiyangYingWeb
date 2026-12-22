export function initFigures(subscribeLanguage) {
  const viewer = document.querySelector(".figure-viewer");
  if (!viewer?.showModal) return;

  const original = viewer.querySelector("a");
  const image = viewer.querySelector("img");
  const caption = viewer.querySelector("#figure-name");
  const close = viewer.querySelector(".figure-toolbar button");
  const viewport = viewer.querySelector(".figure-viewport");
  const zoom = viewport.querySelector("button");
  const thumbs = document.querySelectorAll(".paper-thumb img");

  subscribeLanguage(({ dictionary }) => {
    close.setAttribute("aria-label", dictionary["figure.close"]);
    zoom.setAttribute("aria-label", dictionary["figure.zoom"]);
    thumbs.forEach((img) => {
      img.alt = dictionary[img.dataset.figure];
    });
  });

  thumbs.forEach((thumb) => {
    const link = thumb.closest("a");
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      original.href = link.href;
      caption.textContent = thumb.alt;
      image.alt = thumb.alt;
      zoom.setAttribute("aria-pressed", "false");
      image.width = thumb.getAttribute("width");
      image.height = thumb.getAttribute("height");
      image.src = link.href;
      viewer.showModal();
      viewport.scrollTo(0, 0);
    });
  });

  // Center the tapped region, even when the original already fits the screen.
  zoom.addEventListener("click", (event) => {
    const rect = image.getBoundingClientRect();
    const x = event.detail ? (event.clientX - rect.left) / rect.width : 0.5;
    const y = event.detail ? (event.clientY - rect.top) / rect.height : 0.5;
    const enlarge = zoom.getAttribute("aria-pressed") === "false";
    if (enlarge) {
      const width = Math.max(image.naturalWidth, Math.round(rect.width * 1.6));
      image.style.setProperty("--zoom-width", width + "px");
    }
    zoom.setAttribute("aria-pressed", String(enlarge));
    viewport.scrollTo(
      x * image.clientWidth - viewport.clientWidth / 2,
      y * image.clientHeight - viewport.clientHeight / 2,
    );
  });
  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}
