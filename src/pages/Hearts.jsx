import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Hearts = () => {
  const navigate = useNavigate();
  const { hearts } = useSelector((store) => store.hearts);

  if (hearts.length === 0) {
    return (
      <div className="mt-36 flex items-center justify-center text-center text-gray-700 font-semibold text-2xl">
        Beğenilen Ürün bulunamadı
      </div>
    );
  }

  return (
    <div className="mt-24 grid lg:grid-cols-3 md:grid-cols-2 gap-6 p-5">
      {hearts.map((product) => (
        <div
          key={product.id}
          className="border border-gray-200 rounded-xl shadow-lg p-4 hover:scale-105 transition duration-300 cursor-pointer"
          onClick={() => navigate(`/products/${product.id}`)}
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-64 object-contain mb-4"
          />
          <h2 className="font-bold text-lg text-gray-800">{product.title}</h2>
          <p className="text-gray-600 mt-2">{product.category}</p>
          <div className="flex justify-between items-center">
            <p className="text-red-600 font-semibold mt-2">{product.price} ₺</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Hearts;
