import React from "react";

export default function Header() {
  return (
    <div className="w-full dark:bg-dark-800 bg-white border-b dark:border-dark-700 border-gray-200 px-6 py-4 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white text-gray-900">Fixi Management Dashboard</h1>
          <p className="text-sm dark:text-gray-400 text-gray-600">Monitor and manage citizen reports</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm dark:text-gray-300 text-gray-600">Live</span>
          </div>
          <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
        </div>
      </div>
    </div>
  );
}