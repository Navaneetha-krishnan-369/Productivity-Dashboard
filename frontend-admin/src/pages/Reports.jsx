import React, { useEffect, useState } from "react";
import { useAdminApi } from "../services/api";
import { Link } from "react-router-dom";

export default function Reports(){
  const { api, socket } = useAdminApi();
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("all");       // status filter
  const [category, setCategory] = useState("all");   // category filter

  async function load(){ 
    try {
      setIsLoading(true);
      const res = await api.get("/api/reports"); 
      setReports(res.data); 
    } catch (error) {
      console.error("Failed to load reports:", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    load();
    if (socket) {
      socket.emit("join", "admin");
      socket.on("new-report", r => setReports(prev => [r,...prev]));
      socket.on("report-updated", r => setReports(prev => prev.map(p=>p._id===r._id ? r : p)));
    }
  }, [socket]);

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

  // combine both filters (status + category)
  const filteredReports = reports.filter(report => {
    const statusMatch = filter === "all" || report.status === filter;
    const categoryMatch = category === "all" || report.category === category;
    return statusMatch && categoryMatch;
  });

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm dark:text-gray-400 text-gray-600">Loading reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold dark:text-white text-gray-900">All Reports</h2>
          <p className="text-sm dark:text-gray-400 text-gray-600">
            {filteredReports.length} report{filteredReports.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        {/* Status Tabs */}
        <div className="flex space-x-1 bg-gray-100 dark:bg-dark-700 rounded-lg p-1">
          {[
            { key: "all", label: "All", count: reports.length },
            { key: "Submitted", label: "Pending", count: reports.filter(r => r.status === "Submitted").length },
            { key: "Assigned", label: "Assigned", count: reports.filter(r => r.status === "Assigned").length },
            { key: "Resolved", label: "Resolved", count: reports.filter(r => r.status === "Resolved").length }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                filter === tab.key
                  ? "bg-white dark:bg-dark-800 text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Category Dropdown */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 rounded-md border text-sm dark:bg-dark-800 dark:text-white"
        >
          <option value="all">All Categories</option>
          <option value="Pothole">Pothole</option>
          <option value="Streetlight">Streetlight</option>
          <option value="Garbage">Garbage</option>
          <option value="Water">Water</option>
          <option value="Road">Road</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.length === 0 ? (
          <div className="card p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-gray-400 text-2xl">📋</span>
            </div>
            <h3 className="text-lg font-semibold dark:text-white text-gray-900 mb-2">
              No Reports Found
            </h3>
            <p className="text-sm dark:text-gray-400 text-gray-600">
              No reports match the selected filters.
            </p>
          </div>
        ) : (
          filteredReports.map(r => (
            <div key={r._id} className="card p-6 hover:shadow-lg transition-shadow duration-200">
              <div className="flex gap-4">
                <img 
                  src={r.photoURL} 
                  alt="Report" 
                  className="w-32 h-24 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getCategoryIcon(r.category)}</span>
                      <div>
                        <h3 className="font-semibold dark:text-white text-gray-900 text-lg">
                          {r.category}
                        </h3>
                        <p className="text-sm dark:text-gray-400 text-gray-600">
                          By: {r.userId?.name || "Unknown User"}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(r.status)}`}>
                      {r.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm dark:text-gray-400 text-gray-600 mb-4">
                    <div>
                      <span className="font-medium">Submitted:</span>
                      <br />
                      {new Date(r.createdAt).toLocaleString()}
                    </div>
                    <div>
                      <span className="font-medium">Location:</span>
                      <br />
                      {r.location?.coordinates 
                        ? `${r.location.coordinates[1].toFixed(4)}, ${r.location.coordinates[0].toFixed(4)}`
                        : "Not available"
                      }
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-xs font-mono dark:text-gray-500 text-gray-500">
                        ID: {r._id.slice(-8)}
                      </span>
                      {r.assignedTo && (
                        <span className="text-xs dark:text-gray-500 text-gray-500">
                          Assigned to: {r.assignedTo}
                        </span>
                      )}
                    </div>
                    <Link 
                      to={`/report/${r._id}`} 
                      className="btn-primary px-4 py-2 text-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
