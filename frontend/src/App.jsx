

import { useState, useEffect } from "react";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const fields = [
  { name: "age", label: "Age", placeholder: "Enter age" },
  { name: "sex", label: "Sex (0 = Female, 1 = Male)", placeholder: "Enter 0 or 1" },
  { name: "cp", label: "Chest Pain Type (0-3)", placeholder: "Enter chest pain type" },
  { name: "trestbps", label: "Resting Blood Pressure", placeholder: "Enter blood pressure" },
  { name: "chol", label: "Cholesterol", placeholder: "Enter cholesterol level" },
  { name: "fbs", label: "Fasting Blood Sugar (0 or 1)", placeholder: "Enter 0 or 1" },
  { name: "restecg", label: "Resting ECG (0-2)", placeholder: "Enter ECG value" },
  { name: "thalach", label: "Maximum Heart Rate", placeholder: "Enter maximum heart rate" },
  { name: "exang", label: "Exercise Induced Angina (0 or 1)", placeholder: "Enter 0 or 1" },
  { name: "oldpeak", label: "Oldpeak", placeholder: "Enter oldpeak value" },
  { name: "slope", label: "Slope (0-2)", placeholder: "Enter slope value" },
  { name: "ca", label: "Number of Major Vessels (0-4)", placeholder: "Enter number of vessels" },
  { name: "thal", label: "Thal (0-3)", placeholder: "Enter thal value" },
];

const initialForm = {
  age: "",
  sex: "",
  cp: "",
  trestbps: "",
  chol: "",
  fbs: "",
  restecg: "",
  thalach: "",
  exang: "",
  oldpeak: "",
  slope: "",
  ca: "",
  thal: "",
};

