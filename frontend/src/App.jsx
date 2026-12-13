// import { useEffect, useState } from "react";
// import "./App.css";

// const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// const fields = [
//   ["age", "Age", "Enter age", 1, 120, "1", "👤"],
//   ["sex", "Sex (0 = Female, 1 = Male)", "Select (0 or 1)", 0, 1, "1", "⚥"],
//   ["cp", "Chest Pain Type (0–3)", "Select (0–3)", 0, 3, "1", "♡"],
//   ["trestbps", "Resting Blood Pressure", "Enter blood pressure", 0, undefined, "1", "▣"],
//   ["chol", "Cholesterol", "Enter cholesterol level", 0, undefined, "1", "💧"],
//   ["fbs", "Fasting Blood Sugar (0 or 1)", "Select (0 or 1)", 0, 1, "1", "💧"],
//   ["restecg", "Resting ECG (0–2)", "Select (0–2)", 0, 2, "1", "〽"],
//   ["thalach", "Maximum Heart Rate", "Enter maximum heart rate", 0, undefined, "1", "♥"],
//   ["exang", "Exercise Induced Angina (0 or 1)", "Select (0 or 1)", 0, 1, "1", "🏃"],
//   ["oldpeak", "Oldpeak", "Enter oldpeak value", 0, undefined, "any", "〽"],
//   ["slope", "Slope (0–2)", "Select (0–2)", 0, 2, "1", "📈"],
//   ["ca", "Number of Major Vessels (0–4)", "Select (0–4)", 0, 4, "1", "✣"],
//   ["thal", "Thal (0–3)", "Select dataset code", 0, 3, "1", "▱"],
// ].map(([name, label, placeholder, min, max, step, icon]) => ({
//   name, label, placeholder, min, max, step, icon
// }));

