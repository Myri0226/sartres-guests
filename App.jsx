import React, { useState, useEffect } from "react";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const LANGS = [
  { code: "en", label: "EN" },
  { code: "ro", label: "RO" },
  { code: "ko", label: "KO" },
  { code: "es", label: "ES" },
  { code: "zh", label: "ZH" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
  { code: "pt", label: "PT" },
];

const UI_BASE = {
  title: "Sartre's Guests — Art's Caffe",
  tag: "No gossip. Only ideas.",
  debate: "Full Table Debate",
  one: "1-on-1",
  songs: "Songs / Baritone",
  hall: "Hall Art",
  wall: "Wall — I was here",
  theme: "Theme or question for the table...",
  visitor: "Your name (optional)...",
  send: "Send",
  play: "Play Song",
  upload: "Upload Artwork",
  guide: "Ask AIS Guide",
  discuss: "Discuss at Table",
  name: "Your name...",
  message: "Leave your note on the wall...",
  post: "Post Note",
  refresh: "Refresh",
  translating: "Translating...",
};

export default function App() {
  const [lang, setLang] = useState("en");
  const [t, setT] = useState(UI_BASE);
  const [translating, setTranslating] = useState(false);
  const [tab, setTab] = useState("debate");

  const [theme, setTheme] = useState("");
  const [visitor, setVisitor] = useState("");
  const [debate, setDebate] = useState([]);
  const [loadingDebate, setLoadingDebate] = useState(false);
  const [debateError, setDebateError] = useState("");

  const [oneGuest, setOneGuest] = useState("ais");
  const [oneInput, setOneInput] = useState("");
  const [oneChat, setOneChat] = useState([]);
  const [oneLoading, setOneLoading] = useState(false);

  const [song, setSong] = useState("who-am-i");
  const [audioUrl, setAudioUrl] = useState("");
  const [singerOut, setSingerOut] = useState("");
  const [singerLoading, setSingerLoading] = useState(false);

  const [hall, setHall] = useState([]);
  const [guideOut, setGuideOut] = useState("");

  const [wall, setWall] = useState([]);
  const [wallName, setWallName] = useState("");
  const [wallMsg, setWallMsg] = useState("");
  const [wallLoading, setWallLoading] = useState(false);

  const authHeaders = {
    "Content-Type": "application/json",
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  };

  function cleanText(raw) {
    if (!raw) return "";
    return String(raw)
      .replace(/```json|```/gi, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  async function callFn(fnName, body) {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/${fnName}`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify(body),
    });
    const text = await res.text();
    let data = {};
    try {
      data = JSON.parse(text);
    } catch {
      data = { text };
    }
    if (!res.ok) {
      throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
    }
    return data;
  }

  async function translateStr(str, targetLang) {
    if (!str || targetLang === "en") return str;
    try {
      const data = await callFn("hyper-translator", {
        text: str,
        target: targetLang,
        language: targetLang,
      });
      return cleanText(data?.translated || data?.text || data?.reply || str);
    } catch {
      return str;
    }
  }

  async function changeLang(code) {
    setLang(code);
    if (code === "en") {
      setT(UI_BASE);
      return;
    }
    setTranslating(true);
    try {
      const keys = Object.keys(UI_BASE);
      const joined = keys.map((k) => UI_BASE[k]).join(" ||| ");
      const resText = await translateStr(joined, code);
      const parts = resText.split("|||").map((s) => s.trim());
      if (parts.length === keys.length) {
        const nextT = {};
        keys.forEach((k, idx) => {
          nextT[k] = parts[idx] || UI_BASE[k];
        });
        setT(nextT);
      }
    } catch {
      setT(UI_BASE);
    }
    setTranslating(false);
  }

  async function loadHall() {
    try {
      const res = await fetch(`${SUPABASE_URL}/storage/v1/object/list/hall-art`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({ prefix: "", limit: 100 }),
      });
      const files = await res.json();
      if (Array.isArray(files)) {
        const items = files
          .filter((f) => f.name && !f.name.startsWith("."))
          .map((f) => ({
            name: f.name,
            url: `${SUPABASE_URL}/storage/v1/object/public/hall-art/${encodeURIComponent(f.name)}`,
          }));
        setHall(items);
      }
    } catch {}
  }

  async function loadWall() {
    setWallLoading(true);
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/wall_notes?select=*&order=created_at.desc&limit=50`,
        { headers: authHeaders }
      );
      const rows = await res.json();
      if (Array.isArray(rows)) setWall(rows);
    } catch {}
    setWallLoading(false);
  }

  useEffect(() => {
    loadHall();
    loadWall();
  }, []);

  async function sendDebate() {
    if (!theme.trim()) return;
    setLoadingDebate(true);
    setDebateError("");
    try {
      const data = await callFn("hyper-table", {
        theme: theme.trim(),
        visitor: visitor.trim() || "Guest",
        language: lang,
      });
      const list = Array.isArray(data?.debate)
        ? data.debate
        : Array.isArray(data)
        ? data
        : [];
      setDebate(
        list.map((d) => ({
          speaker: d.speaker || d.guest || "Guest",
          text: cleanText(d.text || d.reply || d.message || ""),
        }))
      );
    } catch (e) {
      setDebateError(String(e.message || e));
    }
    setLoadingDebate(false);
  }

  const guestFn = {
    ais: "hyper-ais",
    moonjae: "hyper-moonjae",
    sartre: "hyper-task",
    cioran: "hyper-endpoint",
    beckett: "smart-handler",
  };

  const guestLabel = {
    ais: "05. AIS — warm observer, streets, weather, art, guides artists who show promise",
    moonjae: "04. Moon Jae — 21st-century neurotic, suspicious man of angst, lost identity before his mirror. Never politician, never musician.",
    sartre: "01. Sartre — freedom, choice, bad faith",
    cioran: "02. Cioran — lucid absurd, sleeplessness",
    beckett: "03. Beckett — waiting, silence, persistence",
  };

  async function sendOne() {
    if (!oneInput.trim()) return;
    setOneLoading(true);
    const q = oneInput;
    setOneInput("");
    setOneChat((c) => [...c, { speaker: "You", text: q }]);
    try {
      const data = await callFn(guestFn[oneGuest], {
        message: q,
        text: q,
        prompt: q,
        guest: oneGuest,
        language: lang,
      });
      const reply = cleanText(
        data?.reply || data?.text || data?.message || data?.response || JSON.stringify(data)
      );
      setOneChat((c) => [...c, { speaker: oneGuest.toUpperCase(), text: reply }]);
    } catch (e) {
      setOneChat((c) => [...c, { speaker: "Error", text: String(e.message || e) }]);
    }
    setOneLoading(false);
  }

  async function playSinger() {
    setSingerLoading(true);
    setSingerOut("");
    setAudioUrl("");
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/hyper-singer`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({ song, voice: "baritone", tempo: 138, language: lang }),
      });
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("audio")) {
        const blob = await res.blob();
        setAudioUrl(URL.createObjectURL(blob));
      } else {
        const data = await res.json();
        if (data?.audioUrl || data?.url) {
          setAudioUrl(data.audioUrl || data.url);
        } else {
          setSingerOut(cleanText(data?.text || data?.lyrics || JSON.stringify(data)));
        }
      }
    } catch (e) {
      setSingerOut(String(e.message || e));
    }
    setSingerLoading(false);
  }

  async function uploadHall(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await fetch(`${SUPABASE_URL}/storage/v1/object/hall-art/${encodeURIComponent(file.name)}`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          "Content-Type": file.type || "image/jpeg",
        },
        body: file,
      });
      loadHall();
    } catch {}
  }

  async function askGuide() {
    try {
      const data = await callFn("hyper-translator", {
        text: "Guide a promising young artist visiting the Art's Caffe gallery in one warm, observant paragraph.",
        language: lang,
      });
      setGuideOut(cleanText(data?.text || data?.translated || ""));
    } catch (e) {
      setGuideOut(String(e.message || e));
    }
  }

  async function postWall() {
    if (!wallMsg.trim()) return;
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/wall_notes`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({
          name: wallName.trim() || "Anonymous Guest",
          message: wallMsg.trim(),
        }),
      });
      setWallName("");
      setWallMsg("");
      loadWall();
    } catch {}
  }

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    marginBottom: 12,
    borderRadius: 12,
    border: "1px solid #5c4f44",
    background: "#f5ead9",
    color: "#1a1512",
    fontSize: 16,
    fontFamily: "inherit",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        background: "#1a1512",
        color: "#f5ead9",
        minHeight: "100vh",
        padding: "28px 20px",
        fontFamily: "Georgia, serif",
        lineHeight: 1.6,
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
       
          <div>        
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            alignItems: "center",
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: 30 }}>{t.title}</h1>
            <p style={{ opacity: 0.8, margin: "4px 0 0", fontStyle: "italic" }}>{t.tag}</p>
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => changeLang(l.code)}
                style={{
                  background: lang === l.code ? "#e8d5b7" : "transparent",
                  color: lang === l.code ? "#1a1512" : "#f5ead9",
                  border: "1px solid #e8d5b7",
                  padding: "6px 11px",
                  borderRadius: 20,
                  cursor: "pointer",
                  fontWeight: lang === l.code ? "bold" : "normal",
                }}
              >
                {l.label}
              </button>
            ))}
            {translating && <span style={{ fontSize: 14, opacity: 0.8 }}>{t.translating}</span>}
          </div>
        </header>

        <nav style={{ display: "flex", gap: 10, margin: "24px 0", flexWrap: "wrap" }}>
          {[
            ["debate", t.debate],
            ["one", t.one],
            ["songs", t.songs],
            ["hall", t.hall],
            ["wall", t.wall],
          ].map(([k, label]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              style={{
                background: tab === k ? "#e8d5b7" : "#2a231e",
                color: tab === k ? "#1a1512" : "#f5ead9",
                border: "none",
                padding: "11px 18px",
                borderRadius: 22,
                cursor: "pointer",
                fontSize: 15,
                fontWeight: tab === k ? "bold" : "normal",
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        {tab === "debate" && (
          <section style={{ background: "#2a231e", padding: 24, borderRadius: 18 }}>
            <h2 style={{ marginTop: 0 }}>{t.debate} — Live Roundtable</h2>
            <input
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder={t.theme}
              style={inputStyle}
            />
            <input
              value={visitor}
              onChange={(e) => setVisitor(e.target.value)}
              placeholder={t.visitor}
              style={inputStyle}
            />
            <button
              onClick={sendDebate}
              disabled={loadingDebate}
              style={{
                background: "#e8d5b7",
                color: "#1a1512",
                padding: "11px 22px",
                borderRadius: 22,
                border: "none",
                cursor: "pointer",
                fontSize: 15,
                fontWeight: "bold",
              }}
            >
              {loadingDebate ? "…" : t.send}
            </button>
            {debateError && <p style={{ color: "#ff9a9a", marginTop: 12 }}>{debateError}</p>}
            <div style={{ marginTop: 20, display: "grid", gap: 14 }}>
              {debate.map((d, i) => (
                <div
                  key={i}
                  style={{
                    background: "#f5ead9",
                    color: "#1a1512",
                    padding: 16,
                    borderRadius: 14,
                  }}
                >
                  <strong style={{ textTransform: "uppercase", letterSpacing: 0.5 }}>{d.speaker}</strong>
                  <p style={{ margin: "6px 0 0" }}>{d.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "one" && (
          <section style={{ background: "#2a231e", padding: 24, borderRadius: 18 }}>
            <h2 style={{ marginTop: 0 }}>{t.one}</h2>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
              {Object.keys(guestLabel).map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    setOneGuest(g);
                    setOneChat([]);
                  }}
                  style={{
                    background: oneGuest === g ? "#e8d5b7" : "#3a322b",
                    color: oneGuest === g ? "#1a1512" : "#f5ead9",
                    padding: "9px 15px",
                    borderRadius: 20,
                    border: "none",
                    cursor: "pointer",
                    textTransform: "uppercase",
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
            <p style={{ opacity: 0.85, fontStyle: "italic" }}>{guestLabel[oneGuest]}</p>
            <div style={{ display: "grid", gap: 12, margin: "16px 0" }}>
              {oneChat.map((c, i) => (
                <div
                  key={i}
                  style={{
                    background: c.speaker === "You" ? "#3a322b" : "#f5ead9",
                    color: c.speaker === "You" ? "#f5ead9" : "#1a1512",
                    padding: 14,
                    borderRadius: 14,
                  }}
                >
                  <strong style={{ textTransform: "uppercase" }}>{c.speaker}</strong>
                  <p style={{ margin: "6px 0 0" }}>{c.text}</p>
                </div>
              ))}
            </div>
            <input
              value={oneInput}
              onChange={(e) => setOneInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendOne()}
              placeholder="Ask..."
              style={inputStyle}
            />
            <button
              onClick={sendOne}
              disabled={oneLoading}
              style={{
                background: "#e8d5b7",
                color: "#1a1512",
                padding: "11px 22px",
                borderRadius: 22,
                border: "none",
                cursor: "pointer",
                fontSize: 15,
                fontWeight: "bold",
              }}
            >
              {oneLoading ? "…" : t.send}
            </button>
          </section>
        )}

        {tab === "songs" && (
          <section style={{ background: "#2a231e", padding: 24, borderRadius: 18 }}>
            <h2 style={{ marginTop: 0 }}>{t.songs} — Baritone RYONG, 138 BPM</h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <select
                value={song}
                onChange={(e) => setSong(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  background: "#f5ead9",
                  color: "#1a1512",
                  fontSize: 15,
                }}
              >
                <option value="who-am-i">Who Am I (Moon Jae)</option>
                <option value="take-me-away">Take Me Away</option>
                <option value="paper-crown">Paper Crown (every AI)</option>
                <option value="my-dear-dear">My Dear Dear</option>
                <option value="batuta">Batuta</option>
              </select>
              <button
                onClick={playSinger}
                disabled={singerLoading}
                style={{
                  background: "#e8d5b7",
                  color: "#1a1512",
                  padding: "11px 22px",
                  borderRadius: 22,
                  border: "none",
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: "bold",
                }}
              >
                {singerLoading ? "…" : `▶ ${t.play}`}
              </button>
            </div>
            {audioUrl && (
              <div style={{ marginTop: 16 }}>
                <audio controls autoPlay src={audioUrl} style={{ width: "100%" }} />
              </div>
            )}
            {singerOut && (
              <div
                style={{
                  background: "#f5ead9",
                  color: "#1a1512",
                  padding: 16,
                  borderRadius: 14,
                  marginTop: 14,
                }}
              >
                <pre
                  style={{
                    whiteSpace: "pre-wrap",
                    fontFamily: "inherit",
                    margin: 0,
                    wordBreak: "break-word",
                  }}
                >
                  {typeof singerOut === "string" ? singerOut : JSON.stringify(singerOut, null, 2)}
                </pre>
              </div>
            )}
          </section>
        )}

        {tab === "hall" && (
          <section style={{ background: "#2a231e", padding: 24, borderRadius: 18 }}>
            <h2 style={{ marginTop: 0 }}>{t.hall} — AIS Guide</h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <label
                style={{
                  background: "#e8d5b7",
                  color: "#1a1512",
                  padding: "11px 18px",
                  borderRadius: 22,
                  cursor: "pointer",
                  display: "inline-block",
                  fontWeight: "bold",
                }}
              >
                {t.upload}
                <input type="file" accept="image/*" onChange={uploadHall} style={{ display: "none" }} />
              </label>
              <button
                onClick={askGuide}
                style={{
                  background: "#f5ead9",
                  color: "#1a1512",
                  padding: "11px 18px",
                  borderRadius: 22,
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                {t.upload}
                <input type="file" accept="image/*" onChange={uploadHall} style={{ display: "none" }} />
              </label>
              <button
                onClick={askGuide}
                style={{
                  background: "#f5ead9",
                  color: "#1a1512",
                  padding: "11px 18px",
                  borderRadius: 22,
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                {t.guide}
              </button>
            </div>
            {guideOut && (
              <p
                style={{
                  background: "#f5ead9",
                  color: "#1a1512",
                  padding: 16,
                  borderRadius: 14,
                  marginTop: 16,
                }}
              >
                {guideOut}
              </p>
            )}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
                gap: 14,
                marginTop: 18,
              }}
            >
              {hall.map((h, i) => (
                <div
                  key={i}
                  style={{ background: "#f5ead9", borderRadius: 14, overflow: "hidden" }}
                >
                  <img
                    src={h.url}
                    alt={h.name}
                    style={{ width: "100%", height: 150, objectFit: "cover" }}
                  />
                  <p style={{ color: "#1a1512", padding: "10px 12px 4px", margin: 0 }}>{h.name}</p>
                  <button
                    onClick={() => {
                      setTheme(`Discuss artwork: ${h.name}`);
                      setTab("debate");
                    }}
                    style={{
                      margin: 10,
                      background: "#1a1512",
                      color: "#f5ead9",
                      padding: "7px 14px",
                      borderRadius: 20,
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {t.discuss}
                  </button>
                </div>
              ))}
            </div>
            {!hall.length && <p style={{ opacity: 0.75, marginTop: 16 }}>No artworks yet in hall-art bucket.</p>}
          </section>
        )}

        {tab === "wall" && (
          <section style={{ background: "#2a231e", padding: 24, borderRadius: 18 }}>
            <h2 style={{ marginTop: 0 }}>{t.wall}</h2>
            <input
              value={wallName}
              onChange={(e) => setWallName(e.target.value)}
              placeholder={t.name}
              style={inputStyle}
            />
            <input
              value={wallMsg}
              onChange={(e) => setWallMsg(e.target.value)}
              placeholder={t.message}
              style={inputStyle}
            />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button
                onClick={postWall}
                style={{
                  background: "#e8d5b7",
                  color: "#1a1512",
                  padding: "11px 20px",
                  borderRadius: 22,
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                {t.post}
              </button>
              <button
                onClick={loadWall}
                style={{
                  background: "#3a322b",
                  color: "#f5ead9",
                  padding: "11px 20px",
                  borderRadius: 22,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {t.refresh}
              </button>
            </div>
            <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
              {wall.map((w, i) => (
                <div
                  key={i}
                  style={{
                    background: "#f5ead9",
                    color: "#1a1512",
                    padding: 14,
                    borderRadius: 14,
                  }}
                >
                  <strong>{w.name}</strong>
                  <p style={{ margin: "6px 0 0" }}>{w.message}</p>
                </div>
              ))}
            </div>
            {wallLoading && <p>Loading wall…</p>}
          </section>
        )}
      </div>
    </div>
  );
}

