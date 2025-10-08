import React from "react";
import ClipLoader from "react-spinners/ClipLoader";

const Loader = ({ loading }) => {
  return (
    <div className=" w-2/4 flex flex-col gap-10 justify-center items-center">
      <ClipLoader color="#111827" loading={loading} size={50} />
      <h1 className="text-2xl text-gray-800">
        Yükleniyor....{" "}
        <span className="text-gray-800 text-lg">Lütfen Bekleyiniz</span>
      </h1>
    </div>
  );
};

export default Loader;
