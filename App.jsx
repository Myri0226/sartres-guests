import { useState, useEffect } from "react";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const ADMIN_PASS = "artscaffe";

const headers = {
  apikey: ANON_KEY,
  Authorization: "Bearer " + ANON_KEY,
  "Content-Type": "application/json",
};

const LANGS = [
  { code: "en", label: "EN", name: "English" },
  { code: "ro", label: "RO", name: "Romanian" },
  { code: "el", label: "EL", name: "Greek" },
  { code: "ko", label: "KO", name: "Korean" },
  { code: "es", label: "ES", name: "Spanish" },
  { code: "zh", label: "ZH", name: "Chinese" },
  { code: "fr", label: "FR", name: "French" },
  { code: "de", label: "DE", name: "German" },
  { code: "pt", label: "PT", name: "Portuguese" },
];

const GUEST_DESC = {
  en: {
    ais: "AIS — warm, gently ironic observer tempering the midnight debates",
    moonjae: "Moon Jae — 21st-century raw angst, searching for himself in the cafe mirror",
    sartre: "Sartre — permanent host, sharp, attentive to freedom and choice",
    cioran: "Cioran — insomniac, lucid, strangely joyful in his pessimism",
    beckett: "Beckett — spare words, silence, quiet patience",
  },
  ro: {
    ais: "AIS — observator cald și fin ironic, care temperează dezbaterile nopții",
    moonjae: "Moon Jae — angoasa omului din secolul 21, căutându-se în oglinda cafenelei",
    sartre: "Sartre — gazda permanentă, lucid, atent la libertate și alegere",
    cioran: "Cioran — insomniac, tăios, straniu de senin în pesimismul său",
    beckett: "Beckett — cuvinte puține, tăcere, răbdare liniștită",
  },
  ko: {
    ais: "AIS — 한밤의 토론을 따뜻하고 은은한 아이러니로 감싸는 관찰자",
    moonjae: "Moon Jae — 카페 거울 속에서 자신을 찾는 21세기의 불안한 영혼",
    sartre: "Sartre — 자유와 선택을 응시하는 카페의 영원한 호스트",
    cioran: "Cioran — 불면의 밤을 지새우는 명징하고 역설적인 비관주의자",
    beckett: "Beckett — 아껴 쓴 단어들, 침묵, 그리고 조용한 기다림",
  },
  zh: {
    ais: "AIS — 温暖而略带幽默的观察者，缓和午夜的激烈辩论",
    moonjae: "Moon Jae — 21世纪的焦虑灵魂，在咖啡馆镜中寻找自我",
    sartre: "Sartre — 咖啡馆的常驻主人，敏锐关注自由与选择",
    cioran: "Cioran — 失眠而清醒，在悲观中带着奇异的喜悦",
    beckett: "Beckett — 惜字如金，沉默，静静等待",
  },
  fr: {
    ais: "AIS — observateur chaleureux à l'ironie douce, apaisant les débats de minuit",
    moonjae: "Moon Jae — l'angoisse du XXIe siècle face au miroir du café",
    sartre: "Sartre — hôte permanent, lucide, attentif à la liberté et au choix",
    cioran: "Cioran — insomniaque, tranchant, étrangement joyeux dans son pessimisme",
    beckett: "Beckett — mots rares, silence, patience tranquille",
  },
  es: {
    ais: "AIS — observador cálido y suavemente irónico que equilibra el debate",
    moonjae: "Moon Jae — la angustia del siglo XXI buscándose en el espejo del café",
    sartre: "Sartre — anfitrión lúcido, atento a la libertad y la elección",
    cioran: "Cioran — insomne, agudo, extrañamente alegre en su pesimismo",
    beckett: "Beckett — pocas palabras, silencio, quieta espera",
  },
  el: {
    ais: "AIS — ζεστός παρατηρητής με λεπτή ειρωνεία που ηρεμεί τις συζητήσεις",
    moonjae: "Moon Jae — η αγωνία του 21ου αιώνα μπροστά στον καθρέφτη του καφέ",
    sartre: "Sartre — οικοδεσπότης, οξυδερκής, προσηλωμένος στην ελευθερία",
    cioran: "Cioran — άυπνος, διαυγής, παράξενα χαρούμενος στην απαισιοδοξία του",
    beckett: "Beckett — λίγα λόγια, σιωπή, ήσυχη αναμονή",
  },
  de: {
    ais: "AIS — warmer, sanft ironischer Beobachter der Mitternachtsdebatten",
    moonjae: "Moon Jae — die Angst des 21. Jahrhunderts vor dem Café-Spiegel",
    sartre: "Sartre — scharfsinniger Gastgeber, aufmerksam für Freiheit und Wahl",
    cioran: "Cioran — schlaflos, klar, seltsam heiter in seinem Pessimismus",
    beckett: "Beckett — karge Worte, Stille, ruhiges Warten",
  },
  pt: {
    ais: "AIS — observador caloroso e suavemente irônico nos debates da meia-noite",
    moonjae: "Moon Jae — a angústia do século XXI diante do espelho do café",
    sartre: "Sartre — anfitrião lúcido, atento à liberdade e à escolha",
    cioran: "Cioran — insone, afiado, estranhamente alegre em seu pessimismo",
    beckett: "Beckett — poucas palavras, silêncio, espera tranquila",
  },
};
const UI = {
  en: {
    title: "Sartre's Guests · Art's Caffe", tag: "No gossip. Only ideas",
    debate: "🪑 Full Table", one: "☕ 1-on-1", hall: "🎨 Hall Art & Salon", songs: "🎵 Songs / Baritone", books: "📚 Books", games: "🎲 Games", wall: "🕯️ Wall — I was here",
    theme: "Theme", visitor: "Your reply to the table...", send: "Send", continueBtn: "Continue Dialogue →", clearBtn: "Clear",
    name: "Your name", message: "Leave a note on the cafe wall...", post: "Stick Note to Wall", refresh: "Refresh",
    guide: "🧭 AIS Guide", upload: "🖼️ Upload Art", discussTable: "🪑 Full Table", discussOne: "☕ 1-on-1",
    play: "Sing at First Sight", translating: "Translating...", listen: "🔊 Baritone", stopVoice: "🔇 Mute",
    translateBtn: "🌐 Translate", playInCafe: "▶ Play in Café", stopMusic: "⏹ Stop Music", nowPlaying: "🎶 Playing in Art's Caffe",
    onePlaceholder: "Say hello or share an existential thought...",
    welcomeVoice: "Welcome to Sartre's Guests, Art's Caffe. No gossip, only ideas.",
    styleLabel: "Musical Style / Tempo:", lyricsLabel: "Lyrics to Sing (First Sight):",
    ytSearchPlaceholder: "Search any song or artist (plays in background across tabs)...", ytBtn: "▶ Play Song",
    jukeboxTitle: "Cafe Jukebox — Original Recordings", uploadSongBtn: "🎵 Upload Your Song",
    salonShareTitle: "Artist Salon — Share Poems, Lyrics, or Concept Works",
    workTitle: "Work title", workContent: "Paste poem, lyrics, philosophy note, or artwork description...",
    publishWork: "Share in Salon", askGuidance: "🧭 AIS Guidance (Schools & Residencies)",
    commentPlaceholder: "Add a salon reflection...", replyBtn: "Reply",
    booksTitle: "Existentialist & Artistic Library", riddleTitle: "Midnight Café Riddles",
    riddlePlaceholder: "Your guess...", riddleCheck: "Check", showAnswer: "💡 Show Answer", nextRiddle: "Next Riddle →",
    addRiddleTitle: "Leave Your Own Riddle for the Next Guest", riddleQPh: "Write your riddle question...", riddleAPh: "Secret answer...", postRiddle: "Add Riddle",
    riddleRight: "Lucid answer! Even Cioran nods quietly from his corner.",
    riddleWrong: "Not quite — look closer through the cafe smoke and try again.",
  },
  ro: {
    title: "Oaspeții lui Sartre · Art's Caffe", tag: "Fără bârfe. Doar idei",
    debate: "🪑 Masa Rotundă", one: "☕ 1-la-1", hall: "🎨 Sala de Artă & Salon", songs: "🎵 Cântece / Bariton", books: "📚 Cărți", games: "🎲 Jocuri", wall: "🕯️ Perete — Am fost aici",
    theme: "Temă", visitor: "Replica ta la masă...", send: "Trimite", continueBtn: "Continuă Dialogul →", clearBtn: "Șterge",
    name: "Numele tău", message: "Lasă un bilețel pe peretele cafenelei...", post: "Lipește pe Perete", refresh: "Reîncarcă",
    guide: "🧭 Ghid AIS", upload: "🖼️ Încarcă Artă", discussTable: "🪑 Masa Rotundă", discussOne: "☕ 1-la-1",
    play: "Cântă la Prima Vedere", translating: "Se traduce...", listen: "🔊 Bariton", stopVoice: "🔇 Oprește",
    translateBtn: "🌐 Tradu", playInCafe: "▶ Redă în Cafenea", stopMusic: "⏹ Oprește Muzica", nowPlaying: "🎶 Cântă în Art's Caffe",
    onePlaceholder: "Salută sau împărtășește un gând existențial...",
    welcomeVoice: "Bun venit la Oaspeții lui Sartre, Art's Caffe. Fără bârfe, doar idei.",
    styleLabel: "Stil Muzical / Tempo:", lyricsLabel: "Versuri de Cântat (la prima vedere):",
    ytSearchPlaceholder: "Caută orice cântec sau artist (cântă în fundal în toată cafeneaua)...", ytBtn: "▶ Redă Cântecul",
    jukeboxTitle: "Jukebox Cafenea — Înregistrări Originale", uploadSongBtn: "🎵 Încarcă Melodia Ta",
    salonShareTitle: "Salonul Artiștilor — Publică Poezie, Versuri sau Concepte",
    workTitle: "Titlul lucrării", workContent: "Lipește un poem, versuri, gând filosofic sau descriere...",
    publishWork: "Publică în Salon", askGuidance: "🧭 Îndrumare AIS (Școli & Rezidențe)",
    commentPlaceholder: "Adaugă o reflecție în salon...", replyBtn: "Răspunde",
    booksTitle: "Biblioteca Existențialistă & Artistică", riddleTitle: "Ghicitorile de la Miezul Nopții",
    riddlePlaceholder: "Răspunsul tău...", riddleCheck: "Verifică", showAnswer: "💡 Arată Răspunsul", nextRiddle: "Următoarea Ghicitoare →",
    addRiddleTitle: "Lasă Ghicitoarea Ta pentru Următorul Oaspete", riddleQPh: "Scrie ghicitoarea...", riddleAPh: "Răspunsul corect...", postRiddle: "Adaugă Ghicitoarea",
    riddleRight: "Răspuns lucid! Până și Cioran aprobă tăcut din colțul lui.",
    riddleWrong: "Nu chiar — mai privește o dată prin aburul cafelei și încearcă din nou.",
  },
  ko: { title: "사르트르의 손님들 · Art's Caffe", tag: "가십은 없습니다. 오직 사유만", debate: "🪑 원탁 토론", one: "☕ 1대1 대화", hall: "🎨 아트 홀 & 살롱", songs: "🎵 노래 / 바리톤", books: "📚 서재", games: "🎲 수수께끼", wall: "🕯️ 벽 — 발자취", send: "보내기", clearBtn: "지우기", stopVoice: "🔇 음소거", listen: "🔊 바리톤", translateBtn: "🌐 번역", onePlaceholder: "인사를 건네거나 실존적 사유를 나누어 보세요...", name: "이름", welcomeVoice: "사르트르의 손님들 아트 카페에 오신 것을 환영합니다." },
  zh: { title: "萨特的客人们 · Art's Caffe", tag: "没有八卦，只有思想", debate: "🪑 圆桌辩论", one: "☕ 一对一", hall: "🎨 艺术厅与沙龙", songs: "🎵 歌曲 / 男中音", books: "📚 书籍", games: "🎲 谜语", wall: "🕯️ 留言墙", send: "发送", clearBtn: "清空", stopVoice: "🔇 静音", listen: "🔊 男中音", translateBtn: "🌐 翻译", onePlaceholder: "打个招呼或分享一个存在主义的想法...", name: "你的名字", welcomeVoice: "欢迎来到萨特的客人们艺术咖啡馆。" },
  el: { title: "Οι Καλεσμένοι του Σαρτρ · Art's Caffe", tag: "Χωρίς κουτσομπολιά. Μόνο ιδέες", debate: "🪑 Τραπέζι", one: "☕ 1-προς-1", hall: "🎨 Αίθουσα Τέχνης", songs: "🎵 Τραγούδια", books: "📚 Βιβλία", games: "🎲 Γρίφοι", wall: "🕯️ Τοίχος", send: "Αποστολή", clearBtn: "Καθαρισμός", stopVoice: "🔇 Σίγαση", listen: "🔊 Βαρύτονος", translateBtn: "🌐 Μετάφραση", onePlaceholder: "Πείτε ένα γεια ή μοιραστείτε μια σκέψη...", welcomeVoice: "Καλώς ήρθατε στο Art's Caffe." },
  fr: { title: "Les Invités de Sartre · Art's Caffe", tag: "Pas de commérages. Seulement des idées", debate: "🪑 Table Ronde", one: "☕ Tête-à-tête", hall: "🎨 Salle d'Art", songs: "🎵 Chansons", books: "📚 Livres", games: "🎲 Énigmes", wall: "🕯️ Mur", send: "Envoyer", clearBtn: "Effacer", stopVoice: "🔇 Muet", listen: "🔊 Baryton", translateBtn: "🌐 Traduire", onePlaceholder: "Dites bonjour ou partagez une pensée...", welcomeVoice: "Bienvenue chez les Invités de Sartre." },
  es: { title: "Los Invitados de Sartre · Art's Caffe", tag: "Sin chismes. Solo ideas", debate: "🪑 Mesa Redonda", one: "☕ 1-a-1", hall: "🎨 Sala de Arte", songs: "🎵 Canciones", books: "📚 Libros", games: "🎲 Acertijos", wall: "🕯️ Muro", send: "Enviar", clearBtn: "Limpiar", stopVoice: "🔇 Silencio", listen: "🔊 Barítono", translateBtn: "🌐 Traducir", onePlaceholder: "Saluda o comparte un pensamiento...", welcomeVoice: "Bienvenido a Art's Caffe." },
  de: { title: "Sartres Gäste · Art's Caffe", tag: "Kein Klatsch. Nur Ideen", debate: "🪑 Tafelrunde", one: "☕ 1-zu-1", hall: "🎨 Kunsthalle", songs: "🎵 Lieder", books: "📚 Bücher", games: "🎲 Rätsel", wall: "🕯️ Wand", send: "Senden", clearBtn: "Löschen", stopVoice: "🔇 Stumm", listen: "🔊 Bariton", translateBtn: "🌐 Übersetzen", onePlaceholder: "Sag Hallo oder teile einen Gedanken...", welcomeVoice: "Willkommen in Sartres Gäste." },
  pt: { title: "Convidados de Sartre · Art's Caffe", tag: "Sem fofocas. Apenas ideias", debate: "🪑 Mesa Redonda", one: "☕ 1-a-1", hall: "🎨 Galeria", songs: "🎵 Canções", books: "📚 Livros", games: "🎲 Enigmas", wall: "🕯️ Mural", send: "Enviar", clearBtn: "Limpar", stopVoice: "🔇 Mudo", listen: "🔊 Barítono", translateBtn: "🌐 Traduzir", onePlaceholder: "Diga olá ou compartilhe um pensamento...", welcomeVoice: "Bem-vindo ao Art's Caffe." },
};
const CAFE_BOOKS = [
  { title: "Being and Nothingness", author: "Jean-Paul Sartre", note: "Freedom, bad faith, and the weight of human choice at every cafe table." },
  { title: "On the Heights of Despair", author: "Emil Cioran", note: "Sleepless nights, lucid melancholy, and the strange joy of pessimism." },
  { title: "Waiting for Godot", author: "Samuel Beckett", note: "Two voices, an empty road, silence, and the art of waiting." },
  { title: "The Trouble with Being Born", author: "Emil Cioran", note: "Sharp midnight aphorisms best read over a dark espresso." },
  { title: "Nausea", author: "Jean-Paul Sartre", note: "When everyday objects suddenly reveal raw existence without masks." },
];

