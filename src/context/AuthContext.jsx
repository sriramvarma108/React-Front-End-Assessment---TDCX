import { createContext, useState, useEffect } from "react";
import { cookie, storage } from "../utils/storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setAuth] = useState(!!cookie.get("session"));

  const login = (id, username) => {
    cookie.set("session", true);
    storage.set("user", { id: id.trim(), username: username.trim() });
    setAuth(true);
  };

  const logout = () => {
    cookie.remove("session");
    storage.clear();
    setAuth(false);
  };

  useEffect(() => {
    setAuth(!!cookie.get("session"));
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
