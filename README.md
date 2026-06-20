# DevInsight AI

[![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?style=for-the-badge&logo=github)](https://github.com/yourusername/devinsight-ai)
[![React](https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

**DevInsight AI** is a modern web application that analyzes developer profiles from **GitHub** and **LeetCode** and presents clean, insightful, data-driven dashboards.

Unlike basic stat trackers, DevInsight AI goes deeper — surfacing language distribution, repository insights, problem-solving breakdowns, and contest performance in a polished, visual format.

---

## 📌 Project Goal

Build a two-analyzer web app (GitHub + LeetCode) that:
1. Fetches real public data from the GitHub REST API and LeetCode's public GraphQL endpoint
2. Visualizes that data with clean, modern charts
3. Displays everything in a polished, responsive, dark-themed UI

This is an MVP — no authentication, no database. Each analyzer works independently and statelessly: user submits a username, gets a report.

---

## ✨ Key Features

### GitHub Analyzer
- Profile overview (avatar, bio, account age, followers, following, public repos)
- Language distribution with **interactive pie chart**
- Repository insights (total stars, most starred, most forked)
- Rich repository cards with name, description, stars, forks, language

### LeetCode Analyzer
- Problem-solving statistics (Total, Easy, Medium, Hard)
- Contest performance (Rating, Global Rank, Contests participated)
- Topic-wise performance with **bar charts** (Arrays, DP, Graphs, Trees, etc.)

### General
- Fully independent analyzers (use GitHub or LeetCode separately)
- Modern dark theme with glassmorphism and smooth animations
- Responsive design (Mobile, Tablet, Desktop)
- Loading spinners and graceful error handling
- No login or database required for MVP

---

## 🛠 Tech Stack

**Frontend:**
- React + Vite
- Tailwind CSS
- React Router DOM
- Axios
- Recharts (preferred over Chart.js — composes more naturally with React components)

**Backend:**
- Node.js + Express.js
- Axios

**External APIs:**
- GitHub REST API (`https://api.github.com`)
- LeetCode public GraphQL API (`https://leetcode.com/graphql`)

---

## 📁 Project Structure

```bash
devinsight-ai/
├── backend/
│   ├── server.js
│   ├── .env.example
│   ├── routes/
│   │   ├── github.js
│   │   └── leetcode.js
│   ├── controllers/
│   │   ├── githubController.js
│   │   └── leetcodeController.js
│   ├── services/
│   │   ├── githubService.js
│   │   └── leetcodeService.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── rateLimiter.js
│   └── utils/
│       └── cache.js
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── GitHubAnalyzer.jsx
│   │   │   └── LeetCodeAnalyzer.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   ├── RepositoryCard.jsx
│   │   │   ├── LanguagePieChart.jsx
│   │   │   ├── TopicBarChart.jsx
│   │   │   ├── ErrorState.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── hooks/
│   │   │   └── useAnalyzer.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── index.html
├── .gitignore
├── README.md
└── package.json
```

---

## 🔌 Architecture Overview

```
User enters username
        │
        ▼
Frontend (React) ──GET /api/github/:username──▶ Backend (Express)
                                                       │
                                              ┌────────┴────────┐
                                              ▼                 ▼
                                       GitHub REST API    (cache check)
                                              │
                                              ▼
                                    Backend formats raw stats
                                       into a clean JSON shape
                                              │
                                              ▼
                                  { profile, stats } response
                                              │
                                              ▼
                                  Frontend renders charts + cards
```

**Key principle:** the backend should always normalize and format the raw third-party API response server-side (e.g. computing total stars, language percentages, derived contest stats) rather than shipping the raw GitHub/LeetCode payload straight to the frontend. This keeps the frontend simple and keeps formatting logic in one place.

---

## 🔑 Environment Variables

`backend/.env.example`:

```bash
PORT=5000
GITHUB_TOKEN=optional_github_personal_access_token
NODE_ENV=development
```

> **Note on `GITHUB_TOKEN`:** Optional but strongly recommended. Unauthenticated GitHub REST API requests are capped at 60/hour per IP; an authenticated token raises this to 5,000/hour. The backend should work without it but should log a warning if it's missing.

`frontend/.env.example`:

```bash
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 🚦 API Design (High-Level)

The backend exposes a small set of REST endpoints. Each analyzer has a single endpoint that fetches and formats the relevant stats, so the frontend makes one request per report.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/github/:username` | Fetch and format GitHub profile + repo stats |
| `GET` | `/api/leetcode/:username` | Fetch and format LeetCode stats |
| `GET` | `/api/health` | Basic health check |

Each should return a consistent shape along the lines of `{ profile, stats }` on success, and a consistent `{ error, message }` shape on failure (e.g. user not found, rate-limited, upstream API down). Exact field names are left to implementation — keep it consistent across both analyzers so the frontend can share a generic loading/error pattern.

---

## ⚠️ Error Handling Requirements

These are easy to skip in an MVP build but matter a lot for a tool hitting two unreliable third-party APIs:

- **User not found** (GitHub 404 / LeetCode null response) → friendly "no such user" message, not a raw stack trace
- **Rate limited** (GitHub 403 / 429) → tell the user to retry shortly; backend should distinguish this from a generic 500
- **Empty states** → a GitHub user with 0 public repos, or a LeetCode user with 0 solved problems, should render sensible empty UI, not a broken chart
- **Backend request timeout** → set a reasonable timeout (e.g. 10–15s) on outbound Axios calls to GitHub/LeetCode so a hung upstream request doesn't hang the whole app

---

## 🎨 Design Direction

- Dark theme, glassmorphism (translucent cards, backdrop blur, subtle borders)
- Smooth transitions/animations on data load (avoid jank — fade/slide stat cards in rather than popping them in all at once)
- Fully responsive: stat cards reflow from a multi-column grid (desktop) to single column (mobile)
- Consistent loading skeleton/spinner while stats are being fetched

---

## 🗺 Build Order (Recommended)

For an AI coding agent or solo dev, build in this order to keep something runnable at every step:

1. **Scaffold** both `frontend/` (Vite + React + Tailwind) and `backend/` (Express) with basic health-check wiring between them
2. **GitHub flow end-to-end:** fetch profile + repos → display stat cards + repo cards + pie chart
3. **LeetCode flow end-to-end:** fetch stats → display stat cards + bar chart
4. **Polish:** loading states, error states, empty states, responsive pass, animations

---

## 🧪 Local Development

```bash
# Clone
git clone https://github.com/yourusername/devinsight-ai.git
cd devinsight-ai

# Backend
cd backend
npm install
cp .env.example .env
npm run dev

# Frontend (in a new terminal)
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173` (Vite default), backend on `http://localhost:5000`.

---

## 📦 Future Enhancements (Out of Scope for MVP)

- AI-generated insights (strengths/weaknesses, recommendations, learning roadmap) via an LLM API
- Optional auth + saved report history (would require a database)
- Combined "developer score" merging GitHub + LeetCode signals
- Shareable public report links
- Export report as PDF
- Caching layer (Redis) to reduce repeat API calls for popular usernames

---

## 📄 License

MIT — see [LICENSE](LICENSE) for details.