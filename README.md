# AI Travel Itinerary Generator

A production-ready MERN + AI application where users upload travel booking documents, OCR extracts text, Gemini converts it into structured data, and the app generates a shareable travel itinerary.

## Stack

Frontend: React Vite, Tailwind CSS, Axios, React Router, Framer Motion, React Hot Toast  
Backend: Node.js, Express.js, MongoDB Atlas, JWT, Multer, Tesseract OCR, Gemini API  
Deployment: Vercel, Render, MongoDB Atlas

## Current Phase Included

- Professional folder structure
- Backend Express architecture
- MongoDB connection
- JWT register/login/profile API
- Password hashing with bcrypt
- Protected frontend routes
- Session persistence using localStorage
- Modern responsive landing, login, register, dashboard UI

## Run Locally

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## API Routes

### Auth

- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`

## Next Phase

- Upload model
- Itinerary model
- Multer upload middleware
- Drag-and-drop frontend upload
- OCR text extraction
- Gemini JSON extraction
- AI itinerary generation
- History dashboard
- Public share page
- PDF export
- Deployment
