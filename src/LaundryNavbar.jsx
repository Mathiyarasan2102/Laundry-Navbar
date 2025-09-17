import React from "react";

import logo from "./assets/Logo.jpg"

export default function LaundryNavbar() {
  return (
    <nav className="bg-orange-500 flex items-center justify-between px-6 py-3 shadow-md">
      {/* Logo */}
      <div className="flex rounded-md items-center">
        <img
          src={logo} // replace with your logo path
          alt="City Wash Logo"
          className="h-12"
        />
      </div>

      {/* Navigation Links */}
      <div className="flex space-x-8 text-white font-semibold">
        <a href="/" className="hover:text-green-600 transition">
          Home
        </a>
        <a href="/book" className="hover:text-green-600 transition">
          Book Now
        </a>
        <a href="/about" className="hover:text-green-600 transition">
          About Us
        </a>
        <a href="/services" className="hover:text-green-600 transition">
          Services
        </a>
        <a href="/contact" className="hover:text-green-600 transition">
          Contact Us
        </a>
      </div>

      {/* Login Button */}
      <div>
        <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-md shadow">
          Login
        </button>
      </div>
    </nav>
  );
}
