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
  const [visitor, setVisitor] = useState("Buni says: I am Buni, I drink coffee with Mina!");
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
        { speaker: "Visitor", text: visitor },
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
    sartre: "Sartre — freedom, choice",
    cioran: "Cioran — lucid absurd",
    beckett: "Beckett — waiting, silence",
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
      await callFn("hyper-translator", { text: theme, target: code });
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
