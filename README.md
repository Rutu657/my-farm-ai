# FarmConnect AI 🌾

**Empowering Farmers, Connecting Directly**

FarmConnect AI is an AI-powered full-stack marketplace designed to remove middlemen and allow farmers to sell crops directly to consumers.

## 🚀 Key Features

- **Farmer Dashboard:** Manage listings, track orders, and view revenue.
- **Buyer Marketplace:** Browse crops by location and category.
- **AI Price Engine:** Real-time price suggestions based on market trends (Simulated).
- **Demand Indicator:** High/Medium/Low demand analysis for listed products.
- **Premium UI:** Built with React, Tailwind CSS, and Framer Motion.

## 📁 Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Lucide React, Framer Motion.
- **Backend:** Node.js, Express, MongoDB Atlas, JWT Auth.
- **Hosting-Ready:** Configured for Vercel (frontend) and Render (backend).

## 🛠️ Setup Instructions

### 1. Prerequisites
- Node.js installed.
- MongoDB Atlas account.

### 2. Backend Setup
```bash
cd server
npm install
# Create a .env file with:
# PORT=5000
# MONGODB_URI=your_atlas_uri
# JWT_SECRET=your_secret
node server.js
```

### 3. Frontend Setup
```bash
cd client
npm install
# Create a .env file with:
# VITE_API_URL=http://localhost:5000/api
npm run dev
```

## 🌍 Deployment

### Backend (Render)
- Link the `server` directory.
- Set environment variables: `MONGODB_URI`, `JWT_SECRET`.

### Frontend (Vercel)
- Link the `client` directory.
- Set environment variable: `VITE_API_URL` to your Render backend URL.

---

*Winner of SSIP Competition MVP? Possibly!*
☘️ Developed with a focus on sustainable agriculture and digital inclusion.
