const RISK_META = {
  Low:    { className: "badge badge--low",    label: "Low" },
  Medium: { className: "badge badge--medium", label: "Medium" },
  High:   { className: "badge badge--high",   label: "High" },
};

const COLUMNS = [
  { key: "patient_id",         label: "Patient ID" },
  { key: "age",                label: "Age" },
  { key: "diagnosis",          label: "Diagnosis" },
  { key: "discharge_date",     label: "Discharge Date" },
  { key: "previous_admissions",label: "Prev. Admissions" },
  { key: "medication_count",   label: "Medications" },
  { key: "length_of_stay",     label: "LOS (days)" },
  { key: "risk_score",         label: "Risk Score" },
  { key: "risk_level",         label: "Risk Level" },
];

function SortIcon({ active, dir }) {
  if (!active) return <span className="sort-icon sort-icon--inactive">⇅</span>;
  return <span className="sort-icon">{dir === "asc" ? "↑" : "↓"}</span>;
}

export default function PatientTable({ patients, loading, sortConfig, onSort }) {
  return (
    <div className="table-wrapper">
      <div className="table-header-row">
        <h2 className="table-title">Patient Records</h2>
        <span className="table-count">{patients.length} patient{patients.length !== 1 ? "s" : ""}</span>
      </div>

      {loading ? (
        <div className="loading">Loading patients…</div>
      ) : patients.length === 0 ? (
        <div className="empty">No patients match the selected filters.</div>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {COLUMNS.map(col => (
                  <th
                    key={col.key}
                    onClick={() => onSort(col.key)}
                    className={sortConfig.key === col.key ? "sorted" : ""}
                  >
                    {col.label}
                    <SortIcon active={sortConfig.key === col.key} dir={sortConfig.dir} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {patients.map(p => {
                const risk = RISK_META[p.risk_level];
                return (
                  <tr key={p.patient_id} className={`row--${p.risk_level.toLowerCase()}`}>
                    <td className="patient-id">{p.patient_id}</td>
                    <td>{p.age}</td>
                    <td>{p.diagnosis}</td>
                    <td>{p.discharge_date}</td>
                    <td>{p.previous_admissions}</td>
                    <td>{p.medication_count}</td>
                    <td>{p.length_of_stay}</td>
                    <td>
                      <div className="score-cell">
                        <span>{p.risk_score}</span>
                        <div className="score-bar">
                          <div
                            className={`score-fill score-fill--${p.risk_level.toLowerCase()}`}
                            style={{ width: `${p.risk_score}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={risk.className}>{risk.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
