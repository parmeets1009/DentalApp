const express = require('express');
const router = express.Router();
const PDFDocument = require('pdfkit');
const { v4: uuidv4 } = require('uuid');
const { denturePrescriptionOutcomes } = require('../data/cases');

// In-memory storage for POC (replace with database later)
const prescriptions = new Map();

// Generate a prescription from form data
router.post('/generate', (req, res) => {
  try {
    const {
      patientName,
      patientAge,
      dentalClinic,
      caseType,
      condition,
      verticalDimension,
      centricRelation,
      teethSelection,
      anteriorTeeth,
      posteriorTeeth,
      dentureFabricationMethod
    } = req.body;

    // Validate required fields
    if (!patientName || !caseType) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: patientName, caseType'
      });
    }

    // Generate prescription ID
    const prescriptionId = uuidv4();
    const createdAt = new Date().toISOString();

    // Determine outcome based on selections (simplified logic for POC)
    const outcomeIndex = Math.floor(Math.random() * denturePrescriptionOutcomes.length);
    const outcome = denturePrescriptionOutcomes[outcomeIndex];

    // Create prescription object
    const prescription = {
      id: prescriptionId,
      patientName,
      patientAge,
      dentalClinic,
      createdAt,
      selections: {
        caseType,
        condition,
        verticalDimension,
        centricRelation,
        teethSelection,
        anteriorTeeth,
        posteriorTeeth,
        dentureFabricationMethod
      },
      outcome: {
        ...outcome,
        description: `${outcome.retentive} | ${outcome.stability} | ${outcome.support} | ${outcome.esthetic}`
      }
    };

    // Store prescription
    prescriptions.set(prescriptionId, prescription);

    res.json({
      success: true,
      data: {
        prescriptionId,
        prescription,
        message: 'Prescription generated successfully'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get prescription by ID
router.get('/:prescriptionId', (req, res) => {
  try {
    const { prescriptionId } = req.params;
    const prescription = prescriptions.get(prescriptionId);

    if (!prescription) {
      return res.status(404).json({
        success: false,
        error: 'Prescription not found'
      });
    }

    res.json({
      success: true,
      data: prescription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all prescriptions (for listing)
router.get('/', (req, res) => {
  try {
    const allPrescriptions = Array.from(prescriptions.values());
    res.json({
      success: true,
      data: allPrescriptions,
      count: allPrescriptions.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Download prescription as PDF
router.get('/:prescriptionId/pdf', (req, res) => {
  try {
    const { prescriptionId } = req.params;
    const prescription = prescriptions.get(prescriptionId);

    if (!prescription) {
      return res.status(404).json({
        success: false,
        error: 'Prescription not found'
      });
    }

    // Create PDF
    const doc = new PDFDocument();
    const filename = `denture-prescription-${prescriptionId}.pdf`;

    // Set response headers
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    doc.pipe(res);

    // Title
    doc.fontSize(20).font('Helvetica-Bold').text('DENTURE PRESCRIPTION', { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(10).font('Helvetica').text('Pre-Clinical Prosthodontics', { align: 'center' });
    doc.moveDown(1);

    // Prescription ID and Date
    doc.fontSize(10).text(`Prescription ID: ${prescriptionId}`);
    doc.text(`Date: ${new Date(prescription.createdAt).toLocaleDateString()}`);
    doc.moveDown(0.5);

    // Patient Information
    doc.fontSize(12).font('Helvetica-Bold').text('PATIENT INFORMATION');
    doc.fontSize(10).font('Helvetica');
    doc.text(`Name: ${prescription.patientName}`);
    if (prescription.patientAge) doc.text(`Age: ${prescription.patientAge}`);
    if (prescription.dentalClinic) doc.text(`Clinic: ${prescription.dentalClinic}`);
    doc.moveDown(0.5);

    // Case Selection
    doc.fontSize(12).font('Helvetica-Bold').text('CASE CONFIGURATION');
    doc.fontSize(10).font('Helvetica');
    doc.text(`Case Type: ${prescription.selections.caseType || 'Not specified'}`);
    doc.text(`Condition: ${prescription.selections.condition || 'Not specified'}`);
    doc.moveDown(0.5);

    // Fabrication Steps
    doc.fontSize(12).font('Helvetica-Bold').text('FABRICATION PARAMETERS');
    doc.fontSize(10).font('Helvetica');
    if (prescription.selections.verticalDimension) {
      doc.text(`Vertical Dimension: ${prescription.selections.verticalDimension}`);
    }
    if (prescription.selections.centricRelation) {
      doc.text(`Centric Relation: ${prescription.selections.centricRelation}`);
    }
    if (prescription.selections.teethSelection) {
      doc.text(`Tooth Selection: ${prescription.selections.teethSelection}`);
    }
    if (prescription.selections.anteriorTeeth) {
      doc.text(`Anterior Arrangement: ${prescription.selections.anteriorTeeth}`);
    }
    if (prescription.selections.posteriorTeeth) {
      doc.text(`Posterior Occlusion: ${prescription.selections.posteriorTeeth}`);
    }
    if (prescription.selections.dentureFabricationMethod) {
      doc.text(`Fabrication Method: ${prescription.selections.dentureFabricationMethod}`);
    }
    doc.moveDown(0.5);

    // Expected Outcome
    doc.fontSize(12).font('Helvetica-Bold').text('EXPECTED DENTURE OUTCOME');
    doc.fontSize(10).font('Helvetica');
    doc.text(`Retention: ${prescription.outcome.retentive}`);
    doc.text(`Stability: ${prescription.outcome.stability}`);
    doc.text(`Support: ${prescription.outcome.support}`);
    doc.text(`Esthetics: ${prescription.outcome.esthetic}`);
    doc.moveDown(1);

    // Summary
    doc.fontSize(11).font('Helvetica-Bold').text('PRESCRIPTION SUMMARY');
    doc.fontSize(9).font('Helvetica').text(prescription.outcome.description, { align: 'left' });
    doc.moveDown(1);

    // Footer
    doc.fontSize(8).text('Generated by Denture Customization App - POC', { align: 'center' });
    doc.text(`© ${new Date().getFullYear()} Dental Clinic`, { align: 'center' });

    doc.end();
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