function App() {
  const [activePage, setActivePage] = useState("Home");

  const [form, setForm] = useState(initialForm);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("heartcare_history")
      ) || [];
    } catch {
      return [];
    }
  });

  // Save history in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "heartcare_history",
      JSON.stringify(history)
    );
  }, [history]);

  // Navigation
  const navigate = (page) => {
    setActivePage(page);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Prediction
  const handlePredict = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const patientData = {};

      fields.forEach((field) => {
        patientData[field.name] = Number(form[field.name]);
      });

      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(patientData),
      });

      if (!response.ok) {
        throw new Error("Prediction failed");
      }

      const data = await response.json();

      setResult(data);

      // Save prediction history
      const newRecord = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        patient: patientData,
        random_forest: data.random_forest,
        knn: data.knn,
      };

      setHistory((prev) => [
        newRecord,
        ...prev,
      ]);

    } catch (err) {
      setError(
        "Unable to connect to the server. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  // Clear history
  const clearHistory = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to clear all prediction history?"
    );

    if (confirmDelete) {
      setHistory([]);
    }
  };

  // Navbar
  const renderNavbar = () => (
    <nav className="navbar">

      <div
        className="logo"
        onClick={() => navigate("Home")}
      >
        <span>♥</span> HeartCare AI
      </div>

      <div className="nav-links">

        {["Home", "Prediction", "About", "History"].map(
          (page) => (
            <button
              key={page}
              className={
                activePage === page ? "active" : ""
              }
              onClick={() => navigate(page)}
            >
              {page}
            </button>
          )
        )}

      </div>

      <button
        className="nav-button"
        onClick={() => navigate("Prediction")}
      >
        Get Started →
      </button>

    </nav>
  );

  // Home Page
  const renderHome = () => (
    <>
      <section className="hero">

        <div className="hero-content">

          <span className="badge">
            AI POWERED HEALTHCARE
          </span>

          <h1>
            Your Heart Health,
            <br />
            <span>Our Smart Prediction</span>
          </h1>

          <p>
            HeartCare AI uses Machine Learning to analyse
            patient health information and provide educational
            heart disease risk predictions.
          </p>

          <button
            className="primary-button"
            onClick={() => navigate("Prediction")}
          >
            Start Prediction →
          </button>

          <div className="hero-note">
            <span>✓</span> Machine Learning Based
            <span>✓</span> Easy to Use
            <span>✓</span> Educational Purpose
          </div>

        </div>

        <div className="hero-visual">

          <div className="heart-circle">

            <div className="heart-icon">♥</div>

            <div className="pulse-line">
              ━━━━♡━━━━
            </div>

            <h3>HeartCare AI</h3>

            <p>Smart Health Analysis</p>

          </div>

        </div>

      </section>

      <section className="features-section">

        <div className="section-heading">

          <span>OUR FEATURES</span>

          <h2>Smart Healthcare Features</h2>

          <p>
            Explore the features of our Machine Learning
            based heart disease prediction system.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Prediction</h3>
            <p>
              Uses trained Machine Learning models to
              analyse patient health information.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Health Analysis</h3>
            <p>
              Analyses important health parameters such as
              cholesterol, blood pressure and heart rate.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📁</div>
            <h3>Prediction History</h3>
            <p>
              View and manage your previous prediction
              records whenever you need them.
            </p>
          </div>

        </div>

      </section>
    </>
  );

  // Prediction Page
  const renderPrediction = () => (
    <section className="prediction-section">

      <div className="section-heading">

        <span>HEART HEALTH CHECK</span>

        <h2>Heart Disease Prediction</h2>

        <p>
          Enter the patient details to get an educational prediction.
        </p>

      </div>

      <form
        className="prediction-form"
        onSubmit={handlePredict}
      >

        <div className="form-grid">

          {fields.map((field) => (
            <div
              className="form-group"
              key={field.name}
            >

              <label htmlFor={field.name}>
                {field.label}
              </label>

              <input
                id={field.name}
                type="number"
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                step="any"
                required
              />

            </div>
          ))}

        </div>

        <button
          type="submit"
          className="primary-button predict-button"
          disabled={loading}
        >
          {loading
            ? "Predicting..."
            : "Predict Now →"}
        </button>

      </form>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {result && (
        <div className="results-section">

          <h2>Prediction Results</h2>

          <div className="result-grid">

            <div className="result-card">

              <h3>Random Forest</h3>

              <div
                className={
                  Number(result.random_forest) === 1
                    ? "result-risk"
                    : "result-safe"
                }
              >
                {Number(result.random_forest) === 1
                  ? "Heart Disease Predicted"
                  : "No Heart Disease Predicted"}
              </div>

              <p>
                Result from the Random Forest model.
              </p>

            </div>

            <div className="result-card">

              <h3>KNN Model</h3>

              <div
                className={
                  Number(result.knn) === 1
                    ? "result-risk"
                    : "result-safe"
                }
              >
                {Number(result.knn) === 1
                  ? "Heart Disease Predicted"
                  : "No Heart Disease Predicted"}
              </div>

              <p>
                Result from the K-Nearest Neighbors model.
              </p>

            </div>

          </div>

          <p className="result-note">
            This is an educational prediction, not a medical diagnosis.
          </p>

        </div>
      )}

      <div className="medical-disclaimer">
        <strong>Important Disclaimer:</strong> This application is
        for educational and demonstration purposes only. It is not
        a medical diagnostic tool. Please consult a qualified
        healthcare professional for medical advice.
      </div>

      <div className="back-button-container">

        <button
          className="back-button"
          onClick={() => navigate("Home")}
        >
          ← Back to Home
        </button>

      </div>

    </section>
  );

  // About Page
  const renderAbout = () => (
    <section className="placeholder-page about-page">

      <span className="badge">
        ABOUT OUR PROJECT
      </span>

      <h1>About HeartCare AI</h1>

      <p>
        HeartCare AI is a Machine Learning based web application
        designed for educational heart disease risk prediction.
      </p>

      <div className="about-content">

        <div className="about-card">
          <h3>Random Forest</h3>
          <p>
            An ensemble Machine Learning algorithm that
            combines multiple decision trees.
          </p>
        </div>

        <div className="about-card">
          <h3>K-Nearest Neighbors</h3>
          <p>
            A Machine Learning algorithm that predicts
            results based on the nearest data points.
          </p>
        </div>

        <div className="about-card">
          <h3>Technology Used</h3>
          <p>
            React.js, FastAPI, Python, Scikit-learn and LocalStorage.
          </p>
        </div>

      </div>

      <button
        className="primary-button"
        onClick={() => navigate("Prediction")}
      >
        Try Prediction →
      </button>

    </section>
  );

  // History Page
  const renderHistory = () => (
    <section className="history-page">

      <div className="section-heading">

        <span>YOUR RECORDS</span>

        <h2>Prediction History</h2>

        <p>
          View your previous heart disease prediction records.
        </p>

      </div>

      <div className="history-section">

        <div className="history-header">

          <h2>Previous Predictions</h2>

          {history.length > 0 && (
            <button
              className="clear-history-button"
              onClick={clearHistory}
            >
              Clear History
            </button>
          )}

        </div>

        {history.length === 0 ? (

          <div className="history-empty">

            <div className="empty-icon">📋</div>

            <h3>No History Available</h3>

            <p>
              You have not made any predictions yet.
              Your prediction records will appear here.
            </p>

            <button
              className="primary-button"
              onClick={() => navigate("Prediction")}
            >
              Make Your First Prediction →
            </button>

          </div>

        ) : (

          <div className="history-list">

            {history.map((item, index) => (

              <div
                className="history-card"
                key={item.id}
              >

                <div className="history-card-header">

                  <h3>
                    Prediction #{history.length - index}
                  </h3>

                  <span>{item.date}</span>

                </div>

                <div className="history-details">

                  <p>
                    <strong>Age:</strong> {item.patient.age}
                  </p>

                  <p>
                    <strong>Cholesterol:</strong> {item.patient.chol}
                  </p>

                  <p>
                    <strong>Blood Pressure:</strong>{" "}
                    {item.patient.trestbps}
                  </p>

                </div>

                <div className="history-results">

                  <div>
                    <strong>Random Forest:</strong>

                    <span
                      className={
                        Number(item.random_forest) === 1
                          ? "history-risk"
                          : "history-safe"
                      }
                    >
                      {Number(item.random_forest) === 1
                        ? "Risk Predicted"
                        : "No Risk Predicted"}
                    </span>
                  </div>

                  <div>
                    <strong>KNN:</strong>

                    <span
                      className={
                        Number(item.knn) === 1
                          ? "history-risk"
                          : "history-safe"
                      }
                    >
                      {Number(item.knn) === 1
                        ? "Risk Predicted"
                        : "No Risk Predicted"}
                    </span>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      <div className="medical-disclaimer">
        <strong>Important Disclaimer:</strong> This application is
        for educational and demonstration purposes only. It is not
        a medical diagnostic tool. Please consult a qualified
        healthcare professional for medical advice.
      </div>

    </section>
  );

  return (
    <div className="app">

      {renderNavbar()}

      <main>

        {activePage === "Home" && renderHome()}

        {activePage === "Prediction" && renderPrediction()}

        {activePage === "About" && renderAbout()}

        {activePage === "History" && renderHistory()}

      </main>

      <footer className="footer">

        <h3>♥ HeartCare AI</h3>

        <p>
          Smart Machine Learning Based Heart Disease Prediction
        </p>

        <p className="copyright">
          © 2026 HeartCare AI. Educational Project.
        </p>

      </footer>

    </div>
  );
}

export default App;