import { configureStore } from "@reduxjs/toolkit";
import productsSlice from "./products/productsSlice";
import categoriesSlice from "./category/categorySlice";
import singleProductSlice from "./products/singleProductSlice";
import countSlice from "./count/countSlice";
import cartSlice from "./Cart/cartSlice";
import heartSlice from "./heart/heartSlice";
const store = configureStore({
  reducer: {
    products: productsSlice,
    categories: categoriesSlice,
    singleProduct: singleProductSlice,
    counts: countSlice,
    // basket: basketSlice,
    cart: cartSlice,
    hearts: heartSlice,
  },
});

export default store;
