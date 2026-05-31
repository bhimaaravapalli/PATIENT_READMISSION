export default function Filters({ diagnoses, filters, onChange }) {
  const handle = (e) =>
    onChange(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const clear = () => onChange({ diagnosis: "", risk_level: "" });
  const hasFilters = filters.diagnosis || filters.risk_level;

  return (
    <div className="filters">
      <span className="filters-label">🔍 Filter by:</span>

      <select name="diagnosis" value={filters.diagnosis} onChange={handle}>
        <option value="">All Diagnoses</option>
        {diagnoses.map(d => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>

      <select name="risk_level" value={filters.risk_level} onChange={handle}>
        <option value="">All Risk Levels</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      {hasFilters && (
        <button className="clear-btn" onClick={clear}>✕ Clear</button>
      )}
    </div>
  );
}
