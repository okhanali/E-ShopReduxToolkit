import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: true,
  error: null,
  products: [],
  sortOrder: "",
};

export const getProducts = createAsyncThunk("products", async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  return data;
});

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
      if (state.sortOrder === "inc") {
        state.products.sort((a, b) => a.price - b.price);
      } else if (state.sortOrder === "dec") {
        state.products.sort((a, b) => b.price - a.price);
      } else {
        state.products.sort((a, b) => a.id - b.id);
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getProducts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;
      state.products = action.payload;
    });
  },
});

export const { setSortOrder } = productsSlice.actions;

export default productsSlice.reducer;
