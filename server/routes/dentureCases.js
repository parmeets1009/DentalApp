const express = require('express');
const router = express.Router();
const {
  dentureCases,
  verticalDimensionOptions,
  centricRelationOptions,
  teethSelectionOptions,
  anteriorTeethOptions,
  posteriorTeethOptions,
  dentureFabricationOptions
} = require('../data/cases');

// Get all available cases
router.get('/', (req, res) => {
  const cases = Object.values(dentureCases).map(caseObj => ({
    id: caseObj.id,
    name: caseObj.name,
    description: caseObj.description,
    ridgeType: caseObj.ridgeType
  }));
  
  res.json({
    success: true,
    data: cases,
    count: cases.length
  });
});

// Get specific case details
router.get('/:caseId', (req, res) => {
  const { caseId } = req.params;
  const caseKey = Object.keys(dentureCases).find(key => dentureCases[key].id === caseId);
  
  if (!caseKey) {
    return res.status(404).json({
      success: false,
      error: 'Case not found'
    });
  }
  
  const selectedCase = dentureCases[caseKey];
  const shortKey = caseKey; // 'caseA', 'caseB', 'caseC'
  
  res.json({
    success: true,
    data: {
      id: selectedCase.id,
      name: selectedCase.name,
      description: selectedCase.description,
      ridgeType: selectedCase.ridgeType,
      conditions: selectedCase.conditions,
      verticalDimensionOptions: verticalDimensionOptions[shortKey] || {},
      centricRelationOptions: centricRelationOptions[shortKey] || {},
      teethSelectionOptions: teethSelectionOptions[shortKey] || {},
      anteriorTeethOptions: anteriorTeethOptions[shortKey] || {},
      posteriorTeethOptions: posteriorTeethOptions,
      dentureFabricationOptions: dentureFabricationOptions[shortKey] || {}
    }
  });
});

// Get options for a specific step
router.get('/:caseId/step/:stepNumber', (req, res) => {
  const { caseId, stepNumber } = req.params;
  const step = parseInt(stepNumber);
  
  const caseKey = Object.keys(dentureCases).find(key => dentureCases[key].id === caseId);
  if (!caseKey) {
    return res.status(404).json({ success: false, error: 'Case not found' });
  }
  
  const stepData = {};
  
  switch(step) {
    case 1:
      stepData.title = 'Select Patient Case';
      stepData.description = 'Choose the patient ridge type';
      stepData.options = dentureCases[caseKey].conditions;
      break;
    case 2:
      stepData.title = 'Vertical Jaw Relation';
      stepData.description = 'Record vertical dimension';
      stepData.options = verticalDimensionOptions[caseKey];
      break;
    case 3:
      stepData.title = 'Centric Relation';
      stepData.description = 'Record horizontal jaw relation';
      stepData.options = centricRelationOptions[caseKey];
      break;
    case 4:
      stepData.title = 'Teeth Selection';
      stepData.description = 'Select appropriate tooth size';
      stepData.options = teethSelectionOptions[caseKey];
      break;
    case 5:
      stepData.title = 'Anterior Teeth Arrangement';
      stepData.description = 'Arrange anterior teeth';
      stepData.options = anteriorTeethOptions[caseKey];
      break;
    case 6:
      stepData.title = 'Posterior Teeth';
      stepData.description = 'Configure posterior occlusion';
      stepData.options = posteriorTeethOptions;
      break;
    default:
      return res.status(400).json({ success: false, error: 'Invalid step number' });
  }
  
  res.json({
    success: true,
    data: stepData
  });
});

module.exports = router;
