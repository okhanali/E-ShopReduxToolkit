import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
  loading: true,
  error: null,
  basket: JSON.parse(localStorage.getItem("basket")) || [],
};

export const getCart = createAsyncThunk("cart/getCart", async (id) => {
  const res = await fetch(`https://fakestoreapi.com/carts/${id}`);
  const data = await res.json();

  return data.products || [];
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToBasket: (state, action) => {
      const { product, count } = action.payload;

      if (!state.basket) state.basket = [];

      for (let i = 0; i < count; i++) {
        state.basket.push(product);
      }

      localStorage.setItem("basket", JSON.stringify(state.basket));
    },

    generateCart: (state) => {
      const counts = {};
      const unique = [];

      state.basket
        .filter((item) => item != null) // null veya undefined'leri at
        .forEach((item) => {
          if (!counts[item.id]) {
            counts[item.id] = 1;
            unique.push(item);
          } else {
            counts[item.id]++;
          }
        });

      state.cart = unique.map((item) => ({
        ...item,
        quantity: counts[item.id],
      }));
    },
    removeCart: (state, action) => {
      state.basket = state.basket.filter((item) => item.id !== action.payload);
      localStorage.setItem("basket", JSON.stringify(state.basket));
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    decrementCart: (state, action) => {
      const id = action.payload;

      const updatedCart = state.cart
        .map((item) => {
          if (item.id === id) {
            if (item.quantity > 1) {
              return { ...item, quantity: item.quantity - 1 };
            } else {
              return null;
            }
          }
          return item;
        })
        .filter((item) => item !== null);

      state.cart = updatedCart;

      const basketCopy = [...state.basket];
      const index = basketCopy.findIndex((item) => item.id === id);

      if (index !== -1) {
        const itemIndex = basketCopy.findIndex((item) => item.id === id);
        if (itemIndex !== -1) {
          basketCopy.splice(itemIndex, 1);
        }
      }

      state.basket = basketCopy;

      localStorage.setItem("basket", JSON.stringify(state.basket));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.cart = Array.isArray(action.payload) ? action.payload : [];
      });
  },
});

export const { addToBasket, generateCart, removeCart, decrementCart } =
  cartSlice.actions;
export default cartSlice.reducer;
