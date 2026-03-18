export default function AdminActivityPanel({ alerts }) {
  const recentCritical = alerts.filter((alert) => alert.severity === "critical").slice(0, 3);

  return (
    <section className="panel activity-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Admin controls</p>
          <h2>Escalation focus</h2>
        </div>
      </div>

      <ul className="activity-list">
        {recentCritical.length === 0 && <li>No critical incidents in the current filter set.</li>}
        {recentCritical.map((alert) => (
          <li key={alert.id}>
            <strong>{alert.service}</strong>
            <span>{alert.message}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
