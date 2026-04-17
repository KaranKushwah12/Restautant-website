import React from "react";
import { FiSearch, FiShoppingBag, FiPhoneCall } from "react-icons/fi";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
      {/* Logo */}
      <div className="flex items-center gap-1 text-2xl font-bold">
        <span className="bg-[#39DB4A] text-white px-2 py-0.5 rounded-md">
          F
        </span>
        <span>OODI</span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex gap-8 font-medium text-gray-700">
        <a href="#" className="text-[#39DB4A]">
          Home
        </a>
        <a href="#" className="hover:text-[#39DB4A]">
          Menu ▾
        </a>
        <a href="#" className="hover:text-[#39DB4A]">
          Services ▾
        </a>
        <a href="#">Offers</a>
      </div>

      {/* Icons & Contact */}
      <div className="flex items-center gap-6">
        <FiSearch className="text-xl cursor-pointer" />
        <div className="relative cursor-pointer">
          <FiShoppingBag className="text-xl" />
          <span className="absolute -top-2 -right-2 bg-[#39DB4A] text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
            8
          </span>
        </div>
        <button className="bg-[#39DB4A] text-white px-6 py-2.5 rounded-full flex items-center gap-2 font-medium hover:shadow-lg transition">
          <FiPhoneCall /> Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
