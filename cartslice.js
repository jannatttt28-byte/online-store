import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = 'http://localhost:5000/cart';

const getHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
});

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async () => {
    const response = await axios.get(API, getHeaders());
    return response.data;
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ productId, quantity }) => {
    await axios.post(
      API,
      { productId, quantity },
      getHeaders()
    );

    const response = await axios.get(API, getHeaders());
    return response.data;
  }
);
export const updateQuantity = createAsyncThunk(
  'cart/updateQuantity',
  async ({ productId, quantity }) => {
    await axios.put(
      `${API}/${productId}`,
      { quantity },
      getHeaders()
    );

    const response = await axios.get(API, getHeaders());
    return response.data;
  }
);
export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (productId) => {
    await axios.delete(`${API}/${productId}`, getHeaders());

    const response = await axios.get(API, getHeaders());
    return response.data;
  }
);

const cartSlice = createSlice({
  name: 'cart',

  initialState: {
    cartItems: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(addToCart.fulfilled, (state, action) => {
        state.cartItems = action.payload;
      })

      .addCase(updateQuantity.fulfilled, (state, action) => {
  state.cartItems = action.payload;
})

      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.cartItems = action.payload;
      });
  },
});

export default cartSlice.reducer;