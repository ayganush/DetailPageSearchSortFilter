import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  basket: [],
  totalPrice: 0,
  totalCount: 0,
};


const calculateTotals = (state) => {
  state.totalPrice = state.basket.reduce(
    (sum, item) => sum + item.price * item.count,
    0
  );
  state.totalCount = state.basket.reduce((sum, item) => sum + item.count, 0);
};

export const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    // Məhsulu səbətə əlavə et və payload içində count varsa onu istifadə et
    Addbasket: (state, action) => {
      let existProduct = state.basket.find(
        (item) => item.id === action.payload.id
      );

      if (existProduct) {
        existProduct.count += action.payload.count || 1;
      } else {
        state.basket.push({ ...action.payload, count: action.payload.count || 1 });
      }

      calculateTotals(state);
    },

    Increment: (state, action) => {
      let findProduct = state.basket.find((item) => item.id === action.payload);
      if (findProduct) {
        findProduct.count += 1;
      }
      calculateTotals(state);
    },

    Decrement: (state, action) => {
      let findProduct = state.basket.find((item) => item.id === action.payload);
      if (findProduct) {
        if (findProduct.count > 1) {
          findProduct.count -= 1;
        } else {
          state.basket = state.basket.filter((item) => item.id !== action.payload);
        }
      }
      calculateTotals(state);
    },

    DeleteBasket: (state, action) => {
      state.basket = state.basket.filter((item) => item.id !== action.payload);
      calculateTotals(state);
    },

    ClearBasket: (state) => {
      state.basket = [];
      state.totalPrice = 0;
      state.totalCount = 0;
    },
  },
});

export const { Addbasket, Increment, Decrement, DeleteBasket, ClearBasket } =
  basketSlice.actions;
export default basketSlice.reducer;
