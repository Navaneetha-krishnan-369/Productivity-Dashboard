import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApi } from "../services/api";

export default function Tracking(){
  const { id } = useParams();
  const nav = useNavigate();
  const { api } = useApi();
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  async function load(){
    try{
      setIsLoading(true);
      // Try to get user's reports first
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");
      const userId = storedUser?.id;
      
      if (userId) {
        try {
          const res = await api.get(`/api/reports/${userId}`);
          const found = res.data.find(r => r._id === id);
          if (found) {
            setReport(found);
            return;
          }
        } catch (e) {
          console.log("User reports not found, trying admin endpoint");
        }
      }
      
      // Fallback to admin endpoint
      const res = await api.get("/api/reports");
      const found = res.data.find(r => r._id === id);
      setReport(found);
    }catch(e){ 
      console.error("Failed to load report:", e);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    load();
    const handler = (ev) => {
      if (ev.detail._id === id) setReport(ev.detail);
    };
    window.addEventListener("report-updated", handler);
    return () => window.removeEventListener("report-updated", handler);
  }, [id]);

  const getStatusColor = (status) => {
    switch(status) {
      case "Submitted": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Assigned": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Resolved": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "Submitted": return "⏳";
      case "Assigned": return "👷";
      case "Resolved": return "✅";
      default: return "📋";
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
          <p className="text-sm dark:text-gray-400 text-gray-600">Loading report details...</p>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen dark:bg-dark-900 bg-gray-50 flex items-center justify-center p-4">
        <div className="card p-8 text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 text-2xl">❌</span>
          </div>
          <h2 className="text-xl font-bold dark:text-white text-gray-900 mb-2">
            Report Not Found
          </h2>
          <p className="text-sm dark:text-gray-400 text-gray-600 mb-6">
            The report you're looking for doesn't exist or you don't have access to it.
          </p>
          <button 
            onClick={() => nav("/my-reports")}
            className="btn-primary"
          >
            Back to My Reports
          </button>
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
            onClick={() => nav("/my-reports")}
            className="w-8 h-8 flex items-center justify-center rounded-lg dark:bg-dark-700 bg-gray-100"
          >
            ←
          </button>
          <div>
            <h1 className="text-xl font-bold dark:text-white text-gray-900">Track Report</h1>
            <p className="text-sm dark:text-gray-400 text-gray-600">
              Monitor the progress of your report
            </p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Report Photo */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Report Photo</h2>
          <img 
            src={report.photoURL} 
            alt="Report" 
            className="w-full max-w-md mx-auto rounded-lg"
          />
        </div>

        {/* Report Details */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Report Details</h2>
          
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
                <span className="text-blue-600 text-lg">{getStatusIcon(report.status)}</span>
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
                <span className="text-green-600 text-lg">📅</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Submitted</p>
                <p className="text-sm dark:text-gray-400 text-gray-600">
                  {new Date(report.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            {report.assignedTo && (
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600 text-lg">👤</span>
                </div>
                <div>
                  <p className="text-sm font-medium dark:text-white text-gray-900">Assigned To</p>
                  <p className="text-sm dark:text-gray-400 text-gray-600">{report.assignedTo}</p>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <span className="text-gray-600 text-lg">🆔</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Report ID</p>
                <p className="text-xs font-mono dark:text-gray-400 text-gray-600">{report._id}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Timeline */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Progress Timeline</h2>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <p className="font-medium dark:text-white text-gray-900">Report Submitted</p>
                <p className="text-sm dark:text-gray-400 text-gray-600">
                  {new Date(report.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            {report.status === "Assigned" && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <p className="font-medium dark:text-white text-gray-900">Report Assigned</p>
                  <p className="text-sm dark:text-gray-400 text-gray-600">
                    Assigned to {report.assignedTo}
                  </p>
                </div>
              </div>
            )}

            {report.status === "Resolved" && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <p className="font-medium dark:text-white text-gray-900">Issue Resolved</p>
                  <p className="text-sm dark:text-gray-400 text-gray-600">
                    The issue has been resolved
                  </p>
                </div>
              </div>
            )}

            {report.status === "Submitted" && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 border-2 border-gray-300 dark:border-gray-600 rounded-full flex items-center justify-center">
                  <span className="text-gray-400 text-sm">⏳</span>
                </div>
                <div>
                  <p className="font-medium dark:text-white text-gray-900">Under Review</p>
                  <p className="text-sm dark:text-gray-400 text-gray-600">
                    Your report is being reviewed by our team
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button 
            onClick={() => nav("/my-reports")}
            className="btn-secondary flex-1"
          >
            Back to My Reports
          </button>
          <button 
            onClick={() => nav("/home")}
            className="btn-primary flex-1"
          >
            Report Another Issue
          </button>
        </div>
      </div>
    </div>
  );
}
