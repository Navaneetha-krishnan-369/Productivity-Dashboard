import React from "react";
import { useNavigate } from "react-router-dom";
import { useApi } from "../services/api";

export default function Home(){
  const nav = useNavigate();
  const { user } = useApi();
  
  const quickActions = [
    { 
      title: "Report Pothole", 
      icon: "🕳️", 
      color: "bg-orange-500", 
      action: () => nav("/capture?category=Pothole")
    },
    { 
      title: "Broken Streetlight", 
      icon: "💡", 
      color: "bg-yellow-500", 
      action: () => nav("/capture?category=Streetlight")
    },
    { 
      title: "Garbage Issue", 
      icon: "🗑️", 
      color: "bg-red-500", 
      action: () => nav("/capture?category=Garbage")
    },
    { 
      title: "Water Problem", 
      icon: "💧", 
      color: "bg-blue-500", 
      action: () => nav("/capture?category=Water")
    },
    { 
      title: "Road Issue", 
      icon: "🛣️", 
      color: "bg-gray-500", 
      action: () => nav("/capture?category=Road")
    },
    { 
      title: "Other Issue", 
      icon: "📝", 
      color: "bg-purple-500", 
      action: () => nav("/capture?category=Other")
    }
  ];

  return (
    <div className="min-h-screen dark:bg-dark-900 bg-gray-50">
      {/* Header */}
      <header className="dark:bg-dark-800 bg-white border-b dark:border-dark-700 border-gray-200 px-4 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold dark:text-white text-gray-900">Report an Issue</h1>
            <p className="text-sm dark:text-gray-400 text-gray-600">Welcome back, {user?.name || "Guest"}</p>
          </div>
          <button 
            className="btn-secondary px-4 py-2 text-sm"
            onClick={() => nav("/my-reports")}
          >
            My Reports
          </button>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Quick Report Button */}
        <div className="card p-6 text-center">
          <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">📸</span>
          </div>
          <h2 className="text-xl font-bold dark:text-white text-gray-900 mb-2">Quick Report</h2>
          <p className="text-sm dark:text-gray-400 text-gray-600 mb-4">
            Take a photo and report an issue instantly
          </p>
          <button 
            onClick={() => nav("/capture")} 
            className="btn-primary w-full"
          >
            Capture Photo
          </button>
        </div>

        {/* Category Selection */}
        <div>
          <h3 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Select Issue Type</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className="card p-4 text-left hover:scale-105 transition-transform duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                    <span className="text-white text-lg">{action.icon}</span>
                  </div>
                  <span className="font-medium dark:text-white text-gray-900 text-sm">
                    {action.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Reports Preview */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold dark:text-white text-gray-900">Recent Activity</h3>
            <button 
              onClick={() => nav("/my-reports")}
              className="text-primary-600 text-sm font-medium"
            >
              View All
            </button>
          </div>
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-gray-400 text-xl">📋</span>
            </div>
            <p className="text-sm dark:text-gray-400 text-gray-600">
              No recent reports yet
            </p>
            <p className="text-xs dark:text-gray-500 text-gray-500 mt-1">
              Start by reporting an issue above
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

