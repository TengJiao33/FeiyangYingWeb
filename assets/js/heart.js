export const initHeart = ({ storage, getDictionary, subscribeLanguage }) => {
  const button = document.querySelector("[data-heart-button]");
  const count = button?.querySelector("[data-heart-count]");
  const icon = button?.querySelector(".profile-heart-icon");
  const hint = document.querySelector("[data-heart-hint]");
  if (!button || !count || !icon) return;

  const storageKey = "fy-profile-heart-v1";
  let state = { count: 0, liked: false };

  const readState = () => {
    try {
      const saved = JSON.parse(storage.get(storageKey) || "null");
      if (!saved || typeof saved !== "object") return { count: 0, liked: false };
      return {
        count: Number.isFinite(saved.count) && saved.count >= 0 ? Math.floor(saved.count) : 0,
        liked: saved.liked === true,
      };
    } catch {
      return { count: 0, liked: false };
    }
  };

  const render = () => {
    const dictionary = getDictionary();
    const label = state.liked ? dictionary["home.heartLiked"] : dictionary["home.heartPrompt"];
    const hintText = state.liked ? dictionary["home.heartHintLiked"] : dictionary["home.heartHint"];
    count.textContent = String(state.count);
    icon.textContent = state.liked ? "♥" : "♡";
    if (hint) hint.textContent = hintText;
    button.classList.toggle("is-liked", state.liked);
    button.setAttribute("aria-pressed", String(state.liked));
    button.setAttribute("aria-label", label);
    button.title = label;
  };

  state = readState();
  render();
  subscribeLanguage?.(render);

  button.addEventListener("click", () => {
    if (state.liked || button.disabled) return;
    button.disabled = true;
    state = { count: state.count + 1, liked: true };
    storage.set(storageKey, JSON.stringify(state));
    render();
    button.classList.add("is-popping");
    window.setTimeout(() => button.classList.remove("is-popping"), 420);
    button.disabled = false;
  });
};
