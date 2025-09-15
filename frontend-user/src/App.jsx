import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";  
import Register from "./pages/Register";
import Home from "./pages/Home";
import Capture from "./pages/Capture";
import Confirm from "./pages/Confirm";
import Success from "./pages/Success";
import MyReports from "./pages/MyReports";
import Tracking from "./pages/Tracking";
import { ApiProvider } from "./services/api";

export default function App() {
  return (
    <ApiProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} /> {/* 👈 2. Add the new route */}
        <Route path="/home" element={<Home />} />
        <Route path="/capture" element={<Capture />} />
        <Route path="/confirm" element={<Confirm />} />
        <Route path="/success" element={<Success />} />
        <Route path="/my-reports" element={<MyReports />} />
        <Route path="/track/:id" element={<Tracking />} />
      </Routes>
    </ApiProvider>
  );
}