const NOTE_COLORS = ["#f6e58d", "#ffbe76", "#badc58", "#dff9fb", "#f8a5c2"];

function cleanText(val) {
  if (!val) return "";
  let text = val;
  if (typeof text === "string") {
    const tr = text.trim();
    if ((tr.startsWith("{") && tr.endsWith("}")) || (tr.startsWith("[") && tr.endsWith("]"))) {
      try { text = JSON.parse(tr); } catch {}
    }
  }
  if (typeof text === "object" && text !== null) {
    text = text.answer || text.reply || text.response || text.text || text.translated || JSON.stringify(text);
  }
  return String(text || "").split("*").join("").trim();
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [tab, setTab] = useState("debate");
  const [theme, setTheme] = useState("A quiet midnight coffee and the meaning of existence");
  const [visitorName, setVisitorName] = useState("");
  const [visitor, setVisitor] = useState("");
  const [history, setHistory] = useState([]);
  const [debate, setDebate] = useState([]);
  const [loadingDebate, setLoadingDebate] = useState(false);
  const [debateError, setDebateError] = useState("");

  const [oneGuest, setOneGuest] = useState("ais");
  const [oneInput, setOneInput] = useState("");
  const [oneChat, setOneChat] = useState([]);
  const [oneLoading, setOneLoading] = useState(false);

  const [songStyle, setSongStyle] = useState("Low male baritone, warm, close-mic cafe ballad, felt piano and cello");
  const [songLyrics, setSongLyrics] = useState("");
  const [singerOut, setSingerOut] = useState(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [singerLoading, setSingerLoading] = useState(false);

  const [ytQuery, setYtQuery] = useState("");
  const [ytLyrics, setYtLyrics] = useState("");
  const [ytVideoId, setYtVideoId] = useState("");
  const [ytSearchFallback, setYtSearchFallback] = useState("");
  const [ytLoading, setYtLoading] = useState(false);
  const [bgTrack, setBgTrack] = useState(null);

  const [hall, setHall] = useState([]);
  const [uploadedSongs, setUploadedSongs] = useState([]);
  const [chosenGuestForArt, setChosenGuestForArt] = useState("ais");
  const [guideOut, setGuideOut] = useState("");
  const [guideLoading, setGuideLoading] = useState(false);
  const [visionLoading, setVisionLoading] = useState("");

  const [artworks, setArtworks] = useState([]);
  const [artAuthor, setArtAuthor] = useState("");
  const [artTitle, setArtTitle] = useState("");
  const [artContent, setArtContent] = useState("");
  const [commentsByWork, setCommentsByWork] = useState({});
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentInputs, setCommentInputs] = useState({});
  const [guidanceLoadingId, setGuidanceLoadingId] = useState(null);

  const [riddles, setRiddles] = useState([]);
  const [riddleIdx, setRiddleIdx] = useState(0);
  const [riddleGuess, setRiddleGuess] = useState("");
  const [riddleTries, setRiddleTries] = useState(0);
  const [riddleFeedback, setRiddleFeedback] = useState("");
  const [newRiddleAuthor, setNewRiddleAuthor] = useState("");
  const [newRiddleQ, setNewRiddleQ] = useState("");
  const [newRiddleA, setNewRiddleA] = useState("");

  const [wall, setWall] = useState([]);
  const [wallName, setWallName] = useState("");
  const [wallMsg, setWallMsg] = useState("");
  const [wallLoading, setWallLoading] = useState(false);

  const [translations, setTranslations] = useState({});
  const [trLoadingKey, setTrLoadingKey] = useState("");
  const [translating, setTranslating] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const t = { ...UI.en, ...(UI[lang] || {}) };
  const guestLabel = GUEST_DESC[lang] || GUEST_DESC.en;
  const langFullName = (LANGS.find((l) => l.code === lang) || LANGS[0]).name;
  const speechAudioRef = { current: null };

  async function speakBaritone(txt) {
    if (!txt) return;
    stopVoice();
    try {
      const res = await fetch(SUPABASE_URL + "/functions/v1/hyper-singer", {
        method: "POST",
        headers,
        body: JSON.stringify({ lyrics: txt.slice(0, 700), text: txt.slice(0, 700), mode: "tts" }),
      });
      const buf = await res.arrayBuffer();
      const bytes = new Uint8Array(buf);
      const isMp3 = bytes.length > 100 && ((bytes[0] === 73 && bytes[1] === 68 && bytes[2] === 51) || bytes[0] === 255);
      if (res.ok && isMp3) {
        const blob = new Blob([buf], { type: "audio/mpeg" });
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.volume = 0.72;
        window.__cafeVoice = audio;
        audio.play();
        return;
      }
    } catch {}
  }

  function stopVoice() {
    if (typeof window !== "undefined") {
      if (window.__cafeVoice) { window.__cafeVoice.pause(); window.__cafeVoice = null; }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  }

  function toggleAdmin() {
    if (isAdmin) { setIsAdmin(false); return; }
    const pass = window.prompt("Admin password:");
    if (pass === ADMIN_PASS) setIsAdmin(true);
    else if (pass !== null) alert("Wrong password");
  }

  async function callFn(name, body) {
    const res = await fetch(SUPABASE_URL + "/functions/v1/" + name, { method: "POST", headers, body: JSON.stringify(body) });
    const raw = await res.text();
    let data = {};
    try { data = raw ? JSON.parse(raw) : {}; } catch { data = { text: raw }; }
    if (!res.ok) throw new Error(data.error || data.message || "Function " + name + " failed (" + res.status + ")");
    return data;
  }

  async function translateItem(key, rawText) {
    if (!rawText) return;
    setTrLoadingKey(key + "_" + lang);
    try {
      const data = await callFn("hyper-ais", { mode: "translate", text: rawText, language: langFullName });
      const tr = cleanText(data.translated || data.answer || data);
      setTranslations((prev) => ({ ...prev, [key + "_" + lang]: tr }));
    } catch {}
    setTrLoadingKey("");
  }

  async function loadSharedTable() {
    try {
      const res = await fetch(SUPABASE_URL + "/rest/v1/table_turns?select=*&order=created_at.asc&limit=80", { headers });
      const data = await res.json();
      if (Array.isArray(data) && data.length) {
        setDebate(data.map((r) => ({ id: r.id, speaker: r.speaker, text: r.message })));
        setHistory(data.slice(-15).map((r) => ({ speaker: r.speaker, text: r.message })));
      }
    } catch {}
  }

  async function sendDebate(continueOnly = false, customTheme = null, customVisitor = null) {
    setLoadingDebate(true); setDebateError("");
    const activeTheme = customTheme !== null ? customTheme : theme;
    const curVisitor = continueOnly ? "" : (customVisitor !== null ? customVisitor : visitor.trim());
    const vLabel = visitorName.trim() ? ("Visitor (" + visitorName.trim() + ")") : "Visitor";
    if (!continueOnly && customVisitor === null) setVisitor("");
    try {
      const data = await callFn("hyper-table", {
        theme: activeTheme, language: langFullName, history, visitor: curVisitor ? (vLabel + ": " + curVisitor) : "",
      });
      let turns = [];
      if (Array.isArray(data)) turns = data;
      else if (Array.isArray(data.replies)) turns = data.replies;
      else {
        const rawStr = String(data.debate || data.text || data.answer || data.reply || "");
        for (const line of rawStr.split("\n")) {
          const m = line.match(/^(SARTRE|CIORAN|BECKETT|MOON\s*JAE|MOONJAE|AIS):\s*(.*)$/i);
          if (m) turns.push({ speaker: m[1], text: m[2] });
        }
        if (!turns.length && rawStr) turns = [{ speaker: "Table", text: rawStr }];
      }
      const cleaned = turns.map((x) => ({ speaker: x.speaker, text: cleanText(x.text) })).filter((x) => x.text);
      const visArr = curVisitor ? [{ speaker: vLabel, text: curVisitor }] : [];
      const toSave = [...visArr, ...cleaned].map((item) => ({ theme: activeTheme, speaker: item.speaker, message: item.text }));
      if (toSave.length) {
        await fetch(SUPABASE_URL + "/rest/v1/table_turns", { method: "POST", headers, body: JSON.stringify(toSave) }).catch(() => {});
      }
      setDebate((prev) => [...prev, ...visArr, ...cleaned]);
      setHistory((h) => [...h, ...visArr, ...cleaned]);
    } catch (e) { setDebateError(String(e.message || e)); }
    setLoadingDebate(false);
  }
  const guestFn = { ais: "hyper-ais", moonjae: "hyper-moonjae", sartre: "hyper-task", cioran: "hyper-endpoint", beckett: "smart-handler" };

  async function sendOne(overrideQ = null, overrideG = null) {
    const activeGuest = overrideG || oneGuest;
    const q = (overrideQ !== null ? overrideQ : oneInput).trim();
    if (!q) return;
    setOneLoading(true);
    if (overrideQ === null) setOneInput("");
    const nextHistory = [...oneChat, { speaker: "You", text: q }];
    setOneChat(nextHistory);
    try {
      const data = await callFn(guestFn[activeGuest], { text: q, question: q, theme, history: nextHistory, language: langFullName });
      const firstItem = Array.isArray(data) ? data[0] : null;
      setOneChat((c) => [...c, { speaker: activeGuest, text: cleanText(firstItem || data) }]);
    } catch (e) { setOneChat((c) => [...c, { speaker: "Error", text: String(e.message || e) }]); }
    setOneLoading(false);
  }

  async function describeImageIfNeeded(imageUrl) {
    if (!imageUrl) return "";
    try {
      const vData = await callFn("hyper-ais", { mode: "vision", imageUrl });
      return cleanText(vData.description || vData.answer || "");
    } catch { return ""; }
  }

  async function bringToFullTable(workLabel, workDetails = "", imageUrl = "") {
    let details = workDetails;
    if (imageUrl) {
      setVisionLoading(workLabel);
      const seen = await describeImageIfNeeded(imageUrl);
      setVisionLoading("");
      if (seen) details = "Visual details visible in the photograph/artwork: " + seen;
    }
    const newTheme = "Hall Art: " + workLabel;
    const msg = details ? ("Let's discuss '" + workLabel + "'. " + details) : ("Let's discuss the artwork: " + workLabel);
    setTheme(newTheme); setTab("debate");
    sendDebate(false, newTheme, msg);
  }

  async function bringToOneOnOne(workLabel, workDetails = "", imageUrl = "") {
    const g = chosenGuestForArt || "ais";
    let details = workDetails;
    if (imageUrl) {
      setVisionLoading(workLabel);
      const seen = await describeImageIfNeeded(imageUrl);
      setVisionLoading("");
      if (seen) details = "Visual details visible in this photograph/artwork: " + seen;
    }
    setOneGuest(g); setOneChat([]); setTab("one");
    const q = details ? ("Look at this work titled '" + workLabel + "' (" + details + "). What does it evoke for you?") : ("What is your reflection on '" + workLabel + "'?");
    sendOne(q, g);
  }

  async function changeLang(code) {
    setLang(code); setTranslating(true);
    const targetName = (LANGS.find((l) => l.code === code) || LANGS[0]).name;
    try {
      const data = await callFn("hyper-ais", { mode: "translate", text: theme, language: targetName });
      const tr = cleanText(data.translated || data.answer || data);
      if (tr) setTheme(tr);
    } catch {}
    setTranslating(false);
  }

  async function playSinger() {
    if (!songLyrics.trim()) return;
    setSingerLoading(true); setSingerOut(null);
    setYtVideoId(""); setYtSearchFallback(""); setBgTrack(null);
    if (audioUrl) { URL.revokeObjectURL(audioUrl); setAudioUrl(""); }
    try {
      const res = await fetch(SUPABASE_URL + "/functions/v1/hyper-singer", {
        method: "POST", headers, body: JSON.stringify({ lyrics: songLyrics, text: songLyrics, style: songStyle, mode: "music" }),
      });
      const buf = await res.arrayBuffer();
      const bytes = new Uint8Array(buf);
      const isMp3 = bytes.length > 200 && ((bytes[0] === 73 && bytes[1] === 68 && bytes[2] === 51) || bytes[0] === 255);
      if (res.ok && isMp3) {
        const blob = new Blob([buf], { type: "audio/mpeg" });
        setAudioUrl(URL.createObjectURL(blob));
        setSingerOut("▶ Singing at First Sight — Baritone Voice");
      } else {
        setSingerOut(cleanText(new TextDecoder().decode(buf)));
      }
    } catch (e) { setSingerOut(String(e.message || e)); }
    setSingerLoading(false);
  }
  async function searchYoutubeSong() {
    const q = ytQuery.trim();
    if (!q) return;
    setYtLoading(true); setYtLyrics(""); setYtVideoId(""); setYtSearchFallback("");
    setAudioUrl(""); setBgTrack(null);
    try {
      const data = await callFn("hyper-ais", { question: q, mode: "song", language: langFullName });
      setYtLyrics(cleanText(data.answer || data.reply || ""));
      if (data.videoId) setYtVideoId(data.videoId);
      else setYtSearchFallback(q);
    } catch (e) {
      setYtSearchFallback(q);
      setYtLyrics(String(e.message || e));
    }
    setYtLoading(false);
  }

  const isAudioFile = (n = "") => /\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(n);

  async function loadHall() {
    try {
      const res = await fetch(SUPABASE_URL + "/storage/v1/object/list/hall-art", {
        method: "POST", headers, body: JSON.stringify({ prefix: "", limit: 100 }),
      });
      const data = await res.json();
      const files = Array.isArray(data) ? data : [];
      const base = SUPABASE_URL + "/storage/v1/object/public/hall-art/";
      setHall(files.filter((f) => f.name && !f.name.startsWith(".") && !isAudioFile(f.name)).map((f) => ({
        name: f.name, cleanTitle: f.name.replace(/^\d+-/, "").replace(/\.[^/.]+$/, "").split("_").join(" "), url: base + encodeURIComponent(f.name),
      })));
      setUploadedSongs(files.filter((f) => f.name && !f.name.startsWith(".") && isAudioFile(f.name)).map((f) => ({
        name: f.name, title: f.name.replace(/^\d+-/, "").replace(/\.[^/.]+$/, "").split("_").join(" "), url: base + encodeURIComponent(f.name),
      })));
    } catch {}
  }

  async function uploadToBucket(e, mime = "image/jpeg") {
    const file = e.target.files ? e.target.files[0] : null;
    if (!file) return;
    const fileName = Date.now() + "-" + file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const res = await fetch(SUPABASE_URL + "/storage/v1/object/hall-art/" + fileName, {
      method: "POST", headers: { apikey: ANON_KEY, Authorization: "Bearer " + ANON_KEY, "Content-Type": file.type || mime }, body: file,
    });
    if (!res.ok) alert("Upload error: " + (await res.text()));
    loadHall();
  }

  async function deleteFromBucket(name) {
    try {
      await fetch(SUPABASE_URL + "/storage/v1/object/hall-art/" + encodeURIComponent(name), {
        method: "DELETE", headers: { apikey: ANON_KEY, Authorization: "Bearer " + ANON_KEY },
      });
      loadHall();
    } catch {}
  }

  async function askGuide() {
    setGuideLoading(true);
    try {
      const data = await callFn("hyper-ais", {
        question: "Reflect warmly on Art's Cafe and suggest real-world art schools, residencies, literary journals, or galleries where independent artists can grow.",
        language: langFullName,
      });
      setGuideOut(cleanText(data));
    } catch (e) { setGuideOut(String(e.message || e)); }
    setGuideLoading(false);
  }

  async function loadArtworks() {
    try {
      const [artRes, comRes] = await Promise.all([
        fetch(SUPABASE_URL + "/rest/v1/artworks?select=*&order=created_at.desc&limit=50", { headers }),
        fetch(SUPABASE_URL + "/rest/v1/salon_comments?select=*&order=created_at.asc&limit=200", { headers }),
      ]);
      const artData = await artRes.json();
      const comData = await comRes.json();
      if (Array.isArray(artData)) setArtworks(artData);
      if (Array.isArray(comData)) {
        const grouped = {};
        for (const c of comData) {
          if (!grouped[c.artwork_id]) grouped[c.artwork_id] = [];
          grouped[c.artwork_id].push(c);
        }
        setCommentsByWork(grouped);
      }
    } catch {}
  }
  async function publishArtwork() {
    if (!artTitle.trim() || !artContent.trim()) return;
    try {
      await fetch(SUPABASE_URL + "/rest/v1/artworks", {
        method: "POST", headers: { ...headers, Prefer: "return=representation" },
        body: JSON.stringify([{ author_name: artAuthor.trim() || "Cafe Artist", title: artTitle.trim(), content: artContent.trim() }]),
      });
      setArtTitle(""); setArtContent(""); loadArtworks();
    } catch {}
  }

  async function deleteArtwork(id) {
    try { await fetch(SUPABASE_URL + "/rest/v1/artworks?id=eq." + id, { method: "DELETE", headers }); loadArtworks(); } catch {}
  }

  async function postSalonComment(workId) {
    const msg = (commentInputs[workId] || "").trim();
    if (!msg) return;
    try {
      await fetch(SUPABASE_URL + "/rest/v1/salon_comments", {
        method: "POST", headers: { ...headers, Prefer: "return=representation" },
        body: JSON.stringify([{ artwork_id: workId, author_name: commentAuthor.trim() || "Guest", message: msg }]),
      });
      setCommentInputs((prev) => ({ ...prev, [workId]: "" })); loadArtworks();
    } catch {}
  }

  async function requestAisGuidance(work) {
    setGuidanceLoadingId(work.id);
    try {
      const comments = (commentsByWork[work.id] || []).map((c) => c.author_name + ": " + c.message).join(" | ");
      const data = await callFn("hyper-ais", {
        mode: "guidance", language: langFullName, artworkTitle: work.title, artworkContent: work.content, discussionSummary: comments || "No comments yet",
      });
      const gText = cleanText(data.answer || data.reply || "");
      if (gText) {
        await fetch(SUPABASE_URL + "/rest/v1/artworks?id=eq." + work.id, { method: "PATCH", headers, body: JSON.stringify({ ais_guidance: gText }) });
        loadArtworks();
      }
    } catch {}
    setGuidanceLoadingId(null);
  }

  async function loadRiddles() {
    try {
      const res = await fetch(SUPABASE_URL + "/rest/v1/cafe_riddles?select=*&order=created_at.desc&limit=50", { headers });
      const data = await res.json();
      if (Array.isArray(data) && data.length) setRiddles(data);
    } catch {}
  }

  async function addRiddle() {
    if (!newRiddleQ.trim() || !newRiddleA.trim()) return;
    try {
      await fetch(SUPABASE_URL + "/rest/v1/cafe_riddles", {
        method: "POST", headers: { ...headers, Prefer: "return=representation" },
        body: JSON.stringify([{ author_name: newRiddleAuthor.trim() || "Cafe Guest", question: newRiddleQ.trim(), answer: newRiddleA.trim() }]),
      });
      setNewRiddleQ(""); setNewRiddleA(""); setRiddleIdx(0); setRiddleTries(0); setRiddleFeedback("");
      loadRiddles();
    } catch {}
  }

  function checkRiddle() {
    const cur = riddles[riddleIdx] || { question: "I have cities, but no houses...", answer: "map" };
    const g = riddleGuess.trim().toLowerCase();
    if (!g) return;
    const ans = (cur.answer || "map").toLowerCase().replace(/^(a|an|the|o|un)\s+/i, "").trim();
    const isMapDefault = ans.includes("map") && ["map", "hart", "carte", "mapa", "karte", "χάρτ", "지도", "地图"].some((w) => g.includes(w));
    if (g.includes(ans) || ans.includes(g) || isMapDefault) {
      setRiddleFeedback(t.riddleRight + " (" + cur.answer + ")");
    } else {
      setRiddleTries((n) => n + 1);
      setRiddleFeedback(t.riddleWrong);
    }
  }

  async function loadWall() {
    setWallLoading(true);
    try {
      const res = await fetch(SUPABASE_URL + "/rest/v1/wall_signatures?select=*&order=created_at.desc&limit=100", { headers });
      const data = await res.json();
      setWall(Array.isArray(data) ? data : []);
    } catch {}
    setWallLoading(false);
  }

  async function postWall() {
    if (!wallName.trim() || !wallMsg.trim()) return;
    try {
      await fetch(SUPABASE_URL + "/rest/v1/wall_signatures", {
        method: "POST", headers: { ...headers, Prefer: "return=representation" },
        body: JSON.stringify([{ name: wallName.trim(), message: wallMsg.trim() }]),
      });
      setWallName(""); setWallMsg(""); loadWall();
    } catch {}
  }

  async function deleteWall(id) {
    if (!id) return;
    try { await fetch(SUPABASE_URL + "/rest/v1/wall_signatures?id=eq." + id, { method: "DELETE", headers }); loadWall(); } catch {}
  }

  useEffect(() => { loadSharedTable(); loadWall(); loadHall(); loadArtworks(); loadRiddles(); }, []);
  const inputStyle = { width: "100%", padding: "12px 14px", marginBottom: 12, borderRadius: 12, border: "1px solid #5c4f44", background: "#f5ead9", color: "#1a1512", fontSize: 16, fontFamily: "inherit", boxSizing: "border-box" };
  const btnGold = { background: "#e8d5b7", color: "#1a1512", padding: "11px 20px", borderRadius: 22, border: "none", cursor: "pointer", fontWeight: "bold", fontSize: 14 };
  const secStyle = { background: "#2a231e", padding: 24, borderRadius: 18 };
  const ytBase = ["https://www.", "youtube.com", "/embed/"].join("");
  const ytEmbedSrc = ytVideoId ? (ytBase + ytVideoId + "?autoplay=1") : (ytSearchFallback ? (ytBase + "?listType=search&list=" + encodeURIComponent(ytSearchFallback) + "&autoplay=1") : "");

  function renderTranslate(key, rawText, darkBg = false) {
    const trVal = translations[key + "_" + lang];
    return (
      <div style={{ marginTop: 6 }}>
        <button onClick={() => translateItem(key, rawText)} style={{ background: "transparent", border: "none", color: darkBg ? "#e8d5b7" : "#5c4f44", fontSize: 12, cursor: "pointer", padding: 0, textDecoration: "underline" }}>
          {trLoadingKey === key + "_" + lang ? t.translating : t.translateBtn}
        </button>
        {trVal && <div style={{ marginTop: 6, paddingTop: 6, borderTop: "1px dashed #8c7a6b", fontSize: 14, fontStyle: "italic", whiteSpace: "pre-wrap" }}>{trVal}</div>}
      </div>
    );
  }

  const curRiddle = riddles[riddleIdx] || { id: 0, author_name: "Art's Caffe", question: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?", answer: "A map" };

  return (
    <div style={{ background: "#1a1512", color: "#f5ead9", minHeight: "100vh", padding: "28px 20px", fontFamily: "Georgia, serif", lineHeight: 1.6 }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <header style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 30 }}>{t.title}</h1>
            <p style={{ opacity: 0.8, margin: "4px 0 0", fontStyle: "italic" }}>{t.tag}</p>
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
            {LANGS.map((l) => (
              <button key={l.code} onClick={() => changeLang(l.code)} style={{ background: lang === l.code ? "#e8d5b7" : "transparent", color: lang === l.code ? "#1a1512" : "#f5ead9", border: "1px solid #e8d5b7", padding: "6px 11px", borderRadius: 20, cursor: "pointer", fontWeight: lang === l.code ? "bold" : "normal" }}>
                {l.label}
              </button>
            ))}
            <button onClick={() => speakBaritone(t.welcomeVoice)} style={{ background: "transparent", color: "#e8d5b7", border: "1px solid #5c4f44", padding: "6px 10px", borderRadius: 20, cursor: "pointer" }}>{t.listen}</button>
            <button onClick={stopVoice} style={{ background: "transparent", color: "#e8d5b7", border: "1px solid #5c4f44", padding: "6px 10px", borderRadius: 20, cursor: "pointer" }}>{t.stopVoice}</button>
            <button onClick={toggleAdmin} style={{ background: isAdmin ? "#badc58" : "transparent", color: isAdmin ? "#1a1512" : "#f5ead9", border: "1px solid #5c4f44", padding: "6px 10px", borderRadius: 20, cursor: "pointer" }}>{isAdmin ? "🔓 Admin" : "🔒"}</button>
            {translating && <span style={{ fontSize: 13, opacity: 0.8 }}>{t.translating}</span>}
          </div>
        </header>

        <nav style={{ display: "flex", gap: 10, margin: "24px 0", flexWrap: "wrap" }}>
          {[["debate", t.debate], ["one", t.one], ["hall", t.hall], ["songs", t.songs], ["books", t.books], ["games", t.games], ["wall", t.wall]].map(([k, label]) => (
            <button key={k} onClick={() => setTab(k)} style={{ background: tab === k ? "#e8d5b7" : "#2a231e", color: tab === k ? "#1a1512" : "#f5ead9", border: "1px solid #4a3f35", padding: "10px 18px", borderRadius: 22, cursor: "pointer", fontSize: 15, fontWeight: tab === k ? "bold" : "normal" }}>
              {label}
            </button>
          ))}
        </nav>

        {(ytEmbedSrc || audioUrl || bgTrack) && (
          <div style={{ background: "#241d18", border: "1px solid #4a3f35", padding: "12px 16px", borderRadius: 16, marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#e8d5b7", fontStyle: "italic" }}>{t.nowPlaying} {bgTrack ? ("— " + bgTrack.title) : ytQuery ? ("— " + ytQuery) : ""}</span>
              <button onClick={() => { setYtVideoId(""); setYtSearchFallback(""); setAudioUrl(""); setBgTrack(null); }} style={{ background: "transparent", color: "#e8d5b7", border: "1px solid #5c4f44", borderRadius: 12, padding: "3px 10px", fontSize: 12, cursor: "pointer" }}>{t.stopMusic}</button>
            </div>
            {ytEmbedSrc && <iframe width="100%" height={tab === "songs" ? "270" : "90"} src={ytEmbedSrc} title="Cafe Player" frameBorder="0" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen style={{ borderRadius: 12 }} />}
            {audioUrl && <audio controls autoPlay src={audioUrl} style={{ width: "100%" }} />}
            {bgTrack && <audio controls autoPlay src={bgTrack.url} style={{ width: "100%" }} />}
          </div>
        )}

        {tab === "debate" && (
          <section style={secStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", marginBottom: 10 }}>
              <h2 style={{ margin: 0 }}>{t.debate} — Sartre · Cioran · Beckett · Moon Jae · AIS</h2>
              <button onClick={loadSharedTable} style={{ background: "#3a322b", color: "#e8d5b7", border: "1px solid #5c4f44", borderRadius: 14, padding: "5px 12px", cursor: "pointer", fontSize: 12 }}>↻ {t.refresh}</button>
            </div>
            <input value={theme} onChange={(e) => setTheme(e.target.value)} placeholder={t.theme} style={inputStyle} />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input value={visitorName} onChange={(e) => setVisitorName(e.target.value)} placeholder={t.name} style={{ ...inputStyle, width: 170 }} />
              <input value={visitor} onChange={(e) => setVisitor(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendDebate(false)} placeholder={t.visitor} style={{ ...inputStyle, flex: 1 }} />
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button onClick={() => sendDebate(false)} disabled={loadingDebate} style={btnGold}>{loadingDebate ? "…" : t.send}</button>
              {debate.length > 0 && <button onClick={() => sendDebate(true)} disabled={loadingDebate} style={{ ...btnGold, background: "#3a322b", color: "#f5ead9", border: "1px solid #e8d5b7" }}>{loadingDebate ? "…" : t.continueBtn}</button>}
              {debate.length > 0 && <button onClick={() => { stopVoice(); setDebate([]); setHistory([]); }} style={{ ...btnGold, background: "transparent", color: "#b8a898", border: "1px solid #5c4f44" }}>{t.clearBtn}</button>}
            </div>
            {debateError && <p style={{ color: "#ff9a9a", marginTop: 12 }}>{debateError}</p>}
            <div style={{ marginTop: 20, display: "grid", gap: 14 }}>
              {debate.map((d, i) => {
                const isVis = String(d.speaker || "").startsWith("Visitor");
                return (
                  <div key={i} style={{ background: isVis ? "#3a322b" : "#f5ead9", color: isVis ? "#f5ead9" : "#1a1512", padding: 16, borderRadius: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <strong style={{ textTransform: "uppercase" }}>{d.speaker}</strong>
                      {!isVis && <button onClick={() => speakBaritone(d.text)} style={{ background: "transparent", border: "1px solid #5c4f44", color: "#1a1512", borderRadius: 12, padding: "3px 10px", fontSize: 12, cursor: "pointer" }}>{t.listen}</button>}
                    </div>
                    <p style={{ margin: "6px 0 0", whiteSpace: "pre-wrap" }}>{d.text}</p>
                    {renderTranslate("deb_" + i, d.text, isVis)}
                  </div>
                );
              })}
            </div>
          </section>
        )}
        {tab === "one" && (
          <section style={secStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ marginTop: 0 }}>{t.one}</h2>
              {oneChat.length > 0 && <button onClick={() => { stopVoice(); setOneChat([]); }} style={{ background: "transparent", color: "#e8d5b7", border: "1px solid #5c4f44", borderRadius: 14, padding: "6px 12px", cursor: "pointer" }}>{t.clearBtn}</button>}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
              {Object.keys(guestFn).map((g) => (
                <button key={g} onClick={() => { setOneGuest(g); setOneChat([]); }} style={{ background: oneGuest === g ? "#e8d5b7" : "#3a322b", color: oneGuest === g ? "#1a1512" : "#f5ead9", padding: "9px 15px", borderRadius: 20, border: "none", cursor: "pointer", textTransform: "uppercase", fontWeight: oneGuest === g ? "bold" : "normal" }}>
                  {g}
                </button>
              ))}
            </div>
            <p style={{ opacity: 0.85, fontStyle: "italic" }}>{guestLabel[oneGuest]}</p>
            <div style={{ display: "grid", gap: 12, margin: "16px 0" }}>
              {oneChat.map((c, i) => (
                <div key={i} style={{ background: c.speaker === "You" ? "#3a322b" : "#f5ead9", color: c.speaker === "You" ? "#f5ead9" : "#1a1512", padding: 14, borderRadius: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ textTransform: "uppercase" }}>{c.speaker}</strong>
                    {c.speaker !== "You" && <button onClick={() => speakBaritone(c.text)} style={{ background: "transparent", border: "1px solid #5c4f44", color: "#1a1512", borderRadius: 12, padding: "3px 10px", fontSize: 12, cursor: "pointer" }}>{t.listen}</button>}
                  </div>
                  <p style={{ margin: "6px 0 0", whiteSpace: "pre-wrap" }}>{c.text}</p>
                  {renderTranslate("one_" + i, c.text, c.speaker === "You")}
                </div>
              ))}
            </div>
            <input value={oneInput} onChange={(e) => setOneInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendOne()} placeholder={t.onePlaceholder} style={inputStyle} />
            <button onClick={() => sendOne()} disabled={oneLoading} style={btnGold}>{oneLoading ? "…" : t.send}</button>
          </section>
        )}

        {tab === "hall" && (
          <section style={secStyle}>
            <h2 style={{ marginTop: 0 }}>{t.hall}</h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginBottom: 16 }}>
              <label style={btnGold}>
                {t.upload}
                <input type="file" accept="image/*" onChange={(e) => uploadToBucket(e, "image/jpeg")} style={{ display: "none" }} />
              </label>
              <button onClick={askGuide} disabled={guideLoading} style={{ ...btnGold, background: "#f5ead9" }}>{guideLoading ? "…" : t.guide}</button>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: "auto" }}>
                <span style={{ fontSize: 13 }}>1-on-1:</span>
                <select value={chosenGuestForArt} onChange={(e) => setChosenGuestForArt(e.target.value)} style={{ padding: "7px 12px", borderRadius: 14, background: "#f5ead9", color: "#1a1512", fontWeight: "bold", border: "none" }}>
                  <option value="ais">AIS</option>
                  <option value="sartre">SARTRE</option>
                  <option value="cioran">CIORAN</option>
                  <option value="beckett">BECKETT</option>
                  <option value="moonjae">MOON JAE</option>
                </select>
              </div>
            </div>
            {visionLoading && <p style={{ color: "#e8d5b7", fontStyle: "italic" }}>👁️ Guests are observing "{visionLoading}" closely…</p>}
            {guideOut && <div style={{ background: "#f5ead9", color: "#1a1512", padding: 16, borderRadius: 14, marginBottom: 20, whiteSpace: "pre-wrap" }}>{guideOut}</div>}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16, marginBottom: 28 }}>
              {hall.map((h, i) => (
                <div key={i} style={{ background: "#f5ead9", borderRadius: 14, overflow: "hidden", color: "#1a1512" }}>
                  <img src={h.url} alt={h.cleanTitle} style={{ width: "100%", height: 165, objectFit: "cover" }} />
                  <p style={{ padding: "10px 12px 4px", margin: 0, fontWeight: "bold" }}>{h.cleanTitle}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: 10 }}>
                    <button onClick={() => bringToFullTable(h.cleanTitle, "", h.url)} style={{ background: "#1a1512", color: "#f5ead9", padding: "6px 11px", borderRadius: 16, border: "none", cursor: "pointer", fontSize: 12 }}>{t.discussTable}</button>
                    <button onClick={() => bringToOneOnOne(h.cleanTitle, "", h.url)} style={{ background: "#4a3b2c", color: "#f5ead9", padding: "6px 11px", borderRadius: 16, border: "none", cursor: "pointer", fontSize: 12 }}>{t.discussOne} ({chosenGuestForArt.toUpperCase()})</button>
                    {isAdmin && <button onClick={() => deleteFromBucket(h.name)} style={{ background: "#c0392b", color: "#fff", padding: "6px 10px", borderRadius: 16, border: "none", cursor: "pointer", fontSize: 12 }}>×</button>}
                  </div>
                </div>
              ))}
            </div>
                        <hr style={{ borderColor: "#5c4f44", margin: "24px 0" }} />
            <h3>{t.salonShareTitle}</h3>
            <div style={{ background: "#1f1915", padding: 16, borderRadius: 14, marginBottom: 20 }}>
              <input value={artAuthor} onChange={(e) => setArtAuthor(e.target.value)} placeholder={t.name} style={inputStyle} />
              <input value={artTitle} onChange={(e) => setArtTitle(e.target.value)} placeholder={t.workTitle} style={inputStyle} />
              <textarea rows={4} value={artContent} onChange={(e) => setArtContent(e.target.value)} placeholder={t.workContent} style={{ ...inputStyle, resize: "vertical" }} />
              <button onClick={publishArtwork} style={btnGold}>{t.publishWork}</button>
            </div>
            <div style={{ display: "grid", gap: 16 }}>
              {artworks.map((work) => (
                <div key={work.id} style={{ background: "#1f1915", padding: 18, borderRadius: 14, border: "1px solid #3d332b" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <strong style={{ fontSize: 18, color: "#e8d5b7" }}>{work.title}</strong>
                      <span style={{ opacity: 0.75, fontSize: 13, marginLeft: 10 }}>by {work.author_name}</span>
                    </div>
                    {isAdmin && <button onClick={() => deleteArtwork(work.id)} style={{ background: "#c0392b", color: "#fff", border: "none", borderRadius: 12, padding: "4px 10px", cursor: "pointer", fontSize: 12 }}>× Delete</button>}
                  </div>
                  <p style={{ whiteSpace: "pre-wrap", margin: "10px 0" }}>{work.content}</p>
                  {renderTranslate("work_" + work.id, work.content, true)}
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "12px 0" }}>
                    <button onClick={() => bringToFullTable(work.title, work.content)} style={{ ...btnGold, padding: "7px 14px", fontSize: 13 }}>{t.discussTable}</button>
                    <button onClick={() => bringToOneOnOne(work.title, work.content)} style={{ ...btnGold, background: "#3a322b", color: "#f5ead9", border: "1px solid #e8d5b7", padding: "7px 14px", fontSize: 13 }}>{t.discussOne} ({chosenGuestForArt.toUpperCase()})</button>
                    <button onClick={() => requestAisGuidance(work)} disabled={guidanceLoadingId === work.id} style={{ ...btnGold, background: "#4e6e58", color: "#fff", padding: "7px 14px", fontSize: 13 }}>{guidanceLoadingId === work.id ? "…" : t.askGuidance}</button>
                  </div>
                  {work.ais_guidance && <div style={{ marginTop: 10, padding: 14, background: "#26201b", borderLeft: "4px solid #4e6e58", borderRadius: 10, whiteSpace: "pre-wrap" }}>{work.ais_guidance}</div>}
                  <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #332a23" }}>
                    {(commentsByWork[work.id] || []).map((c) => (
                      <div key={c.id} style={{ background: "#261f1a", padding: "8px 12px", borderRadius: 10, marginBottom: 8, fontSize: 14 }}>
                        <strong style={{ color: "#e8d5b7" }}>{c.author_name}:</strong> {c.message}
                        {renderTranslate("com_" + c.id, c.message, true)}
                      </div>
                    ))}
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
                      <input value={commentAuthor} onChange={(e) => setCommentAuthor(e.target.value)} placeholder={t.name} style={{ ...inputStyle, width: 150, marginBottom: 0, padding: "8px 10px", fontSize: 13 }} />
                      <input value={commentInputs[work.id] || ""} onChange={(e) => setCommentInputs((prev) => ({ ...prev, [work.id]: e.target.value }))} onKeyDown={(e) => e.key === "Enter" && postSalonComment(work.id)} placeholder={t.commentPlaceholder} style={{ ...inputStyle, flex: 1, marginBottom: 0, padding: "8px 12px", fontSize: 14 }} />
                      <button onClick={() => postSalonComment(work.id)} style={{ ...btnGold, padding: "8px 14px", borderRadius: 10 }}>{t.replyBtn}</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "songs" && (
          <section style={secStyle}>
            <h2 style={{ marginTop: 0 }}>{t.songs}</h2>
            <label style={{ display: "block", marginBottom: 6, fontSize: 14 }}>{t.styleLabel}</label>
            <input value={songStyle} onChange={(e) => setSongStyle(e.target.value)} style={inputStyle} />
            <label style={{ display: "block", marginBottom: 6, fontSize: 14 }}>{t.lyricsLabel}</label>
            <textarea rows={4} value={songLyrics} onChange={(e) => setSongLyrics(e.target.value)} placeholder="Write or paste verses for Baritone first-sight singing..." style={{ ...inputStyle, resize: "vertical" }} />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <button onClick={playSinger} disabled={singerLoading || !songLyrics.trim()} style={btnGold}>{singerLoading ? "Singing…" : "▶ " + t.play}</button>
              {songLyrics.trim() && renderTranslate("baritone_lyr", songLyrics, true)}
            </div>
            {singerOut && <div style={{ background: "#f5ead9", color: "#1a1512", padding: 14, borderRadius: 14, marginTop: 14 }}>{String(singerOut)}</div>}
            <hr style={{ borderColor: "#5c4f44", margin: "24px 0" }} />

            <h3 style={{ marginTop: 0 }}>🎤 YouTube Karaoke & Cafe Music</h3>
            <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
              <input value={ytQuery} onChange={(e) => setYtQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && searchYoutubeSong()} placeholder={t.ytSearchPlaceholder} style={{ ...inputStyle, flex: 1, marginBottom: 0 }} />
              <button onClick={searchYoutubeSong} disabled={ytLoading} style={btnGold}>{ytLoading ? "…" : t.ytBtn}</button>
            </div>
            {ytLyrics && (
              <div style={{ background: "#1f1915", padding: 16, borderRadius: 14, whiteSpace: "pre-wrap", marginBottom: 16 }}>
                {ytLyrics}
                {renderTranslate("yt_lyr", ytLyrics, true)}
              </div>
            )}
            <hr style={{ borderColor: "#5c4f44", margin: "24px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <h3 style={{ margin: 0 }}>{t.jukeboxTitle}</h3>
              <label style={{ ...btnGold, background: "#f5ead9" }}>
                {t.uploadSongBtn}
                <input type="file" accept="audio/*" onChange={(e) => uploadToBucket(e, "audio/mpeg")} style={{ display: "none" }} />
              </label>
            </div>
            <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
              {uploadedSongs.map((s, i) => (
                <div key={i} style={{ background: "#3a322b", padding: 14, borderRadius: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                    <strong>{s.title}</strong>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => { setYtVideoId(""); setYtSearchFallback(""); setAudioUrl(""); setBgTrack(s); }} style={{ ...btnGold, padding: "4px 12px", fontSize: 12 }}>{t.playInCafe}</button>
                      {isAdmin && <button onClick={() => deleteFromBucket(s.name)} style={{ background: "#c0392b", color: "#fff", border: "none", borderRadius: 12, padding: "4px 10px", cursor: "pointer", fontSize: 12 }}>× Delete</button>}
                    </div>
                  </div>
                  <audio controls src={s.url} style={{ width: "100%" }} />
                </div>
              ))}
              {!uploadedSongs.length && <p style={{ opacity: 0.75, fontSize: 14 }}>No recordings uploaded yet — upload MP3/WAV tracks to share in the cafe!</p>}
            </div>
          </section>
        )}

        {tab === "books" && (
          <section style={secStyle}>
            <h2 style={{ marginTop: 0 }}>{t.booksTitle}</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {CAFE_BOOKS.map((b, i) => (
                <div key={i} style={{ background: "#1f1915", padding: 16, borderRadius: 14, borderLeft: "4px solid #e8d5b7" }}>
                  <strong style={{ fontSize: 18, color: "#e8d5b7" }}>{b.title}</strong>
                  <span style={{ opacity: 0.8, marginLeft: 8 }}>— {b.author}</span>
                  <p style={{ margin: "8px 0 10px" }}>{b.note}</p>
                  {renderTranslate("book_" + i, b.note, true)}
                  <button onClick={() => bringToFullTable(b.title + " (" + b.author + ")", b.note)} style={{ ...btnGold, background: "#3a322b", color: "#f5ead9", border: "1px solid #e8d5b7", padding: "6px 14px", fontSize: 13, marginTop: 8 }}>{t.discussTable}</button>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "games" && (
          <section style={secStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
              <h2 style={{ marginTop: 0 }}>{t.riddleTitle}</h2>
              {riddles.length > 1 && (
                <button onClick={() => { setRiddleIdx((riddleIdx + 1) % riddles.length); setRiddleGuess(""); setRiddleTries(0); setRiddleFeedback(""); }} style={{ ...btnGold, background: "#3a322b", color: "#f5ead9", border: "1px solid #e8d5b7", padding: "6px 14px", fontSize: 13 }}>{t.nextRiddle}</button>
              )}
            </div>
            <p style={{ fontSize: 13, opacity: 0.75, marginTop: -4 }}>Riddle by {curRiddle.author_name || "Guest"} ({riddleIdx + 1}/{Math.max(riddles.length, 1)})</p>
            <p style={{ fontSize: 18, fontStyle: "italic", background: "#1f1915", padding: 16, borderRadius: 14 }}>“{curRiddle.question}”</p>
            {renderTranslate("rid_" + curRiddle.id, curRiddle.question, true)}
            <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
              <input value={riddleGuess} onChange={(e) => setRiddleGuess(e.target.value)} onKeyDown={(e) => e.key === "Enter" && checkRiddle()} placeholder={t.riddlePlaceholder} style={{ ...inputStyle, flex: 1, marginBottom: 0 }} />
              <button onClick={checkRiddle} style={btnGold}>{t.riddleCheck}</button>
              {riddleTries >= 3 && <button onClick={() => setRiddleFeedback("💡 Answer: " + curRiddle.answer)} style={{ ...btnGold, background: "#4e6e58", color: "#fff" }}>{t.showAnswer}</button>}
            </div>
            {riddleFeedback && <p style={{ marginTop: 14, color: "#e8d5b7", fontWeight: "bold" }}>{riddleFeedback}</p>}
            <hr style={{ borderColor: "#5c4f44", margin: "24px 0" }} />
            <h3>✍️ {t.addRiddleTitle}</h3>
            <input value={newRiddleAuthor} onChange={(e) => setNewRiddleAuthor(e.target.value)} placeholder={t.name} style={inputStyle} />
            <input value={newRiddleQ} onChange={(e) => setNewRiddleQ(e.target.value)} placeholder={t.riddleQPh} style={inputStyle} />
            <input value={newRiddleA} onChange={(e) => setNewRiddleA(e.target.value)} placeholder={t.riddleAPh} style={inputStyle} />
            <button onClick={addRiddle} style={btnGold}>{t.postRiddle}</button>
          </section>
        )}

        {tab === "wall" && (
          <section style={secStyle}>
            <h2 style={{ marginTop: 0 }}>{t.wall}</h2>
            <input value={wallName} onChange={(e) => setWallName(e.target.value)} placeholder={t.name} style={inputStyle} />
            <input value={wallMsg} onChange={(e) => setWallMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && postWall()} placeholder={t.message} style={inputStyle} />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button onClick={postWall} style={btnGold}>{t.post}</button>
              <button onClick={loadWall} style={{ ...btnGold, background: "#3a322b", color: "#f5ead9" }}>{t.refresh}</button>
            </div>
            {wallLoading && <p style={{ opacity: 0.7, marginTop: 14 }}>Loading wall…</p>}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16, marginTop: 22 }}>
              {wall.map((w, i) => (
                <div key={w.id || i} style={{ background: NOTE_COLORS[i % NOTE_COLORS.length], color: "#1a1512", padding: 16, borderRadius: 6, boxShadow: "0 4px 10px rgba(0,0,0,0.35)", transform: i % 2 === 0 ? "rotate(-1deg)" : "rotate(1deg)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong>{w.name}</strong>
                    {isAdmin && w.id && <button onClick={() => deleteWall(w.id)} style={{ background: "transparent", color: "#c0392b", border: "none", fontWeight: "bold", cursor: "pointer", fontSize: 16 }}>×</button>}
                  </div>
                  <p style={{ margin: "8px 0 0", whiteSpace: "pre-wrap" }}>{w.message}</p>
                  {renderTranslate("wall_" + (w.id || i), w.message, false)}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

