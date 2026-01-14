# Denture App POC - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies (One-time only)
```powershell
cd C:\Projects\DentalApp\DentalApp
npm install
cd client
npm install
cd ..
```

### Step 2: Start Backend Server
Open PowerShell in `C:\Projects\DentalApp\DentalApp` and run:
```powershell
npm start
```
✅ You should see: `Denture App Server running on http://localhost:5000`

### Step 3: Start Frontend (Open New PowerShell Window)
```powershell
cd C:\Projects\DentalApp\DentalApp
npm run client
```
✅ Browser should open `http://localhost:3000` automatically

### Step 4: Use the App
1. Enter patient name (e.g., "John Doe")
2. Click "Next" to proceed
3. Select a denture case (A, B, or C)
4. Go through steps 3-7, selecting options
5. Review summary on step 8
6. Click "Generate & Download Prescription"
7. PDF will download to your Downloads folder

## 📊 What You're Testing

| Component | Technology | Status |
|-----------|-----------|--------|
| Backend API | Express.js (Node.js) | ✅ Running |
| Frontend UI | React 18 | ✅ Running |
| Database | In-memory (Map) | ✅ POC |
| PDF Generation | PDFKit | ✅ Working |
| Styling | CSS3 | ✅ Responsive |

## 🔧 API Endpoints to Test

### In Browser/Postman:

```
GET http://localhost:5000/api/health
→ Check if server is running

GET http://localhost:5000/api/cases
→ See all 3 denture cases

GET http://localhost:5000/api/cases/case-a
→ See Case A details with all options
```

### Generate a Prescription (POST)
```bash
curl -X POST http://localhost:5000/api/prescriptions/generate \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "John Doe",
    "patientAge": "65",
    "dentalClinic": "Smile Dental",
    "caseType": "case-a",
    "verticalDimension": "Correct VD",
    "centricRelation": "Correct CR",
    "teethSelection": "Correct tooth size",
    "anteriorTeeth": "Well aligned",
    "posteriorTeeth": "Good occlusion"
  }'
```

## 📁 Project Files Created

### Backend Files
- `server/index.js` - Main server
- `server/data/cases.js` - Denture case definitions
- `server/routes/dentureCases.js` - Case API routes
- `server/routes/prescriptions.js` - Prescription API & PDF

### Frontend Files
- `client/src/App.js` - Main React component
- `client/src/components/DentureWizard.js` - Wizard logic
- `client/src/components/steps/*.js` - Step components
- `client/src/styles/*.css` - Styling

## 🎯 Features Working

✅ 8-step wizard navigation  
✅ Patient information capture  
✅ Case A, B, C selection  
✅ Dynamic form rendering per case  
✅ Vertical dimension options  
✅ Centric relation selection  
✅ Teeth selection  
✅ Anterior & posterior teeth arrangement  
✅ Summary review  
✅ PDF prescription generation  
✅ Responsive design (mobile-friendly)  

## 🐛 Common Issues & Fixes

### "Cannot GET /"
- Frontend not running. Run `npm run client` in another terminal

### "Cannot connect to server"
- Backend not running. Run `npm start`
- Check if port 5000 is in use

### PDF doesn't download
- Try again or check browser console for errors
- Make sure you filled in patient name

### Port already in use
```powershell
# Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

## 📝 What to Present to Client

1. **Show the 8-step wizard** - Click through steps 1-8
2. **Fill in patient info** - Name, age, clinic
3. **Select Case A** - Show ridge type selection
4. **Go through steps** - Show dynamic form options
5. **Review summary** - All selections visible
6. **Generate PDF** - Create and download prescription

## 🔄 Workflow Example

```
Start App
    ↓
Enter "Patient Name"
    ↓
Select "Case A: U-shaped"
    ↓
Select "Correct VD"
    ↓
Select "Correct CR"
    ↓
Select "Correct tooth size"
    ↓
Select "Well aligned"
    ↓
Select "Good occlusion"
    ↓
Review Summary
    ↓
Generate PDF ← Prescription downloaded!
```

## 💡 Next Steps (For Development)

1. **Replace in-memory storage** with PostgreSQL
2. **Add user authentication** (login/logout)
3. **Add admin dashboard** for managing cases
4. **Add prescription history** for users
5. **Deploy to cloud** (AWS/Azure/GCP)

## 📞 Support

- **Backend Issues**: Check `npm start` terminal
- **Frontend Issues**: Check browser dev tools (F12)
- **PDF Issues**: Check browser console errors
- **Port Issues**: Kill existing process and restart

---

**Version**: 0.1.0 POC  
**Created**: January 2026  
**Status**: ✅ Ready for Demo
