import React, { useState, useEffect } from 'react';
import './App.css';
import DentureWizard from './components/DentureWizard';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [serverStatus, setServerStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/health`)
      .then(res => res.json())
      .then(data => {
        setServerStatus(data.status);
        setLoading(false);
      })
      .catch(err => {
        setServerStatus('Server not available');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading">Checking server connection...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🦷 Denture Customization App</h1>
        <p>Pre-Clinical Prosthodontics Guide</p>
        <div className={`server-status ${serverStatus === 'Server is running' ? 'connected' : 'disconnected'}`}>
          {serverStatus === 'Server is running' ? '✓ Connected' : '✗ Disconnected'}
        </div>
      </header>

      <main className="app-main">
        {serverStatus === 'Server is running' ? (
          <DentureWizard />
        ) : (
          <div className="error-message">
            <p>Cannot connect to server. Please ensure the backend is running on port 5000.</p>
            <p>Start with: <code>npm start</code> in the root directory</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Denture Customization App - POC</p>
      </footer>
    </div>
  );
}

export default App;
