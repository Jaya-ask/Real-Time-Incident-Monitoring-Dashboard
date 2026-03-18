import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  role: "admin",
  filters: {
    query: "",
    severity: "all",
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setRole(state, action) {
      state.role = action.payload;
    },
    setQuery(state, action) {
      state.filters.query = action.payload;
    },
    setSeverity(state, action) {
      state.filters.severity = action.payload;
    },
  },
});

export const { setRole, setQuery, setSeverity } = uiSlice.actions;
export const selectRole = (state) => state.ui.role;
export const selectFilters = (state) => state.ui.filters;

export default uiSlice.reducer;
