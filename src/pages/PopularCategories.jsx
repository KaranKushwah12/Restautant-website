import React from "react";
import images from "../assets";

const CATEGORIES_DATA = [
  {
    id: 1,
    name: "Main Dish",
    quantity: "86 dishes",
    img: images.burgerIcon,
    isSpecialButton: true,
  },
  {
    id: 2,
    name: "Break Fast",
    quantity: "12 break fast",
    img: images.breakfastIcon,
    isSpecialButton: true,
  },
  {
    id: 3,
    name: "Dessert",
    quantity: "48 dessert",
    img: images.dessertIcon,
    isSpecialButton: true,
  },
  {
    id: 4,
    name: "Browse All",
    quantity: "255 Items",
    img: images.juiceIcon,
    isSpecialButton: true,
  },
];

const PopularCategories = () => {
  return (
    <section className="bg-white py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <header className="mb-16">
          <p className="text-sm font-bold tracking-widest text-[#FF6868] uppercase mb-3">
            Customer Favorites
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Popular Catagories
          </h2>
        </header>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES_DATA.map((data) => (
            <CategoryCard key={data.id} data={data} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Reusable Sub-Component (CategoryCard)
const CategoryCard = ({ data }) => {
  const { name, quantity, img, isSpecialButton } = data;

  // Render a button element if it's "Browse All", otherwise just a display card.
  const cardContent = (
    <div className="flex flex-col items-center justify-center space-y-5">
      <div className="bg-[#C1F1C6]/60 rounded-full w-28 h-28 flex items-center justify-center">
        <img
          src={img}
          alt={`Visual icon for ${name}`}
          className="w-16 h-16 object-contain"
          loading="lazy"
        />
      </div>

      {/* Text Content */}
      <div className="text-center">
        <h3 className="text-xl font-bold text-gray-800 leading-tight">
          {name}
        </h3>
        <p className="text-sm font-medium text-gray-500 pt-1">({quantity})</p>
      </div>
    </div>
  );

  // Common styling for all cards
  const cardClasses =
    "bg-white rounded-3xl p-10 flex flex-col items-center shadow-[0_15px_60px_-10px_rgba(0,0,0,0.06)] h-full transition-all duration-300";

  if (isSpecialButton) {
    return (
      <button
        type="button"
        className={`${cardClasses} hover:shadow-2xl hover:bg-[#39DB4A] hover:text-white group hover:scale-105 active:scale-95`}
        aria-label={`View all available food items, total of ${quantity}`}
        onClick={() => {
          alert(
            `Loading all ${quantity} for ${name}... (Production Placeholder)`,
          );
        }}
      >
        {cardContent}
      </button>
    );
  }

  return <div className={cardClasses}>{cardContent}</div>;
};

export default PopularCategories;
