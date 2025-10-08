import React from "react";
import { TbFaceIdError } from "react-icons/tb";

const Error = () => {
  return (
    <div className="flex flex-col items-center justify-center text-red-500">
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <TbFaceIdError size={100} />

      <p className="text-2xl font-bold">Please try again</p>
    </div>
  );
};

export default Error;
