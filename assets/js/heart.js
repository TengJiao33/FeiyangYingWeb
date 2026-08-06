export const initHeart = ({ getDictionary, subscribeLanguage }) => {
  const button = document.querySelector("[data-heart-button]");
  const count = button?.querySelector("[data-heart-count]");
  const icon = button?.querySelector(".profile-heart-icon");
  const hint = document.querySelector("[data-heart-hint]");
  if (!button || !count || !icon) return;

  let state = { count: 0, liked: false, status: "loading" };

  const render = () => {
    const dictionary = getDictionary();
    const unavailable = state.status === "error";
    const loading = state.status === "loading";
    const label = unavailable
      ? dictionary["home.heartUnavailable"]
      : loading
        ? dictionary["home.heartLoading"]
        : state.liked
          ? dictionary["home.heartLiked"]
          : dictionary["home.heartPrompt"];
    const hintText = unavailable
      ? dictionary["home.heartHintUnavailable"]
      : loading
        ? dictionary["home.heartHintLoading"]
        : state.liked
          ? dictionary["home.heartHintLiked"]
          : dictionary["home.heartHint"];
    count.textContent = loading ? "…" : unavailable ? "—" : String(state.count);
    icon.textContent = state.liked ? "♥" : "♡";
    if (hint) hint.textContent = hintText;
    button.classList.toggle("is-liked", state.liked);
    button.classList.toggle("is-unavailable", unavailable);
    button.disabled = loading || unavailable;
    button.setAttribute("aria-busy", String(loading));
    button.setAttribute("aria-pressed", String(state.liked));
    button.setAttribute("aria-label", label);
    button.title = label;
  };

  render();
  subscribeLanguage?.(render);

  const requestHeart = async (method = "GET") => {
    const response = await fetch("/api/heart", {
      method,
      cache: "no-store",
      credentials: "same-origin",
      headers: { Accept: "application/json" },
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result || !Number.isFinite(result.count)) {
      throw new Error(result?.error || `Heart request failed with ${response.status}`);
    }
    return result;
  };

  requestHeart()
    .then((result) => {
      state = { count: result.count, liked: result.liked === true, status: "ready" };
      render();
    })
    .catch((error) => {
      console.error("[Feiyang archive] heart counter failed to load.", error);
      state = { ...state, status: "error" };
      render();
    });

  button.addEventListener("click", async () => {
    if (state.liked || state.status !== "ready" || button.disabled) return;
    button.disabled = true;
    try {
      const result = await requestHeart("POST");
      state = { count: result.count, liked: true, status: "ready" };
      render();
      if (result.added !== false) {
        button.classList.add("is-popping");
        window.setTimeout(() => button.classList.remove("is-popping"), 420);
      }
    } catch (error) {
      console.error("[Feiyang archive] heart counter failed to update.", error);
      state = { ...state, status: "error" };
      render();
    }
  });
};
