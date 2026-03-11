import { useState, useEffect } from "react";
import axios from "axios";

const API = "https://url-shortner-fl9l.onrender.com";

export default function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchUrls = async () => {
    const res = await axios.get(`${API}/api/urls`);
    setUrls(res.data);
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleShorten = async () => {
    if (!url) return;
    setLoading(true);
    try {
      const res = await axios.post(`${API}/shorten`, { url });
      setResult(res.data);
      setUrl("");
      fetchUrls();
    } catch (err) {
      alert("Something went wrong!");
    }
    setLoading(false);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🔗 URL Shortener</h1>
      <p style={styles.subtitle}>Paste a long URL and get a short one instantly</p>

      {/* Input */}
      <div style={styles.inputRow}>
        <input
          style={styles.input}
          type="text"
          placeholder="https://your-long-url.com/..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleShorten()}
        />
        <button style={styles.button} onClick={handleShorten} disabled={loading}>
          {loading ? "Shortening..." : "Shorten"}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div style={styles.resultBox}>
          <span style={styles.shortUrl}>{result.short_url}</span>
          <button style={styles.copyBtn} onClick={() => handleCopy(result.short_url)}>
            {copied ? "✅ Copied!" : "Copy"}
          </button>
        </div>
      )}

      {/* Analytics Table */}
      {urls.length > 0 && (
        <div style={styles.tableWrapper}>
          <h2 style={styles.tableTitle}>📊 All URLs</h2>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Short URL</th>
                <th style={styles.th}>Original URL</th>
                <th style={styles.th}>Clicks</th>
                <th style={styles.th}>Created</th>
              </tr>
            </thead>
            <tbody>
              {urls.map((row) => (
                <tr key={row.id} style={styles.tr}>
                  <td style={styles.td}>
                    <a href={`${API}/${row.short_code}`} target="_blank" rel="noreferrer" style={styles.link}>
                      {row.short_code}
                    </a>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.originalUrl}>{row.original_url}</span>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.clicks}>{row.clicks}</span>
                  </td>
                  <td style={styles.td}>{new Date(row.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 800, margin: "0 auto", padding: "40px 20px", fontFamily: "sans-serif" },
  title: { fontSize: 32, fontWeight: "bold", textAlign: "center", marginBottom: 8 },
  subtitle: { textAlign: "center", color: "#666", marginBottom: 32 },
  inputRow: { display: "flex", gap: 10, marginBottom: 20 },
  input: { flex: 1, padding: "12px 16px", fontSize: 16, borderRadius: 8, border: "1px solid #ddd", outline: "none" },
  button: { padding: "12px 24px", fontSize: 16, backgroundColor: "#6366f1", color: "white", border: "none", borderRadius: 8, cursor: "pointer" },
  resultBox: { display: "flex", alignItems: "center", gap: 12, backgroundColor: "#f0fdf4", border: "1px solid #86efac", borderRadius: 8, padding: "12px 16px", marginBottom: 24 },
  shortUrl: { flex: 1, color: "#16a34a", fontWeight: "bold", fontSize: 16 },
  copyBtn: { padding: "6px 14px", backgroundColor: "#16a34a", color: "white", border: "none", borderRadius: 6, cursor: "pointer" },
  tableWrapper: { marginTop: 32 },
  tableTitle: { fontSize: 20, marginBottom: 12 },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: "10px 12px", backgroundColor: "#f8fafc", borderBottom: "2px solid #e2e8f0", fontSize: 14 },
  tr: { borderBottom: "1px solid #f1f5f9" },
  td: { padding: "10px 12px", fontSize: 14, verticalAlign: "middle" },
  link: { color: "#6366f1", fontWeight: "bold", textDecoration: "none" },
  originalUrl: { color: "#64748b", maxWidth: 300, display: "inline-block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  clicks: { backgroundColor: "#ede9fe", color: "#7c3aed", padding: "2px 10px", borderRadius: 12, fontWeight: "bold" },
};