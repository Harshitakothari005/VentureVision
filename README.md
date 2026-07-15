# VentureVision 🚀

> **AI-powered startup idea validation platform** — Describe your idea, get instant AI-generated business analysis including SWOT, market size, competitor research, revenue models, and an overall viability score.

Built as a full-stack MERN portfolio project by a CS student preparing for software engineering placements.

---

## 📸 Screenshots

*(Add screenshots here after running the app)*

---

## ✨ Features

- 🔐 **JWT Authentication** — Register, login, logout with secure token-based auth
- 🤖 **AI Analysis** — Google Gemini generates 12+ section business analysis
- 📊 **SWOT Analysis** — Strengths, Weaknesses, Opportunities, Threats
- 🏆 **Competitor Research** — Real competitor names and positioning
- 💰 **Revenue Models** — Multiple monetization strategy suggestions
- 🚀 **MVP Planning** — Core features to build first
- 📁 **History Tracking** — All analyses saved to MongoDB
- 🔍 **Search & Sort** — Find past ideas instantly
- 📋 **Copy Report** — Copy full analysis to clipboard
- ⬇ **Download PDF** — Export report as PDF using jsPDF + html2canvas
- 🗑 **Delete Modal** — Confirmation before deleting
- 🔔 **Toast Notifications** — Feedback for all actions
- ⚡ **Skeleton Loaders** — Better UX while fetching data
- 📱 **Responsive Design** — Works on mobile, tablet, desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT, bcryptjs |
| AI | Google Gemini 1.5 Flash |
| Styling | Plain CSS, CSS Modules |
| PDF | jsPDF, html2canvas |

---

## 📁 Project Structure

```
VentureVision/
├── client/                    ← React + Vite frontend
│   └── src/
│       ├── components/        ← Navbar, Footer, Toast, AnalysisReport, etc.
│       ├── context/           ← AuthContext (global auth state)
│       ├── pages/             ← Landing, Register, Login, Dashboard, Analyze, History, Profile, 404
│       └── services/          ← Axios API calls
│
└── server/                    ← Node.js + Express backend
    ├── config/                ← MongoDB connection
    ├── controllers/           ← authController, ideaController, profileController
    ├── middleware/            ← JWT auth middleware
    ├── models/                ← User, Idea Mongoose schemas
    ├── routes/                ← authRoutes, ideaRoutes, profileRoutes
    └── utils/                 ← geminiService.js (Gemini AI)
```

---

## 🚀 Installation Guide

### Prerequisites

- Node.js v18+
- MongoDB Atlas account (free) OR local MongoDB
- Google Gemini API key (free at [aistudio.google.com](https://aistudio.google.com))

---

### 1. Clone and open the project

```bash
cd "c:\Users\harshita\OneDrive\Desktop\VentureVision"
```

---

### 2. Setup the Server

```bash
cd server
npm install
```

Create a `.env` file in the `server/` folder:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/venturevision
JWT_SECRET=any_long_random_secret_string
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the server:

```bash
npm run dev
```

Server will run at `http://localhost:5000`

---

### 3. Setup the Client

Open a **new terminal**:

```bash
cd client
npm install
npm run dev
```

Frontend will run at `http://localhost:5173`

---

### 4. Open in Browser

Go to: **http://localhost:5173**

---

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Port for Express server (default: 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for signing JWT tokens |
| `GEMINI_API_KEY` | Google Gemini API key |

---

## 📡 API Documentation

### Auth

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{ name, email, password }` | Register new user |
| POST | `/api/auth/login` | `{ email, password }` | Login, returns JWT |

### Ideas (All require `Authorization: Bearer <token>`)

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/ideas/analyze` | `{ description }` | Send idea to Gemini, save & return analysis |
| GET | `/api/ideas` | — | Get all user's ideas (list view) |
| GET | `/api/ideas/:id` | — | Get single idea with full AI response |
| DELETE | `/api/ideas/:id` | — | Delete an idea |

### Profile

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profile` | Get logged-in user's profile + idea count |

---

## 🧠 How the AI Analysis Works

1. User submits a startup description (50–2000 chars)
2. Backend sends it to **Google Gemini 1.5 Flash** with a structured prompt
3. Gemini returns a JSON object with 14+ fields
4. Backend saves the response to MongoDB
5. Frontend renders each section as styled cards

---

## 🔮 Future Improvements

- [ ] Email verification on register
- [ ] Password reset flow
- [ ] Edit/update past analyses
- [ ] Share analysis via public URL
- [ ] Compare two ideas side-by-side
- [ ] AI-generated pitch deck export
- [ ] Dark mode toggle
- [ ] Rate limiting to prevent API abuse

---

## 📝 Notes for Interviewers

This project demonstrates:
- **Full-stack development** with MERN stack
- **REST API design** with proper HTTP methods and status codes
- **JWT authentication** with middleware pattern
- **Third-party API integration** (Google Gemini)
- **React state management** with Context API
- **Clean component architecture** — small, focused, reusable
- **Error handling** on both frontend and backend
- **Responsive UI** built from scratch with CSS

---

*Built with ❤️ by a CS student.*
