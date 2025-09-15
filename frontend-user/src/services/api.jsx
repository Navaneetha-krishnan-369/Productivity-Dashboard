import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

const ApiContext = createContext();

export function ApiProvider({ children }) {
  const [user, setUserState] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    const socket = io(API_BASE, { withCredentials: true });

    socket.on("connect", () => {
      if (user?.id) socket.emit("join", user.id);
    });
    socket.on("report-updated", (r) => {
      window.dispatchEvent(new CustomEvent("report-updated", { detail: r }));
    });
    socket.on("new-report", (r) => {
      window.dispatchEvent(new CustomEvent("new-report", { detail: r }));
    });
    
    return () => socket.disconnect();
  }, [user]);

  const api = axios.create({
    baseURL: API_BASE,
    withCredentials: true,
  });

  function setUser(user) {
    if (user) {
      setUserState(user);
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      setUserState(null);
      localStorage.removeItem("user");
    }
  }

  return (
    <ApiContext.Provider value={{ api, user, setUser }}>
      {children}
    </ApiContext.Provider>
  );
}

export const useApi = () => useContext(ApiContext);