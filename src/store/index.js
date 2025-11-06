import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import categoriesReducer from './categoriesSlice'
import productsReducer from './productsSlice'
import saleReducer from './saleSlice'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    categories: categoriesReducer,
    products: productsReducer,
    sale: saleReducer,
  },
})
