import React from 'react';
import '../../styles/Steps.css';

function Summary({ formData, onGeneratePrescription }) {
  return (
    <div className="step-container">
      <div className="info-box">
        <p>Review all your selections before generating the final denture prescription.</p>
      </div>

      <div className="summary-section">
        <h3>Patient Information</h3>
        <div className="summary-item">
          <label>Patient Name:</label>
          <value>{formData.patientName || 'Not provided'}</value>
        </div>
        {formData.patientAge && (
          <div className="summary-item">
            <label>Age:</label>
            <value>{formData.patientAge}</value>
          </div>
        )}
        {formData.dentalClinic && (
          <div className="summary-item">
            <label>Clinic:</label>
            <value>{formData.dentalClinic}</value>
          </div>
        )}
      </div>

      <div className="summary-section">
        <h3>Case Configuration</h3>
        <div className="summary-item">
          <label>Case Type:</label>
          <value>{formData.caseType || 'Not selected'}</value>
        </div>
        {formData.condition && (
          <div className="summary-item">
            <label>Condition:</label>
            <value>{formData.condition}</value>
          </div>
        )}
      </div>

      <div className="summary-section">
        <h3>Fabrication Parameters</h3>
        {formData.verticalDimension && (
          <div className="summary-item">
            <label>Vertical Dimension:</label>
            <value>{formData.verticalDimension}</value>
          </div>
        )}
        {formData.centricRelation && (
          <div className="summary-item">
            <label>Centric Relation:</label>
            <value>{formData.centricRelation}</value>
          </div>
        )}
        {formData.teethSelection && (
          <div className="summary-item">
            <label>Teeth Selection:</label>
            <value>{formData.teethSelection}</value>
          </div>
        )}
        {formData.anteriorTeeth && (
          <div className="summary-item">
            <label>Anterior Teeth:</label>
            <value>{formData.anteriorTeeth}</value>
          </div>
        )}
        {formData.posteriorTeeth && (
          <div className="summary-item">
            <label>Posterior Teeth:</label>
            <value>{formData.posteriorTeeth}</value>
          </div>
        )}
        {formData.dentureFabricationMethod && (
          <div className="summary-item">
            <label>Fabrication Method:</label>
            <value>{formData.dentureFabricationMethod}</value>
          </div>
        )}
      </div>

      <div className="action-buttons">
        <button
          className="btn btn-success btn-large"
          onClick={onGeneratePrescription}
        >
          📄 Generate & Download Prescription
        </button>
      </div>

      <div className="info-box success">
        <p>
          <strong>Ready to proceed?</strong> Click the button above to generate the denture prescription
          in PDF format. The prescription will include all your selections and the expected denture outcome.
        </p>
      </div>
    </div>
  );
}

export default Summary;
