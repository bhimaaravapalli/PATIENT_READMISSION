from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from datetime import date, timedelta
import random

app = FastAPI(title="Patient Readmission Risk API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DIAGNOSES = [
    "Heart Failure", "COPD", "Pneumonia", "Diabetes",
    "Hip Fracture", "Stroke", "Sepsis", "Renal Failure"
]

def generate_patients(n=80):
    random.seed(42)
    patients = []
    base_date = date(2025, 3, 1)
    for i in range(1, n + 1):
        age = random.randint(30, 90)
        diagnosis = random.choice(DIAGNOSES)
        previous_admissions = random.randint(0, 8)
        medication_count = random.randint(1, 15)
        length_of_stay = random.randint(1, 20)
        discharge_date = base_date + timedelta(days=random.randint(0, 90))

        # Risk score formula
        score = (
            (age / 90) * 25 +
            (previous_admissions / 8) * 35 +
            (medication_count / 15) * 20 +
            (length_of_stay / 20) * 20
        )
        score = round(min(max(score, 0), 100), 1)

        if score < 35:
            risk_level = "Low"
        elif score < 65:
            risk_level = "Medium"
        else:
            risk_level = "High"

        patients.append({
            "patient_id": f"P{i:04d}",
            "age": age,
            "diagnosis": diagnosis,
            "discharge_date": discharge_date.isoformat(),
            "previous_admissions": previous_admissions,
            "medication_count": medication_count,
            "length_of_stay": length_of_stay,
            "risk_score": score,
            "risk_level": risk_level,
        })
    return patients

PATIENTS = generate_patients()


class SummaryStats(BaseModel):
    total_patients: int
    high_risk_count: int
    avg_length_of_stay: float
    readmission_risk_pct: float


@app.get("/patients")
def get_patients(
    diagnosis: Optional[str] = Query(None),
    risk_level: Optional[str] = Query(None),
):
    result = PATIENTS
    if diagnosis:
        result = [p for p in result if p["diagnosis"] == diagnosis]
    if risk_level:
        result = [p for p in result if p["risk_level"] == risk_level]
    return result


@app.get("/summary", response_model=SummaryStats)
def get_summary():
    total = len(PATIENTS)
    high_risk = sum(1 for p in PATIENTS if p["risk_level"] == "High")
    avg_stay = round(sum(p["length_of_stay"] for p in PATIENTS) / total, 1)
    risk_pct = round(high_risk / total * 100, 1)
    return {
        "total_patients": total,
        "high_risk_count": high_risk,
        "avg_length_of_stay": avg_stay,
        "readmission_risk_pct": risk_pct,
    }


@app.get("/diagnoses")
def get_diagnoses() -> List[str]:
    return sorted(DIAGNOSES)
