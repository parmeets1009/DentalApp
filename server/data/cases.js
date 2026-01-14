// Denture Case Data Structure
// Based on the blueprint provided

const dentureCases = {
  caseA: {
    id: 'case-a',
    name: 'Case A: Well-formed U-shaped Ridge',
    description: 'Well-formed U shaped ridges with flat palatal vault',
    ridgeType: 'u-shaped',
    conditions: {
      i: {
        id: 'condition-i',
        name: 'Well-adapting final denture bases',
        description: 'Well-fitting base extending to limiting structures'
      },
      ii: {
        id: 'condition-ii',
        name: 'Short and not adapted final denture bases',
        description: 'Base not engaging undercut areas'
      },
      iii: {
        id: 'condition-iii',
        name: 'Overextending final denture bases',
        description: 'Base extends beyond limiting structures'
      }
    }
  },
  caseB: {
    id: 'case-b',
    name: 'Case B: Well-formed V-shaped Ridge',
    description: 'Well-formed V shaped ridges with V shaped palatal vault',
    ridgeType: 'v-shaped',
    conditions: {
      i: {
        id: 'condition-i',
        name: 'Well-adapting final denture bases',
        description: 'Well-fitting base extending to limiting structures'
      },
      ii: {
        id: 'condition-ii',
        name: 'Under-extended final denture bases',
        description: 'Base shorter than limiting structures'
      },
      iii: {
        id: 'condition-iii',
        name: 'Overextending final denture bases',
        description: 'Base extends beyond limiting structures'
      }
    }
  },
  caseC: {
    id: 'case-c',
    name: 'Case C: Resorbed Ridges',
    description: 'Resorbed ridge with ADMIXED technique',
    ridgeType: 'resorbed',
    conditions: {
      i: {
        id: 'condition-i',
        name: 'Stable final denture bases by ADMIXED technique',
        description: 'Stabilized using ADMIXED method'
      }
    }
  }
};

// Vertical Dimension Options
const verticalDimensionOptions = {
  caseA: {
    i: { correct: 'Correct VD', increased: 'Increased VD [dec IArch]', decreased: 'Decreased VD [inc IArch]' },
    ii: { correct: 'Correct VD', increased: 'Increased VD', decreased: 'Decreased VD' },
    iii: { correct: 'Correct VD', increased: 'Increased VD', decreased: 'Decreased VD' }
  },
  caseB: {
    i: { correct: 'Correct VD', increased: 'Increased VD', decreased: 'Decreased VD' },
    ii: { correct: 'Correct VD', increased: 'Increased VD', decreased: 'Decreased VD' },
    iii: { correct: 'Correct VD', increased: 'Increased VD', decreased: 'Decreased VD' }
  },
  caseC: {
    i: { correct: 'Correct VD + neutral zone', increased: 'Correct VD - neutral zone' }
  }
};

// Centric Relation Options
const centricRelationOptions = {
  caseA: { cr1: 'Correct CR', cr2: 'Incorrect CR' },
  caseB: { cr1: 'Correct CR', cr2: 'Incorrect CR' },
  caseC: { cr1: 'Correct CR', cr2: 'Incorrect CR' }
};

// Teeth Selection Options
const teethSelectionOptions = {
  caseA: {
    i: 'Correct tooth size',
    ii: 'Large tooth size',
    iii: 'Small tooth size'
  },
  caseB: {
    i: 'Correct tooth size',
    ii: 'Large tooth size',
    iii: 'Small tooth size'
  },
  caseC: {
    i: 'Zero degree teeth',
    ii: 'Semi anatomical/anatomical teeth'
  }
};

// Anterior Teeth Arrangement
const anteriorTeethOptions = {
  caseA: {
    1: 'Well aligned [adequate over jet and overbite]',
    2: 'Increased over jet and overbite',
    3: 'Decreased over jet and overbite'
  },
  caseB: {
    1: 'Well aligned [adequate over jet and overbite]',
    2: 'Increased over jet and overbite',
    3: 'Decreased over jet and overbite'
  }
};

// Posterior Teeth Options
const posteriorTeethOptions = {
  1: 'Good occlusion',
  2: 'Faulty occlusion'
};

// Denture Fabrication Method (Case C only)
const dentureFabricationOptions = {
  caseC: {
    i: 'Hollow denture',
    ii: 'Conventional denture'
  }
};

// Final Denture Outcomes (12 states)
const denturePrescriptionOutcomes = [
  {
    id: 1,
    retentive: 'RETENTIVE',
    stability: 'STABILITY',
    support: 'SUPPORT',
    esthetic: 'ESTHETIC'
  },
  {
    id: 2,
    retentive: 'RETENTIVE',
    stability: 'UNSTABLE OCCLUSION',
    support: 'SUPPORT',
    esthetic: 'POOR ESTHETIC'
  },
  {
    id: 3,
    retentive: 'RETENTIVE',
    stability: 'UNSTABLE FUNCTION',
    support: 'SUPPORT',
    esthetic: 'POOR ESTHETIC'
  },
  {
    id: 4,
    retentive: 'RETENTIVE',
    stability: 'STABILITY',
    support: 'SUPPORT',
    esthetic: 'POOR ESTHETIC'
  },
  {
    id: 5,
    retentive: 'RETENTIVE',
    stability: 'UNSTABLE FUNCTION',
    support: 'SUPPORT',
    esthetic: 'ESTHETIC'
  },
  {
    id: 6,
    retentive: 'RETENTIVE',
    stability: 'UNSTABLE OCCLUSION',
    support: 'SUPPORT',
    esthetic: 'ESTHETIC'
  },
  {
    id: 7,
    retentive: 'NON RETENTIVE',
    stability: 'UNSTABLE OCCLUSION',
    support: 'NON SUPPORT',
    esthetic: 'POOR ESTHETIC'
  },
  {
    id: 8,
    retentive: 'NON RETENTIVE',
    stability: 'STABILITY',
    support: 'NON SUPPORT',
    esthetic: 'ESTHETIC'
  },
  {
    id: 9,
    retentive: 'NON RETENTIVE',
    stability: 'UNSTABLE FUNCTION',
    support: 'NON SUPPORT',
    esthetic: 'POOR ESTHETIC'
  },
  {
    id: 10,
    retentive: 'NON RETENTIVE',
    stability: 'STABILITY',
    support: 'NON SUPPORT',
    esthetic: 'POOR ESTHETIC'
  },
  {
    id: 11,
    retentive: 'NON RETENTIVE',
    stability: 'UNSTABLE FUNCTION',
    support: 'NON SUPPORT',
    esthetic: 'ESTHETIC'
  },
  {
    id: 12,
    retentive: 'NON RETENTIVE',
    stability: 'UNSTABLE OCCLUSION',
    support: 'NON SUPPORT',
    esthetic: 'ESTHETIC'
  }
];

module.exports = {
  dentureCases,
  verticalDimensionOptions,
  centricRelationOptions,
  teethSelectionOptions,
  anteriorTeethOptions,
  posteriorTeethOptions,
  dentureFabricationOptions,
  denturePrescriptionOutcomes
};
