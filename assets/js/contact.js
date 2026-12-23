export const initContact = ({ body, getDictionary, subscribeLanguage, reduceMotion }) => {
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
      trigger.dataset.tooltip = `${platform} — ${dictionary["contact.qrTooltip"]}`;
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
