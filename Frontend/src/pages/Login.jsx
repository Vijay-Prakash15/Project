import { useState } from "react";
import loginImage from "../assets/login.webp";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      alert(`Logged in with Email: ${email}`);
    } else {
      alert("Please enter both email and password.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Side - Login Form */}
      <div className="flex flex-1 justify-center items-center bg-white p-8">
        {/* 🔥 Increased width */}
        <div className="w-full max-w-md md:max-w-lg lg:max-w-xl p-6 md:p-8 shadow-md rounded-xl border">
          <h1 className="text-3xl font-bold text-center mb-6">Rabbit</h1>
          <h2 className="text-xl font-semibold text-center mb-2">
            Hey there! 👋
          </h2>
          <p className="text-gray-600 text-center mb-6">
            Enter your username and password to Login.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-900 transition"
            >
              Sign In
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-600 mt-4">
            Don’t have an account?{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Register
            </a>
          </p>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden md:flex flex-1">
        <img
          src={loginImage}
          alt="Login illustration"
          className="w-full h-screen object-cover"
        />
      </div>
    </div>
  );
}
