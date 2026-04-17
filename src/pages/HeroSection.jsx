import React from "react";
import { FaPlay } from "react-icons/fa";
import logo from "../assets/images/HeroSection_img.png";
import images from "../assets";

const Hero = () => {
  const foodItems = [
    {
      name: "Spicy noodles",
      price: "18.00",
      rating: 3,
      img: images.noodles, 
    },
    {
      name: "Vegetarian salad",
      price: "23.00",
      rating: 4,
      img: images.salad,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-2 gap-12 items-center overflow-hidden">
      {/* Left Content */}
      <div className="space-y-8">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Dive into Delights <br /> Of Delectable{" "}
          <span className="text-[#39DB4A]">Food</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-md leading-relaxed">
          Where Each Plate Weaves a Story of Culinary Mastery and Passionate
          Craftsmanship
        </p>
        <div className="flex flex-wrap items-center gap-8">
          <button className="bg-[#39DB4A] text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-green-100 hover:scale-105 transition">
            Order Now
          </button>
          <div className="flex items-center gap-4 cursor-pointer group">
            <span className="text-gray-700 font-semibold">Watch Video</span>
            <div className="bg-white p-4 rounded-full shadow-md group-hover:bg-gray-50 transition-colors">
              <FaPlay className="text-sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Content (Images) */}
      <div className="relative mt-12 md:mt-0">
        {/* Main Green Background Circle */}
        <div className="bg-[#52E060] rounded-full w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10" />

        <div className="relative z-0">
          <img
            src={logo}
            alt="Woman with food"
            className="mx-auto w-full max-w-md md:max-w-full"
          />

          {/* Floating Bubble */}
          <div className="absolute top-10 left-0 md:top-20 bg-white px-4 py-2 rounded-full shadow-md text-red-500 text-sm font-medium flex items-center gap-2 animate-bounce">
            Hot spicy Food 🌶️
          </div>

          {/* Floating Cards - Mapping through foodItems array */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
            {foodItems.map((item, index) => (
              <FoodCard
                key={index}
                name={item.name}
                price={item.price}
                rating={item.rating}
                img={item.img}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Reusable Small Card Component
const FoodCard = ({ name, price, rating, img }) => (
  <div className="bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-50 min-w-[200px] hover:-translate-y-1 transition-transform">
    <img
      src={img}
      alt={name}
      className="w-14 h-14 rounded-xl object-cover bg-gray-100"
    />
    <div>
      <h4 className="font-bold text-sm text-gray-800">{name}</h4>
      <div className="flex text-yellow-400 text-xs py-1">
        {[...Array(5)].map((_, i) => (
          <span key={i}>{i < rating ? "★" : "☆"}</span>
        ))}
      </div>
      <p className="font-bold text-[#FF6868] text-sm">
        <span className="text-xs text-[#FF6868] mr-0.5">$</span>
        {price}
      </p>
    </div>
  </div>
);

export default Hero;
