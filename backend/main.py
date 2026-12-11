from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path
import pandas as pd
import joblib

app = FastAPI(title="Heart Disease Prediction API")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    # allow_origins=["http://localhost:5173"],
    allow_origins=[
    "http://localhost:5173",
    "https://heart-care-ai-eight.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Models
BASE_DIR = Path(__file__).resolve().parent

rf_model = joblib.load(BASE_DIR / "random_forest.pkl")
knn_model = joblib.load(BASE_DIR / "knn_model.pkl")
scaler = joblib.load(BASE_DIR / "scaler.pkl")

features = [
    'age', 'sex', 'cp', 'trestbps', 'chol',
    'fbs', 'restecg', 'thalach', 'exang',
    'oldpeak', 'slope', 'ca', 'thal'
]


# Input Data
class Patient(BaseModel):
    age: int
    sex: int
    cp: int
    trestbps: int
    chol: int
    fbs: int
    restecg: int
    thalach: int
    exang: int
    oldpeak: float
    slope: int
    ca: int
    thal: int


# Home API
@app.get("/")
def home():
    return {
        "message": "Heart Disease Prediction API is Running!"
    }


# Prediction API
@app.post("/predict")
def predict(data: Patient):

    patient = pd.DataFrame(
        [[
            data.age, data.sex, data.cp,
            data.trestbps, data.chol, data.fbs,
            data.restecg, data.thalach, data.exang,
            data.oldpeak, data.slope, data.ca, data.thal
        ]],
        columns=features
    )

    # Random Forest
    rf_result = int(rf_model.predict(patient)[0])

    # KNN
    patient_scaled = scaler.transform(patient)
    knn_result = int(knn_model.predict(patient_scaled)[0])

    return {
        "random_forest": rf_result,
        "knn": knn_result
    }