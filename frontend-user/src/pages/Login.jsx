import React, { useState } from "react";
// 1. Import 'Link' from react-router-dom
import { useNavigate, Link } from "react-router-dom";
import { useApi } from "../services/api";

export default function Login() {
  const { api, setUser } = useApi();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  // 2. The doLogin function is now correctly defined inside the component
  async function doLogin(e) {
    e?.preventDefault();
    try {
      const res = await api.post("/api/auth/login", { email, password: pass });

      // Store the user object AND the token
      setUser(res.data.user);
      localStorage.setItem("authToken", res.data.token); // Save the token

      nav("/home");
    } catch (err) {
      alert(err?.response?.data?.message || "Login failed");
    }
  }

  async function guest() {
    try {
      const res = await api.post("/api/auth/guest", { name: "Guest User" });
      setUser(res.data.user);
      // Also save the guest token if your backend provides one
      if (res.data.token) {
        localStorage.setItem("authToken", res.data.token);
      }
      nav("/home");
    } catch (e) {
      alert("Guest failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 dark:bg-dark-900 bg-gray-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">F</span>
          </div>
          <h1 className="text-3xl font-bold dark:text-white text-gray-900">Fixi</h1>
          <p className="text-sm dark:text-gray-400 text-gray-600 mt-2">Report civic issues in your city</p>
        </div>
        
        <form
          onSubmit={doLogin}
          className="card p-8 space-y-6"
        >
          <div>
            <h2 className="text-2xl font-bold dark:text-white text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-sm dark:text-gray-400 text-gray-600">Sign in to your account</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-2">
                Email Address
              </label>
              <input
                className="input-field w-full"
                placeholder="Enter your email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-2">
                Password
              </label>
              <input
                className="input-field w-full"
                placeholder="Enter your password"
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <button 
              type="submit"
              className="btn-primary w-full"
            >
              Sign In
            </button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t dark:border-dark-700 border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 dark:bg-dark-800 bg-white dark:text-gray-400 text-gray-500">Or</span>
              </div>
            </div>
            
            <button
              type="button"
              onClick={guest}
              className="btn-secondary w-full"
            >
              Continue as Guest
            </button>
          </div>

          {/* This part will now work correctly */}
          <div className="text-center pt-4">
            <p className="text-sm dark:text-gray-400 text-gray-600">
              Don't have an account?{" "}
              <Link to="/register" className="font-medium text-primary-600 hover:text-primary-500">
                Sign Up
              </Link>
            </p>
          </div>

        </form>
      </div>
    </div>
  );
}