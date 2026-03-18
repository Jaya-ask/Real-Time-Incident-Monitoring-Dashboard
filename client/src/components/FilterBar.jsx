export default function FilterBar({ filters, onQueryChange, onSeverityChange }) {
  return (
    <section className="filter-bar">
      <label>
        <span>Search alerts</span>
        <input
          type="search"
          value={filters.query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search by service, source, status, or message"
        />
      </label>

      <label>
        <span>Severity</span>
        <select value={filters.severity} onChange={(event) => onSeverityChange(event.target.value)}>
          <option value="all">All severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </label>
    </section>
  );
}
