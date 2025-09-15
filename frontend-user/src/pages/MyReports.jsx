import React, { useEffect, useState } from "react";
import { useApi } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function MyReports(){
  const { api, user } = useApi();
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const nav = useNavigate();

  async function load(){
    try{
      setIsLoading(true);
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");
      const id = user?.id || storedUser?.id;
      
      if (!id) {
        console.error("No user ID available");
        return;
      }
      
      const res = await api.get(`/api/reports/${id}`);
      setReports(res.data);
    }catch(e){ 
      console.error("Failed to load reports:", e);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    load();
    const handler = () => load();
    window.addEventListener("report-updated", handler);
    return () => window.removeEventListener("report-updated", handler);
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case "Submitted": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Assigned": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Resolved": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      "Pothole": "🕳️",
      "Streetlight": "💡", 
      "Garbage": "🗑️",
      "Water": "💧",
      "Road": "🛣️",
      "Other": "📝"
    };
    return icons[category] || "📝";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen dark:bg-dark-900 bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm dark:text-gray-400 text-gray-600">Loading your reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen dark:bg-dark-900 bg-gray-50">
      {/* Header */}
      <header className="dark:bg-dark-800 bg-white border-b dark:border-dark-700 border-gray-200 px-4 py-4">
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => nav("/home")}
            className="w-8 h-8 flex items-center justify-center rounded-lg dark:bg-dark-700 bg-gray-100"
          >
            ←
          </button>
          <div>
            <h1 className="text-xl font-bold dark:text-white text-gray-900">My Reports</h1>
            <p className="text-sm dark:text-gray-400 text-gray-600">
              {reports.length} report{reports.length !== 1 ? 's' : ''} submitted
            </p>
          </div>
        </div>
      </header>

      <div className="p-4">
        {reports.length === 0 ? (
          <div className="card p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-gray-400 text-2xl">📋</span>
            </div>
            <h2 className="text-lg font-semibold dark:text-white text-gray-900 mb-2">
              No Reports Yet
            </h2>
            <p className="text-sm dark:text-gray-400 text-gray-600 mb-6">
              Start by reporting a civic issue in your area
            </p>
            <button 
              onClick={() => nav("/home")}
              className="btn-primary"
            >
              Report an Issue
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {reports.map(r => (
              <div key={r._id} className="card p-4">
                <div className="flex gap-4">
                  <img 
                    src={r.photoURL} 
                    alt="Report" 
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{getCategoryIcon(r.category)}</span>
                        <h3 className="font-semibold dark:text-white text-gray-900 truncate">
                          {r.category}
                        </h3>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(r.status)}`}>
                        {r.status}
                      </span>
                    </div>
                    
                    <div className="space-y-1 text-sm dark:text-gray-400 text-gray-600">
                      <p>Submitted: {new Date(r.createdAt).toLocaleDateString()}</p>
                      {r.assignedTo && (
                        <p>Assigned to: {r.assignedTo}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-3 mt-3">
                      <button 
                        onClick={() => nav(`/track/${r._id}`)}
                        className="text-primary-600 text-sm font-medium hover:text-primary-700"
                      >
                        Track Progress
                      </button>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs dark:text-gray-500 text-gray-500">
                        ID: {r._id.slice(-8)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
