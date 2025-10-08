import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getCategories,
  setSelectedCategory,
} from "../../redux/category/categorySlice";
import Loader from "../loader/Loader";
import Error from "../error/Error";

const CategoryComp = () => {
  const dispatch = useDispatch();
  const { loading, error, categories, selectedCategory } = useSelector(
    (store) => store.categories
  );

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  if (loading) return <Loader loading={loading} />;
  if (error) return <Error error={error} />;

  return (
    <div className="lg:w-1/6 lg:h-[30rem] sticky top-32 ml-6 bg-gray-900 text-white rounded-lg shadow-xl md:w-1/4 ">
      <div>
        <h1 className="lg:text-2xl font-bold text-center mt-5 md:text-xl">
          Kategoriler
        </h1>
        <hr className="lg:w-[50%] mx-auto lg:mt-4 border-white border-t-2 md:w-[40%] md:mt-3" />
      </div>

      <div>
        {/* Tüm Ürünler */}
        <h1
          onClick={() => dispatch(setSelectedCategory("all"))}
          className={`lg:text-xl md:text-sm font-bold text-center mt-5 capitalize cursor-pointer hover:bg-gray-400 hover:text-black rounded-md transition duration-300 ease-in-out ${
            selectedCategory === "all" ? "bg-gray-400 text-black" : ""
          }`}
        >
          Tüm Ürünler
          <hr className="w-[50%] mx-auto mt-4 rounded-full border-white border-t-4 md:w-[40%] md:mt-3" />
        </h1>

        {/* Kategoriler */}
        {categories?.map((category, i) => (
          <div key={i}>
            <h1
              onClick={() => dispatch(setSelectedCategory(category))}
              className={`lg:text-xl md:text-sm font-bold text-center mt-5 capitalize cursor-pointer hover:bg-gray-400 hover:text-black rounded-md transition duration-300 ease-in-out ${
                selectedCategory === category ? "bg-gray-400 text-black" : ""
              }`}
            >
              {category}
              <hr className="lg:w-[50%] mx-auto lg:mt-4 rounded-full border-white border-t-4 md:w-[40%] md:mt-3" />
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryComp;
