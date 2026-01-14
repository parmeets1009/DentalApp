import React, { useState, useEffect } from 'react';
import CaseSelection from './steps/CaseSelection';
import PatientInfo from './steps/PatientInfo';
import StepForm from './steps/StepForm';
import Summary from './steps/Summary';
import '../styles/DentureWizard.css';

const API_BASE_URL = 'http://localhost:5000/api';

const STEPS = [
  { id: 1, title: 'Patient Information', key: 'patientInfo' },
  { id: 2, title: 'Select Case', key: 'caseSelection' },
  { id: 3, title: 'Vertical Dimension', key: 'verticalDimension' },
  { id: 4, title: 'Centric Relation', key: 'centricRelation' },
  { id: 5, title: 'Teeth Selection', key: 'teethSelection' },
  { id: 6, title: 'Anterior Teeth', key: 'anteriorTeeth' },
  { id: 7, title: 'Posterior Teeth', key: 'posteriorTeeth' },
  { id: 8, title: 'Review & Generate', key: 'summary' }
];

function DentureWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [cases, setCases] = useState([]);
  const [loadingCases, setLoadingCases] = useState(true);
  const [formData, setFormData] = useState({
    patientName: '',
    patientAge: '',
    dentalClinic: '',
    caseType: '',
    condition: '',
    verticalDimension: '',
    centricRelation: '',
    teethSelection: '',
    anteriorTeeth: '',
    posteriorTeeth: '',
    dentureFabricationMethod: ''
  });
  const [caseDetails, setCaseDetails] = useState(null);

  // Fetch available cases
  useEffect(() => {
    fetch(`${API_BASE_URL}/cases`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setCases(data.data);
        }
        setLoadingCases(false);
      })
      .catch(err => {
        console.error('Error fetching cases:', err);
        setLoadingCases(false);
      });
  }, []);

  // Fetch case details when case type changes
  useEffect(() => {
    if (formData.caseType) {
      fetch(`${API_BASE_URL}/cases/${formData.caseType}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setCaseDetails(data.data);
          }
        })
        .catch(err => console.error('Error fetching case details:', err));
    }
  }, [formData.caseType]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCaseSelect = (caseId) => {
    handleInputChange('caseType', caseId);
  };

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleGeneratePrescription = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/prescriptions/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        alert(`Prescription generated! ID: ${data.data.prescriptionId}`);
        // Optionally download PDF
        window.open(`${API_BASE_URL}/prescriptions/${data.data.prescriptionId}/pdf`, '_blank');
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      alert(`Error generating prescription: ${error.message}`);
    }
  };

  const renderStep = () => {
    const step = STEPS[currentStep - 1];

    switch (currentStep) {
      case 1:
        return (
          <PatientInfo
            data={formData}
            onChange={handleInputChange}
          />
        );
      case 2:
        return (
          <CaseSelection
            cases={cases}
            loading={loadingCases}
            selectedCase={formData.caseType}
            onSelectCase={handleCaseSelect}
          />
        );
      case 3:
      case 4:
      case 5:
      case 6:
      case 7:
        return caseDetails ? (
          <StepForm
            stepNumber={currentStep - 2}
            caseDetails={caseDetails}
            formData={formData}
            onChange={handleInputChange}
          />
        ) : (
          <div className="loading">Loading case details...</div>
        );
      case 8:
        return (
          <Summary
            formData={formData}
            onGeneratePrescription={handleGeneratePrescription}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="wizard-container">
      <div className="wizard-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
          ></div>
        </div>
        <div className="progress-steps">
          {STEPS.map((step, idx) => (
            <div
              key={step.id}
              className={`progress-step ${idx + 1 <= currentStep ? 'completed' : ''} ${
                idx + 1 === currentStep ? 'active' : ''
              }`}
              onClick={() => setCurrentStep(step.id)}
            >
              <span className="step-number">{step.id}</span>
              <span className="step-title">{step.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="wizard-content">
        <h2>{STEPS[currentStep - 1].title}</h2>
        {renderStep()}
      </div>

      <div className="wizard-controls">
        <button
          className="btn btn-secondary"
          onClick={handlePrevious}
          disabled={currentStep === 1}
        >
          ← Previous
        </button>

        <div className="step-indicator">
          Step {currentStep} of {STEPS.length}
        </div>

        <button
          className="btn btn-primary"
          onClick={handleNext}
          disabled={currentStep === STEPS.length}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default DentureWizard;
