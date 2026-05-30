# SentiAI — Sentiment Analysis Platform

A full-stack sentiment analysis web app built with **React + FastAPI + TextBlob**.

## Features
- Analyze any text for sentiment (Positive / Negative / Neutral)
- Bulk CSV upload and analyze
- Social feed topic analysis
- Dashboard with live charts (Recharts)
- Full history saved to SQLite

---

## Project Structure

```
sentiment-platform/
├── backend/
│   ├── main.py           ← FastAPI server
│   ├── analyzer.py       ← TextBlob NLP logic
│   ├── database.py       ← SQLite storage
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── pages/
│   │       ├── Dashboard.jsx
│   │       ├── Analyze.jsx
│   │       ├── Bulk.jsx
│   │       ├── Social.jsx
│   │       └── History.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Setup & Run

### Step 1 — Install Python & Node.js
- Python: https://python.org/downloads (v3.10+)
- Node.js: https://nodejs.org (v18+)

### Step 2 — Backend setup

```bash
cd backend
pip install -r requirements.txt
python -m textblob.download_corpora
uvicorn main:app --reload
```

Backend runs at: http://localhost:8000
API docs at: http://localhost:8000/docs

### Step 3 — Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

---

## Deploy Free

### Backend → Render.com
1. Push to GitHub
2. Go to render.com → New Web Service
3. Connect your repo → set start command: `uvicorn main:app --host 0.0.0.0 --port 10000`

### Frontend → Vercel.com
1. Go to vercel.com → Import project
2. Connect your GitHub repo
3. Set `VITE_API_URL` env variable to your Render backend URL
4. Deploy!

---

## Tech Stack
- **Frontend**: React 18, Vite, React Router, Recharts, Axios
- **Backend**: FastAPI, TextBlob, Pandas, SQLite
- **Deploy**: Render (backend), Vercel (frontend)
