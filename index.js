import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userslice';
import counterReducer from './counterSlice';
import productReducer from './productSlice';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: {
    users: userReducer,
    counter: counterReducer,
    products: productReducer,
    cart: cartReducer,
  },
});