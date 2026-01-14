import React from 'react';
import '../../styles/Steps.css';

function StepForm({ stepNumber, caseDetails, formData, onChange }) {
  const getStepContent = () => {
    const caseKey = Object.keys(caseDetails).includes('verticalDimensionOptions') ? 'found' : null;
    
    switch (stepNumber) {
      case 1: // Vertical Dimension
        return {
          title: 'Vertical Jaw Relation',
          description: 'Record the vertical dimension of rest (VDR) and at the correct vertical dimension of occlusion (VDO)',
          field: 'verticalDimension',
          options: caseDetails.verticalDimensionOptions || {},
          fieldKey: getConditionKey()
        };
      case 2: // Centric Relation
        return {
          title: 'Centric Relation',
          description: 'Record the horizontal jaw relation - record the centric relation accurately',
          field: 'centricRelation',
          options: caseDetails.centricRelationOptions || {},
          fieldKey: getConditionKey()
        };
      case 3: // Teeth Selection
        return {
          title: 'Teeth Selection',
          description: 'Select appropriate artificial teeth size and type',
          field: 'teethSelection',
          options: caseDetails.teethSelectionOptions || {},
          fieldKey: getConditionKey()
        };
      case 4: // Anterior Teeth
        return {
          title: 'Anterior Teeth Arrangement',
          description: 'Arrange anterior teeth with proper over jet and overbite',
          field: 'anteriorTeeth',
          options: caseDetails.anteriorTeethOptions || {},
          fieldKey: getConditionKey()
        };
      case 5: // Posterior Teeth
        return {
          title: 'Posterior Teeth',
          description: 'Configure posterior teeth for proper occlusion',
          field: 'posteriorTeeth',
          options: caseDetails.posteriorTeethOptions || {},
          fieldKey: null
        };
      default:
        return null;
    }
  };

  const getConditionKey = () => {
    // Get the first condition key available
    if (caseDetails.conditions) {
      return Object.keys(caseDetails.conditions)[0];
    }
    return 'i';
  };

  const content = getStepContent();
  if (!content) return <div>Invalid step</div>;

  const options = content.fieldKey
    ? content.options[content.fieldKey] || content.options
    : content.options;

  return (
    <div className="step-container">
      <div className="info-box">
        <p>{content.description}</p>
      </div>

      <div className="form-group">
        <label>{content.title}</label>
        <div className="radio-group">
          {Object.entries(options).map(([key, value]) => {
            const optionLabel = typeof value === 'object' ? value.name || key : value;
            return (
              <div key={key} className="radio-option">
                <input
                  type="radio"
                  id={`${content.field}-${key}`}
                  name={content.field}
                  value={optionLabel}
                  checked={formData[content.field] === optionLabel}
                  onChange={(e) => onChange(content.field, e.target.value)}
                />
                <label htmlFor={`${content.field}-${key}`}>{optionLabel}</label>
              </div>
            );
          })}
        </div>
      </div>

      {formData[content.field] && (
        <div className="selected-option">
          <p>
            <strong>Selected:</strong> {formData[content.field]}
          </p>
        </div>
      )}
    </div>
  );
}

export default StepForm;
