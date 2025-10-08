import React from "react";
import { Link } from "react-router-dom";

const LeftNavbar = () => {
  return (
    <div>
      <Link to="/">
        <h1 className="font-bold lg:text-6xl hover:text-gray-400 md:text-4xl">
          E-Shop
        </h1>
      </Link>
    </div>
  );
};

export default LeftNavbar;
