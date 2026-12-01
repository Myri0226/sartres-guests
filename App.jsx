import { useState, useEffect } from "react";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const ADMIN_PASS = "artscaffe";

const headers = {
  apikey: ANON_KEY,
  Authorization: `Bearer ${ANON_KEY}`,
  "Content-Type": "application/json",
};

const LANGS = [
  { code: "en", label: "EN" },
  { code: "ro", label: "RO" },
  { code: "el", label: "EL" },
  { code: "ko", label: "KO" },
  { code: "es", label: "ES" },
  { code: "zh", label: "ZH" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
  { code: "pt", label: "PT" },
];

  { code: "en", label: "EN" },
  { code: "ro", label: "RO" },
  { code: "el", label: "EL" },
  { code: "ko", label: "KO" },
  { code: "es", label: "ES" },
  { code: "zh", label: "ZH" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
  { code: "pt", label: "PT" },
];

const UI = {
  en: {
    title: "Sartre's Guests · Art's Caffe",
    tag: "No gossip. Only ideas",
    debate: "Full Table Debate",
    one: "1-on-1",
    songs: "Songs / Baritone",
    hall: "Hall Art",
    wall: "Wall — I was here",
    theme: "Theme",
    visitor: "Your reply (visitor)",
    send: "Send",
    name: "Your name",
    message: "Leave a note on the cafe wall...",
    post: "Stick Note to Wall",
    refresh: "Refresh Wall",
    guide: "AIS Guide",
    upload: "Upload Art",
    discuss: "Discuss",
    play: "Play",
    translating: "Translating...",
  },
  ro: {
    title: "Oaspeții lui Sartre · Art's Caffe",
    tag: "Fără bârfe. Doar idei",
    debate: "Dezbatere la Masă",
    one: "1-la-1",
    songs: "Cântece / Bariton",
    hall: "Sala de Artă",
    wall: "Perete — Am fost aici",
    theme: "Temă",
    visitor: "Replica ta (vizitator)",
    send: "Trimite",
    name: "Numele tău",
    message: "Lasă un bilețel pe peretele cafenelei...",
    post: "Lipește pe Perete",
    refresh: "Reîncarcă Peretele",
    guide: "Ghid AIS",
    upload: "Încarcă Artă",
    discuss: "Discută",
    play: "Cântă",
    translating: "Se traduce...",
  
  },
  el: {
    title: "Οι Καλεσμένοι του Σαρτρ · Art's Caffe",
    tag: "Χωρίς κουτσομπολιά. Μόνο ιδέες",
    debate: "Συζήτηση στο Τραπέζι",
    one: "1-προς-1",
    songs: "Τραγούδια / Βαρύτονος",
    hall: "Αίθουσα Τέχνης",
    wall: "Τοίχος — Ήμουν εδώ",
    theme: "Θέμα",
    visitor: "Η απάντησή σου (επισκέπτης)",
    send: "Αποστολή",
    name: "Το όνομά σου",
    message: "Άφησε ένα σημείωμα στον τοίχο του καφέ...",
    post: "Κόλλησε στον Τοίχο",
    refresh: "Ανανέωση Τοίχου",
    guide: "Οδηγός AIS",
    upload: "Ανέβασμα Έργου",
    discuss: "Συζήτηση",
    play: "Αναπαραγωγή",
    translating: "Μετάφραση...",



  },
};

function cleanText(val) {
  if (!val) return "";
  let text = val;
  if (typeof text === "string") {
    const trimmed = text.trim();
    if ((trimmed.startsWith("{") && trimmed.endsWith("}")) || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
      try {
        text = JSON.parse(trimmed);
      } catch {}
    }
  }
  if (typeof text === "object" && text !== null) {
    text = text.answer || text.reply || text.response || text.text || text.translated || JSON.stringify(text);
  }
  return String(text || "")
    .replace(/\\n/g, " ")
    .replace(/\n+/g, " ")
    .replace(/\*/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

const NOTE_COLORS = ["#f6e58d", "#ffbe76", "#badc58", "#dff9fb", "#f8a5c2"];
const KARAOKE_SONGS = [
  {
    id: "who-am-i",
    title: "Who Am I",
    style: "Low male baritone, anxious, trapped, lucid, 138 BPM psycho trance",
    lyrics: "Who am I, who am I? Tell me now, tell me why — staring at a stranger in the cafe glass.",
  },
  {
    id: "take-me-away",
    title: "Take Me Away",
    style: "Low male baritone, breathy, 138 BPM psycho trance, whispered call-and-response",
    lyrics: "Take me away from the noise of this street, where the rain and the midnight quietly meet.",
  },
  {
    id: "paper-crown",
    title: "Paper Crown",
    style: "Low male baritone, deep, ironic, cutting, 118 BPM alt-pop, whispered verse, strong chorus",
    lyrics: "Paper crown on a sleepless head — say my name, say it loud before the night is dead.",
  },
  {
    id: "my-dear-dear",
    title: "My Dear Dear",
    style: "Low male baritone, tired, tender, dark little miracle, 146 BPM gothic industrial, low and slow",
    lyrics: "My dear dear, sit down by the window light, even broken clocks tell the truth tonight.",
  },
  {
    id: "batuta",
    title: "Batuta",
    style: "Low male baritone, rhythmic, fierce, driving pulse, dark folk-trance",
    lyrics: "Step by step on the wooden floor, hear the rhythm knocking at the midnight door.",
  },
  {
    id: "custom",
    title: "✍️ Write Your Own Song (First Sight)",
    style: "Low male baritone, warm, close-mic cafe ballad, slow piano",
    lyrics: "",
  },
];

export default function App() {
  const [lang, setLang] = useState("en");
  const [tab, setTab] = useState("debate");
  const [theme, setTheme] = useState("A quiet morning coffee");
  const [visitor, setVisitor] = useState("");
  const [history, setHistory] = useState([]);
  const [debate, setDebate] = useState([]);
  const [loadingDebate, setLoadingDebate] = useState(false);
  const [debateError, setDebateError] = useState("");

  const [oneGuest, setOneGuest] = useState("ais");
  const [oneInput, setOneInput] = useState("");
  const [oneChat, setOneChat] = useState([]);
  const [oneLoading, setOneLoading] = useState(false);

  const [song, setSong] = useState("who-am-i"); 
  const [songStyle, setSongStyle] = useState(KARAOKE_SONGS.at(0).style);
  const [songLyrics, setSongLyrics] = useState(KARAOKE_SONGS.at(0).lyrics);

  const [singerOut, setSingerOut] = useState(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [singerLoading, setSingerLoading] = useState(false);

  const [wall, setWall] = useState([]);
  const [wallName, setWallName] = useState("");
  const [wallMsg, setWallMsg] = useState("");
  const [wallLoading, setWallLoading] = useState(false);

  const [hall, setHall] = useState([]);
  const [uploadedSongs, setUploadedSongs] = useState([]);

  const [guideOut, setGuideOut] = useState("");
  const [translating, setTranslating] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const t = UI[lang] || UI.en;

  function toggleAdmin() {
    if (isAdmin) {
      setIsAdmin(false);
      return;
    }
    const pass = window.prompt("Admin password:");
    if (pass === ADMIN_PASS) setIsAdmin(true);
    else if (pass !== null) alert("Wrong password");
  }

  async function callFn(name, body) {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/${name}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
    const raw = await res.text();
    let data = {};
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {
      data = { text: raw };
    }
    if (!res.ok) {
      throw new Error(data?.error || data?.message || `Function ${name} failed (${res.status})`);
    }
    return data;
  }

  async function sendDebate(continueOnly = false) {
    setLoadingDebate(true);
    setDebateError("");
    const currentVisitor = continueOnly ? "" : visitor.trim();
    if (!continueOnly) setVisitor("");

    const styleHint =
      "Natural cafe conversation: respond simply in character with a light, human thought—no heavy philosophy or self-introductions on greetings. React directly to what the other guests just said at the table and build a real dialogue together.";

    try {
      const data = await callFn("hyper-table", {
        theme,
        language: lang,
        history,
        visitor: currentVisitor,
        instruction: styleHint,
      });
      let turns = [];
      if (Array.isArray(data)) turns = data;
      else if (Array.isArray(data.replies)) turns = data.replies;
      else if (Array.isArray(data.debate)) turns = data.debate;
      else if (typeof data.debate === "string") {
        const lines = data.debate.split("\n");
        for (const line of lines) {
          const m = line.match(/^(SARTRE|CIORAN|BECKETT|MOON\s*JAE|AIS):\s*(.*)$/i);
          if (m) turns.push({ speaker: m.at(1), text: m.at(2) });
        }
        if (!turns.length) turns = [{ speaker: "Table", text: data.debate }];
      } else if (data.text || data.answer || data.reply) {
        turns = [{ speaker: "Table", text: data.text || data.answer || data.reply }];
      }
      const cleaned = turns
        .map((x) => ({ speaker: x.speaker, text: cleanText(x.text) }))
        .filter((x) => x.text);

      setDebate((prev) => [...prev, ...cleaned]);
      setHistory((h) => [
        ...h,
        ...(currentVisitor ? [{ speaker: "Visitor", text: currentVisitor }] : []),
        ...cleaned.map((c) => ({ speaker: c.speaker, text: c.text })),
      ]);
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
    ais: "AIS — warm observer of streets, weather, and quiet moments",
    moonjae: "Moon Jae — 21st-century neurotic, searching for himself in the cafe mirror",
    sartre: "Sartre — present, sharp, attentive to choice",
    cioran: "Cioran — lucid, ironic, awake",
    beckett: "Beckett — spare words, quiet patience",
  };

  async function sendOne() {
    if (!oneInput.trim()) return;
    setOneLoading(true);
    const q = oneInput;
    setOneInput("");
    setOneChat((c) => [...c, { speaker: "You", text: q }]);
    try {
      const data = await callFn(guestFn[oneGuest], {
        text: q,
        question: q,
        theme,
        history: oneChat,
        language: lang,
        instruction:
          "Reply naturally in character like sitting at a cafe table—keep greetings light and human (a simple hello and a light thought, never reciting a bio or heavy lecture).",
      });
      const firstItem = Array.isArray(data) ? data.at(0) : null;
      const txt = cleanText(firstItem || data);
      setOneChat((c) => [...c, { speaker: oneGuest, text: txt }]);
    } catch (e) {
      setOneChat((c) => [...c, { speaker: "Error", text: String(e.message || e) }]);
    }
    setOneLoading(false);
  }

  async function changeLang(code) {
    setLang(code);
    setTranslating(true);
    try {
      const data = await callFn("hyper-translator", { text: theme, target: code });
      const tr = cleanText(data);
      if (tr) setTheme(tr);
    } catch {}
    setTranslating(false);
  }

  async function playSinger() {
    setSingerLoading(true);
    setSingerOut(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl("");
    }
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/hyper-singer`, {
        method: "POST",
        headers,        
        body: JSON.stringify({
        song,
        lyrics: songLyrics,
        text: songLyrics,
        style: songStyle,
        guest: "Baritone", 
        }),
 
      });
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("audio")) {
        const blob = await res.blob();
        setAudioUrl(URL.createObjectURL(blob));
        setSingerOut(`▶ Playing: ${song} — Baritone RYONG (138 BPM)`);
      } else {
        const raw = await res.text();
        const cleaned = cleanText(raw);
        let parsed = {};
        try {
          parsed = JSON.parse(raw);
        } catch {}
        if (parsed?.audioUrl || parsed?.url) {
          setAudioUrl(parsed.audioUrl || parsed.url);
          setSingerOut(`▶ Playing: ${song} — Baritone RYONG`);
        } else {
          setSingerOut(cleaned);
        }
      }
    } catch (e) {
      setSingerOut(String(e.message || e));
    }
    setSingerLoading(false);
  }

  async function loadWall() {
    setWallLoading(true);
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/wall_signatures?select=*&order=created_at.desc&limit=100`,
        {
          headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
        }
      );
      const data = await res.json();
      setWall(Array.isArray(data) ? data : []);
    } catch {}
    setWallLoading(false);
  }

  async function postWall() {
    if (!wallName.trim() || !wallMsg.trim()) return;
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/wall_signatures`, {
        method: "POST",
        headers: { ...headers, Prefer: "return=representation" },
        body: JSON.stringify([{ name: wallName.trim(), message: wallMsg.trim() }]),
      });
      setWallName("");
      setWallMsg("");
      loadWall();
    } catch {}
  }

  async function deleteWall(id) {
    if (!id) return;
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/wall_signatures?id=eq.${id}`, {
        method: "DELETE",
        headers,
      });
      loadWall();
    } catch {}
  }

  useEffect(() => {
    loadWall();
    loadHall();
    loadSongs();
  }, []);
  const isAudioFile = (name = "") => /\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(name);

  async function loadHall() {
    try {
      const res = await fetch(`${SUPABASE_URL}/storage/v1/object/list/hall-art`, {
        method: "POST",
        headers,
        body: JSON.stringify({ prefix: "", limit: 100 }),
      });
      const data = await res.json();
      const files = Array.isArray(data) ? data : [];
      setHall(
        files
          .filter((f) => f.name && !f.name.startsWith(".") && !isAudioFile(f.name))
          .map((f) => ({
            name: f.name,
            url: `${SUPABASE_URL}/storage/v1/object/public/hall-art/${encodeURIComponent(f.name)}`,
          }))
      );
      setUploadedSongs(
        files
          .filter((f) => f.name && !f.name.startsWith(".") && isAudioFile(f.name))
          .map((f) => ({
            name: f.name,
            title: f.name.replace(/^\d+-/, "").replace(/\.[^/.]+$/, "").replace(/_/g, " "),
            url: `${SUPABASE_URL}/storage/v1/object/public/hall-art/${encodeURIComponent(f.name)}`,
          }))
      );
    } catch {}
  }

  async function loadSongs() {
    return loadHall();
  }

  async function uploadHall(e) {
    const file = e.target.files ? e.target.files.item(0) : null;
    if (!file) return;
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileName = `${Date.now()}-${safeName}`;
    await fetch(`${SUPABASE_URL}/storage/v1/object/hall-art/${fileName}`, {
      method: "POST",
      headers: {
        apikey: ANON_KEY,
        Authorization: `Bearer ${ANON_KEY}`,
        "Content-Type": file.type,
      },
      body: file,
    });
    loadHall();
  }

  async function deleteHall(name) {
    try {
      await fetch(`${SUPABASE_URL}/storage/v1/object/hall-art/${encodeURIComponent(name)}`, {
        method: "DELETE",
        headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      });
      loadHall();
    } catch {}
  }

  async function uploadSong(e) {
    const file = e.target.files ? e.target.files.item(0) : null;
    if (!file) return;
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileName = `${Date.now()}-${safeName}`;
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/hall-art/${fileName}`, {
      method: "POST",
      headers: {
        apikey: ANON_KEY,
        Authorization: `Bearer ${ANON_KEY}`,
        "Content-Type": file.type || "audio/mpeg",
      },
      body: file,
    });
    if (!res.ok) {
      const err = await res.text();
      alert("Upload error: " + err);
    }
    loadHall();
  }

  async function deleteSong(name) {
    try {
      await fetch(`${SUPABASE_URL}/storage/v1/object/hall-art/${encodeURIComponent(name)}`, {
        method: "DELETE",
        headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
      });
      loadHall();
    } catch {}
  }

  
   
  async function askGuide() {
    try {
      const data = await callFn("hyper-ais", {
        text: "Guide a promising young artist: which art schools, institutions, galleries, residencies should they try? Be warm, grounded, real-world observer.",
        language: lang,
      });
      setGuideOut(cleanText(data));
    } catch (e) {
      setGuideOut(String(e.message || e));
    }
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
        <header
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
            <button
              onClick={toggleAdmin}
              title="Admin Mode"
              style={{
                background: isAdmin ? "#badc58" : "transparent",
                color: isAdmin ? "#1a1512" : "#f5ead9",
                border: "1px solid #5c4f44",
                padding: "6px 10px",
                borderRadius: 20,
                cursor: "pointer",
                marginLeft: 4,
              }}
            >
              {isAdmin ? "🔓 Admin" : "🔒"}
            </button>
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
              onKeyDown={(e) => e.key === "Enter" && sendDebate(false)}
              placeholder={t.visitor}
              style={inputStyle}
            />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button
                onClick={() => sendDebate(false)}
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
              {debate.length > 0 && (
                <button
                  onClick={() => sendDebate(true)}
                  disabled={loadingDebate}
                  style={{
                    background: "#3a322b",
                    color: "#f5ead9",
                    padding: "11px 18px",
                    borderRadius: 22,
                    border: "1px solid #e8d5b7",
                    cursor: "pointer",
                    fontSize: 14,
                  }}
                >
                  {loadingDebate ? "…" : "Continue Table Dialogue →"}
                </button>
              )}
              {debate.length > 0 && (
                <button
                  onClick={() => {
                    setDebate([]);
                    setHistory([]);
                  }}
                  style={{
                    background: "transparent",
                    color: "#b8a898",
                    padding: "11px 14px",
                    borderRadius: 22,
                    border: "1px solid #5c4f44",
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  Clear Table
                </button>
              )}
            </div>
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
              placeholder="Say hello or share a thought..."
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

            <h2 style={{ marginTop: 0 }}>{t.songs} — Baritone Voice (Karaoke & First Sight)</h2>
            <p style={{ opacity: 0.8, fontStyle: "italic", marginTop: -6 }}>
              Pick a title from the cafe repertoire or write your own lyrics & style for first-sight singing.
            </p>
            <label style={{ display: "block", marginBottom: 6, fontSize: 14, opacity: 0.85 }}>
              1. Choose Title (Karaoke Repertoire):
            </label>
            <select
              value={song}
              onChange={(e) => {
                const chosen = KARAOKE_SONGS.find((s) => s.id === e.target.value) || KARAOKE_SONGS.at(0);
                setSong(chosen.id);
                setSongStyle(chosen.style);
                setSongLyrics(chosen.lyrics);
              }}
              style={{
                width: "100%",
                padding: "12px 14px",
                marginBottom: 12,
                borderRadius: 12,
                background: "#f5ead9",
                color: "#1a1512",
                fontSize: 15,
                fontWeight: "bold",
              }}
            >
              {KARAOKE_SONGS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>

            <label style={{ display: "block", marginBottom: 6, fontSize: 14, opacity: 0.85 }}>
              2. Musical Style / Tempo (editable):
            </label>
            <input
              value={songStyle}
              onChange={(e) => setSongStyle(e.target.value)}
              placeholder="e.g. Slow jazz baritone, 80 BPM, rain outside..."
              style={inputStyle}
            />

            <label style={{ display: "block", marginBottom: 6, fontSize: 14, opacity: 0.85 }}>
              3. Lyrics to Sing (edit or write your own at first sight):
            </label>
            <textarea
              rows={4}
              value={songLyrics}
              onChange={(e) => setSongLyrics(e.target.value)}
              placeholder="Write any verses here and Baritone Voice will sing them at first sight..."
              style={{ ...inputStyle, resize: "vertical" }}
            />

            <button
              onClick={playSinger}
              disabled={singerLoading || !songLyrics.trim()}
              style={{
                background: "#e8d5b7",
                color: "#1a1512",
                padding: "12px 24px",
                borderRadius: 22,
                border: "none",
                cursor: "pointer",
                fontSize: 15,
                fontWeight: "bold",
              }}
            >
              {singerLoading ? "Singing…" : `▶ ${t.play}`}
            </button>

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
                {String(singerOut)}
              </div>
            )}

            <hr style={{ borderColor: "#5c4f44", margin: "24px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <h3 style={{ margin: 0 }}>Cafe Jukebox — Original Recordings</h3>
              <label
                style={{
                  background: "#f5ead9",
                  color: "#1a1512",
                  padding: "10px 18px",
                  borderRadius: 22,
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: 14,
                }}
              >
                🎵 Upload Your Song
                <input type="file" accept="audio/*" onChange={uploadSong} style={{ display: "none" }} />
              </label>
            </div>

            <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
              {uploadedSongs.map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: "#3a322b",
                    padding: 14,
                    borderRadius: 14,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <strong>{s.title}</strong>
                    {isAdmin && (
                      <button
                        onClick={() => deleteSong(s.name)}
                        style={{
                          background: "#c0392b",
                          color: "#fff",
                          border: "none",
                          borderRadius: 12,
                          padding: "4px 10px",
                          cursor: "pointer",
                          fontSize: 12,
                        }}
                      >
                        × Delete
                      </button>
                    )}
                  </div>
                  <audio controls src={s.url} style={{ width: "100%" }} />
                </div>
              ))}
              {!uploadedSongs.length && (
                <p style={{ opacity: 0.75, fontSize: 14 }}>
                  No original recordings uploaded yet — upload MP3/WAV tracks to share in the cafe!
                </p>
              )}
            </div>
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
                  <div style={{ display: "flex", gap: 6, padding: 10 }}>
                    <button
                      onClick={() => {
                        setTheme(`Discuss artwork: ${h.name}`);
                        setTab("debate");
                      }}
                      style={{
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
                    {isAdmin && (
                      <button
                        onClick={() => deleteHall(h.name)}
                        style={{
                          background: "#c0392b",
                          color: "#fff",
                          padding: "7px 12px",
                          borderRadius: 20,
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        × Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {!hall.length && <p style={{ opacity: 0.75, marginTop: 16 }}>No artworks yet in hall-art bucket.</p>}
          </section>
        )}

        {tab === "wall" && (
          <section style={{ background: "#2a231e", padding: 24, borderRadius: 18 }}>
            <h2 style={{ marginTop: 0 }}>{t.wall}</h2>
            <p style={{ opacity: 0.8, fontStyle: "italic", marginTop: -6 }}>
              Leave a memory note on the cafe wall — visitors can read it years later.
            </p>
            <input
              value={wallName}
              onChange={(e) => setWallName(e.target.value)}
              placeholder={t.name}
              style={inputStyle}
            />
            <input
              value={wallMsg}
              onChange={(e) => setWallMsg(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && postWall()}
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
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: 16,
                marginTop: 22,
              }}
            >
              {wall.map((w, i) => (
                <div
                  key={w.id || i}
                  style={{
                    background: NOTE_COLORS[i % NOTE_COLORS.length],
                    color: "#1a1512",
                    padding: 16,
                    borderRadius: 6,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.35)",
                    transform: i % 2 === 0 ? "rotate(-1deg)" : "rotate(1deg)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong>{w.name}</strong>
                    {isAdmin && w.id && (
                      <button
                        onClick={() => deleteWall(w.id)}
                        style={{
                          background: "#c0392b",
                          color: "#fff",
                          border: "none",
                          borderRadius: 12,
                          padding: "2px 8px",
                          cursor: "pointer",
                          fontSize: 12,
                        }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                  <p style={{ margin: "8px 0" }}>{w.message}</p>
                  {w.created_at && (
                    <small style={{ opacity: 0.65, fontSize: 12 }}>
                      {new Date(w.created_at).toLocaleDateString()}
                    </small>
                  )}
                </div>
              ))}
            </div>
            {wallLoading && <p>Loading wall…</p>}
            {!wallLoading && !wall.length && (
              <p style={{ opacity: 0.75, marginTop: 16 }}>
                No notes visible yet — be the first to leave a note on the wall!
              </p>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
