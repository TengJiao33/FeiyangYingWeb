export const initContact = ({ body, getDictionary, subscribeLanguage, reduceMotion }) => {
  const contactLabelCanvas = document.querySelector(".contact-labels");
  const contactLabels = contactLabelCanvas ? [...contactLabelCanvas.querySelectorAll(".paper-label")] : [];
  let contactLayoutFrame = 0;

  const hashContactLabel = (value) => {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  };

  const seededContactValue = (seed) => {
    let value = seed + 0x6d2b79f5;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };

  const contactRectsOverlap = (first, second, gap) =>
    first.left < second.right + gap &&
    first.right + gap > second.left &&
    first.top < second.bottom + gap &&
    first.bottom + gap > second.top;

  const layoutContactLabels = () => {
    if (!contactLabelCanvas || !contactLabels.length) return;
    const width = contactLabelCanvas.clientWidth;
    if (!width) return;

    const sizes = contactLabels.map((label) => ({
      label,
      width: label.offsetWidth,
      height: label.offsetHeight,
    }));
    const widest = Math.max(...sizes.map((item) => item.width));
    const horizontalGap = width < 420 ? 8 : 16;
    const columns = width >= widest * 3 + horizontalGap * 2 + 12 ? 3 : 2;
    const rows = Math.ceil(sizes.length / columns);
    const minimumHeight = width < 420 ? 224 : 238;
    const canvasHeight = Math.max(minimumHeight, rows * (width < 420 ? 96 : 108) + 24);
    const paddingX = width < 420 ? 2 : 10;
    const paddingY = 12;
    const cellWidth = (width - paddingX * 2) / columns;
    const cellHeight = (canvasHeight - paddingY * 2) / rows;
    const orderlyShuffle =
      columns === 3 && sizes.length === 6 ? [0, 1, 3, 2, 4, 5] : sizes.map((_, index) => index);
    const rotations = [-4.8, 3.2, 2.4, 4.1, -3.1, 3.7];
    const placed = [];

    contactLabelCanvas.style.height = `${canvasHeight}px`;
    contactLabelCanvas.style.minHeight = `${canvasHeight}px`;

    sizes.forEach((item, index) => {
      const slot = orderlyShuffle[index] ?? index;
      const column = slot % columns;
      const row = Math.floor(slot / columns);
      const seed = hashContactLabel(`${item.label.className}:${Math.round(width)}`);
      const freeX = Math.max(0, cellWidth - item.width - 10);
      const jitterX = (seededContactValue(seed) - 0.5) * Math.min(16, freeX);
      const jitterY = (seededContactValue(seed + 11) - 0.5) * 12;
      const anchorX =
        paddingX + column * cellWidth + (cellWidth - item.width) / 2 + jitterX;
      const anchorY =
        paddingY + row * cellHeight + (cellHeight - item.height) / 2 + jitterY;
      const searchOffsets = [0, -6, 6, -12, 12, -18, 18];
      let position = null;

      for (const offsetY of searchOffsets) {
        for (const offsetX of searchOffsets) {
          const left = Math.min(
            width - paddingX - item.width,
            Math.max(paddingX, anchorX + offsetX),
          );
          const top = Math.min(
            canvasHeight - paddingY - item.height,
            Math.max(paddingY, anchorY + offsetY),
          );
          const candidate = {
            left,
            top,
            right: left + item.width,
            bottom: top + item.height,
          };
          if (!placed.some((rect) => contactRectsOverlap(candidate, rect, horizontalGap))) {
            position = candidate;
            break;
          }
        }
        if (position) break;
      }

      const finalPosition = position || {
        left: Math.max(paddingX, anchorX),
        top: Math.max(paddingY, anchorY),
        right: Math.max(paddingX, anchorX) + item.width,
        bottom: Math.max(paddingY, anchorY) + item.height,
      };
      placed.push(finalPosition);
      const rotation = rotations[index % rotations.length];
      item.label.style.left = `${finalPosition.left.toFixed(1)}px`;
      item.label.style.top = `${finalPosition.top.toFixed(1)}px`;
      item.label.style.right = "auto";
      item.label.style.setProperty("--label-rotation", `${rotation}deg`);
      item.label.style.setProperty("--label-hover-rotation", `${(rotation * 0.24).toFixed(2)}deg`);
    });
  };

  const scheduleContactLayout = () => {
    if (contactLayoutFrame) return;
    contactLayoutFrame = window.requestAnimationFrame(() => {
      contactLayoutFrame = 0;
      layoutContactLabels();
    });
  };

  if (contactLabelCanvas) {
    scheduleContactLayout();
    if ("ResizeObserver" in window) {
      const contactLayoutObserver = new ResizeObserver(scheduleContactLayout);
      contactLayoutObserver.observe(contactLabelCanvas);
    } else {
      window.addEventListener("resize", scheduleContactLayout, { passive: true });
    }
  }

  const contactQrTriggers = [...document.querySelectorAll("[data-contact-qr]")];
  const contactQrModal = document.querySelector("[data-contact-qr-modal]");
  const contactQrDialog = contactQrModal?.querySelector(".contact-qr-dialog");
  const contactQrCloseButton = contactQrModal?.querySelector(".contact-qr-close");
  const contactQrImage = contactQrModal?.querySelector("[data-contact-qr-image]");
  let activeContactQrTrigger = null;
  let contactQrCloseTimer = 0;

  const renderContactQr = () => {
    const dictionary = getDictionary();
    contactQrTriggers.forEach((trigger) => {
      const platform = dictionary[trigger.dataset.contactKey] || trigger.dataset.contactKey;
      trigger.setAttribute(
        "aria-label",
        `${platform}: ${trigger.dataset.contactAccount}. ${dictionary["contact.qrOpen"]}`,
      );
      trigger.dataset.tooltip = `${platform} · ${dictionary["contact.qrTooltip"]}`;
    });

    contactQrModal
      ?.querySelectorAll("[data-contact-qr-close]")
      .forEach((button) => button.setAttribute("aria-label", dictionary["contact.qrClose"]));

    if (!activeContactQrTrigger) return;
    const platform =
      dictionary[activeContactQrTrigger.dataset.contactKey] || activeContactQrTrigger.dataset.contactKey;
    const image = activeContactQrTrigger.dataset.contactImage;
    const cardLabel = `${platform} ${dictionary["contact.qrCard"]}`;

    contactQrDialog?.setAttribute("aria-label", cardLabel);
    if (contactQrImage && image) {
      contactQrImage.src = image;
      contactQrImage.alt = cardLabel;
    }
  };

  const openContactQr = (trigger) => {
    if (!contactQrModal || !contactQrDialog) return;
    window.clearTimeout(contactQrCloseTimer);
    activeContactQrTrigger = trigger;
    renderContactQr();
    contactQrModal.hidden = false;
    contactQrModal.setAttribute("aria-hidden", "false");
    body.classList.add("contact-qr-open");
    window.requestAnimationFrame(() => {
      contactQrModal.classList.add("is-open");
      contactQrCloseButton?.focus({ preventScroll: true });
    });
  };

  const closeContactQr = () => {
    if (!contactQrModal || contactQrModal.hidden) return;
    contactQrModal.classList.remove("is-open");
    contactQrModal.setAttribute("aria-hidden", "true");
    body.classList.remove("contact-qr-open");
    const triggerToRestore = activeContactQrTrigger;
    contactQrCloseTimer = window.setTimeout(() => {
      contactQrModal.hidden = true;
      activeContactQrTrigger = null;
      triggerToRestore?.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 220);
  };

  subscribeLanguage?.(renderContactQr);
  renderContactQr();
  contactQrTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openContactQr(trigger));
  });
  contactQrModal?.querySelectorAll("[data-contact-qr-close]").forEach((button) => {
    button.addEventListener("click", closeContactQr);
  });
  contactQrModal?.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      contactQrCloseButton?.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !contactQrModal || contactQrModal.hidden) return;
    event.preventDefault();
    closeContactQr();
  });
};
