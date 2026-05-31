import { useEffect, useState } from "react";
import SummaryCards from "./components/SummaryCards";
import Filters from "./components/Filters";
import PatientTable from "./components/PatientTable";
import "./App.css";

const API = "/api";

export default function App() {
  const [summary, setSummary] = useState(null);
  const [patients, setPatients] = useState([]);
  const [diagnoses, setDiagnoses] = useState([]);
  const [filters, setFilters] = useState({ diagnosis: "", risk_level: "" });
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: "risk_score", dir: "desc" });

  useEffect(() => {
    fetch(`${API}/summary`).then(r => r.json()).then(setSummary);
    fetch(`${API}/diagnoses`).then(r => r.json()).then(setDiagnoses);
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.diagnosis) params.set("diagnosis", filters.diagnosis);
    if (filters.risk_level) params.set("risk_level", filters.risk_level);
    fetch(`${API}/patients?${params}`)
      .then(r => r.json())
      .then(data => { setPatients(data); setLoading(false); });
  }, [filters]);

  const sorted = [...patients].sort((a, b) => {
    const aVal = a[sortConfig.key];
    const bVal = b[sortConfig.key];
    const dir = sortConfig.dir === "asc" ? 1 : -1;
    return typeof aVal === "string"
      ? aVal.localeCompare(bVal) * dir
      : (aVal - bVal) * dir;
  });

  const handleSort = (key) => {
    setSortConfig(prev =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <span className="header-icon">🏥</span>
        <div>
          <h1>Patient Readmission Risk Dashboard</h1>
          <p>Monitor and classify patient readmission risk levels</p>
        </div>
      </header>

      <main className="app-main">
        {summary && <SummaryCards summary={summary} />}
        <Filters diagnoses={diagnoses} filters={filters} onChange={setFilters} />
        <PatientTable
          patients={sorted}
          loading={loading}
          sortConfig={sortConfig}
          onSort={handleSort}
        />
      </main>
    </div>
  );
}
