import Cookies from "js-cookie";

export const storage = {
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error("Error saving to localStorage", err);
    }
  },

  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (err) {
      console.error("Error reading from localStorage", err);
      return null;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      console.error("Error removing from localStorage", err);
    }
  },

  clear() {
    try {
      localStorage.clear();
    } catch (err) {
      console.error("Error clearing localStorage", err);
    }
  },
};

export const cookie = {
  set(name, value, options = {}) {
    Cookies.set(name, value, { sameSite: "strict", ...options });
  },

  get(name) {
    return Cookies.get(name);
  },

  remove(name) {
    Cookies.remove(name);
  },
};
