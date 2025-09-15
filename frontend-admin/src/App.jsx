import React from "react";
// 👇 Note: BrowserRouter is NO LONGER imported here
import { Routes, Route } from "react-router-dom"; 
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import AssignResolve from "./pages/AssignResolve";
import { AdminApiProvider } from "./services/api";

export default function App() {
  return (
    // The <BrowserRouter> has been removed from here.
    <AdminApiProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="reports" element={<Reports />} />
          <Route path="report/:id" element={<AssignResolve />} />
        </Route>
      </Routes>
    </AdminApiProvider>
  );
}