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
    let magneticFrame = 0;
    let magneticRect = null;
    let magneticX = 0;
    let magneticY = 0;

    const renderMagnetic = () => {
      magneticFrame = 0;
      node.style.transform = `translate(${magneticX * 0.08}px, ${magneticY * 0.1}px)`;
    };

    node.addEventListener("pointerenter", () => {
      magneticRect = node.getBoundingClientRect();
    });
    node.addEventListener("pointermove", (event) => {
      magneticRect ||= node.getBoundingClientRect();
      magneticX = event.clientX - (magneticRect.left + magneticRect.width / 2);
      magneticY = event.clientY - (magneticRect.top + magneticRect.height / 2);
      if (!magneticFrame) magneticFrame = window.requestAnimationFrame(renderMagnetic);
    });
    node.addEventListener("pointerleave", () => {
      if (magneticFrame) window.cancelAnimationFrame(magneticFrame);
      magneticFrame = 0;
      magneticRect = null;
      node.style.transform = "";
    });
  });
};
