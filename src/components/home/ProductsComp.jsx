import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../../redux/products/productsSlice";
import Products from "../../pages/Products";
import ReactPaginate from "react-paginate";
import Loader from "../loader/Loader";
import Error from "../error/Error";

const ProductsComp = () => {
  const dispatch = useDispatch();
  const { selectedCategory } = useSelector((store) => store.categories); // ✅ doğru state
  const { loading, error, products } = useSelector((store) => store.products);

  // Kategoriye göre filtreleme
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Ürünleri çek
  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const [itemOffset, setItemOffset] = useState(0);
  const itemsPerPage = 4;
  const endOffset = itemOffset + itemsPerPage;

  const currentItems = filteredProducts.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(filteredProducts.length / itemsPerPage);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % filteredProducts.length;
    setItemOffset(newOffset);
  };

  if (loading) return <Loader />;

  if (error) return <Error error={error} />;

  return (
    <div className="flex-1 bg-gray-200 text-black">
      <div>
        <h1 className="lg:text-3xl font-bold text-center lg:mt-5 md:text-2xl md:mt-3">
          {selectedCategory === "all"
            ? "Tüm Ürünler"
            : `${selectedCategory?.toUpperCase()} Ürünler`}
        </h1>
        <hr className="lg:w-[20%] mx-auto lg:mt-4 border-black rounded-full border-t-2 md:w-[10%]" />
      </div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6 p-5 md:gap-2 md:p-2 md:mt-4">
        {currentItems.map((product, i) => (
          <Products product={product} key={i} />
        ))}
      </div>

      <div className="flex justify-center mt-6">
        <ReactPaginate
          className="paginate"
          breakLabel="..."
          nextLabel=">"
          onPageChange={handlePageClick}
          pageRangeDisplayed={5}
          pageCount={pageCount}
          previousLabel="<"
          renderOnZeroPageCount={null}
        />
      </div>
    </div>
  );
};

export default ProductsComp;
