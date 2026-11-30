import { useState, useEffect } from "react";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const headers = {
  apikey: ANON_KEY,
  Authorization: `Bearer ${ANON_KEY}`,
  "Content-Type": "application/json",
};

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
    send: "Send to the Table",
    name: "Name",
    message: "Message",
    post: "Post to Wall",
    refresh: "Refresh",
    guide: "AIS Guide",
    upload: "Upload Art",
    discuss: "Let's discuss this",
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
    send: "Trimite la Masă",
    name: "Nume",
    message: "Mesaj",
    post: "Postează pe Perete",
    refresh: "Reîmprospătează",
    guide: "Ghid AIS",
    upload: "Încarcă Artă",
    discuss: "Hai să discutăm",
    play: "Cântă",
    translating: "Se traduce...",
  },
  ko: {
    title: "사르트르의 손님들 · Art's Caffe",
    tag: "가십은 없다. 오직 사유만",
    debate: "원탁 토론",
    one: "1:1 대화",
    songs: "노래 / 바리톤",
    hall: "아트 홀",
    wall: "방명록 — 다녀가다",
    theme: "주제",
    visitor: "방문자 한마디",
    send: "테이블에 보내기",
    name: "이름",
    message: "메시지",
    post: "벽에 남기기",
    refresh: "새로고침",
    guide: "AIS 가이드",
    upload: "작품 올리기",
    discuss: "이 작품 토론하기",
    play: "재생",
    translating: "번역 중...",
  },
  es: {
    title: "Invitados de Sartre · Art's Caffe",
    tag: "Sin chismes. Solo ideas",
    debate: "Debate en la Mesa",
    one: "1-a-1",
    songs: "Canciones / Barítono",
    hall: "Sala de Arte",
    wall: "Muro — Estuve aquí",
    theme: "Tema",
    visitor: "Tu respuesta (visitante)",
    send: "Enviar a la Mesa",
    name: "Nombre",
    message: "Mensaje",
    post: "Publicar en el Muro",
    refresh: "Actualizar",
    guide: "Guía AIS",
    upload: "Subir Arte",
    discuss: "Hablemos de esto",
    play: "Reproducir",
    translating: "Traduciendo...",
  },
  zh: {
    title: "萨特的客人们 · Art's Caffe",
    tag: "没有闲话，只有思想",
    debate: "圆桌辩论",
    one: "一对一对话",
    songs: "歌曲 / 男中音",
    hall: "艺术大厅",
    wall: "留言墙 — 我曾来过",
    theme: "主题",
    visitor: "你的发言（访客）",
    send: "发送到圆桌",
    name: "名字",
    message: "留言",
    post: "发布到墙上",
    refresh: "刷新",
    guide: "AIS 艺术指南",
    upload: "上传作品",
    discuss: "讨论这件作品",
    play: "播放",
    translating: "翻译中...",
  },
  fr: {
    title: "Les Invités de Sartre · Art's Caffe",
    tag: "Pas de commérages. Seulement des idées",
    debate: "Débat à la Table",
    one: "1-à-1",
    songs: "Chansons / Baryton",
    hall: "Galerie d'Art",
    wall: "Mur — J'étais ici",
    theme: "Thème",
    visitor: "Votre réplique (visiteur)",
    send: "Envoyer à la Table",
    name: "Nom",
    message: "Message",
    post: "Publier sur le Mur",
    refresh: "Actualiser",
    guide: "Guide AIS",
    upload: "Ajouter une Œuvre",
    discuss: "Discutons-en",
    play: "Écouter",
    translating: "Traduction...",
  },
  de: {
    title: "Sartres Gäste · Art's Caffe",
    tag: "Kein Klatsch. Nur Ideen",
    debate: "Tischdebatte",
    one: "1-zu-1",
    songs: "Lieder / Bariton",
    hall: "Kunsthalle",
    wall: "Mauer — Ich war hier",
    theme: "Thema",
    visitor: "Deine Antwort (Besucher)",
    send: "An den Tisch senden",
    name: "Name",
    message: "Nachricht",
    post: "An die Mauer heften",
    refresh: "Aktualisieren",
    guide: "AIS-Führer",
    upload: "Kunst hochladen",
    discuss: "Darüber diskutieren",
    play: "Abspielen",
    translating: "Übersetze...",
  },
  pt: {
    title: "Convidados de Sartre · Art's Caffe",
    tag: "Sem fofocas. Apenas ideias",
    debate: "Debate na Mesa",
    one: "1-a-1",
    songs: "Canções / Barítono",
    hall: "Salão de Arte",
    wall: "Muro — Estive aqui",
    theme: "Tema",
    visitor: "Sua resposta (visitante)",
    send: "Enviar para a Mesa",
    name: "Nome",
    message: "Mensagem",
    post: "Publicar no Muro",
    refresh: "Atualizar",
    guide: "Guia AIS",
    upload: "Enviar Arte",
    discuss: "Vamos discutir isto",
    play: "Tocar",
    translating: "Traduzindo...",
  },
};

