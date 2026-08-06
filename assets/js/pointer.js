export const initPointerEffects = ({ body, finePointer, reduceMotion }) => {
  if (!finePointer || reduceMotion) return;

  const cursor = document.querySelector("[data-cursor]");
  const cursorLabel = cursor?.querySelector("[data-cursor-label]");
  let currentX = window.innerWidth / 2;
  let currentY = window.innerHeight / 2;
  let targetX = currentX;
  let targetY = currentY;
  let cursorFrame = 0;

  const renderCursor = () => {
    cursorFrame = 0;
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
      cursorFrame = window.requestAnimationFrame(renderCursor);
    }
  };

  const scheduleCursor = () => {
    if (!cursorFrame) cursorFrame = window.requestAnimationFrame(renderCursor);
  };

  if (cursor) {
    body.classList.add("cursor-ready");
    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        cursor.classList.add("is-visible");
        scheduleCursor();
      },
      { passive: true },
    );

    document.querySelectorAll("[data-cursor-text]").forEach((node) => {
      node.addEventListener("pointerenter", () => {
        cursor.classList.add("is-active");
        if (cursorLabel) cursorLabel.textContent = node.dataset.cursorText;
      });
      node.addEventListener("pointerleave", () => {
        cursor.classList.remove("is-active");
        if (cursorLabel) cursorLabel.textContent = "";
      });
    });

    document.documentElement.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
  }

  document.querySelectorAll("[data-magnetic]").forEach((node) => {
    node.addEventListener("pointermove", (event) => {
      const rect = node.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      node.style.transform = `translate(${x * 0.08}px, ${y * 0.1}px)`;
    });
    node.addEventListener("pointerleave", () => {
      node.style.transform = "";
    });
  });
};
