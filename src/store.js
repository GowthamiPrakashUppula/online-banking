import { configureStore } from "@reduxjs/toolkit";
import couterReducer from "./couterSlice";

export const store = configureStore({
  reducer: {
    counter: couterReducer,
  },
});
