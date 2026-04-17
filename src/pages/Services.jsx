import React from "react";
import { FiUsers, FiTruck, FiShoppingBag, FiGift } from "react-icons/fi";

const SERVICES_DATA = [
  {
    id: 1,
    title: "CATERING",
    description: "Delight your guests with our flavors and presentation",
    icon: <FiUsers className="text-4xl text-[#39DB4A]" />,
  },
  {
    id: 2,
    title: "FAST DELIVERY",
    description: "We deliver your order promptly to your door",
    icon: <FiTruck className="text-4xl text-[#39DB4A]" />,
  },
  {
    id: 3,
    title: "ONLINE ORDERING",
    description: "Explore menu & order with ease using our Online Ordering",
    icon: <FiShoppingBag className="text-4xl text-[#39DB4A]" />,
  },
  {
    id: 4,
    title: "GIFT CARDS",
    description: "Give the gift of exceptional dining with Foodi Gift Cards",
    icon: <FiGift className="text-4xl text-[#39DB4A]" />,
  },
];

const Services = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24 flex flex-col lg:flex-row items-center gap-16">
      {/* Left Content */}
      <div className="w-full lg:w-1/2 space-y-8">
        <div className="space-y-4">
          <p className="text-[#FF6868] font-bold tracking-[0.2em] uppercase text-sm">
            Our Story & Services
          </p>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Our Culinary Journey <br /> And Services
          </h2>
        </div>

        <p className="text-gray-600 text-xl leading-relaxed max-w-lg">
          Rooted in passion, we curate unforgettable dining experiences and
          offer exceptional services, blending culinary artistry with warm
          hospitality.
        </p>

        <button className="bg-[#39DB4A] text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl shadow-green-100 hover:bg-[#32c041] transition-all duration-300">
          Explore
        </button>
      </div>

      {/* Right Content: Services Grid */}
      <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8">
        {SERVICES_DATA.map((service) => (
          <div
            key={service.id}
            className="bg-white p-10 rounded-[40px] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] border border-gray-50 flex flex-col items-center text-center space-y-4 hover:scale-105 transition-transform duration-300 cursor-pointer group"
          >
            <div className="mb-2 transition-transform duration-300 group-hover:scale-110">
              {service.icon}
            </div>
            <h3 className="text-[#39DB4A] font-bold text-lg tracking-wider">
              {service.title}
            </h3>
            <p className="text-[#555] font-medium leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
