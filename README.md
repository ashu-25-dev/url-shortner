# 🔗 URL Shortener

A full-stack web application that converts long, messy URLs into clean, short, shareable links — instantly.

---

## 🚀 Live Demo

| Part | URL |
|------|-----|
| 🌐 Frontend | [Netlify App](https://your-app.netlify.app) |
| ⚙️ Backend | [Render API](https://url-shortner-fl9l.onrender.com) |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | SQLite (better-sqlite3) |
| HTTP Client | Axios |
| Deployment (FE) | Netlify |
| Deployment (BE) | Render.com |

---

## ✨ Features

- 🔗 Paste any long URL → get a short link instantly
- 📋 One-click copy to clipboard
- 📊 Analytics table showing all shortened URLs
- 👆 Click tracking — see how many times each link was visited
- 🔁 Short URL redirects to original URL automatically
- 💾 Persistent storage with SQLite database

---

## 💡 How It Works

```
User pastes long URL
        ↓
Backend generates unique 6-character code (nanoid)
        ↓
Saves to SQLite database
        ↓
Returns short URL to user
        ↓
Anyone clicks short URL → redirected to original!
        ↓
Click count incremented in database
```

---

## 📁 Project Structure

```
url-shortner/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   └── App.jsx          # Main UI component
│   ├── public/
│   ├── index.html
│   └── vite.config.js
│
├── server/                  # Node.js + Express backend
│   ├── index.js             # API routes and server
│   ├── urls.db              # SQLite database
│   └── package.json
│
└── package.json
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/shorten` | Create a short URL |
| GET | `/:code` | Redirect to original URL |
| GET | `/api/urls` | Get all URLs with click counts |

### Example Request
```json
POST /shorten
{
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=..."
}
```

### Example Response
```json
{
  "short_code": "Ab3xYz",
  "short_url": "https://url-shortner-fl9l.onrender.com/Ab3xYz",
  "original_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=..."
}
```

---

## ⚙️ Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/ashu-25-dev/url-shortner.git
cd url-shortner
```

### 2. Start the backend
```bash
cd server
npm install
node index.js
# Server runs on http://localhost:3001
```

### 3. Start the frontend
```bash
cd client
npm install
npm run dev
# App runs on http://localhost:5173
```

---

## 🌍 Deployment

### Frontend → Netlify
```bash
cd client
npm run build
# Drag dist/ folder to Netlify
```

### Backend → Render.com
- Connect GitHub repo
- Root Directory: `server`
- Build Command: `npm install && npm rebuild better-sqlite3`
- Start Command: `node index.js`

---

## ⚠️ Note

The backend is hosted on Render's **free tier** — it may take **30-60 seconds** to wake up after inactivity. Subsequent requests will be fast! ⚡

---

## 👩‍💻 Author

**Ashmitha Nayana Jain**  
GitHub: [@ashu-25-dev](https://github.com/ashu-25-dev)
