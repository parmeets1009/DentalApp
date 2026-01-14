# Denture Customization App - POC (Proof of Concept)

## Overview
This is a functional proof of concept for a cross-platform denture customization application. It demonstrates:
- Multi-step wizard workflow
- Case-based selection logic
- Dynamic form rendering
- PDF prescription generation
- REST API backend with Express.js
- React frontend with responsive design

## Project Structure

```
DentalApp/
├── server/                    # Node.js/Express backend
│   ├── index.js              # Main server file
│   ├── data/
│   │   └── cases.js          # Denture case definitions & options
│   └── routes/
│       ├── dentureCases.js   # Case API endpoints
│       └── prescriptions.js  # Prescription generation & PDF export
│
├── client/                    # React frontend (create-react-app)
│   ├── public/
│   ├── src/
│   │   ├── App.js            # Main app component
│   │   ├── App.css           # App styling
│   │   ├── components/
│   │   │   └── steps/
│   │   │       ├── PatientInfo.js
│   │   │       ├── CaseSelection.js
│   │   │       ├── StepForm.js
│   │   │       └── Summary.js
│   │   ├── DentureWizard.js  # Main wizard component
│   │   └── styles/
│   │       ├── DentureWizard.css
│   │       └── Steps.css
│   └── package.json
│
└── package.json              # Root dependencies
```

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation & Setup

### 1. Install Backend Dependencies
```bash
cd C:\Projects\DentalApp\DentalApp
npm install
```

### 2. Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

## Running the Application

### Terminal 1 - Start Backend Server
```bash
npm start
```
The server will start on `http://localhost:5000`

Expected output:
```
Denture App Server running on http://localhost:5000
Health check: http://localhost:5000/api/health
```

### Terminal 2 - Start Frontend Development Server
```bash
npm run client
```
The React app will open at `http://localhost:3000`

If it doesn't open automatically, go to: `http://localhost:3000`

## API Endpoints

### Cases
- **GET** `/api/cases` - Get all available denture cases
- **GET** `/api/cases/:caseId` - Get specific case details
- **GET** `/api/cases/:caseId/step/:stepNumber` - Get options for a specific step

### Prescriptions
- **POST** `/api/prescriptions/generate` - Generate a new prescription
- **GET** `/api/prescriptions` - Get all prescriptions
- **GET** `/api/prescriptions/:prescriptionId` - Get specific prescription
- **GET** `/api/prescriptions/:prescriptionId/pdf` - Download PDF prescription

## Using the Application

1. **Patient Information** (Step 1)
   - Enter patient name (required)
   - Enter age and clinic (optional)

2. **Select Case** (Step 2)
   - Choose patient ridge type: Case A, B, or C
   
3. **Vertical Dimension** (Step 3)
   - Select appropriate vertical dimension option

4. **Centric Relation** (Step 4)
   - Choose centric relation

5. **Teeth Selection** (Step 5)
   - Select tooth size/type

6. **Anterior Teeth** (Step 6)
   - Configure anterior teeth arrangement

7. **Posterior Teeth** (Step 7)
   - Set posterior occlusion

8. **Review & Generate** (Step 8)
   - Review all selections
   - Click "Generate & Download Prescription" to get PDF

## Features Implemented

✅ **Backend**
- Express.js REST API
- Case definitions for Cases A, B, C
- All step options and selections
- Prescription storage (in-memory for POC)
- PDF generation using PDFKit
- CORS enabled for frontend communication

✅ **Frontend**
- 8-step wizard interface
- Progress tracking and navigation
- Case selection with visual cards
- Radio button forms for options
- Summary review page
- Responsive design (mobile-friendly)
- Real-time validation

✅ **Features**
- Multi-step denture customization flow
- Dynamic form generation based on case type
- PDF prescription generation
- Patient information capture
- Fabrication parameters recording

## Testing the POC

### Test Case 1: Complete Flow
1. Enter patient name: "John Doe"
2. Select Case A
3. Go through all steps selecting options
4. Review summary
5. Generate PDF prescription

### Test Case 2: Case B
1. Enter patient name: "Jane Smith"
2. Select Case B (different conditions than A)
3. Complete the flow

### Test Case 3: Case C
1. Enter patient name: "Bob Wilson"
2. Select Case C (resorbed ridge)
3. Notice different options for teeth selection and fabrication method

## Technical Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 4.18.2
- **PDF Generation**: PDFKit 0.13.0
- **ID Generation**: UUID 9.0.0
- **CORS**: cors 2.8.5

### Frontend
- **Library**: React 18.2.0
- **Build Tool**: Create React App
- **Styling**: CSS3 with Flexbox/Grid
- **HTTP**: Fetch API

## Database (Future)
Currently using in-memory storage. For production:
- PostgreSQL recommended
- Mongoose/Sequelize ORM
- Migration scripts for schema management

## Next Steps for Production

1. **Replace In-Memory Storage**
   - Implement PostgreSQL database
   - Create Sequelize/Typeorm models
   - Add data migrations

2. **Add Authentication**
   - User login system
   - Role-based access (dentist, admin, lab)
   - JWT tokens

3. **Enhance Features**
   - User account management
   - Prescription history
   - Admin dashboard
   - Lab management interface

4. **Deployment**
   - Docker containerization
   - AWS/Azure/GCP deployment
   - CI/CD pipeline
   - SSL/TLS certificate

5. **Testing**
   - Unit tests (Jest for React, Mocha for Node)
   - Integration tests
   - E2E tests (Cypress/Playwright)

6. **Performance**
   - Implement caching
   - Database indexing
   - API optimization
   - Frontend bundle optimization

## Troubleshooting

### Port Already in Use
If port 5000 is already in use:
```bash
# Change port in server/index.js
const PORT = process.env.PORT || 5001;
```

### Cannot Connect to Server
- Ensure backend is running on port 5000
- Check firewall settings
- Verify CORS configuration

### React Dependencies Issues
```bash
cd client
npm install --force
```

### Clear Cache
```bash
# For backend
npm cache clean --force

# For frontend
cd client
npm cache clean --force
```

## Support & Documentation

For questions or issues:
1. Check the API endpoint documentation above
2. Review component files for implementation details
3. Check browser console for error messages
4. Check terminal for backend errors

## License
MIT

## Version
0.1.0 - POC Release
