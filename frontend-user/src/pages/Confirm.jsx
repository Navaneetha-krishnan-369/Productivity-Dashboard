import React, { useEffect, useState } from "react";
import { useApi } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Confirm() {
  const nav = useNavigate();
  const { api } = useApi();
  const [pending, setPending] = useState(null);
  const [photoData, setPhotoData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const p = JSON.parse(sessionStorage.getItem("pendingReport") || "null");
    const photo = localStorage.getItem("pendingPhoto");
    setPending(p);
    setPhotoData(photo);
  }, []);

  async function submit() {
    if (!pending || !photoData) {
      alert("No report or photo to submit");
      return;
    }

    setIsSubmitting(true);
    try {
      const form = new FormData();
      const blob = dataURLtoBlob(photoData);
      form.append("photo", blob, "report.jpg");
      form.append("category", pending.category);
      form.append("lat", pending.coords?.lat ?? "");
      form.append("lng", pending.coords?.lng ?? "");

      // Debugging log
      for (let [key, value] of form.entries()) {
        console.log(`${key}:`, value);
      }

      const res = await api.post("/api/reports", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      localStorage.removeItem("pendingPhoto");
      sessionStorage.removeItem("pendingReport");
      nav("/success", { state: { reportId: res.data._id } });
    } catch (e) {
      alert(e?.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function dataURLtoBlob(dataurl) {
    const arr = dataurl.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    return new Blob([u8arr], { type: mime });
  }

  if (!pending) {
    return (
      <div className="min-h-screen dark:bg-dark-900 bg-gray-50 flex items-center justify-center p-4">
        <div className="card p-8 text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 text-2xl">⚠️</span>
          </div>
          <h2 className="text-xl font-bold dark:text-white text-gray-900 mb-2">
            No Pending Report
          </h2>
          <p className="text-sm dark:text-gray-400 text-gray-600 mb-4">
            Please go back and capture an issue first.
          </p>
          <button onClick={() => nav("/home")} className="btn-primary">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const categoryIcons = {
    Pothole: "🕳️",
    Streetlight: "💡",
    Garbage: "🗑️",
    Water: "💧",
    Road: "🛣️",
    Other: "📝",
  };

  return (
    <div className="min-h-screen dark:bg-dark-900 bg-gray-50">
      {/* Header */}
      <header className="dark:bg-dark-800 bg-white border-b dark:border-dark-700 border-gray-200 px-4 py-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => nav("/capture")}
            className="w-8 h-8 flex items-center justify-center rounded-lg dark:bg-dark-700 bg-gray-100"
          >
            ←
          </button>
          <div>
            <h1 className="text-xl font-bold dark:text-white text-gray-900">
              Confirm Report
            </h1>
            <p className="text-sm dark:text-gray-400 text-gray-600">
              Review and submit your report
            </p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Photo Preview */}
        {photoData && (
          <div className="card p-6">
            <h2 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">
              Photo
            </h2>
            <img
              src={photoData}
              alt="Report photo"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
        )}

        {/* Report Details */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">
            Report Details
          </h2>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                <span className="text-primary-600 text-lg">
                  {categoryIcons[pending.category] || "📝"}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">
                  Issue Type
                </p>
                <p className="text-lg font-semibold dark:text-white text-gray-900">
                  {pending.category}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-lg">📍</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">
                  Location
                </p>
                <p className="text-sm dark:text-gray-400 text-gray-600">
                  {pending.coords
                    ? `${pending.coords.lat.toFixed(4)}, ${pending.coords.lng.toFixed(4)}`
                    : "Location not available"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-lg">🕒</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">
                  Report Time
                </p>
                <p className="text-sm dark:text-gray-400 text-gray-600">
                  {new Date().toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={submit}
          disabled={isSubmitting}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Submitting Report..." : "Submit Report"}
        </button>

        {/* Back Button */}
        <button onClick={() => nav("/capture")} className="btn-secondary w-full">
          Edit Report
        </button>
      </div>
    </div>
  );
}
