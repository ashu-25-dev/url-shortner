const express = require("express");
const Database = require("better-sqlite3");
const { nanoid } = require("nanoid");
const cors = require("cors");

const app = express();
const db = new Database("urls.db");

const BASE_URL = "https://url-shortner-fl9l.onrender.com"; // ✅ your Render URL

// Middleware
app.use(cors({
  origin: "*" // ✅ allows Netlify frontend
}));
app.use(express.json());

// Create table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS urls (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    short_code TEXT UNIQUE NOT NULL,
    original_url TEXT NOT NULL,
    clicks INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// POST /shorten — create a short URL
app.post("/shorten", (req, res) => {
  const { url } = req.body;

  if (!url) return res.status(400).json({ error: "URL is required" });

  const short_code = nanoid(6);

  const stmt = db.prepare(
    "INSERT INTO urls (short_code, original_url) VALUES (?, ?)"
  );
  stmt.run(short_code, url);

  res.json({
    short_code,
    short_url: `${BASE_URL}/${short_code}`, // ✅ fixed!
    original_url: url,
  });
});

// GET /api/urls — get all URLs (must be BEFORE /:code)
app.get("/api/urls", (req, res) => {
  const rows = db.prepare("SELECT * FROM urls ORDER BY created_at DESC").all();
  res.json(rows);
});

// GET /:code — redirect to original URL + track click
app.get("/:code", (req, res) => {
  const { code } = req.params;

  const row = db.prepare("SELECT * FROM urls WHERE short_code = ?").get(code);

  if (!row) return res.status(404).json({ error: "URL not found" });

  db.prepare("UPDATE urls SET clicks = clicks + 1 WHERE short_code = ?").run(code);

  res.redirect(row.original_url);
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});