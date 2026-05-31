export default function SummaryCards({ summary }) {
  const cards = [
    {
      label: "Total Patients",
      value: summary.total_patients,
      icon: "👥",
      color: "blue",
    },
    {
      label: "High Risk Patients",
      value: summary.high_risk_count,
      icon: "⚠️",
      color: "red",
    },
    {
      label: "Avg. Length of Stay",
      value: `${summary.avg_length_of_stay} days`,
      icon: "🛏️",
      color: "purple",
    },
    {
      label: "Readmission Risk",
      value: `${summary.readmission_risk_pct}%`,
      icon: "📊",
      color: "orange",
    },
  ];

  return (
    <div className="cards-grid">
      {cards.map(card => (
        <div key={card.label} className={`card card--${card.color}`}>
          <div className="card-icon">{card.icon}</div>
          <div className="card-body">
            <div className="card-value">{card.value}</div>
            <div className="card-label">{card.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
