import { configureStore } from "@reduxjs/toolkit";
import alertsReducer from "./store/alertsSlice";
import uiReducer from "./store/uiSlice";

export const store = configureStore({
  reducer: {
    alerts: alertsReducer,
    ui: uiReducer,
  },
});
