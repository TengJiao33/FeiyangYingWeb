const initReveal = ({ root, reduceMotion }) => {
  const items = [...document.querySelectorAll("[data-reveal]")];
  if (!items.length) return;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    root.classList.remove("reveal-ready");
    return;
  }

  try {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 },
    );
    items.forEach((item) => {
      const bounds = item.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        item.classList.add("is-visible");
      } else {
        observer.observe(item);
      }
    });
    root.classList.add("reveal-ready");
  } catch (error) {
    root.classList.remove("reveal-ready");
    items.forEach((item) => item.classList.add("is-visible"));
    throw error;
  }
};

const initScrollProgress = () => {
  const progressBar = document.querySelector("[data-scroll-progress]");
  if (!progressBar) return;
  let frame = 0;

  const update = () => {
    frame = 0;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? window.scrollY / total : 0;
    progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  };

  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  schedule();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
};

export const initPageMotion = (context) => {
  initReveal(context);
  initScrollProgress();
};
