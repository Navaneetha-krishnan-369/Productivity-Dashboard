import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApi } from "../services/api";

export default function Register() {
  const { api } = useApi();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  async function doRegister(e) {
    e?.preventDefault();
    try {
      // We will create this backend endpoint in the next step
      await api.post("/api/auth/register", { name, email, password: pass });
      
      // On success, redirect to the login page with a message
      alert("Registration successful! Please sign in.");
      nav("/"); 

    } catch (err) {
      alert(err?.response?.data?.message || "Registration failed. Please try again.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 dark:bg-dark-900 bg-gray-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">C</span>
          </div>
          <h1 className="text-3xl font-bold dark:text-white text-gray-900">Create an Account</h1>
          <p className="text-sm dark:text-gray-400 text-gray-600 mt-2">Join to report civic issues in your city</p>
        </div>
        
        <form onSubmit={doRegister} className="card p-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-2">Full Name</label>
              <input
                className="input-field w-full"
                placeholder="Enter your full name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-2">Email Address</label>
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
              <label className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-2">Password</label>
              <input
                className="input-field w-full"
                placeholder="Create a password"
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <button type="submit" className="btn-primary w-full">
              Create Account
            </button>
          </div>

          <div className="text-center mt-4">
            <p className="text-sm dark:text-gray-400 text-gray-600">
              Already have an account?{" "}
              <Link to="/" className="font-medium text-primary-600 hover:text-primary-500">
                Sign In
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}