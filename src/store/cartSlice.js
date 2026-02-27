import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], 
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload; 
      const found = state.items.find((i) => i.id === product.id);

      if (found) {
        found.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
    },

    removeFromCart(state, action) {
      const id = action.payload;
      state.items = state.items.filter((i) => i.id !== id);
    },

    increaseQty(state, action) {
      const id = action.payload;
      const found = state.items.find((i) => i.id === id);
      if (found) found.qty += 1;
    },

    decreaseQty(state, action) {
      const id = action.payload;
      const found = state.items.find((i) => i.id === id);
      if (!found) return;

      found.qty -= 1;
      if (found.qty <= 0) {
        state.items = state.items.filter((i) => i.id !== id);
      }
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} = cartSlice.actions;


export default cartSlice.reducer;