import React, { useState } from "react";
import googleIcon from "../../assets/icons/google-icon.svg";
import appleIcon from "../../assets/icons/apple-icon.svg";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup data:", formData);
  };

  return (
    <section className="min-h-screen bg-white flex flex-col items-center px-6 py-12 relative overflow-hidden">
      {/* ===== Signup Container ===== */}
      <div className="bg-white rounded-[24px] w-full max-w-[650px] mt-[60px] flex flex-col items-start">
        <div className="w-full px-10">
          {/* === Heading === */}
          <h2
            className="text-[#000000] font-bold mb-[30px] whitespace-nowrap"
            style={{
              fontSize: "40px",
              lineHeight: "48px",
              height: "48px",
              width: "255px",
            }}
          >
            Get Started Now
          </h2>

          {/* === Form === */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 w-full max-w-[600px]"
          >
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-[#000000] font-medium text-[16px]"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full h-[64px] border border-gray-300 rounded-[14px] px-4 py-3 text-[16px] focus:ring-2 focus:ring-[#36A468] focus:outline-none"
                required
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-[#000000] font-medium text-[16px]"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className="w-full h-[64px] border border-gray-300 rounded-[14px] px-4 py-3 text-[16px] focus:ring-2 focus:ring-[#36A468] focus:outline-none"
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2 relative">
              <label
                htmlFor="password"
                className="text-[#000000] font-medium text-[16px]"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="********"
                className="w-full h-[64px] border border-gray-300 rounded-[14px] px-4 py-3 text-[16px] focus:ring-2 focus:ring-[#36A468] focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-4 top-[42px] text-gray-500 hover:text-[#36A468]"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            {/* Terms */}
            <label className="flex items-center gap-2 text-gray-700 text-[15px] mt-2">
              <input
                type="checkbox"
                className="w-[16px] h-[16px] border border-gray-400 rounded-sm accent-[#36A468]"
                required
              />
              I agree to the terms & policy
            </label>

            {/* Signup Button */}
            <button
              type="submit"
              className="w-[143px] h-[57px] bg-[#36A468] text-white rounded-[16px] py-[16px] px-[32px] font-semibold text-[16px] mt-[20px] hover:opacity-90 transition"
            >
              Sign Up
            </button>
          </form>
        </div>

        {/* === Divider and Social Section === */}
        <div className="w-full flex flex-col items-center mt-[30px]">
          {/* Divider */}
          <div className="flex items-center justify-center gap-4 text-gray-500 text-sm w-full max-w-[400px] mb-5">
            <span className="border-t border-gray-300 w-[80px]"></span>
            <span>Or</span>
            <span className="border-t border-gray-300 w-[80px]"></span>
          </div>

          {/* Social Buttons */}
          <div className="flex items-center justify-center gap-6">
            <button className="border border-[#D9D9D9] bg-white rounded-[10px] w-[190px] h-[32px] flex items-center justify-center gap-[10px] px-[20px] py-[4px] hover:bg-gray-100 transition">
              <img src={googleIcon} alt="Google" className="w-4 h-4" />
              <span className="text-[12px] font-medium text-gray-800">
                Sign in with Google
              </span>
            </button>

            <button className="border border-[#D9D9D9] bg-white rounded-[10px] w-[190px] h-[32px] flex items-center justify-center gap-[10px] px-[20px] py-[4px] hover:bg-gray-100 transition">
              <img src={appleIcon} alt="Apple" className="w-4 h-4" />
              <span className="text-[12px] font-medium text-gray-800">
                Sign in with Apple
              </span>
            </button>
          </div>

          {/* Footer Text */}
          <p className="text-gray-600 text-[15px] mt-[30px] text-center">
            Have an account?{" "}
            <a
              href="/login"
              className="text-[#36A468] font-medium hover:underline"
            >
              Sign In
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
