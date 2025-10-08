import React from "react";
import LeftNavbar from "./NavbarItem/LeftNavbar";
import RightNavbar from "./NavbarItem/RightNavbar";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center bg-gray-900 text-white lg:p-4 fixed top-0 left-0 right-0 z-50 md:p-4 ">
      <LeftNavbar />
      <RightNavbar />
    </div>
  );
};

export default Navbar;
