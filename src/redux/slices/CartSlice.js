import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

export const CartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      state.push(action.payload);
      toast.success("Item added to cart!");
    },
    removeItem: (state, action) => {
      toast.error("Item removed from cart!");
      return state.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addItem, removeItem } = CartSlice.actions;
export default CartSlice.reducer;
