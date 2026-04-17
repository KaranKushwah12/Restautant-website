import React from "react";
import { FaStar } from "react-icons/fa";
import chefImg from "../assets/images/chefImg.png"; // Your chef image
import user1 from "../assets/images/user1.png"; // User avatars
import user2 from "../assets/images/user2.png";
import user3 from "../assets/images/user3.png";

const Testimonials = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24 flex flex-col md:flex-row items-center gap-20">
      {/* Left Side: Image & Decor */}
      <div className="relative w-full md:w-1/2 flex justify-center">
        {/* The Green Arched Background */}
        <div className="absolute bottom-0 w-[300px] h-[350px] bg-[#52E060] rounded-t-full -z-10" />

        {/* Main Chef Image */}
        <div className="relative">
          <img
            src={chefImg}
            alt="Our Best Chef"
            className="w-[450px] object-contain"
          />

          <span className="absolute left-0 bottom-1/3 text-4xl animate-bounce">
            😋
          </span>
          <span className="absolute right-10 top-1/2 text-3xl">🍕</span>

          {/* Floating Card: "Our Best Chef" */}
          <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 bg-white px-6 py-3 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-2 whitespace-nowrap">
            <span className="font-bold text-gray-800">Our Best Chef</span>
            <span>👨‍🍳</span>
          </div>
        </div>
      </div>

      {/* Right Side: Content */}
      <div className="w-full md:w-1/2 space-y-8">
        <div className="space-y-4">
          <p className="text-[#FF6868] font-bold tracking-[0.2em] uppercase text-sm">
            Testimonials
          </p>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-[1.1]">
            What Our Customers <br /> Say About Us
          </h2>
        </div>

        <blockquote className="text-gray-600 text-xl leading-relaxed font-medium italic">
          “I had the pleasure of dining at Foodi last night, and I'm still
          raving about the experience! The attention to detail in presentation
          and service was impeccable”
        </blockquote>

        {/* Feedback Section */}
        <div className="flex flex-wrap items-center gap-6 pt-4">
          {/* Overlapping Avatars */}
          <div className="flex -space-x-4">
            {[user1, user2, user3].map((img, index) => (
              <img
                key={index}
                src={img}
                alt="Customer"
                className="w-14 h-14 rounded-full border-4 border-white object-cover shadow-sm"
              />
            ))}
          </div>

          {/* Stats */}
          <div className="space-y-1">
            <h4 className="font-bold text-gray-900 text-lg">
              Customer Feedback
            </h4>
            <div className="flex items-center gap-2">
              <FaStar className="text-yellow-400" />
              <span className="font-bold text-gray-700">4.9</span>
              <span className="text-gray-500 font-medium">(18.6k Reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
