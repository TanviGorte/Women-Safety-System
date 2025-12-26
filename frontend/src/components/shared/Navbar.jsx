import React from "react";
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";

function NavBar({ setShowLogin }) {
  return (
    <div className="relative">
      <nav className="bg-[#115E59] py-3 px-6 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.3)] fixed top-0 left-0 w-full z-30">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <div className="text-2xl tracking-wide font-semibold text-white">
              <Link to="/">Leonia</Link>
            </div>
            <ul className="hidden md:flex space-x-12 text-lg font-medium">
              <Link
                to="/dashboard"
                className="text-white hover:text-[#A7F3D0] transition-colors duration-300"
              >
                Home
              </Link>
              <Link
                to="/dashboard"
                className="text-white hover:text-[#A7F3D0] transition-colors duration-300"
              >
                Explore
              </Link>
            </ul>
          </div>
          <div className="flex items-center space-x-6">
            <button className="text-white p-2 rounded-full border-2 border-white hover:bg-white hover:text-[#115E59] transition-all duration-300">
              <FiSearch className="text-xl" />
            </button>

            <Link
              to="/dashboard"
              className="hidden md:block text-white border-2 border-white px-4 py-1 rounded-md hover:bg-white hover:text-[#115E59] transition-all duration-300"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
