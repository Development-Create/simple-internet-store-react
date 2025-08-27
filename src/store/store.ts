import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice.ts"
import categoriesReducer from "./slice/categoriesSlice.ts"

import productsReducer from "./slice/productsSlice.ts";
import searchReducer from "./slice/searchSlice.ts"

const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    categories: categoriesReducer,
    search: searchReducer,
  }
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch

export default store;