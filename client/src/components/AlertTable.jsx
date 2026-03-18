const adminColumns = ["Assignee", "Source"];

export default function AlertTable({ alerts, role }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Live queue</p>
          <h2>Incoming alerts</h2>
        </div>
        <span className="table-count">{alerts.length} shown</span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Severity</th>
              <th>Service</th>
              <th>Message</th>
              <th>Status</th>
              {role === "admin" &&
                adminColumns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id}>
                <td>
                  <span className={`severity-badge severity-${alert.severity}`}>{alert.severity}</span>
                </td>
                <td>{alert.service}</td>
                <td>{alert.message}</td>
                <td>{alert.status}</td>
                {role === "admin" && <td>{alert.assignee}</td>}
                {role === "admin" && <td>{alert.source}</td>}
                <td>{new Date(alert.timestamp).toLocaleTimeString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
