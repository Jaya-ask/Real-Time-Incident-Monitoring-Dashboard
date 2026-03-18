import { createSelector, createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  connectionStatus: "connecting",
  lastUpdated: null,
};

const alertsSlice = createSlice({
  name: "alerts",
  initialState,
  reducers: {
    seedAlerts(state, action) {
      state.items = action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    addAlert(state, action) {
      state.items.unshift(action.payload);
      state.items = state.items.slice(0, 50);
      state.lastUpdated = new Date().toISOString();
    },
    setConnectionStatus(state, action) {
      state.connectionStatus = action.payload;
    },
  },
});

export const { seedAlerts, addAlert, setConnectionStatus } = alertsSlice.actions;

const selectAlertsState = (state) => state.alerts;
const selectUiState = (state) => state.ui;

export const selectAlerts = createSelector(
  [selectAlertsState, selectUiState],
  ({ items }, { filters }) => {
    const query = filters.query.trim().toLowerCase();

    return items.filter((alert) => {
      const matchesSeverity = filters.severity === "all" || alert.severity === filters.severity;
      const haystack = `${alert.message} ${alert.service} ${alert.source} ${alert.status}`.toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      return matchesSeverity && matchesQuery;
    });
  },
);

export const selectSeverityCounts = createSelector([selectAlerts], (alerts) =>
  ["critical", "high", "medium", "low"].map((severity) => ({
    severity,
    count: alerts.filter((alert) => alert.severity === severity).length,
  })),
);

export const selectConnectionStatus = (state) => state.alerts.connectionStatus;
export const selectLastUpdated = (state) => state.alerts.lastUpdated;

export default alertsSlice.reducer;
