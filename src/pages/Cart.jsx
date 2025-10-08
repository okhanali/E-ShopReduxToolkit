import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrementCart,
  generateCart,
  removeCart,
} from "../redux/Cart/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { basket, cart } = useSelector((store) => store.cart);

  useEffect(() => {
    if (basket.length > 0) {
      dispatch(generateCart());
    }
  }, [basket, dispatch]);

  const handleRemove = (id) => {
    dispatch(removeCart(id));
  };
  const handleDecrement = (id) => {
    dispatch(decrementCart(id));
  };

  return (
    <div className="mt-24 ld:p-10   ">
      {cart.length === 0 ? (
        <div className="lg:text-5xl md:text-3xl text-gray-800 font-semibold text-center">
          Sepet boş
        </div>
      ) : (
        cart.map((c) => (
          <div key={c.id} className=" mx-44">
            <div className="flex items-center justify-center lg:gap-20 md:gap-10 mt-14 shadow-gray-800 shadow-xl rounded-3xl lg:p-8 md:p-5  -mx-36 ">
              <div className="w-1/2 flex lg:gap-20 md:gap-10">
                <img
                  src={c.image}
                  alt={c.title}
                  className="lg:w-[200px] lg:h-[200px] md:w-[150px] md:h-[150px] object-contain"
                />
                <div className="flex flex-col items-center  justify-center">
                  <p className="lg:text-3xl md:text-xl font-bold text-gray-800 text-center">
                    {c.title}
                  </p>
                  <p className="text-center mt-5 text-gray-600 lg:text-lg md:text-md lg:line-clamp-2 md:line-clamp-1">
                    {c.description}
                  </p>
                </div>
              </div>
              <div className="flex lg:gap-10 md:gap-5">
                <button
                  onClick={() => handleRemove(c.id)}
                  className="lg:w-20 lg:h-20 md:h-10 md:w-10 border border-gray-900 rounded-full bg-gray-800 text-white hover:bg-white hover:text-red-800 hover:border-red-800 lg:text-2xl md:text-sm transition duration-300 ease-in-out"
                >
                  Sil
                </button>
                <button
                  onClick={() => handleDecrement(c.id)}
                  className="lg:w-20 lg:h-20 md:w-10 md:h-10 border border-gray-900 rounded-full bg-gray-800 text-white hover:bg-white hover:text-gray-800 lg:text-2xl md:text-sm transition duration-300 ease-in-out"
                >
                  Azalt
                </button>
              </div>
              <div className="flex  justify-end items-center lg:gap-10 md:gap-5">
                <p className="lg:text-2xl md:text-xl font-semibold">
                  {c.quantity}
                </p>
                <p className="lg:text-2xl md:text-xl font-bold text-red-800">
                  {c.price} <span className="text-xl">₺</span>
                </p>
              </div>
            </div>
          </div>
        ))
      )}
      <div className="flex items-center justify-center md:mb-10 mx-44 mt-14 gap-3 bg-gray-800 lg:p-5 md:p-3 rounded-3xl">
        <h1 className="lg:text-3xl md:text-2xl font-semibold text-white">
          Toplam Tutar:
        </h1>
        <span className="lg:text-3xl md:text-2xl font-semibold text-white">
          {cart
            .reduce((acc, item) => acc + item.price * item.quantity, 0)
            .toFixed(2)}
          ₺
        </span>
      </div>
    </div>
  );
};

export default Cart;
