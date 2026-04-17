import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="max-w-7xl mx-auto px-8 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-1 text-2xl font-bold">
            <span className="bg-[#39DB4A] text-white px-2 py-0.5 rounded-md">
              F
            </span>
            <span>OODI</span>
          </div>
          <p className="text-gray-500 text-lg leading-relaxed max-w-[250px]">
            Savor the artistry where every dish is a culinary masterpiece
          </p>
        </div>

        
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-gray-900">Useful links</h4>
          <ul className="space-y-4 text-gray-600 font-medium">
            <li>
              <a href="#" className="hover:text-[#39DB4A] transition">
                About us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#39DB4A] transition">
                Events
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#39DB4A] transition">
                Blogs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#39DB4A] transition">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Main Menu */}
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-gray-900">Main Menu</h4>
          <ul className="space-y-4 text-gray-600 font-medium">
            <li>
              <a href="#" className="hover:text-[#39DB4A] transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#39DB4A] transition">
                Offers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#39DB4A] transition">
                Menus
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#39DB4A] transition">
                Reservation
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-gray-900">Contact Us</h4>
          <ul className="space-y-4 text-gray-600 font-medium">
            <li>
              <a
                href="mailto:example@email.com"
                className="hover:text-[#39DB4A] transition"
              >
                example@email.com
              </a>
            </li>
            <li>
              <a
                href="tel:+64958248966"
                className="hover:text-[#39DB4A] transition"
              >
                +64 958 248 966
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#39DB4A] transition">
                Social media
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100 gap-8">
        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <SocialIcon icon={<FaFacebookF />} primary />
          <SocialIcon icon={<FaInstagram />} />
          <SocialIcon icon={<FaTwitter />} />
          <SocialIcon icon={<FaYoutube />} />
        </div>

        {/* Copyright */}
        <p className="text-gray-500 font-medium">
          Copyright © {currentYear} Dscode | All rights reserved
        </p>
      </div>
    </footer>
  );
};

// Helper Social Icon Component
const SocialIcon = ({ icon, primary = false }) => (
  <a
    href="#"
    className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300 shadow-sm
      ${
        primary
          ? "bg-[#39DB4A] text-white hover:shadow-lg hover:scale-110"
          : "bg-[#EDFFEF] text-gray-700 hover:bg-[#39DB4A] hover:text-white"
      }`}
  >
    {icon}
  </a>
);

export default Footer;
