import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSortOrder } from "../../redux/products/productsSlice";

const SectionComp = () => {
  const dispatch = useDispatch();
  const { sortOrder } = useSelector((store) => store.products);

  const handleSort = (e) => {
    dispatch(setSortOrder(sortOrder === e.target.value ? "" : e.target.value));
  };
  return (
    <div className="mb-16">
      <select
        onChange={handleSort}
        name=""
        id=""
        className="p-4 w-40 rounded-lg flex items-center justify-end bg-gray-900 text-white md:w-32 md:p-2 md:text-sm"
      >
        <option value="">Seçiniz</option>
        <option className="hover:bg-gray-400" value="inc">
          Artan
        </option>
        <option value="dec">Azalan</option>
      </select>
    </div>
  );
};

export default SectionComp;
