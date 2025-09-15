import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useAdminApi } from "../services/api";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default icon issue in React-Leaflet
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function Dashboard() {
  const { api, socket } = useAdminApi();
  const [reports, setReports] = useState([]);

  // Load reports from backend
  async function loadReports() {
    try {
      const res = await api.get("/api/reports", { withCredentials: true });
      if (res.data && Array.isArray(res.data)) {
        setReports(res.data); // reports array
      } else {
        console.warn("Unexpected reports response:", res.data);
        setReports([]);
      }
    } catch (err) {
      console.error("Failed to load reports:", err);
      setReports([]);
    }
  }

  useEffect(() => {
    loadReports();

    if (socket) {
      // Join admin room
      socket.emit("join", "admin");

      // Listen for new reports
      socket.on("new-report", (newReport) => {
        setReports((prev) => [newReport, ...prev]);
      });

      // Listen for updates on existing reports
      socket.on("report-updated", (updatedReport) => {
        setReports((prev) =>
          prev.map((r) => (r._id === updatedReport._id ? updatedReport : r))
        );
      });

      // Cleanup
      return () => {
        socket.off("new-report");
        socket.off("report-updated");
      };
    }
  }, [socket]);

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Reports
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {reports.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Pending
              </p>
              <p className="text-2xl font-bold text-yellow-600">
                {reports.filter((r) => r.status === "Submitted").length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <span className="text-2xl">⏳</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Assigned
              </p>
              <p className="text-2xl font-bold text-blue-600">
                {reports.filter((r) => r.status === "Assigned").length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <span className="text-2xl">👷</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Resolved
              </p>
              <p className="text-2xl font-bold text-green-600">
                {reports.filter((r) => r.status === "Resolved").length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <span className="text-2xl">✅</span>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Live Reports Map
          </h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Real-time updates
            </span>
          </div>
        </div>
        <div style={{ height: "60vh" }}>
          <MapContainer
            center={[12.9716, 77.5946]}
            zoom={13}
            className="h-full rounded-lg"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />

            {Array.isArray(reports) &&
              reports.map((r) =>
                r.location?.coordinates ? (
                  <Marker
                    key={r._id}
                    position={[
                      r.location.coordinates[1],
                      r.location.coordinates[0],
                    ]}
                  >
                    <Popup>
                      <div className="p-2">
                        <div className="font-bold text-lg mb-2">
                          {r.category}
                        </div>
                        {r.photoURL && (
                          <img
                            src={r.photoURL}
                            alt="report"
                            className="w-48 h-32 object-cover rounded mb-2"
                          />
                        )}
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">Status:</span>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                r.status === "Submitted"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : r.status === "Assigned"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-green-100 text-green-800"
                              }`}
                            >
                              {r.status}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">
                            {new Date(r.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ) : null
              )}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
