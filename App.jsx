import React, { useState } from "react";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;

const SONGS = [
  { title: "Who Am I", guest: "Moon Jae" },
  { title: "Take Me Away", guest: "Baritone" },
  { title: "Paper Crown", guest: "Baritone" },
  { title: "My Dear Dear", guest: "Baritone" },
  { title: "Batuta", guest: "Baritone" },
];

export default function App() {
  const [tab, setTab] = useState("ais");
  const [oneInput, setOneInput] = useState("");
  const [oneAnswer, setOneAnswer] = useState("");
  const [debateTopic, setDebateTopic] = useState("");
  const [debate, setDebate] = useState([]);
  const [transInput, setTransInput] = useState("");
  const [transAnswer, setTransAnswer] = useState("");
  const [singerStatus, setSingerStatus] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const callFn = async (fn, body) => {
    return await fetch(`${SUPABASE_URL}/functions/v1/${fn}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  };

  const askGuide = async () => {
    if (!oneInput.trim()) return;
    setLoading(true);
    setOneAnswer("");
    try {
      const res = await callFn("hyper-translator", { text: oneInput, target: "ro", mode: "ais" });
      const data = await res.json();
      setOneAnswer(data.translated || data.reply || data.original || "AIS ascultă...");
    } catch (e) {
      setOneAnswer("AIS nu a putut răspunde acum. Încearcă din nou.");
    }
    setLoading(false);
  };

  const startDebate = async () => {
    if (!debateTopic.trim()) return;
    setLoading(true);
    setDebate([]);
    try {
      const res = await callFn("hyper-table", { topic: debateTopic });
      const data = await res.json();
      setDebate(Array.isArray(data) ? data : data.debate || []);
    } catch (e) {
      setDebate([{ speaker: "Sartre", text: "Masa nu s-a putut aduna acum." }]);
    }
    setLoading(false);
  };

  const translate = async () => {
    if (!transInput.trim()) return;
    setLoading(true);
    try {
      const res = await callFn("hyper-translator", { text: transInput, target: "ro" });
      const data = await res.json();
      setTransAnswer(data.translated || "");
    } catch (e) {
      setTransAnswer("Traducerea nu a mers acum.");
    }
    setLoading(false);
  };

  const playSinger = async (song) => {
    setSingerStatus(`Se încarcă vocea: ${song.title}...`);
    setAudioUrl("");
    try {
      const res = await callFn("hyper-singer", { song: song.title, guest: song.guest });
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("audio")) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        setSingerStatus(`Acum cântă: ${song.title} — RYONG`);
        return;
      }
      const data = await res.json();
      setSingerStatus(`Eroare server: ${data.error || JSON.stringify(data)}`);
    } catch (e) {
      setSingerStatus(`Eroare conexiune: ${e.message}`);
    }
  };

  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #e2ddd2",
    borderRadius: 18,
    padding: "24px 22px",
    width: "100%",
    boxSizing: "border-box",
    lineHeight: 1.7,
    fontSize: 16,
    wordBreak: "normal",
    overflowWrap: "break-word",
    whiteSpace: "pre-wrap",
    boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
  };

  const btnStyle = (active) => ({
    padding: "10px 16px",
    borderRadius: 12,
    border: active ? "1px solid #2c2a29" : "1px solid #d5cfc2",
    background: active ? "#2c2a29" : "#fff",
    color: active ? "#fff" : "#2c2a29",
    cursor: "pointer",
    fontSize: 14,
  });

  return (
    <div style={{ fontFamily: "Georgia, serif", background: "#f7f3ea", color: "#222", minHeight: "100vh", padding: "24px 16px", boxSizing: "border-box", maxWidth: 960, margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: 6, fontSize: 28 }}>Sartre's Guests · Art's Caffe</h1>
      <p style={{ textAlign: "center", marginTop: 0, marginBottom: 22, fontStyle: "italic", opacity: 0.75 }}>No gossip. Only ideas</p>

      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 24 }}>
        <button style={btnStyle(tab === "ais")} onClick={() => setTab("ais")}>AIS 1-on-1</button>
        <button style={btnStyle(tab === "debate")} onClick={() => setTab("debate")}>Full Table Debate</button>
        <button style={btnStyle(tab === "translate")} onClick={() => setTab("translate")}>Translator</button>
        <button style={btnStyle(tab === "songs")} onClick={() => setTab("songs")}>Songs / Baritone</button>
      </div>

      {tab === "ais" && (
        <div style={cardStyle}>
          <h3 style={{ marginTop: 0 }}>AIS te ascultă</h3>
          <textarea
            rows={3}
            value={oneInput}
            onChange={(e) => setOneInput(e.target.value)}
            placeholder="Scrie-i lui AIS..."
            style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #d5cfc2", fontSize: 16, fontFamily: "inherit", boxSizing: "border-box" }}
          />
          <button onClick={askGuide} style={{ ...btnStyle(true), marginTop: 12 }}>Trimite</button>
          {loading && <p style={{ opacity: 0.6 }}>...</p>}
          {oneAnswer && (
            <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid #eee" }}>
              {oneAnswer}
            </div>
          )}
        </div>
      )}

      {tab === "debate" && (
        <div style={cardStyle}>
          <h3 style={{ marginTop: 0 }}>Full Table Debate</h3>
          <textarea
            rows={2}
            value={debateTopic}
            onChange={(e) => setDebateTopic(e.target.value)}
            placeholder="Despre ce povestim la masă?"
            style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #d5cfc2", fontSize: 16, fontFamily: "inherit", boxSizing: "border-box" }}
          />
          <button onClick={startDebate} style={{ ...btnStyle(true), marginTop: 12 }}>Începe discuția</button>
          {loading && <p style={{ opacity: 0.6 }}>Masa se adună...</p>}
          <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 16 }}>
            {debate.map((d, i) => (
              <div key={i} style={{ paddingBottom: 14, borderBottom: "1px solid #f0ece3" }}>
                <div style={{ fontWeight: "bold", marginBottom: 4 }}>{d.speaker}</div>
                <div>{d.text}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "translate" && (
        <div style={cardStyle}>
          <h3 style={{ marginTop: 0 }}>Translator</h3>
          <textarea
            rows={3}
            value={transInput}
            onChange={(e) => setTransInput(e.target.value)}
            placeholder="Scrie aici..."
            style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #d5cfc2", fontSize: 16, fontFamily: "inherit", boxSizing: "border-box" }}
          />
          <button onClick={translate} style={{ ...btnStyle(true), marginTop: 12 }}>Translate</button>
          {transAnswer && <div style={{ marginTop: 16 }}>{transAnswer}</div>}
        </div>
      )}

      {tab === "songs" && (
        <div style={cardStyle}>
          <h3 style={{ marginTop: 0 }}>Songs · Baritone RYONG</h3>
          {SONGS.map((s, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #eee", gap: 12 }}>
              <span><b>{s.title}</b> — {s.guest}</span>
              <button style={btnStyle(false)} onClick={() => playSinger(s)}>▶ Play</button>
            </div>
          ))}
          {singerStatus && <p style={{ marginTop: 14 }}><b>{singerStatus}</b></p>}
          {audioUrl && (
            <audio controls autoPlay src={audioUrl} style={{ width: "100%", marginTop: 10 }} />
          )}
        </div>
      )}

      <p style={{ textAlign: "center", fontSize: 13, opacity: 0.6, marginTop: 28 }}>Sartre · Cioran · Beckett · Moon Jae · AIS</p>
    </div>
  );
}
