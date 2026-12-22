import React, { useEffect, useState } from 'react';
import './App.css';
import { fetchPatientDashboardData } from './services/patientApi';
import TopNavbar from './components/TopNavbar';
import PatientsSidebar from './components/PatientsSidebar';
import DiagnosisHistory from './components/DiagnosisHistory';
import DiagnosticList from './components/DiagnosticList';
import PatientProfile from './components/PatientProfile';
import LabResults from './components/LabResults';

export default function App() {
  const [jessicaTaylor, setJessicaTaylor] = useState(null);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPatientData() {
      try {
        const data = await fetchPatientDashboardData(controller.signal);
        setJessicaTaylor(data.jessicaTaylor);
        setPatients(data.patients);
        setError('');
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to fetch patient data.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPatientData();
    return () => controller.abort();
  }, [reloadToken]);

  const handleRetry = () => {
    setLoading(true);
    setError('');
    setReloadToken((prev) => prev + 1);
  };

  return (
    <div id="top" className="app-shell">
      <TopNavbar />

      {loading && (
        <div className="status-state-card" role="status" aria-live="polite">
          <div className="status-spinner" aria-hidden="true" />
          <h2 className="status-title">Loading Patient Record</h2>
          <p className="status-message">
            Fetching Jessica Taylor&apos;s clinical data from the Tech.Care API...
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="status-state-card" role="alert">
          <h2 className="status-title">Unable to Load Dashboard</h2>
          <p className="status-message">{error}</p>
          <button
            type="button"
            className="profile-cta-btn"
            onClick={handleRetry}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && jessicaTaylor && (
        <main className="dashboard-grid">
          <PatientsSidebar
            patients={patients}
            activePatientName={jessicaTaylor.name}
          />

          <div className="center-column">
            <DiagnosisHistory
              diagnosisHistory={jessicaTaylor.diagnosis_history}
            />
            <DiagnosticList diagnosticList={jessicaTaylor.diagnostic_list} />
          </div>

          <div className="right-column">
            <PatientProfile patient={jessicaTaylor} />
            <LabResults
              labResults={jessicaTaylor.lab_results}
              patientName={jessicaTaylor.name}
            />
          </div>
        </main>
      )}
    </div>
  );
}
