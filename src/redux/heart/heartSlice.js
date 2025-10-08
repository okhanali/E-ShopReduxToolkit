import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  hearts: JSON.parse(localStorage.getItem("hearts")) || [],
};

const heartSlice = createSlice({
  name: "hearts",
  initialState,
  reducers: {
    toggleHeart: (state, action) => {
      const existing = state.hearts.find(
        (item) => item.id === action.payload.id
      );

      if (existing) {
        state.hearts = state.hearts.filter(
          (item) => item.id !== action.payload.id
        );
      } else {
        state.hearts.push(action.payload);
      }

      // 2️⃣ localStorage'i güncelle
      localStorage.setItem("hearts", JSON.stringify(state.hearts));
    },
  },
});

export default heartSlice.reducer;

export const { toggleHeart } = heartSlice.actions;
