import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/reports", label: "Reports", icon: "📋" },
  ];

  return (
    <div className="w-64 h-screen dark:bg-dark-800 bg-white border-r dark:border-dark-700 border-gray-200 shadow-lg">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <h2 className="font-bold text-xl dark:text-white text-gray-900">Fixi Admin</h2>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                location.pathname === item.path
                  ? "bg-primary-600 text-white"
                  : "dark:text-gray-300 text-gray-700 hover:bg-dark-700 hover:text-white dark:hover:bg-dark-700"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}