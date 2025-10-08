import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../redux/count/countSlice";
import { addToBasket } from "../redux/Cart/cartSlice";

const ProductList = ({ product }) => {
  const dispatch = useDispatch();
  const { count } = useSelector((store) => store.counts);

  const handleIncrement = () => {
    if (count < product.rating.count) {
      dispatch(increment());
    }
  };

  const handleDecrement = () => {
    if (count > 0) {
      dispatch(decrement());
    }
  };

  const handleAddToBasket = () => {
    if (count > 0) {
      dispatch(addToBasket({ product, count }));
    }
  };

  return (
    <div>
      <div className="">
        <div className="flex gap-5 items-center">
          <img
            src={product.image}
            alt={product.title}
            className="lg:w-[500px] lg:h-[500px] md:w-[300px] md:h-[300px] object-contain"
          />

          <div className="flex flex-col gap-5">
            <h1 className="md:text-3xl lg:text-4xl font-bold italic text-center">
              {product.title}
            </h1>
            <p className="text-center ml-5 mr-5 md:text-lg lg:text-2xl text-gray-800">
              {product.description}
            </p>
            <div className="flex items-start justify-end gap-9 mt-5 mr-5">
              <p className="md:text-lg lg:text-xl">
                Count : {product.rating.count}
              </p>
              <p className="md:text-lg lg:text-xl">
                Raiting : {product.rating.rate}
              </p>
            </div>
            <p className="flex items-center justify-end mr-5 md:text-2xl lg:text-3xl text-red-800 font-semibold">
              Price : {product.price} ₺
            </p>
          </div>
        </div>
        <div className="lg:-mt-48 md:-mt-32 flex flex-col   justify-center gap-5 ml-20">
          <div className="mt-10 flex items-center justify-center gap-5">
            <span
              onClick={handleDecrement}
              className="text-center bg-gray-800 text-white p-2 w-10 h-10 rounded-full hover:bg-white hover:text-gray-800 hover:border-2 hover:border-gray-800 transition duration-300 ease cursor-pointer "
            >
              -
            </span>
            <div className="text-center text-xl">{count}</div>
            <span
              onClick={count < product.rating.count ? handleIncrement : null}
              className="text-center bg-gray-800 text-white p-2 w-10 h-10 rounded-full hover:bg-white hover:text-gray-800 hover:border-2 hover:border-gray-800 transition duration-300 ease cursor-pointer"
            >
              +
            </span>
          </div>
          <div className="mt-5  flex items-center justify-center">
            <button
              onClick={handleAddToBasket}
              className="   px-8 py-4 text-white font-semibold bg-gray-800 rounded-full transition-all duration-300 ease-in-out hover:bg-white hover:text-gray-800 hover:border-2 hover:border-gray-800 hover:rounded-[10%_10%_70%_70%/10%_10%_150%_150%]"
            >
              Sepete Ekle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
