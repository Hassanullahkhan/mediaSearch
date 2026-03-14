import { configureStore } from '@reduxjs/toolkit'
import searchReducer from './searchSlice'
import collectionReducer from './collectionSlice'

//tracking user bw tabs
export const store = configureStore({
  reducer: {
    search: searchReducer,
    collection: collectionReducer,
  },
})
