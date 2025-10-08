import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";
import { addToBasket } from "../redux/Cart/cartSlice";
import { BiHeart } from "react-icons/bi";
import { addHeart, toggleHeart } from "../redux/heart/heartSlice";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

const Products = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { hearts } = useSelector((store) => store.hearts);

  const handleAddToBasket = () => {
    dispatch(addToBasket({ product, count: 1 }));
  };
  const isHearted = hearts.some((item) => item.id === product.id);
  const handleHeart = () => {
    dispatch(toggleHeart(product));
  };

  console.log(hearts);

  return (
    <div className="flex flex-col lg:gap-5 border border-gray-200 lg:p-5 rounded-xl shadow-2xl hover:bg-gray-100 hover:scale-105 transition duration-300 ease-in-out md:p-3 md:gap-2">
      <button onClick={handleHeart}>
        {isHearted ? (
          <AiFillHeart
            size={30}
            className="text-red-600 transition-transform duration-300 scale-110 cursor-pointer"
          />
        ) : (
          <AiOutlineHeart
            size={30}
            className="text-gray-400 hover:text-red-500 transition-transform duration-300 cursor-pointer"
          />
        )}
      </button>
      <div className="flex flex-col lg:gap-2 md:gap-1">
        <img
          className="lg:w-[350px] lg:h-[350px] mx-auto object-contain md:w-[200px] md:h-[200px]"
          src={product.image}
          alt=""
        />
        <div className="flex flex-col lg:gap-2 lg:my-5 md:gap-1 md:my-2">
          <h1 className="font-bold lg:text-2xl text-center text-gray-800 italic text-wrap line-clamp-1 md:text-lg ">
            {product.title}
          </h1>
          <span className="text-end text-gray-700 italic lg:text-lg lg:mt-2 md:text-sm md:mt-1">
            {product.category}
          </span>
        </div>
      </div>
      <p className="lg:line-clamp-2 text-gray-900 lg:text-xl md:text-sm md:line-clamp-2">
        {product.description}
      </p>
      <div className="flex justify-between items-center">
        <span className="lg:text-2xl font-bold md:text-lg">
          {product.price} <span className="text-md"> ₺</span>
        </span>
        <span className="lg:text-xl font-semibold md:text-sm">
          {product.rating.rate}
        </span>
      </div>
      <div className="flex justify-center items-center gap-5">
        <button
          onClick={handleAddToBasket}
          className="bg-gray-900 text-white  lg:p-3 rounded-full lg:text-lg hover:bg-red-300 hover:text-black md:p-2 md:text-sm"
        >
          Sepete Ekle
        </button>
        <button
          onClick={() => navigate(`/products/${product.id}`)}
          className="bg-red-300 text-black lg:p-3 rounded-full lg:text-lg hover:bg-gray-900 hover:text-white md:p-2 md:text-sm"
        >
          Detaylar
        </button>
      </div>
    </div>
  );
};

export default Products;