// const initialForm = Object.fromEntries(
//   fields.map(({ name }) => [name, ""])
// );
// const inputGuide = [
//   {
//     id: "age",
//     title: "1. Age",
//     type: "Integer — years",
//     meaning: "Age is the person's age in completed years. It is a basic demographic feature because the chance of many heart and blood-vessel conditions generally changes as people get older.",
//     why: "The model can learn patterns between age and the health records in its training data. Age alone cannot tell whether a person has heart disease.",
//     values: [
//       ["Example: 45", "A person who is 45 years old."],
//       ["Example: 60", "A person who is 60 years old."]
//     ],
//     example: "If the medical record says the patient is 52 years old, enter 52. Do not enter a date of birth or an age in months.",
//     note: "Use the age value in the same unit and format used when the model was trained."
//   },
//   {
//     id: "sex",
//     title: "2. Sex",
//     type: "Categorical — encoded as an integer",
//     meaning: "This field represents the sex category recorded in the dataset. The model receives a number rather than a written word.",
//     why: "Some health patterns and risk rates can differ between groups. The model may learn associations present in its training records.",
//     values: [
//       ["0", "Female in the commonly used Cleveland dataset encoding."],
//       ["1", "Male in the commonly used Cleveland dataset encoding."]
//     ],
//     example: "If your dataset uses the common Cleveland encoding, enter 0 for female or 1 for male.",
//     note: "Confirm the mapping in your own training dataset."
//   },
//   {
//     id: "cp",
//     title: "3. Chest Pain Type",
//     type: "Categorical — four encoded categories",
//     meaning: "Chest pain type describes the pattern of chest discomfort recorded during a clinical assessment.",
//     why: "Different patterns of chest discomfort can provide useful information when considered with ECG findings and other clinical measurements.",
//     values: [
//       ["0 — Typical angina", "A pattern of chest discomfort classically linked with reduced blood flow to the heart."],
//       ["1 — Atypical angina", "Chest discomfort that has some features of angina but does not match the full classic pattern."],
//       ["2 — Non-anginal pain", "Pain that does not fit the usual angina pattern."],
//       ["3 — Asymptomatic", "No chest-pain symptom was reported in the record."]
//     ],
//     example: "Choose the code from the clinical dataset or report.",
//     note: "New, severe or persistent chest pain needs urgent medical assessment."
//   },
//   {
//     id: "trestbps",
//     title: "4. Resting Blood Pressure",
//     type: "Integer — mmHg",
//     meaning: "This is the blood pressure measured while the person is resting. Many versions of this dataset store the resting systolic value.",
//     why: "Blood pressure describes the force of blood against artery walls. Long-term high blood pressure can place extra strain on the heart.",
//     values: [
//       ["Example: 120", "A recorded resting systolic pressure of 120 mmHg."],
//       ["Example: 140", "A recorded resting systolic pressure of 140 mmHg."]
//     ],
//     example: "If the source record gives 120/80 mmHg and the model expects systolic pressure, enter 120.",
//     note: "Use the exact field and unit expected by the training data."
//   },
//   {
//     id: "chol",
//     title: "5. Serum Cholesterol",
//     type: "Integer — mg/dL",
//     meaning: "This is the total serum cholesterol value recorded in a blood test.",
//     why: "Cholesterol-related information can help the model identify patterns found in its training records.",
//     values: [
//       ["Example: 180", "A total cholesterol result of 180 mg/dL."],
//       ["Example: 240", "A total cholesterol result of 240 mg/dL."]
//     ],
//     example: "Copy the total cholesterol result from the laboratory report.",
//     note: "Do not substitute LDL, HDL or triglycerides for total cholesterol."
//   },
//   {
//     id: "fbs",
//     title: "6. Fasting Blood Sugar",
//     type: "Binary categorical — 0 or 1",
//     meaning: "Fasting blood sugar is the blood glucose level measured after fasting.",
//     why: "Blood glucose information can be relevant because diabetes and raised blood sugar are associated with cardiovascular risk.",
//     values: [
//       ["0", "Fasting blood sugar is 120 mg/dL or lower in the common encoding."],
//       ["1", "Fasting blood sugar is greater than 120 mg/dL in the common encoding."]
//     ],
//     example: "Use the recorded fasting glucose result and apply the threshold used in your dataset.",
//     note: "Confirm the exact threshold in your preprocessing code."
//   },
//   {
//     id: "restecg",
//     title: "7. Resting ECG",
//     type: "Categorical — three encoded categories",
//     meaning: "An electrocardiogram (ECG or EKG) records the electrical activity of the heart.",
//     why: "Some ECG patterns can provide clues about the heart's electrical activity or structure.",
//     values: [
//       ["0 — Normal", "No qualifying abnormality in the dataset's normal category was recorded."],
//       ["1 — ST-T wave abnormality", "The ECG showed an ST-segment or T-wave pattern classified as abnormal."],
//       ["2 — Left ventricular hypertrophy", "The ECG was classified as showing a pattern associated with thickening of the heart's main pumping chamber."]
//     ],
//     example: "Use the category supplied by the ECG report or original dataset.",
//     note: "Confirm that your training dataset uses the same 0/1/2 mapping."
//   },
//   {
//     id: "thalach",
//     title: "8. Maximum Heart Rate Achieved",
//     type: "Integer — beats per minute (bpm)",
//     meaning: "This is the highest heart rate recorded during the exercise or stress test.",
//     why: "The heart-rate response during exercise can provide information about how the heart responds to physical effort.",
//     values: [
//       ["Example: 150", "A maximum recorded heart rate of 150 beats per minute."],
//       ["Example: 110", "A maximum recorded heart rate of 110 beats per minute."]
//     ],
//     example: "Enter the maximum heart rate documented in the stress-test record.",
//     note: "Interpret it with the test details and clinician's report."
//   },
//   {
//     id: "exang",
//     title: "9. Exercise-Induced Angina",
//     type: "Binary categorical — 0 or 1",
//     meaning: "This records whether angina-like chest discomfort occurred during exercise or a stress test.",
//     why: "Symptoms during exertion may provide additional information about how the heart responds when it needs to work harder.",
//     values: [
//       ["0 — No", "Exercise-induced angina was not recorded during the test."],
//       ["1 — Yes", "Exercise-induced angina was recorded during the test."]
//     ],
//     example: "Use the yes/no result documented during the exercise test.",
//     note: "This refers to the exercise-test observation, not all previous chest pain."
//   },
//   {
//     id: "oldpeak",
//     title: "10. Oldpeak (ST Depression)",
//     type: "Float — ECG measurement",
//     meaning: "Oldpeak is the amount of ST-segment depression seen on the ECG during exercise compared with the resting baseline.",
//     why: "The ST-segment response during a stress test can help clinicians assess possible reduced blood supply to the heart muscle.",
//     values: [
//       ["Example: 0.0", "No ST depression recorded for this field."],
//       ["Example: 1.0", "A recorded ST depression value of 1.0."],
//       ["Example: 2.5", "A recorded ST depression value of 2.5."]
//     ],
//     example: "If the dataset contains an oldpeak value of 1.5, enter 1.5.",
//     note: "Oldpeak is an ECG measurement, not a symptom score."
//   },
//   {
//     id: "slope",
//     title: "11. ST Segment Slope",
//     type: "Categorical — three encoded categories",
//     meaning: "Slope describes the direction or shape of the ST segment on the ECG during the exercise test.",
//     why: "The ST-segment shape during exercise may add information to the overall stress-test interpretation.",
//     values: [
//       ["0 — Upsloping", "The ST segment rises as it moves along the ECG trace."],
//       ["1 — Flat", "The ST segment is relatively level."],
//       ["2 — Downsloping", "The ST segment slopes downward along the ECG trace."]
//     ],
//     example: "Use the slope category already assigned in the clinical record or dataset.",
//     note: "The ECG itself must be interpreted by a qualified professional."
//   },
//   {
//     id: "ca",
//     title: "12. Number of Major Vessels (ca)",
//     type: "Integer — count",
//     meaning: "This feature records the number of major blood vessels seen as coloured or visible during a fluoroscopy-based imaging procedure.",
//     why: "The finding can provide information about the coronary arteries, which supply blood to the heart muscle.",
//     values: [
//       ["0", "Zero major vessels were recorded as coloured."],
//       ["1", "One major vessel was recorded."],
//       ["2", "Two major vessels were recorded."],
//       ["3", "Three major vessels were recorded."],
//       ["4", "Confirm that the model's training data supports this value."]
//     ],
//     example: "Copy the value from the source dataset or relevant clinical report.",
//     note: "Check how your training code handled missing or unusual values."
//   },
//   {
//     id: "thal",
//     title: "13. Thal",
//     type: "Categorical — dataset-specific integer code",
//     meaning: "Thal is a legacy clinical feature name associated with a thallium stress-test result.",
//     why: "The category may contain information from a cardiac stress-imaging assessment.",
//     values: [
//       ["Important", "Different cleaned versions of the dataset remap the original categories in different ways. Do not assume that 0, 1, 2 or 3 has a universal meaning."]
//     ],
//     example: "Check the exact mapping for the thal column in your training dataset and preprocessing code.",
//     note: "The app's accepted range must match the trained model."
//   }
// ];
// function App() {
//   const [activePage, setActivePage] = useState("Home");
//   const [form, setForm] = useState(initialForm);
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const [history, setHistory] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("heartcare_history")) || [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("heartcare_history", JSON.stringify(history));
//   }, [history]);

//   const navigate = (page) => {
//     setActivePage(page);
//     setError("");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setForm((previous) => ({
//       ...previous,
//       [name]: value
//     }));
//   };

//   const handlePredict = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setError("");
//     setResult(null);

//     try {
//       const patientData = {};

//       fields.forEach(({ name }) => {
//         patientData[name] = Number(form[name]);
//       });

//       const response = await fetch(`${API_URL}/predict`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(patientData)
//       });

//       if (!response.ok) {
//         const message = await response.text();
//         throw new Error(message || "Prediction failed");
//       }

//       const data = await response.json();
//       setResult(data);

//       setHistory((previous) => [
//         {
//           id: Date.now(),
//           date: new Date().toLocaleString(),
//           patient: patientData,
//           random_forest: data.random_forest,
//           knn: data.knn
//         },
//         ...previous
//       ]);

//     } catch (err) {
//       console.error("Prediction error:", err);
//       setError(
//         "Unable to get a prediction. Please check that the backend is running and the API URL is correct."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // const clearHistory = () => {
//   //   if (
//   //     window.confirm(
//   //       "Are you sure you want to clear all prediction history?"
//   //     )
//   //   ) {
//   //     setHistory([]);
//   //   }
//   // };



//   const clearHistory = () => {
//   if (
//     window.confirm(
//       "Are you sure you want to clear all prediction history?"
//     )
//   ) {
//     setHistory([]);
//   }
// };

// // Delete a particular prediction
// const deleteHistoryItem = (id) => {
//   if (
//     window.confirm(
//       "Are you sure you want to delete this prediction?"
//     )
//   ) {
//     setHistory((previous) =>
//       previous.filter((item) => item.id !== id)
//     );
//   }
// };
  







//   const isRisk = (value) => Number(value) === 1;

//   const resultLabel = (value) =>
//     isRisk(value)
//       ? "Heart Disease Predicted"
//       : "No Heart Disease Predicted";

//   // NAVBAR
//   const renderNavbar = () => (
//     <nav className="navbar">
//       <button
//         className="logo"
//         onClick={() => navigate("Home")}
//         aria-label="HeartCare AI home"
//       >
//         <span className="logo-icon">♥</span>
//         <span>HeartCare AI</span>
//       </button>

//       <div className="nav-links">
//         {["Home", "Prediction", "About", "History"].map((page) => (
//           <button
//             key={page}
//             className={activePage === page ? "active" : ""}
//             onClick={() => navigate(page)}
//           >
//             {page}
//           </button>
//         ))}
//       </div>

//       <button
//         className="nav-button"
//         onClick={() => navigate("Prediction")}
//       >
//         Get Started →
//       </button>
//     </nav>
//   );

//   // HOME PAGE
//   const renderHome = () => (
//     <>
//       <section className="hero home-hero">
//         <div className="hero-content">
//           <span className="badge">AI POWERED HEALTHCARE</span>

//           <h1>
//             Predict <span>Heart</span>
//             <br />
//             Disease Risk with AI
//           </h1>

//           <p>
//             A Machine Learning based system that analyzes your health
//             data and provides an educational prediction of heart
//             disease risk.
//           </p>

//           <div className="hero-actions">
//             <button
//               className="primary-button"
//               onClick={() => navigate("Prediction")}
//             >
//               Start Prediction →
//             </button>

//             <button
//               className="secondary-button"
//               onClick={() => navigate("About")}
//             >
//               Learn More
//             </button>
//           </div>

//           <div className="hero-note">
//             <span>✓</span> Machine Learning Based
//             <span>✓</span> Easy to Use
//             <span>✓</span> Educational Purpose
//           </div>
//         </div>

//         <div className="hero-visual">
//           <div className="heart-orbit orbit-one" />
//           <div className="heart-orbit orbit-two" />

//           <div className="medical-heart">
//             <div className="medical-heart-symbol">♥</div>
//             <div className="ecg-line">━━╱╲━━╱╲━━━━</div>
//             <span>HEARTCARE AI</span>
//           </div>

//           <div className="floating-chip chip-top">✚ HEALTH</div>
//           <div className="floating-chip chip-bottom">♡ CARE</div>
//         </div>
//       </section>

//       <section className="features-section">
//         <div className="feature-grid">
//           <article className="feature-card">
//             <div className="feature-icon cyan-icon">▣</div>
//             <h3>AI Prediction</h3>
//             <p>
//               Uses trained ML models to predict heart disease risk
//               from patient health information.
//             </p>
//           </article>

//           <article className="feature-card">
//             <div className="feature-icon purple-icon">▥</div>
//             <h3>Health Analysis</h3>
//             <p>
//               Analyzes key health parameters like cholesterol,
//               blood pressure and heart rate.
//             </p>
//           </article>

//           <article className="feature-card">
//             <div className="feature-icon cyan-icon">◷</div>
//             <h3>Prediction History</h3>
//             <p>
//               View and manage your previous prediction records
//               in one place.
//             </p>
//           </article>
//         </div>
//       </section>
//     </>
//   );

//   // PREDICTION PAGE
//   const renderPrediction = () => (
//     <section className="prediction-section page-shell">
//       {!result && (
//         <div className="section-heading">
//           <span>HEART HEALTH CHECK</span>
//           <h1>Heart Disease Prediction</h1>
//           <p>
//             Enter the patient details to get an educational prediction.
//           </p>
//         </div>
//       )}

//       <form className="prediction-form" onSubmit={handlePredict}>
//         <div className="form-grid">
//           {fields.map((field) => (
//             <div className="form-group" key={field.name}>
//               <div className="input-icon">{field.icon}</div>

//               <div className="input-control">
//                 <label htmlFor={field.name}>{field.label}</label>

//                 {[
//                   "sex", "cp", "fbs", "restecg",
//                   "exang", "slope", "ca", "thal"
//                 ].includes(field.name) ? (
//                   <select
//                     id={field.name}
//                     name={field.name}
//                     value={form[field.name]}
//                     onChange={handleChange}
//                     required
//                   >
//                     <option value="">{field.placeholder}</option>

//                     {Array.from(
//                       { length: Number(field.max) + 1 },
//                       (_, index) => (
//                         <option key={index} value={index}>
//                           {index}
//                         </option>
//                       )
//                     )}
//                   </select>
//                 ) : (
//                   <input
//                     id={field.name}
//                     type="number"
//                     name={field.name}
//                     value={form[field.name]}
//                     onChange={handleChange}
//                     placeholder={field.placeholder}
//                     step={field.step}
//                     min={field.min}
//                     max={field.max}
//                     required
//                   />
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>

//         <button
//           type="submit"
//           className="primary-button predict-button"
//           disabled={loading}
//         >
//           {loading ? "Predicting..." : "〽 Predict Now →"}
//         </button>
//       </form>

//       {error && (
//         <div className="error-message" role="alert">
//           {error}
//         </div>
//       )}

//       {result && (
//         <section className="results-section">
//           <div className="section-heading">
//             <span>PREDICTION RESULTS</span>
//             <h1>Heart Disease Prediction</h1>
//             <p>
//               The results from two Machine Learning models are shown below.
//             </p>
//           </div>

//           <div className="result-grid">
//             <article className="result-card">
//               <div className="result-model-icon">♧</div>
//               <h3>Random Forest</h3>

//               <div
//                 className={`result-status ${
//                   isRisk(result.random_forest)
//                     ? "status-risk"
//                     : "status-safe"
//                 }`}
//               >
//                 <span>{isRisk(result.random_forest) ? "!" : "✓"}</span>
//                 {resultLabel(result.random_forest)}
//               </div>

//               <p>Result from the Random Forest model.</p>
//             </article>

//             <article className="result-card">
//               <div className="result-model-icon">♧</div>
//               <h3>KNN Model</h3>

//               <div
//                 className={`result-status ${
//                   isRisk(result.knn)
//                     ? "status-risk"
//                     : "status-safe"
//                 }`}
//               >
//                 <span>{isRisk(result.knn) ? "!" : "✓"}</span>
//                 {resultLabel(result.knn)}
//               </div>

//               <p>Result from the K-Nearest Neighbors model.</p>
//             </article>
//           </div>

//           <div className="medical-disclaimer">
//             <strong>ⓘ Important Disclaimer:</strong>
//             This application is for educational and demonstration
//             purposes only. It is not a medical diagnostic tool.
//             Please consult a qualified healthcare professional
//             for medical advice.
//           </div>

//           <button
//             className="secondary-button back-button"
//             onClick={() => {
//               setResult(null);
//               navigate("Prediction");
//             }}
//           >
//             ← Back to Prediction
//           </button>
//         </section>
//       )}

//       {!result && (
//         <div className="medical-disclaimer">
//           <strong>ⓘ Important Disclaimer:</strong>
//           This application is for educational and demonstration
//           purposes only. It is not a medical diagnostic tool.
//           Please consult a qualified healthcare professional
//           for medical advice.
//         </div>
//       )}
//     </section>
//   );






//   {/* // ABOUT PAGE */}
//   const renderAbout = () => (
//     <section className="about-page page-shell">
//       <div className="section-heading">
//         <span>ABOUT OUR PROJECT</span>
//         <h1>About <em>HeartCare</em> AI</h1>
//         <p>
//           HeartCare AI is an educational Machine Learning web
//           application designed for heart disease risk prediction.
//           It uses 13 input features to produce model predictions.
//           Explore the models, technology and complete input guide below.
//         </p>
//       </div>

//       <div className="about-overview">
//         <div className="about-illustration">
//           <div className="about-screen">
//             <div className="screen-pulse">╱╲━━╱╲━━╱╲</div>
//             <span>♥</span>
//           </div>
//           <div className="about-plus">✚</div>
//         </div>

//         <div className="about-content">
//           <article className="about-card">
//             <div className="about-card-icon">♧</div>
//             <div>
//               <h3>Random Forest</h3>
//               <p>
//                 An ensemble algorithm that combines the results
//                 of multiple decision trees to make a prediction.
//                 Each tree contributes to the final model output.
//               </p>
//             </div>
//           </article>

//           <article className="about-card">
//             <div className="about-card-icon">♙</div>
//             <div>
//               <h3>K-Nearest Neighbors (KNN)</h3>
//               <p>
//                 An algorithm that compares a new record with
//                 nearby records in the training data and predicts
//                 from their labels based on the nearest data points.
//               </p>
//             </div>
//           </article>

//           <article className="about-card">
//             <div className="about-card-icon">‹/›</div>
//             <div>
//               <h3>Technology Used</h3>
//               <p>
//                 React.js, FastAPI, Python, Scikit-learn and
//                 browser LocalStorage for prediction history.
//               </p>
//             </div>
//           </article>
//         </div>
//       </div>

//       <div className="input-guide-heading">
//         <span>COMPLETE INPUT GUIDE</span>
//         <h2>Understand All 13 Parameters</h2>
//         <p>
//           Every parameter includes its meaning, data type,
//           model use, possible values and an example.
//         </p>
//       </div>

//       <div className="input-guide">
//         {inputGuide.map((item) => (
//           <details className="parameter-card" key={item.id}>
//             <summary>
//               <span className="parameter-title">{item.title}</span>
//               <span className="type-badge">{item.type}</span>
//             </summary>

//             <div className="parameter-content">
//               <h4>What does it mean?</h4>
//               <p>{item.meaning}</p>

//               <h4>Why does the model use it?</h4>
//               <p>{item.why}</p>

//               <h4>Values and their meanings</h4>
//               <div className="value-list">
//                 {item.values.map(([code, description]) => (
//                   <div className="value-item" key={code}>
//                     <strong>{code}</strong>
//                     <p>{description}</p>
//                   </div>
//                 ))}
//               </div>

//               <h4>Example</h4>
//               <p>{item.example}</p>

//               <div className="guide-note">
//                 <strong>Important:</strong> {item.note}
//               </div>
//             </div>
//           </details>
//         ))}
//       </div>

//       <div className="medical-disclaimer">
//         <strong>Medical and data disclaimer:</strong>
//         This guide explains common meanings used in heart-disease
//         datasets. Some category codes—especially Thal—and some
//         field ranges vary between dataset versions. Always check
//         the exact training dataset and preprocessing code used
//         for this project. The model is not a substitute for a
//         clinician, ECG interpretation or medical testing.
//       </div>

//       <button
//         className="primary-button about-cta"
//         onClick={() => navigate("Prediction")}
//       >
//         Try Prediction →
//       </button>
//     </section>
//   );

//   // HISTORY PAGE
//   const renderHistory = () => (
//     <section className="history-page page-shell">
//       <div className="section-heading">
//         <span>YOUR RECORDS</span>
//         <h1>Prediction History</h1>
//         <p>View your previous heart disease prediction records.</p>
//       </div>

//       <div className="history-section">
//         <div className="history-header">
//           <h2>Previous Predictions</h2>

//           {history.length > 0 && (
//             <button
//               className="clear-history-button"
//               onClick={clearHistory}
//             >
//               Clear History
//             </button>
//           )}
//         </div>

//         {history.length === 0 ? (
//           <div className="history-empty">
//             <div className="empty-icon">▤</div>
//             <h3>No History Available</h3>
//             <p>
//               You have not made any predictions yet.
//               Your prediction records will appear here.
//             </p>

//             <button
//               className="primary-button"
//               onClick={() => navigate("Prediction")}
//             >
//               Make Your First Prediction →
//             </button>
//           </div>
//         ) : (
//           <div className="history-table-wrap">
//             <table className="history-table">
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>Date &amp; Time</th>
//                   <th>RF Prediction</th>
//                   <th>KNN Prediction</th>
//                   <th>Result</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {history.map((item, index) => (
//                   <tr key={item.id}>
//                     <td>{index + 1}</td>
//                     <td>{item.date}</td>

//                     <td>
//                       <span
//                         className={`history-pill ${
//                           isRisk(item.random_forest)
//                             ? "pill-risk"
//                             : "pill-safe"
//                         }`}
//                       >
//                         {isRisk(item.random_forest)
//                           ? "Heart Disease"
//                           : "No Disease"}
//                       </span>
//                     </td>

//                     <td>
//                       <span
//                         className={`history-pill ${
//                           isRisk(item.knn)
//                             ? "pill-risk"
//                             : "pill-safe"
//                         }`}
//                       >
//                         {isRisk(item.knn)
//                           ? "Heart Disease"
//                           : "No Disease"}
//                       </span>
//                     </td>

//                     <td>
//                       <span className="match-pill">
//                         {Number(item.random_forest) ===
//                         Number(item.knn)
//                           ? "Match"
//                           : "Different"}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       <div className="medical-disclaimer">
//         <strong>Important Disclaimer:</strong>
//         This application is for educational and demonstration
//         purposes only. It is not a medical diagnostic tool.
//         Please consult a qualified healthcare professional
//         for medical advice.
//       </div>
//     </section>
//   );

//   // MAIN APP
//   return (
//     <div className="app">
//       {renderNavbar()}

//       <main>
//         {activePage === "Home" && renderHome()}
//         {activePage === "Prediction" && renderPrediction()}
//         {activePage === "About" && renderAbout()}
//         {activePage === "History" && renderHistory()}
//       </main>

//       <footer className="footer">
//         <h3>♥ HeartCare AI</h3>
//         <p>Smart Machine Learning Based Heart Disease Prediction</p>
//         <p className="copyright">
//           © 2026 HeartCare AI. Educational Project.
//         </p>
//       </footer>
//     </div>
//   );
// }

// export default App;












import { useEffect, useState } from "react";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// ==========================================
// INPUT FIELDS
// ==========================================

const fields = [
  ["age", "Age", "Enter age", 1, 120, "1", "👤"],
  ["sex", "Sex (0 = Female, 1 = Male)", "Select (0 or 1)", 0, 1, "1", "⚥"],
  ["cp", "Chest Pain Type (0–3)", "Select (0–3)", 0, 3, "1", "♡"],
  ["trestbps", "Resting Blood Pressure", "Enter blood pressure", 0, undefined, "1", "▣"],
  ["chol", "Cholesterol", "Enter cholesterol level", 0, undefined, "1", "💧"],
  ["fbs", "Fasting Blood Sugar (0 or 1)", "Select (0 or 1)", 0, 1, "1", "💧"],
  ["restecg", "Resting ECG (0–2)", "Select (0–2)", 0, 2, "1", "〽"],
  ["thalach", "Maximum Heart Rate", "Enter maximum heart rate", 0, undefined, "1", "♥"],
  ["exang", "Exercise Induced Angina (0 or 1)", "Select (0 or 1)", 0, 1, "1", "🏃"],
  ["oldpeak", "Oldpeak", "Enter oldpeak value", 0, undefined, "any", "〽"],
  ["slope", "Slope (0–2)", "Select (0–2)", 0, 2, "1", "📈"],
  ["ca", "Number of Major Vessels (0–4)", "Select (0–4)", 0, 4, "1", "✣"],
  ["thal", "Thal (0–3)", "Select dataset code", 0, 3, "1", "▱"],
].map(([name, label, placeholder, min, max, step, icon]) => ({
  name,
  label,
  placeholder,
  min,
  max,
  step,
  icon,
}));

const initialForm = Object.fromEntries(
  fields.map(({ name }) => [name, ""])
);

// ==========================================
// COMPLETE INPUT GUIDE - 13 PARAMETERS
// ==========================================

const inputGuide = [
  {
    id: "age",
    title: "1. Age",
    type: "Integer — years",
    meaning:
      "Age is the person's age in completed years. It is a basic demographic feature because the chance of many heart and blood-vessel conditions generally changes as people get older.",
    why:
      "The model can learn patterns between age and the health records in its training data. Age alone cannot tell whether a person has heart disease.",
    values: [
      ["Example: 45", "A person who is 45 years old."],
      ["Example: 60", "A person who is 60 years old."],
    ],
    example:
      "If the medical record says the patient is 52 years old, enter 52. Do not enter a date of birth or an age in months.",
    note:
      "Use the age value in the same unit and format used when the model was trained.",
  },

  {
    id: "sex",
    title: "2. Sex",
    type: "Categorical — encoded as an integer",
    meaning:
      "This field represents the sex category recorded in the dataset. The model receives a number rather than a written word.",
    why:
      "Some health patterns and risk rates can differ between groups. The model may learn associations present in its training records.",
    values: [
      ["0", "Female in the commonly used Cleveland dataset encoding."],
      ["1", "Male in the commonly used Cleveland dataset encoding."],
    ],
    example:
      "If your dataset uses the common Cleveland encoding, enter 0 for female or 1 for male.",
    note:
      "Confirm the mapping in your own training dataset.",
  },

  {
    id: "cp",
    title: "3. Chest Pain Type",
    type: "Categorical — four encoded categories",
    meaning:
      "Chest pain type describes the pattern of chest discomfort recorded during a clinical assessment.",
    why:
      "Different patterns of chest discomfort can provide useful information when considered with ECG findings and other clinical measurements.",
    values: [
      ["0 — Typical angina", "A pattern of chest discomfort classically linked with reduced blood flow to the heart."],
      ["1 — Atypical angina", "Chest discomfort that has some features of angina but does not match the full classic pattern."],
      ["2 — Non-anginal pain", "Pain that does not fit the usual angina pattern."],
      ["3 — Asymptomatic", "No chest-pain symptom was reported in the record."],
    ],
    example:
      "Choose the code from the clinical dataset or report.",
    note:
      "New, severe or persistent chest pain needs urgent medical assessment.",
  },

  {
    id: "trestbps",
    title: "4. Resting Blood Pressure",
    type: "Integer — mmHg",
    meaning:
      "This is the blood pressure measured while the person is resting. Many versions of this dataset store the resting systolic value.",
    why:
      "Blood pressure describes the force of blood against artery walls. Long-term high blood pressure can place extra strain on the heart.",
    values: [
      ["Example: 120", "A recorded resting systolic pressure of 120 mmHg."],
      ["Example: 140", "A recorded resting systolic pressure of 140 mmHg."],
    ],
    example:
      "If the source record gives 120/80 mmHg and the model expects systolic pressure, enter 120.",
    note:
      "Use the exact field and unit expected by the training data.",
  },

  {
    id: "chol",
    title: "5. Serum Cholesterol",
    type: "Integer — mg/dL",
    meaning:
      "This is the total serum cholesterol value recorded in a blood test.",
    why:
      "Cholesterol-related information can help the model identify patterns found in its training records.",
    values: [
      ["Example: 180", "A total cholesterol result of 180 mg/dL."],
      ["Example: 240", "A total cholesterol result of 240 mg/dL."],
    ],
    example:
      "Copy the total cholesterol result from the laboratory report.",
    note:
      "Do not substitute LDL, HDL or triglycerides for total cholesterol.",
  },

  {
    id: "fbs",
    title: "6. Fasting Blood Sugar",
    type: "Binary categorical — 0 or 1",
    meaning:
      "Fasting blood sugar is the blood glucose level measured after fasting.",
    why:
      "Blood glucose information can be relevant because diabetes and raised blood sugar are associated with cardiovascular risk.",
    values: [
      ["0", "Fasting blood sugar is 120 mg/dL or lower in the common encoding."],
      ["1", "Fasting blood sugar is greater than 120 mg/dL in the common encoding."],
    ],
    example:
      "Use the recorded fasting glucose result and apply the threshold used in your dataset.",
    note:
      "Confirm the exact threshold in your preprocessing code.",
  },

  {
    id: "restecg",
    title: "7. Resting ECG",
    type: "Categorical — three encoded categories",
    meaning:
      "An electrocardiogram (ECG or EKG) records the electrical activity of the heart.",
    why:
      "Some ECG patterns can provide clues about the heart's electrical activity or structure.",
    values: [
      ["0 — Normal", "No qualifying abnormality in the dataset's normal category was recorded."],
      ["1 — ST-T wave abnormality", "The ECG showed an ST-segment or T-wave pattern classified as abnormal."],
      ["2 — Left ventricular hypertrophy", "The ECG was classified as showing a pattern associated with thickening of the heart's main pumping chamber."],
    ],
    example:
      "Use the category supplied by the ECG report or original dataset.",
    note:
      "Confirm that your training dataset uses the same 0/1/2 mapping.",
  },

  {
    id: "thalach",
    title: "8. Maximum Heart Rate Achieved",
    type: "Integer — beats per minute (bpm)",
    meaning:
      "This is the highest heart rate recorded during the exercise or stress test.",
    why:
      "The heart-rate response during exercise can provide information about how the heart responds to physical effort.",
    values: [
      ["Example: 150", "A maximum recorded heart rate of 150 beats per minute."],
      ["Example: 110", "A maximum recorded heart rate of 110 beats per minute."],
    ],
    example:
      "Enter the maximum heart rate documented in the stress-test record.",
    note:
      "Interpret it with the test details and clinician's report.",
  },

  {
    id: "exang",
    title: "9. Exercise-Induced Angina",
    type: "Binary categorical — 0 or 1",
    meaning:
      "This records whether angina-like chest discomfort occurred during exercise or a stress test.",
    why:
      "Symptoms during exertion may provide additional information about how the heart responds when it needs to work harder.",
    values: [
      ["0 — No", "Exercise-induced angina was not recorded during the test."],
      ["1 — Yes", "Exercise-induced angina was recorded during the test."],
    ],
    example:
      "Use the yes/no result documented during the exercise test.",
    note:
      "This refers to the exercise-test observation, not all previous chest pain.",
  },

  {
    id: "oldpeak",
    title: "10. Oldpeak (ST Depression)",
    type: "Float — ECG measurement",
    meaning:
      "Oldpeak is the amount of ST-segment depression seen on the ECG during exercise compared with the resting baseline.",
    why:
      "The ST-segment response during a stress test can help clinicians assess possible reduced blood supply to the heart muscle.",
    values: [
      ["Example: 0.0", "No ST depression recorded for this field."],
      ["Example: 1.0", "A recorded ST depression value of 1.0."],
      ["Example: 2.5", "A recorded ST depression value of 2.5."],
    ],
    example:
      "If the dataset contains an oldpeak value of 1.5, enter 1.5.",
    note:
      "Oldpeak is an ECG measurement, not a symptom score.",
  },

  {
    id: "slope",
    title: "11. ST Segment Slope",
    type: "Categorical — three encoded categories",
    meaning:
      "Slope describes the direction or shape of the ST segment on the ECG during the exercise test.",
    why:
      "The ST-segment shape during exercise may add information to the overall stress-test interpretation.",
    values: [
      ["0 — Upsloping", "The ST segment rises as it moves along the ECG trace."],
      ["1 — Flat", "The ST segment is relatively level."],
      ["2 — Downsloping", "The ST segment slopes downward along the ECG trace."],
    ],
    example:
      "Use the slope category already assigned in the clinical record or dataset.",
    note:
      "The ECG itself must be interpreted by a qualified professional.",
  },

  {
    id: "ca",
    title: "12. Number of Major Vessels (ca)",
    type: "Integer — count",
    meaning:
      "This feature records the number of major blood vessels seen as coloured or visible during a fluoroscopy-based imaging procedure.",
    why:
      "The finding can provide information about the coronary arteries, which supply blood to the heart muscle.",
    values: [
      ["0", "Zero major vessels were recorded as coloured."],
      ["1", "One major vessel was recorded."],
      ["2", "Two major vessels were recorded."],
      ["3", "Three major vessels were recorded."],
      ["4", "Confirm that the model's training data supports this value."],
    ],
    example:
      "Copy the value from the source dataset or relevant clinical report.",
    note:
      "Check how your training code handled missing or unusual values.",
  },

  {
    id: "thal",
    title: "13. Thal",
    type: "Categorical — dataset-specific integer code",
    meaning:
      "Thal is a legacy clinical feature name associated with a thallium stress-test result.",
    why:
      "The category may contain information from a cardiac stress-imaging assessment.",
    values: [
      ["Important", "Different cleaned versions of the dataset remap the original categories in different ways. Do not assume that 0, 1, 2 or 3 has a universal meaning."],
    ],
    example:
      "Check the exact mapping for the thal column in your training dataset and preprocessing code.",
    note:
      "The app's accepted range must match the trained model.",
  },
];

// ==========================================
// PART 2 CONTINUES BELOW
// ==========================================
// ==========================================
// MAIN APP COMPONENT
// ==========================================

export default function App() {
  // ========================================
  // STATES
  // ========================================

  const [activePage, setActivePage] = useState("Home");

  const [form, setForm] = useState(initialForm);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [history, setHistory] = useState(() => {
    try {
      const savedHistory = localStorage.getItem("heartcare_history");

      return savedHistory ? JSON.parse(savedHistory) : [];
    } catch {
      return [];
    }
  });

  // ========================================
  // SAVE HISTORY TO LOCAL STORAGE
  // ========================================

  useEffect(() => {
    localStorage.setItem(
      "heartcare_history",
      JSON.stringify(history)
    );
  }, [history]);

  // ========================================
  // NAVIGATION
  // ========================================

  const navigate = (page) => {
    setActivePage(page);
    setError("");

    if (page === "Home") {
      setResult(null);
      setForm(initialForm);
    }
  };

  // ========================================
  // INPUT CHANGE
  // ========================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ========================================
  // PREDICTION RESULT HELPERS
  // ========================================

  const isRisk = (value) => Number(value) === 1;

  const resultLabel = (value) => {
    return isRisk(value)
      ? "Heart Disease Detected"
      : "No Heart Disease Detected";
  };

  // ========================================
  // HANDLE PREDICTION
  // ========================================

  const handlePredict = async (event) => {
    event.preventDefault();

    setError("");
    setResult(null);

    // Check empty fields
    const emptyField = fields.find(
      (field) =>
        form[field.name] === "" ||
        form[field.name] === undefined
    );

    if (emptyField) {
      setError(
        `Please enter ${emptyField.label}.`
      );
      return;
    }

    // Convert form values to numbers
    const patientData = {};

    fields.forEach((field) => {
      patientData[field.name] = Number(form[field.name]);
    });

    // Validate numeric values
    const invalidField = fields.find((field) => {
      const value = patientData[field.name];

      return (
        !Number.isFinite(value) ||
        value < field.min ||
        (field.max !== undefined && value > field.max)
      );
    });

    if (invalidField) {
      setError(
        `Please enter a valid value for ${invalidField.label}.`
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(patientData),
      });

      if (!response.ok) {
        let message = "Prediction request failed.";

        try {
          const errorData = await response.json();

          message =
            errorData.detail || message;
        } catch {
          // Keep default error message
        }

        throw new Error(message);
      }

      const data = await response.json();

      if (
        data.random_forest === undefined ||
        data.knn === undefined
      ) {
        throw new Error(
          "Invalid prediction response from server."
        );
      }

      const predictionResult = {
        random_forest: Number(data.random_forest),
        knn: Number(data.knn),
      };

      setResult(predictionResult);

      // Save prediction history
      const historyItem = {
        id: crypto.randomUUID(),

        date: new Date().toLocaleString(),

        random_forest: predictionResult.random_forest,

        knn: predictionResult.knn,

        input: patientData,
      };

      setHistory((previous) => [
        historyItem,
        ...previous,
      ]);

    } catch (err) {
      console.error("Prediction Error:", err);

      setError(
        err.message ||
        "Unable to connect to the prediction server. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // DELETE PARTICULAR HISTORY
  // ========================================

  const deleteHistoryItem = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this prediction?"
      )
    ) {
      setHistory((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  // ========================================
  // CLEAR ALL HISTORY
  // ========================================

  const clearHistory = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all prediction history?"
      )
    ) {
      setHistory([]);
    }
  };

  // ========================================
  // BACK TO PREDICTION
  // ========================================

  const backToPrediction = () => {
    setResult(null);
    setError("");
    setActivePage("Prediction");
  };

  // ========================================
  // NAVBAR
  // ========================================

  const renderNavbar = () => (
    <nav className="navbar">

      <div
        className="logo"
        onClick={() => navigate("Home")}
        role="button"
      >
        <div className="logo-icon">
          ♥
        </div>

        <span>
          HeartCare <strong>AI</strong>
        </span>
      </div>

      <div className="nav-links">

        {["Home", "Prediction", "About", "History"].map(
          (page) => (
            <button
              key={page}
              type="button"
              className={`nav-button ${
                activePage === page ? "active" : ""
              }`}
              onClick={() => navigate(page)}
            >
              {page}
            </button>
          )
        )}

      </div>

    </nav>
  );

  // ========================================
  // HOME PAGE
  // ========================================

  const renderHome = () => (
    <main>

      <section className="hero home-hero">

        <div className="hero-content">

          <span className="badge">
            ✦ AI POWERED HEALTHCARE
          </span>

          <h1>
            Your Heart Health,
            <br />

            <span>Our Intelligence.</span>
          </h1>

          <p>
            Discover the power of Artificial Intelligence
            in heart health prediction. HeartCare AI uses
            Machine Learning models to analyze health
            parameters and provide educational predictions.
          </p>

          <div className="hero-actions">

            <button
              type="button"
              className="primary-button"
              onClick={() => navigate("Prediction")}
            >
              Get Started →
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate("About")}
            >
              Learn More
            </button>

          </div>

          <div className="hero-note">
            ✦ Powered by Random Forest & KNN
          </div>

        </div>

        <div className="hero-visual">

          <div className="heart-orbit orbit-one"></div>

          <div className="heart-orbit orbit-two"></div>

          <div className="medical-heart">

            <div className="medical-heart-symbol">
              ♥
            </div>

            <div className="ecg-line">
              ─────╱╲────╱╲─────
            </div>

          </div>

          <div className="floating-chip chip-top">
            <span>✦</span>
            AI Analysis
          </div>

          <div className="floating-chip chip-bottom">
            <span>♥</span>
            Heart Health
          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="features-section">

        <div className="section-heading">

          <span>OUR FEATURES</span>

          <h2>
            Intelligent Healthcare Insights
          </h2>

          <p>
            Explore the features of our AI-based
            heart disease prediction system.
          </p>

        </div>

        <div className="feature-grid">

          <article className="feature-card">

            <div className="feature-icon cyan-icon">
              ♥
            </div>

            <h3>Heart Prediction</h3>

            <p>
              Analyze 13 health parameters using
              machine learning algorithms.
            </p>

          </article>

          <article className="feature-card">

            <div className="feature-icon purple-icon">
              ◈
            </div>

            <h3>Machine Learning</h3>

            <p>
              Uses Random Forest and K-Nearest
              Neighbors models.
            </p>

          </article>

          <article className="feature-card">

            <div className="feature-icon cyan-icon">
              ▤
            </div>

            <h3>Prediction History</h3>

            <p>
              View previous prediction records
              and manage your history.
            </p>

          </article>

        </div>

      </section>

      <section className="about-cta">

        <h2>
          Ready to Explore HeartCare AI?
        </h2>

        <p>
          Experience an AI-powered educational
          heart disease prediction system.
        </p>

        <button
          type="button"
          className="primary-button"
          onClick={() => navigate("Prediction")}
        >
          Start Prediction →
        </button>

      </section>

    </main>
  );

  // ========================================
  // PREDICTION FORM
  // ========================================

  const renderPrediction = () => (
    <section className="prediction-section page-shell">

      {!result && (
        <button
          type="button"
          className="secondary-button back-button"
          onClick={() => navigate("Home")}
        >
          ← Back to Home
        </button>
      )}

      <div className="section-heading">

        <span>HEART HEALTH CHECK</span>

        <h1>Heart Disease Prediction</h1>

        <p>
          Enter the patient's health details
          to generate an educational prediction.
        </p>

      </div>

      {/* FORM */}

      {!result && (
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

                <div className="input-icon">
                  {field.icon}
                </div>

                <div className="input-control">

                  <label htmlFor={field.name}>
                    {field.label}
                  </label>

                  {field.max !== undefined ? (

                    <select
                      id={field.name}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        {field.placeholder}
                      </option>

                      {Array.from(
                        {
                          length:
                            field.max - field.min + 1,
                        },
                        (_, index) => {
                          const value =
                            field.min + index;

                          return (
                            <option
                              key={value}
                              value={value}
                            >
                              {value}
                            </option>
                          );
                        }
                      )}

                    </select>

                  ) : (

                    <input
                      id={field.name}
                      type="number"
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      min={field.min}
                      step={field.step}
                      required
                    />

                  )}

                </div>

              </div>

            ))}

          </div>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="primary-button predict-button"
            disabled={loading}
          >
            {loading
              ? "Analyzing..."
              : "Predict Now →"}
          </button>

        </form>
      )}

      {/* RESULTS */}

      {result && (

        <section className="results-section">

          <div className="section-heading">

            <span>PREDICTION COMPLETED</span>

            <h2>
              Your Prediction Results
            </h2>

            <p>
              Results generated by two
              machine learning models.
            </p>

          </div>

          <div className="result-grid">

            {/* RANDOM FOREST */}

            <article className="result-card">

              <div className="result-model-icon">
                ◈
              </div>

              <h3>Random Forest</h3>

              <div
                className={`result-status ${
                  isRisk(result.random_forest)
                    ? "status-risk"
                    : "status-safe"
                }`}
              >

                {isRisk(result.random_forest)
                  ? "⚠ Heart Disease Detected"
                  : "✓ No Heart Disease Detected"}

              </div>

              <p>
                Prediction generated using
                Random Forest classification.
              </p>

            </article>

            {/* KNN */}

            <article className="result-card">

              <div className="result-model-icon">
                ◈
              </div>

              <h3>K-Nearest Neighbors</h3>

              <div
                className={`result-status ${
                  isRisk(result.knn)
                    ? "status-risk"
                    : "status-safe"
                }`}
              >

                {isRisk(result.knn)
                  ? "⚠ Heart Disease Detected"
                  : "✓ No Heart Disease Detected"}

              </div>

              <p>
                Prediction generated using
                K-Nearest Neighbors classification.
              </p>

            </article>

          </div>

          <div className="medical-disclaimer">

            <strong>
              ⓘ Important Disclaimer:
            </strong>

            <p>
              This application is designed for
              educational and demonstration purposes only.
              It is not a medical diagnostic tool.
              Please consult a qualified healthcare
              professional for medical advice.
            </p>

          </div>

          <button
            type="button"
            className="secondary-button back-button"
            onClick={backToPrediction}
          >
            ← Back to Prediction
          </button>

        </section>

      )}

      {!result && (
        <div className="medical-disclaimer">

          <strong>
            ⓘ Important Disclaimer:
          </strong>

          <p>
            This application is for educational
            and demonstration purposes only.
            It is not a medical diagnostic tool.
            Please consult a qualified healthcare
            professional for medical advice.
          </p>

        </div>
      )}

    </section>
  );

  // ========================================
  // ABOUT PAGE
  // ========================================

  const renderAbout = () => (
    <section className="about-page page-shell">

      <div className="section-heading">

        <span>ABOUT OUR PROJECT</span>

        <h1>About HeartCare AI</h1>

        <p>
          An AI-powered educational heart disease
          prediction system.
        </p>

      </div>

      {/* PROJECT OVERVIEW */}

      <div className="about-overview">

        <div className="about-illustration">

          <div className="about-screen">

            <div className="screen-pulse">
              ♥
            </div>

            <div className="ecg-line">
              ─────╱╲────╱╲─────
            </div>

          </div>

          <div className="about-plus">
            +
          </div>

        </div>

        <div className="about-content">

          <h2>
            Project Overview
          </h2>

          <p>
            HeartCare AI is a machine learning-based
            heart disease prediction project designed
            to demonstrate how Artificial Intelligence
            can analyze medical and health-related data.
          </p>

          <p>
            The system accepts 13 input parameters
            related to a patient's health and processes
            them using two machine learning algorithms:
            Random Forest and K-Nearest Neighbors.
          </p>

          <p>
            Both models generate separate predictions
            so that their outputs can be compared.
            Prediction records can also be stored
            and reviewed through the History section.
          </p>

        </div>

      </div>

      {/* ALGORITHMS */}

      <div className="about-card">

        <div className="about-card-icon">
          ◈
        </div>

        <h2>Random Forest Algorithm</h2>

        <p>
          Random Forest is an ensemble machine learning
          algorithm that combines multiple decision trees.
          Each tree generates a prediction, and the final
          classification is decided through voting.
        </p>

        <p>
          It can handle different types of input features
          and is commonly used for classification tasks.
        </p>

      </div>

      <div className="about-card">

        <div className="about-card-icon">
          ◎
        </div>

        <h2>K-Nearest Neighbors (KNN)</h2>

        <p>
          KNN is a supervised machine learning algorithm.
          It predicts a class by finding the nearest
          data points to the input sample.
        </p>

        <p>
          The algorithm uses distance calculations
          to identify nearby samples and determines
          the final class based on their labels.
        </p>

      </div>

      {/* TECHNOLOGIES */}

      <div className="about-card">

        <div className="about-card-icon">
          ⚙
        </div>

        <h2>Technologies Used</h2>

        <div className="value-list">

          {[
            "Python",
            "FastAPI",
            "React.js",
            "JavaScript",
            "Tailwind CSS",
            "Pandas",
            "NumPy",
            "Scikit-learn",
            "Random Forest",
            "K-Nearest Neighbors",
            "Joblib",
          ].map((technology) => (

            <span
              className="value-item"
              key={technology}
            >
              {technology}
            </span>

          ))}

        </div>

      </div>

      {/* INPUT PARAMETERS */}

      <div className="input-guide-heading">

        <span>MODEL INPUTS</span>

        <h2>
          Understanding the 13 Input Parameters
        </h2>

        <p>
          Learn what each parameter means,
          its data type and how it is used.
        </p>

      </div>

      <div className="input-guide">

        {inputGuide.map((item) => (

          <details
            className="parameter-card"
            key={item.id}
          >

            <summary className="parameter-title">

              <span>
                {item.title}
              </span>

              <span className="type-badge">
                {item.type}
              </span>

            </summary>

            <div className="parameter-content">

              <h4>Definition</h4>

              <p>
                {item.meaning}
              </p>

              <h4>Why is it important?</h4>

              <p>
                {item.why}
              </p>

              <h4>Values and Explanation</h4>

              <div className="value-list">

                {item.values.map(
                  ([value, description], index) => (

                    <div
                      className="value-item"
                      key={index}
                    >

                      <strong>
                        {value}
                      </strong>

                      <span>
                        {description}
                      </span>

                    </div>

                  )
                )}

              </div>

              <h4>Example</h4>

              <p>
                {item.example}
              </p>

              <div className="guide-note">
                <strong>Note:</strong> {item.note}
              </div>

            </div>

          </details>

        ))}

      </div>

      <div className="medical-disclaimer">

        <strong>Important:</strong>

        The parameter descriptions explain common
        dataset conventions. Always verify the exact
        encoding and preprocessing used to train
        the deployed models.

      </div>

    </section>
  );

  // ========================================
  // HISTORY PAGE
  // ========================================

  const renderHistory = () => (
    <section className="history-page page-shell">

      <div className="history-section">

        <div className="history-header">

          <div>

            <span>YOUR RECORDS</span>

            <h1>Prediction History</h1>

            <p>
              Review and manage your previous predictions.
            </p>

          </div>

          {history.length > 0 && (

            <button
              type="button"
              className="clear-history-button"
              onClick={clearHistory}
            >
              🗑 Clear History
            </button>

          )}

        </div>

        {/* EMPTY HISTORY */}

        {history.length === 0 ? (

          <div className="history-empty">

            <div className="empty-icon">
              ▤
            </div>

            <h2>No Prediction History</h2>

            <p>
              You haven't made any predictions yet.
            </p>

            <button
              type="button"
              className="primary-button"
              onClick={() => navigate("Prediction")}
            >
              Start Prediction →
            </button>

          </div>

        ) : (

          /* HISTORY TABLE */

          <div className="history-table-wrap">

            <table className="history-table">

              <thead>

                <tr>
                  <th>#</th>
                  <th>Date &amp; Time</th>
                  <th>RF Prediction</th>
                  <th>KNN Prediction</th>
                  <th>Result</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {history.map((item, index) => (

                  <tr key={item.id}>

                    <td>
                      {index + 1}
                    </td>

                    <td>
                      {item.date}
                    </td>

                    <td>

                      <span
                        className={`history-pill ${
                          isRisk(item.random_forest)
                            ? "pill-risk"
                            : "pill-safe"
                        }`}
                      >

                        {isRisk(item.random_forest)
                          ? "Heart Disease"
                          : "No Disease"}

                      </span>

                    </td>

                    <td>

                      <span
                        className={`history-pill ${
                          isRisk(item.knn)
                            ? "pill-risk"
                            : "pill-safe"
                        }`}
                      >

                        {isRisk(item.knn)
                          ? "Heart Disease"
                          : "No Disease"}

                      </span>

                    </td>

                    <td>

                      <span className="match-pill">

                        {Number(item.random_forest) ===
                        Number(item.knn)
                          ? "Match"
                          : "Different"}

                      </span>

                    </td>

                    <td>

                      <button
                        type="button"
                        className="delete-history-button"
                        onClick={() =>
                          deleteHistoryItem(item.id)
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </section>
  );

  // ========================================
  // FOOTER
  // ========================================

  const renderFooter = () => (
    <footer className="footer">

      <div className="logo">

        <div className="logo-icon">
          ♥
        </div>

        <span>
          HeartCare <strong>AI</strong>
        </span>

      </div>

      <p>
        AI-powered educational heart disease
        prediction system.
      </p>

      <div className="copyright">

        © {new Date().getFullYear()} HeartCare AI.
        All rights reserved.

      </div>

    </footer>
  );

  // ========================================
  // MAIN RENDER
  // ========================================

  return (

    <div className="app">

      {renderNavbar()}

      {activePage === "Home" && renderHome()}

      {activePage === "Prediction" && renderPrediction()}

      {activePage === "About" && renderAbout()}

      {activePage === "History" && renderHistory()}

      {renderFooter()}

    </div>

  );
}