import React from "react";

const Discount = () => {
  return (
    <div className="md:mt-[4.5rem] lg:mt-[6rem]">
      <div className="flex flex-col items-center justify-center mx-6 md:p-4  ">
        <h1 className="md:text-3xl lg:text-6xl font-bold text-center">
          E-SHOP'un Fırsatlarına Hoşgeldiniz
        </h1>
        <hr className="w-[50%] mt-5 border-black border-t-2" />
        <p className="md:text-lg lg:text-2xl text-center mt-5 italic">
          E-Shop’un fırsatlar dünyasına hoş geldiniz! Burada favori
          ürünlerinizi, büyük indirimler ve özel kampanyalarla çok daha uygun
          fiyatlara bulabilirsiniz. Elektronikten modaya, ev eşyalarından
          aksesuarlara kadar geniş ürün yelpazemizde fırsatları kaçırmayın.
          Hadi, E-Shop ile alışverişin keyfini çıkarın ve sepetinizi fırsatlarla
          doldurun!
        </p>
      </div>
      <div className="flex items-center justify-center relative shadow-3xl mt-5 bg-white p-5  ">
        <img
          src="https://cdn.dsmcdn.com/mnresize/620/920/ty1600/prod/QC/20241108/16/80f32cb8-0779-3a93-b2fb-aeadc4dc0738/1_org_zoom.jpg"
          alt=""
          className="md:w-[500px] md:h-[600px] lg:w-[700px] lg:h-[800px] mx-auto mt-5 object-cover "
        />
        <span className="absolute md:top-48 lg:top-52 md:right-[70%] lg:right-[82%] transform -translate-x-1/2 -translate-y-1/2 text-red-600 md:text-4xl  lg:text-5xl font-bold animate-bounce">
          %25
        </span>
        <span className="absolute md:top-48 lg:top-56 md:right-[50%] lg:right-[64%] transform -translate-x-1/2 -translate-y-1/2 text-red-600  lg:text-5xl md:text-3xl font-bold ">
          İndirim
        </span>
        <p className="md:text-4xl lg:text-6xl text-center ml-5 animate-pulse">
          Grayder spor ayakkabılarda E-Shop farkıyla şimdi indirim! Şıklık,
          konfor ve özel fırsatlar bir arada. Stoklar tükenmeden yakala!
        </p>
      </div>
    </div>
  );
};

export default Discount;
