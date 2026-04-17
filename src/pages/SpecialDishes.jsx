import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaHeart, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// Asset Import
import images from "../assets";

const DISHES_DATA = [
  {
    id: 1,
    name: "Fattoush salad",
    price: "24.00",
    rating: 4.9,
    img: images.fattoushSalad,
  },
  {
    id: 2,
    name: "Vegetable salad",
    price: "26.00",
    rating: 4.6,
    img: images.vegetableSalad,
  },
  {
    id: 3,
    name: "Egg vegi salad",
    price: "23.00",
    rating: 4.5,
    img: images.eggSalad,
  },
  {
    id: 4,
    name: "Fattoush salad",
    price: "24.00",
    rating: 4.9,
    img: images.fattoushSalad,
  },
  {
    id: 5,
    name: "Vegetable salad",
    price: "26.00",
    rating: 4.6,
    img: images.vegetableSalad,
  },
  {
    id: 6,
    name: "Egg vegi salad",
    price: "23.00",
    rating: 4.5,
    img: images.eggSalad,
  },
];

const SpecialDishes = () => {
  const swiperRef = useRef(null);

  return (
    <section className="max-w-7xl mx-auto px-8 py-20 relative">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div className="space-y-4">
          <p className="text-[#FF6868] font-bold tracking-[0.2em] uppercase text-sm">
            Special Dishes
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 max-w-md leading-tight">
            Standout Dishes From Our Menu
          </h2>
        </div>

        {/* Custom Navigation Buttons */}
        <div className="flex gap-4 mt-8 md:mt-0">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="w-12 h-12 rounded-full bg-[#EFEFEF] flex items-center justify-center text-gray-600 hover:bg-[#39DB4A] hover:text-white transition-all duration-300"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="w-12 h-12 rounded-full bg-[#39DB4A] flex items-center justify-center text-white hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* Slider */}
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        modules={[Navigation]}
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-12"
      >
        {DISHES_DATA.map((dish) => (
          <SwiperSlide key={dish.id} className="py-8">
            <DishCard dish={dish} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

const DishCard = ({ dish }) => {
  const { name, price, rating, img } = dish;

  return (
    <div className="bg-white rounded-[40px] p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-50 relative group cursor-pointer hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
      {/* Favorite Heart Tag - Matches exact shape in image */}
      <div className="absolute top-0 right-0 bg-[#39DB4A] p-4 rounded-tr-[40px] rounded-bl-[30px] text-white">
        <FaHeart className="text-xl" />
      </div>

      {/* Image Container */}
      <div className="flex justify-center my-6">
        <img
          src={img}
          alt={name}
          className="w-48 h-48 object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Details */}
      <div className="space-y-2 mt-auto">
        <h3 className="text-2xl font-bold text-gray-900">{name}</h3>
        <p className="text-gray-500 font-medium text-sm">
          Description of the item
        </p>

        <div className="flex items-center justify-between pt-4">
          <p className="text-xl font-bold text-gray-900">
            <span className="text-[#FF6868] text-sm mr-1">$</span>
            {price}
          </p>
          <div className="flex items-center gap-2">
            <FaStar className="text-yellow-400" />
            <span className="font-bold text-gray-700">{rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialDishes;
