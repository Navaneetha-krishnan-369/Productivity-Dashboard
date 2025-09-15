import React, { useEffect, useState } from "react";
import { useAdminApi } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

export default function AssignResolve(){
  const { id } = useParams();
  const { api } = useAdminApi();
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [assignedTo, setAssignedTo] = useState("");
  const nav = useNavigate();

  async function load(){
    try {
      setIsLoading(true);
      const res = await api.get("/api/reports");
      const found = res.data.find(r => r._id === id);
      setReport(found);
      if (found?.assignedTo) {
        setAssignedTo(found.assignedTo);
      }
    } catch (error) {
      console.error("Failed to load report:", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => { 
    load(); 
  }, []);

  async function updateStatus(status){
    try {
      setIsUpdating(true);
      const updateData = { status };
      if (status === "Assigned" && assignedTo) {
        updateData.assignedTo = assignedTo;
      }
      await api.patch(`/api/reports/${id}`, updateData);
      setReport(prev => ({ ...prev, status, assignedTo: assignedTo || prev.assignedTo }));
    } catch (error) {
      console.error("Failed to update report:", error);
      alert("Failed to update report. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  }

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
      <div className="p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm dark:text-gray-400 text-gray-600">Loading report details...</p>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="p-6">
        <div className="card p-8 text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 text-2xl">❌</span>
          </div>
          <h2 className="text-xl font-bold dark:text-white text-gray-900 mb-2">
            Report Not Found
          </h2>
          <p className="text-sm dark:text-gray-400 text-gray-600 mb-6">
            The report you're looking for doesn't exist.
          </p>
          <button 
            onClick={() => nav("/reports")}
            className="btn-primary"
          >
            Back to Reports
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold dark:text-white text-gray-900">Report Details</h2>
          <p className="text-sm dark:text-gray-400 text-gray-600">
            Manage and update report status
          </p>
        </div>
        <button 
          onClick={() => nav("/reports")}
          className="btn-secondary"
        >
          Back to Reports
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Report Image */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Report Photo</h3>
          <img 
            src={report.photoURL} 
            alt="Report" 
            className="w-full h-80 object-cover rounded-lg"
          />
        </div>

        {/* Report Details */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Report Information</h3>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                <span className="text-primary-600 text-lg">{getCategoryIcon(report.category)}</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Issue Type</p>
                <p className="text-lg font-semibold dark:text-white text-gray-900">{report.category}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-lg">📊</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium dark:text-white text-gray-900">Status</p>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(report.status)}`}>
                  {report.status}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-lg">👤</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Reported By</p>
                <p className="text-sm dark:text-gray-400 text-gray-600">
                  {report.userId?.name || "Unknown User"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 text-lg">📅</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Submitted</p>
                <p className="text-sm dark:text-gray-400 text-gray-600">
                  {new Date(report.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <span className="text-gray-600 text-lg">📍</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Location</p>
                <p className="text-sm dark:text-gray-400 text-gray-600">
                  {report.location?.coordinates 
                    ? `${report.location.coordinates[1].toFixed(4)}, ${report.location.coordinates[0].toFixed(4)}`
                    : "Not available"
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Update Report</h3>
        
        <div className="space-y-4">
          {/* Assignment Input */}
          <div>
            <label className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-2">
              Assign To (Optional)
            </label>
            <input
              type="text"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              placeholder="Enter department or person name"
              className="input-field w-full"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            {report.status === "Submitted" && (
              <button
                onClick={() => updateStatus("Assigned")}
                disabled={isUpdating}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUpdating ? "Updating..." : "Assign Report"}
              </button>
            )}

            {report.status === "Assigned" && (
              <button
                onClick={() => updateStatus("Resolved")}
                disabled={isUpdating}
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUpdating ? "Updating..." : "Mark as Resolved"}
              </button>
            )}

            {report.status === "Resolved" && (
              <div className="flex items-center space-x-2 text-green-600">
                <span className="text-lg">✅</span>
                <span className="font-medium">This report has been resolved</span>
              </div>
            )}

            <button
              onClick={() => nav("/reports")}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}