import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/giara-logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-[#E7F4ED] shadow-sm w-full">
      {/* ===== Desktop layout ===== */}
      <div className="hidden lg:flex items-center justify-between max-w-[1440px] h-[120px] mx-auto px-[60px]">
        {/* Logo */}
        <Link to="/">
          <img
            src={logo}
            alt="Giara Logo"
            className="w-[100px] h-[41px] object-contain cursor-pointer"
          />
        </Link>

        {/* Menu Links */}
        <ul className="flex items-center justify-center gap-[50px] text-gray-700 font-medium">
          {/* Home */}
          <li>
            <Link
              to="/"
              className={`${
                isActive("/")
                  ? "bg-[#36A468] text-white px-[20px] py-[12px] rounded-[16px]"
                  : "hover:text-[#36A468] transition"
              } cursor-pointer`}
            >
              Home
            </Link>
          </li>

          {/* Products & Services */}
          <li>
            <Link
              to="/products"
              className={`${
                isActive("/products")
                  ? "bg-[#36A468] text-white px-[20px] py-[12px] rounded-[16px]"
                  : "hover:text-[#36A468] transition"
              } cursor-pointer`}
            >
              Products & Services
            </Link>
          </li>

          {/* Contact */}
          <li>
            <Link
              to="/contact"
              className={`${
                isActive("/contact")
                  ? "bg-[#36A468] text-white px-[20px] py-[12px] rounded-[16px]"
                  : "hover:text-[#36A468] transition"
              } cursor-pointer`}
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Login / Sign Up */}
        <div className="flex items-center gap-[18px] mr-[30px]">
          <Link
            to="/login"
            className="border border-[#36A468] text-[#036948] px-[16px] py-[8px] rounded-[14px] font-medium hover:bg-[#E7F4ED] transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-[#36A468] text-white px-[18px] py-[8px] rounded-[14px] font-medium hover:opacity-90 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>

      {/* ===== Mobile layout ===== */}
      <div className="lg:hidden flex items-center justify-between px-6 py-4">
        <Link to="/">
          <img
            src={logo}
            alt="Giara Logo"
            className="w-[90px] h-auto object-contain"
          />
        </Link>

        {/* Hamburger / Close button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#036948] text-3xl focus:outline-none"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* ===== Mobile Dropdown ===== */}
      {menuOpen && (
        <div className="lg:hidden bg-[#E7F4ED] border-t border-gray-200 px-6 pb-6">
          <ul className="flex flex-col gap-4 text-gray-700 font-medium mt-4">
            {/* Home */}
            <li>
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className={`${
                  isActive("/")
                    ? "bg-[#36A468] text-white px-4 py-2 rounded-[10px] w-fit"
                    : "hover:text-[#36A468]"
                }`}
              >
                Home
              </Link>
            </li>

            {/* Products & Services */}
            <li>
              <Link
                to="/products"
                onClick={() => setMenuOpen(false)}
                className={`${
                  isActive("/products")
                    ? "bg-[#36A468] text-white px-4 py-2 rounded-[10px] w-fit"
                    : "hover:text-[#36A468]"
                }`}
              >
                Products & Services
              </Link>
            </li>

            {/* Contact */}
            <li>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className={`${
                  isActive("/contact")
                    ? "bg-[#36A468] text-white px-4 py-2 rounded-[10px] w-fit"
                    : "hover:text-[#36A468]"
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Login / Sign Up buttons for mobile */}
          <div className="flex items-center gap-3 mt-6">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="border border-[#36A468] text-[#036948] px-[16px] py-[8px] rounded-[14px] font-medium hover:bg-[#E7F4ED] transition w-full text-center"
            >
              Login
            </Link>

            <Link
              to="/signup"
              onClick={() => setMenuOpen(false)}
              className="bg-[#36A468] text-white px-5 py-2 rounded-[12px] font-medium hover:opacity-90 transition w-full text-center"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
