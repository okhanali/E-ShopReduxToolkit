import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ProductList from "./ProductList";
import { getSingleProduct } from "../redux/products/singleProductSlice";

const Detail = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singleProduct } = useSelector((store) => store.singleProduct);

  useEffect(() => {
    dispatch(getSingleProduct(id));
  }, [dispatch, id]);

  return (
    <div className="mt-36 ml-10">
      {singleProduct && singleProduct.id ? (
        <ProductList key={singleProduct.id} product={singleProduct} />
      ) : (
        <p>Ürün bulunamadı.</p>
      )}
    </div>
  );
};

export default Detail;
