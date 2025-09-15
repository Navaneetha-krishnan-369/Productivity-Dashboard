// In services/api.jsx for the ADMIN app

import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";
const ApiContext = createContext();

export function AdminApiProvider({ children }){
  const [socket, setSocket] = useState(null);

  useEffect(()=> {
    // 1. Get the token from local storage
    const token = localStorage.getItem("authToken");

    // 2. Pass the token in the `auth` option
    const s = io(API_BASE, { 
      withCredentials: true,
      auth: {
        token: token 
      }
    });

    setSocket(s);

    return ()=> s.disconnect();
  }, []);

  const api = axios.create({ baseURL: API_BASE, withCredentials: true });
  return <ApiContext.Provider value={{ api, socket }}>{children}</ApiContext.Provider>;
}

export const useAdminApi = () => useContext(ApiContext);