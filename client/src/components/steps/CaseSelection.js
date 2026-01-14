import React from 'react';
import '../../styles/Steps.css';

function CaseSelection({ cases, loading, selectedCase, onSelectCase }) {
  if (loading) {
    return <div className="loading">Loading cases...</div>;
  }

  return (
    <div className="step-container">
      <div className="info-box">
        <p>Select the patient's ridge type based on their dental anatomy:</p>
      </div>

      <div className="cases-grid">
        {cases.map((caseItem) => (
          <div
            key={caseItem.id}
            className={`case-card ${selectedCase === caseItem.id ? 'selected' : ''}`}
            onClick={() => onSelectCase(caseItem.id)}
          >
            <div className="case-header">
              <h3>{caseItem.name}</h3>
              {selectedCase === caseItem.id && <span className="selected-badge">✓ Selected</span>}
            </div>
            <p className="case-description">{caseItem.description}</p>
            <div className="case-ridge-type">
              <span className="badge">{caseItem.ridgeType}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedCase && (
        <div className="selected-summary">
          <p>
            <strong>Selected Case:</strong> {cases.find(c => c.id === selectedCase)?.name}
          </p>
        </div>
      )}
    </div>
  );
}

export default CaseSelection;