function cleanText(s) {
  return String(s || "")
    .replace(/\*/g, "")
    .replace(/\(.*?\)/g, "")
    .replace(/\n/g, " ")
    .trim();
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [tab, setTab] = useState("debate");
  const [theme, setTheme] = useState("Who am I?");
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
  const [singerOut, setSingerOut] = useState(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [singerLoading, setSingerLoading] = useState(false);

  const [wall, setWall] = useState([]);
  const [wallName, setWallName] = useState("");
  const [wallMsg, setWallMsg] = useState("");
  const [wallLoading, setWallLoading] = useState(false);

  const [hall, setHall] = useState([]);
  const [guideOut, setGuideOut] = useState("");
  const [translating, setTranslating] = useState(false);

  const t = UI[lang] || UI.en;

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

  async function sendDebate() {
    setLoadingDebate(true);
    setDebateError("");
    try {
      const data = await callFn("hyper-table", { theme, language: lang, history, visitor });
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
      } else if (data.text) {
        turns = [{ speaker: "Table", text: data.text }];
      }
      const cleaned = turns
        .map((x) => ({ speaker: x.speaker, text: cleanText(x.text) }))
        .filter((x) => x.text);
      setDebate(cleaned);
      setHistory((h) => [
        ...h,
        ...cleaned.map((c) => ({ speaker: c.speaker, text: c.text })),
        ...(visitor.trim() ? [{ speaker: "Visitor", text: visitor }] : []),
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
        text: q,
        question: q,
        theme,
        history: oneChat,
        language: lang,
      });
      const firstItem = Array.isArray(data) ? data.at(0) : null;
      const txt = cleanText(
        data?.text ||
          data?.reply ||
          data?.response ||
          data?.answer ||
          data?.translated ||
          firstItem?.text ||
          JSON.stringify(data)
      );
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
      if (data?.translated) setTheme(data.translated);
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
      const data = await callFn("hyper-table", { theme, language: lang, history, visitor });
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
      } else if (data.text) {
        turns = [{ speaker: "Table", text: data.text }];
      }
      const cleaned = turns
        .map((x) => ({ speaker: x.speaker, text: cleanText(x.text) }))
        .filter((x) => x.text);
      setDebate(cleaned);
      setHistory((h) => [
        ...h,
        ...cleaned.map((c) => ({ speaker: c.speaker, text: c.text })),
        ...(visitor.trim() ? [{ speaker: "Visitor", text: visitor }] : []),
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
        text: q,
        question: q,
        theme,
        history: oneChat,
        language: lang,
      });
      const firstItem = Array.isArray(data) ? data.at(0) : null;
      const txt = cleanText(
        data?.text ||
          data?.reply ||
          data?.response ||
          data?.answer ||
          data?.translated ||
          firstItem?.text ||
          JSON.stringify(data)
      );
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
      if (data?.translated) setTheme(data.translated);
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
          lyrics: song === "who-am-i" ? "Who am I? Tell me now, tell me why" : song,
          language: lang,
        }),
      });
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("audio") || contentType.includes("octet-stream")) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        setSingerOut(`Now singing: ${song} — Baritone RYONG`);
      } else {
        const raw = await res.text();
        let data = {};
        try {
          data = raw ? JSON.parse(raw) : {};
        } catch {
          data = { text: raw };
        }
        if (!res.ok) throw new Error(data?.error || data?.message || `Singer failed (${res.status})`);
        if (data?.audioUrl || data?.url) {
          setAudioUrl(data.audioUrl || data.url);
          setSingerOut(`Now singing: ${song} — Baritone RYONG`);
        } else {
          setSingerOut(data);
        }
      }
    } catch (e) {
      setSingerOut({ error: String(e.message || e) });
    }
    setSingerLoading(false);
  }

  async function loadWall() {
    setWallLoading(true);
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/wall_signatures?select=*&order=created_at.desc&limit=50`,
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
        body: JSON.stringify([{ name: wallName, message: wallMsg }]),
      });
      setWallName("");
      setWallMsg("");
      loadWall();
    } catch {}
  }

  useEffect(() => {
    loadWall();
    loadHall();
  }, []);

  async function loadHall() {
    try {
      const res = await fetch(`${SUPABASE_URL}/storage/v1/object/list/hall-art`, {
        method: "POST",
        headers,
        body: JSON.stringify({ prefix: "", limit: 50 }),
      });
      const data = await res.json();
      const files = Array.isArray(data) ? data : [];
      setHall(
        files.map((f) => ({
          name: f.name,
          url: `${SUPABASE_URL}/storage/v1/object/public/hall-art/${f.name}`,
        }))
      );
    } catch {}
  }

  async function uploadHall(e) {
    const file = e.target.files ? e.target.files.item(0) : null;
    if (!file) return;
    const fileName = `${Date.now()}-${file.name}`;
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

  async function askGuide() {
    try {
      const data = await callFn("hyper-ais", {
        text: "Guide a promising young artist: which art schools, institutions, galleries, residencies should they try? Be warm, grounded, real-world observer.",
        language: lang,
      });
      setGuideOut(cleanText(data?.text || data?.reply || JSON.stringify(data)));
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
