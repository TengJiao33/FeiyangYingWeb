export const createSafeStorage = () => ({
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },
});

export const safeInit = (name, initializer) => {
  try {
    return initializer();
  } catch (error) {
    console.error(`[Feiyang archive] ${name} failed to initialize.`, error);
    return null;
  }
};
