"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Car,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

import RoleSelectionView from "./RoleSelectionView";
import { setActiveRole } from "@/lib/auth";

export default function LoginForm() {
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState("OWNER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const DEMO_EMAIL = "admin@slotsync.com";
  const DEMO_PASSWORD = "123456";

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (
      email !== DEMO_EMAIL ||
      password !== DEMO_PASSWORD
    ) {
      setError("Invalid email or password.");
      return;
    }

    // Save Logged-in Role
    setActiveRole(selectedRole);

    if (rememberMe) {
      localStorage.setItem("remember", "true");
    }

    switch (selectedRole) {
      case "OWNER":
        router.push("/owner/dashboard");
        break;

      case "MANAGER":
        router.push("/manager/dashboard");
        break;

      case "TECHNICIAN":
        router.push("/technician/dashboard");
        break;

      default:
        router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-400 via-white to-indigo-400 flex items-center justify-center px-3 py-3">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl px-6 py-4">

        <div className="flex justify-center">
          <div className="h-11 w-11 rounded-full bg-indigo-600 flex items-center justify-center text-white">
            <Car size={22} />
          </div>
        </div>

        <h1 className="mt-2 text-center text-[28px] font-bold">
          SlotSync
        </h1>

        <p className="mt-1 text-center text-sm text-gray-500">
          Login to continue to your account
        </p>

        <div className="mt-3">
          <RoleSelectionView
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
          />
        </div>

        <form
          onSubmit={handleLogin}
          className="mt-3 space-y-3"
        >
          <div>
            <label className="text-[15px] font-medium text-gray-700">
              Email
            </label>

            <div className="mt-2 flex items-center rounded-xl border px-3">
              <Mail size={14} className="text-gray-400" />

              <input
                type="email"
                placeholder="Enter your email"
                className="h-9 w-full px-3 text-sm outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="text-[15px] font-medium text-gray-700">
              Password
            </label>

            <div className="mt-2 flex items-center rounded-xl border px-3">
              <Lock size={14} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="h-9 w-full px-3 text-sm outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Forgot Password?
            </button>

            <button
              type="button"
              className="text-sm font-medium text-gray-600 hover:text-indigo-700"
            >
              Register
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="h-9 w-full rounded-xl bg-indigo-600 text-white font-semibold transition hover:bg-indigo-700"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}