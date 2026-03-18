import { useDispatch, useSelector } from "react-redux";
import AlertTable from "./components/AlertTable";
import AdminActivityPanel from "./components/AdminActivityPanel";
import FilterBar from "./components/FilterBar";
import Header from "./components/Header";
import SeverityChart from "./components/SeverityChart";
import StatsGrid from "./components/StatsGrid";
import { useAlertsSocket } from "./hooks/useAlertsSocket";
import {
  selectAlerts,
  selectConnectionStatus,
  selectLastUpdated,
  selectSeverityCounts,
} from "./store/alertsSlice";
import { selectFilters, selectRole, setQuery, setRole, setSeverity } from "./store/uiSlice";

export default function App() {
  useAlertsSocket();

  const dispatch = useDispatch();
  const alerts = useSelector(selectAlerts);
  const role = useSelector(selectRole);
  const filters = useSelector(selectFilters);
  const connectionStatus = useSelector(selectConnectionStatus);
  const lastUpdated = useSelector(selectLastUpdated);
  const severityCounts = useSelector(selectSeverityCounts);

  const stats = severityCounts.reduce((accumulator, item) => {
    accumulator[item.severity] = item.count;
    return accumulator;
  }, {});

  return (
    <main className="app-shell">
      <Header
        role={role}
        onRoleChange={(value) => dispatch(setRole(value))}
        connectionStatus={connectionStatus}
        lastUpdated={lastUpdated}
      />

      <StatsGrid counts={stats} />

      <section className="dashboard-grid">
        <div className="dashboard-main">
          <FilterBar
            filters={filters}
            onQueryChange={(value) => dispatch(setQuery(value))}
            onSeverityChange={(value) => dispatch(setSeverity(value))}
          />
          <AlertTable alerts={alerts} role={role} />
        </div>

        <div className="dashboard-side">
          <SeverityChart data={severityCounts} />
          {role === "admin" ? (
            <AdminActivityPanel alerts={alerts} />
          ) : (
            <section className="panel activity-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">User view</p>
                  <h2>Read-only context</h2>
                </div>
              </div>
              <p className="user-note">
                Standard users can monitor incident flow, apply filters, and inspect severity trends without access
                to ownership and source-routing controls.
              </p>
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
