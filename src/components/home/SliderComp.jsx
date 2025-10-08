import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";

const SliderComp = () => {
  const navigate = useNavigate();
  var settings = {
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };
  return (
    <div className="mb-36 ">
      <Slider {...settings}>
        <div className="flex bg-[#F6F6F6] lg:mb-6 lg:mt-[   md:mb-0 md:mt-[10rem] ">
          <div className="flex items-center justify-center md:gap-14">
            <div className="flex flex-col w-[50%] text-center ">
              <h1 className="lg:text-8xl font-bold lg:my-5 md:text-[36px] md:my-10 ">
                E-Shop'a Hosgeldiniz
              </h1>
              <span className="lg:text-5xl text-gray-900 font-semibold lg:my-5 md:text-2xl md:my-2">
                E-Shop'ta Büyük İndirimler
              </span>
              <p className="lg:text-2xl text-gray-800 md:text-sm">
                E-Shop ile moda, teknoloji ve yaşam tarzında aradığınız her şeyi
                tek bir yerde bulun. Kaliteli ürünler, güvenli alışveriş ve
                hızlı teslimat ayrıcalığıyla tanışın. Şimdi fırsatları
                kaçırmadan alışverişe başlayın!
              </p>
              <div className="flex items-center justify-center">
                <button
                  onClick={() => navigate("/discount")}
                  className="lg:h-[60px] lg:w-[300px] lg:text-2xl border border-gray-950 lg:mt-10 rounded-xl hover:bg-gray-950 hover:text-white md:h-[40px] md:w-[200px] md:text-xl md:mt-5"
                >
                  Fırsatları İncele
                </button>
              </div>
            </div>

            <img
              src="https://p1-image-greyder.sm.mncdn.com/mnresize/1268/1536/4y1sa17452-17854_image_1.jpg?v=1746212408064"
              className="lg:w-[50%] lg:h-[700px] object-cover md:h-[350px]"
              alt=""
            />
          </div>
        </div>
        <div className="flex bg-[#F6F6F6] md:mb-0 md:mt-[10rem]  ">
          <div className="flex items-center justify-center md:gap-14">
            <div className="flex flex-col w-[50%] text-center ">
              <h1 className="lg:text-8xl font-bold lg:my-5 md:text-[36px] md:my-10">
                E-Shop'a Hosgeldiniz
              </h1>
              <span className="lg:text-5xl text-gray-900 font-semibold lg:my-5 md:text-2xl md:my-2">
                E-Shop'ta Büyük İndirimler
              </span>
              <p className="lg:text-2xl  text-gray-800 md:text-sm">
                E-Shop ile moda, teknoloji ve yaşam tarzında aradığınız her şeyi
                tek bir yerde bulun. Kaliteli ürünler, güvenli alışveriş ve
                hızlı teslimat ayrıcalığıyla tanışın. Şimdi fırsatları
                kaçırmadan alışverişe başlayın!
              </p>
              <div className="flex items-center justify-center md:mt-5">
                <button
                  onClick={() => navigate("/discount")}
                  className="lg:h-[60px] lg:w-[300px] lg:text-2xl border border-gray-950 lg:mt-10 rounded-xl hover:bg-gray-950 hover:text-white md:h-[40px] md:w-[200px] md:text-xl "
                >
                  Fırsatları İncele
                </button>
              </div>
            </div>
            <img
              src="https://p1-image-greyder.sm.mncdn.com/mnresize/1268/1536/5y1sa18530-19620_2.jpg?v=1744905603644"
              className="lg:w-[50%] lg:h-[700px] object-cover md:h-[300px]"
              alt=""
            />
          </div>
        </div>
      </Slider>
    </div>
  );
};

export default SliderComp;
