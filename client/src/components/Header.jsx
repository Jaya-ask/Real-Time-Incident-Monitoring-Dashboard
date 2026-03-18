export default function Header({ role, onRoleChange, connectionStatus, lastUpdated }) {
  return (
    <header className="hero">
      <div>
        <p className="eyebrow">Security Operations Center</p>
        <h1>Real-Time Incident Monitoring Dashboard</h1>
        <p className="hero-copy">
          Track live alerts, isolate high-risk incidents, and switch the interface based on operator access.
        </p>
      </div>

      <div className="hero-panel">
        <div className={`status-pill status-${connectionStatus}`}>
          <span className="status-dot" />
          {connectionStatus}
        </div>

        <label className="role-switcher">
          <span>Role</span>
          <select value={role} onChange={(event) => onRoleChange(event.target.value)}>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </label>

        <p className="timestamp">
          Last update
          <strong>{lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : " waiting..."}</strong>
        </p>
      </div>
    </header>
  );
}
