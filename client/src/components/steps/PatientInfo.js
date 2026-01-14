import React from 'react';
import '../../styles/Steps.css';

function PatientInfo({ data, onChange }) {
  return (
    <div className="step-container">
      <div className="form-group">
        <label htmlFor="patientName">Patient Name *</label>
        <input
          type="text"
          id="patientName"
          value={data.patientName}
          onChange={(e) => onChange('patientName', e.target.value)}
          placeholder="Enter patient's full name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="patientAge">Patient Age</label>
        <input
          type="number"
          id="patientAge"
          value={data.patientAge}
          onChange={(e) => onChange('patientAge', e.target.value)}
          placeholder="Enter age"
          min="0"
          max="150"
        />
      </div>

      <div className="form-group">
        <label htmlFor="dentalClinic">Dental Clinic</label>
        <input
          type="text"
          id="dentalClinic"
          value={data.dentalClinic}
          onChange={(e) => onChange('dentalClinic', e.target.value)}
          placeholder="Enter clinic name"
        />
      </div>

      <div className="info-box">
        <p>
          <strong>Note:</strong> These basic details will be included in the final denture prescription.
          Only patient name is required to proceed.
        </p>
      </div>
    </div>
  );
}

export default PatientInfo;
