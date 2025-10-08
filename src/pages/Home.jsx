import React from "react";
import SliderComp from "../components/home/SliderComp";
import SectionComp from "../components/home/SectionComp";
import CategoryComp from "../components/home/CategoryComp";
import ProductsComp from "../components/home/ProductsComp";

const Home = () => {
  return (
    <div className=" bg-[#F6F6F6] py-28 ">
      <div>
        {/* Slider */}
        <SliderComp />
      </div>

      <div className="flex items-center justify-end mr-11">
        {/* Section */}
        <SectionComp />
      </div>

      <div className="flex items-start gap-10 ">
        {/* KAtegori */}
        <CategoryComp />
        {/* Ürünler */}
        <ProductsComp />
      </div>
    </div>
  );
};

export default Home;
