export const initCore = ({ copy, storage, root, page }) => {
  const titleNode = document.querySelector("title");
  const descriptionNode = document.querySelector('meta[name="description"]');
  const languageButtons = [...document.querySelectorAll("[data-language]")];
  const languageLinks = [...document.querySelectorAll("[data-language-link]")];
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const subscribers = new Set();
  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  const savedLanguage = storage.get("fy-language");
  let language = ["en", "cn"].includes(requestedLanguage)
    ? requestedLanguage
    : ["en", "cn"].includes(savedLanguage)
      ? savedLanguage
      : "en";

  const updateInternalLinks = () => {
    languageLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;
      const url = new URL(href, window.location.href);
      if (language === "cn") url.searchParams.set("lang", "cn");
      else url.searchParams.delete("lang");
      link.href = url.href;
    });
  };

  const initNavigationPrefetch = () => {
    const prefetched = new Set();
    const connection = navigator.connection;
    const shouldPrefetch = !connection?.saveData && connection?.effectiveType !== "2g";
    if (!shouldPrefetch) return;

    const prefetch = (link) => {
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      url.hash = "";
      if (prefetched.has(url.href)) return;

      const hint = document.createElement("link");
      hint.rel = "prefetch";
      hint.as = "document";
      hint.href = url.href;
      document.head.append(hint);
      prefetched.add(url.href);
    };

    navLinks.forEach((link) => {
      link.addEventListener("pointerenter", () => prefetch(link), { passive: true });
      link.addEventListener("focus", () => prefetch(link), { passive: true });
    });

    const prefetchAll = () => navLinks.forEach(prefetch);
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(prefetchAll, { timeout: 2000 });
    } else {
      window.setTimeout(prefetchAll, 1200);
    }
  };

  const notify = () => {
    const detail = { language, dictionary: copy[language] || copy.en };
    subscribers.forEach((listener) => listener(detail));
  };

  const applyLanguage = (nextLanguage, persist = true) => {
    language = ["en", "cn"].includes(nextLanguage) ? nextLanguage : "en";
    const dictionary = copy[language] || copy.en;
    root.lang = language === "cn" ? "zh-CN" : "en";
    root.dataset.lang = language;

    document.querySelectorAll("[data-copy]").forEach((node) => {
      const value = dictionary[node.dataset.copy];
      if (value !== undefined) node.textContent = value;
    });

    document.querySelectorAll("[data-copy-rich]").forEach((node) => {
      const value = dictionary[node.dataset.copyRich];
      if (value !== undefined) node.innerHTML = value;
    });

    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    const title = dictionary[`title.${page}`];
    const description = dictionary[`meta.${page}`];
    if (titleNode && title) titleNode.textContent = title;
    if (descriptionNode && description) descriptionNode.content = description;
    updateInternalLinks();

    const currentUrl = new URL(window.location.href);
    if (language === "cn") currentUrl.searchParams.set("lang", "cn");
    else currentUrl.searchParams.delete("lang");
    window.history.replaceState({}, "", currentUrl);

    if (persist) storage.set("fy-language", language);
    notify();
  };

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language));
  });

  const updateCurrentLink = () => {
    const hash = window.location.hash;
    const section = page === "home" && hash && navLinks.find((link) => link.hash === hash);
    for (const link of navLinks) {
      if (link === section) link.setAttribute("aria-current", "location");
      else if (!section && link.dataset.nav === page) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  };
  window.addEventListener("hashchange", updateCurrentLink);
  updateCurrentLink();

  applyLanguage(language, false);
  initNavigationPrefetch();

  return {
    getDictionary: () => copy[language] || copy.en,
    getLanguage: () => language,
    subscribe(listener) {
      subscribers.add(listener);
      listener({ language, dictionary: copy[language] || copy.en });
      return () => subscribers.delete(listener);
    },
  };
};
