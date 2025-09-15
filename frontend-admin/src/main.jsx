import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // <-- Import it here
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* 👇 This is the ONLY router your app should have */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
