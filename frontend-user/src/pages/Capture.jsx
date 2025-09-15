import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Capture(){
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("Pothole");
  const [coords, setCoords] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const nav = useNavigate();
  const [searchParams] = useSearchParams();

  const categories = [
    { value: "Pothole", label: "Pothole", icon: "🕳️", color: "bg-orange-500" },
    { value: "Streetlight", label: "Broken Streetlight", icon: "💡", color: "bg-yellow-500" },
    { value: "Garbage", label: "Garbage Issue", icon: "🗑️", color: "bg-red-500" },
    { value: "Water", label: "Water Problem", icon: "💧", color: "bg-blue-500" },
    { value: "Road", label: "Road Issue", icon: "🛣️", color: "bg-gray-500" },
    { value: "Other", label: "Other Issue", icon: "📝", color: "bg-purple-500" }
  ];

  useEffect(() => {
    // Get category from URL params
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setCategory(categoryParam);
    }

    // Get location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords(position.coords);
          setLocationError(null);
        },
        (error) => {
          setLocationError("Location access denied. You can still report without location.");
          console.error("Location error:", error);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
      );
    } else {
      setLocationError("Geolocation not supported by this browser.");
    }
  }, [searchParams]);

  function handleFile(e){
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file size (5MB max)
      if (selectedFile.size > 5 * 1024 * 1024) {
        alert("File size too large. Please select an image under 5MB.");
        return;
      }
      setFile(selectedFile);
    }
  }

  function goConfirm(){
    if (!file) {
      alert("Please take a photo or select an image first.");
      return;
    }

    setIsLoading(true);
    
    // store in sessionStorage temporarily
    sessionStorage.setItem("pendingReport", JSON.stringify({
      category, 
      coords: coords ? { lat: coords.latitude, lng: coords.longitude } : null
    }));
    
    // store file in blob URL
    const reader = new FileReader();
    reader.onload = () => {
      localStorage.setItem("pendingPhoto", reader.result);
      nav("/confirm");
    };
    reader.readAsDataURL(file);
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
            <h1 className="text-xl font-bold dark:text-white text-gray-900">Capture Issue</h1>
            <p className="text-sm dark:text-gray-400 text-gray-600">Take a photo and provide details</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Photo Capture */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Take Photo</h2>
          
          {file ? (
            <div className="space-y-4">
              <div className="relative">
                <img 
                  src={URL.createObjectURL(file)} 
                  alt="Captured issue" 
                  className="w-full h-64 object-cover rounded-lg"
                />
                <button
                  onClick={() => setFile(null)}
                  className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center"
                >
                  ×
                </button>
              </div>
              <p className="text-sm dark:text-gray-400 text-gray-600">
                Photo captured successfully
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="border-2 border-dashed dark:border-dark-600 border-gray-300 rounded-lg p-8 text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📸</span>
                </div>
                <p className="text-sm dark:text-gray-400 text-gray-600 mb-4">
                  Take a clear photo of the issue
                </p>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFile}
                  className="hidden"
                  id="camera-input"
                />
                <label
                  htmlFor="camera-input"
                  className="btn-primary cursor-pointer inline-block"
                >
                  Take Photo
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Category Selection */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Select Issue Type</h2>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  category === cat.value
                    ? "border-primary-500 dark:bg-primary-900 bg-primary-50"
                    : "border-gray-200 dark:border-dark-600 hover:border-primary-300"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${cat.color} rounded-lg flex items-center justify-center`}>
                    <span className="text-white text-lg">{cat.icon}</span>
                  </div>
                  <span className="font-medium dark:text-white text-gray-900 text-sm">
                    {cat.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold dark:text-white text-gray-900 mb-4">Location</h2>
          {coords ? (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-lg">📍</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Location captured</p>
                <p className="text-xs dark:text-gray-400 text-gray-600">
                  {coords.latitude.toFixed(4)}, {coords.longitude.toFixed(4)}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <span className="text-yellow-600 text-lg">⚠️</span>
              </div>
              <div>
                <p className="text-sm font-medium dark:text-white text-gray-900">Location not available</p>
                <p className="text-xs dark:text-gray-400 text-gray-600">
                  {locationError || "Unable to get your location"}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Continue Button */}
        <button 
          onClick={goConfirm}
          disabled={!file || isLoading}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Processing..." : "Continue to Confirm"}
        </button>
      </div>
    </div>
  );
}
