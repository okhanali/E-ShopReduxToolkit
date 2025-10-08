import React from "react";
import { FaSearch } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaBasketShopping } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const RightNavbar = () => {
  const navigate = useNavigate();
  const basket = useSelector((state) => state.cart.basket || []);
  const basketCount = basket.length;

  const hearts = useSelector((state) => state.hearts.hearts || []);
  const heartsCount = hearts.length;

  return (
    <div className="flex justify-center items-center lg:gap-8 md:gap-5 md:mr-5">
      <div className="flex justify-center items-center border border-gray-400 rounded-full lg:p-1 md:p-0">
        <input
          type="text"
          placeholder="Arama Yapınız..."
          className="lg:p-3 lg:text-lg rounded-full bg-gray-900 text-white outline-none md:p-2 md:text-sm"
        />
        <FaSearch size={30} className="text-white mr-5 lg:size-7  md:size-5" />
      </div>
      <div className="flex justify-center items-center relative cursor-pointer hover:scale-[1.2] transition duration-300 ease-in-out">
        <FaHeart
          onClick={() => navigate("/hearts")}
          size={30}
          className="md:size-5 lg:size-7"
        />
        <span className="absolute -top-3 -right-3 text-lg text-white bg-red-500 rounded-full w-5 h-5 flex justify-center items-center md:w-4 md:h-4 md:text-sm">
          {heartsCount}
        </span>
      </div>
      <div
        onClick={() => navigate(`/cart`)}
        className="flex justify-center items-center relative cursor-pointer hover:scale-[1.2] transition duration-300 ease-in-out"
      >
        <FaBasketShopping size={30} className="md:size-5 lg:size-7" />
        <span className="absolute -top-3 -right-3 text-lg text-white bg-red-500 rounded-full w-5 h-5 flex justify-center items-center md:w-4 md:h-4 md:text-sm">
          {basketCount}
        </span>
      </div>
    </div>
  );
};

export default RightNavbar;
