const cards = [
  { label: "Critical response", key: "critical", tone: "critical" },
  { label: "High priority", key: "high", tone: "high" },
  { label: "Medium watchlist", key: "medium", tone: "medium" },
  { label: "Low noise", key: "low", tone: "low" },
];

export default function StatsGrid({ counts }) {
  return (
    <section className="stats-grid">
      {cards.map((card) => (
        <article key={card.key} className={`stat-card stat-${card.tone}`}>
          <p>{card.label}</p>
          <strong>{counts[card.key] || 0}</strong>
        </article>
      ))}
    </section>
  );
}
