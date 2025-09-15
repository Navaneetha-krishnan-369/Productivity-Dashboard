import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Success(){
  const nav = useNavigate();
  const location = useLocation();
  const [countdown, setCountdown] = useState(5);
  const reportId = location.state?.reportId;

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          nav("/my-reports");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [nav]);

  return (
    <div className="min-h-screen dark:bg-dark-900 bg-gray-50 flex items-center justify-center p-4">
      <div className="card p-8 text-center max-w-md w-full">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-green-600 text-4xl">✅</span>
        </div>
        
        <h2 className="text-2xl font-bold dark:text-white text-gray-900 mb-4">
          Report Submitted Successfully!
        </h2>
        
        <p className="text-sm dark:text-gray-400 text-gray-600 mb-6">
          Your civic issue report has been submitted and is now being reviewed by our team.
        </p>

        {reportId && (
          <div className="bg-primary-50 dark:bg-primary-900 rounded-lg p-4 mb-6">
            <p className="text-sm font-medium dark:text-white text-gray-900 mb-1">
              Report ID
            </p>
            <p className="text-xs font-mono dark:text-gray-300 text-gray-600">
              {reportId}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <button 
            onClick={() => nav("/my-reports")}
            className="btn-primary w-full"
          >
            View My Reports
          </button>
          
          <button 
            onClick={() => nav("/home")}
            className="btn-secondary w-full"
          >
            Report Another Issue
          </button>
        </div>

        <p className="text-xs dark:text-gray-500 text-gray-500 mt-4">
          Redirecting to My Reports in {countdown} seconds...
        </p>
      </div>
    </div>
  );
}
