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

const UI = {
  en: {
    title: "Sartre's Guests · Art's Caffe",
    tag: "No gossip. Only ideas",
    debate: "🪑 Full Table",
    one: "☕ 1-on-1",
    songs: "🎵 Songs / Baritone",
    hall: "🎨 Hall Art & Salon",
    books: "📚 Books",
    games: "🎲 Games",
    wall: "🕯️ Wall — I was here",
    theme: "Theme",
    visitor: "Your reply (visitor)",
    send: "Send",
    continueBtn: "Continue Table Dialogue →",
    clearBtn: "Clear",
    name: "Your name",
    message: "Leave a note on the cafe wall...",
    post: "Stick Note to Wall",
    refresh: "Refresh Wall",
    guide: "🧭 AIS Guide",
    upload: "🖼️ Upload Art",
    discussTable: "🪑 Bring to Full Table",
    discussOne: "☕ 1-on-1 with Guest",
    play: "Sing at First Sight",
    translating: "Translating...",
    listen: "🔊 Baritone Voice",
    stopVoice: "🔇 Mute",
    welcomeVoice: "Welcome to Sartre's Guests, Art's Caffe. No gossip, only ideas. Pull up a chair.",
    firstSightSub: "Write your own lyrics and musical style for Baritone Voice, search a song on YouTube, or upload your recording to the Cafe Jukebox.",
    styleLabel: "Musical Style / Tempo:",
    lyricsLabel: "Lyrics to Sing (First Sight):",
    ytSearchPlaceholder: "Search a song or lyrics for YouTube karaoke...",
    ytBtn: "Find Song & Lyrics",
    jukeboxTitle: "Cafe Jukebox — Original Recordings",
    uploadSongBtn: "🎵 Upload Your Song",
    salonShareTitle: "Artist Salon — Share Writing, Poems, or Concept Works",
    workTitle: "Work title",
    workContent: "Paste poem, lyrics, philosophy note, or artwork description...",
    publishWork: "Share in Salon",
    askGuidance: "🧭 AIS Guidance (Schools & Residencies)",
    commentPlaceholder: "Add a salon reflection...",
    replyBtn: "Reply",
    booksTitle: "Existentialist & Artistic Library",
    riddleTitle: "Midnight Café Riddle",
    riddleQ: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
    riddlePlaceholder: "Your answer...",
    riddleCheck: "Check",
    riddleRight: "Lucid answer! Even Cioran nods quietly from his corner: a Map.",
    riddleWrong: "Not quite — look closer through the smoke of the café and try again.",
  },
  ro: {
    title: "Oaspeții lui Sartre · Art's Caffe",
    tag: "Fără bârfe. Doar idei",
    debate: "🪑 Masa Rotundă",
    one: "☕ 1-la-1",
    songs: "🎵 Cântece / Bariton",
    hall: "🎨 Sala de Artă & Salon",
    books: "📚 Cărți",
    games: "🎲 Jocuri",
    wall: "🕯️ Perete — Am fost aici",
    theme: "Temă",
    visitor: "Replica ta (vizitator)",
    send: "Trimite",
    continueBtn: "Continuă Dialogul la Masă →",
    clearBtn: "Șterge",
    name: "Numele tău",
    message: "Lasă un bilețel pe peretele cafenelei...",
    post: "Lipește pe Perete",
    refresh: "Reîncarcă Peretele",
    guide: "🧭 Ghid AIS",
    upload: "🖼️ Încarcă Artă",
    discussTable: "🪑 Adu la Masa Rotundă",
    discussOne: "☕ 1-la-1 cu un Oaspete",
    play: "Cântă la Prima Vedere",
    translating: "Se traduce...",
    listen: "🔊 Voce Bariton",
    stopVoice: "🔇 Oprește",
    welcomeVoice: "Bun venit la Oaspeții lui Sartre, Art's Caffe. Fără bârfe, doar idei. Ia loc la masă.",
    firstSightSub: "Scrie propriile versuri și stilul muzical pentru Bariton, caută o piesă pe YouTube sau încarcă înregistrarea ta în Jukebox.",
    styleLabel: "Stil Muzical / Tempo:",
    lyricsLabel: "Versuri de Cântat (la prima vedere):",
    ytSearchPlaceholder: "Caută un cântec sau versuri pentru YouTube karaoke...",
    ytBtn: "Caută Cântec & Versuri",
    jukeboxTitle: "Jukebox Cafenea — Înregistrări Originale",
    uploadSongBtn: "🎵 Încarcă Melodia Ta",
    salonShareTitle: "Salonul Artiștilor — Publică Poezie, Versuri sau Concepte",
    workTitle: "Titlul lucrării",
    workContent: "Lipește un poem, versuri, gând filosofic sau descrierea lucrării...",
    publishWork: "Publică în Salon",
    askGuidance: "🧭 Îndrumare AIS (Școli & Rezidențe)",
    commentPlaceholder: "Adaugă o reflecție în salon...",
    replyBtn: "Răspunde",
    booksTitle: "Biblioteca Existențialistă & Artistică",
    riddleTitle: "Ghicitoarea de la Miezul Nopții",
    riddleQ: "Am orașe, dar nu am case. Am munți, dar nu am copaci. Am ape, dar nu am pești. Ce sunt?",
    riddlePlaceholder: "Răspunsul tău...",
    riddleCheck: "Verifică",
    riddleRight: "Răspuns lucid! Până și Cioran aprobă tăcut din colțul lui: o Hartă.",
    riddleWrong: "Nu chiar — mai privește o dată prin aburul cafelei și încearcă din nou.",
  },
  el: {
    title: "Οι Καλεσμένοι του Σαρτρ · Art's Caffe",
    tag: "Χωρίς κουτσομπολιά. Μόνο ιδέες",
    debate: "🪑 Συζήτηση στο Τραπέζι",
    one: "☕ 1-προς-1",
    songs: "🎵 Τραγούδια / Βαρύτονος",
    hall: "🎨 Αίθουσα Τέχνης",
    books: "📚 Βιβλία",
    games: "🎲 Παιχνίδια",
    wall: "🕯️ Τοίχος — Ήμουν εδώ",
    theme: "Θέμα",
    visitor: "Η απάντησή σου (επισκέπτης)",
    send: "Αποστολή",
    continueBtn: "Συνέχεια Συζήτησης →",
    clearBtn: "Καθαρισμός",
    name: "Το όνομά σου",
    message: "Άφησε ένα σημείωμα στον τοίχο του καφέ...",
    post: "Κόλλησε στον Τοίχο",
    refresh: "Ανανέωση Τοίχου",
    guide: "🧭 Οδηγός AIS",
    upload: "🖼️ Ανέβασμα Έργου",
    discussTable: "🪑 Στο Τραπέζι",
    discussOne: "☕ 1-προς-1",
    play: " τραγούδι",
    translating: "Μετάφραση...",
    listen: "🔊 Βαρύτονος",
    stopVoice: "🔇 Σίγαση",
    welcomeVoice: "Καλώς ήρθατε στο Art's Caffe. Μόνο ιδέες.",
  },
  fr: {
    title: "Les Invités de Sartre · Art's Caffe",
    tag: "Pas de commérages. Seulement des idées",
    debate: "🪑 Table Ronde",
    one: "☕ Tête-à-tête",
    songs: "🎵 Chansons / Baryton",
    hall: "🎨 Salle d'Art & Salon",
    books: "📚 Livres",
    games: "🎲 Jeux",
    wall: "🕯️ Mur — J'étais ici",
    theme: "Thème",
    visitor: "Votre réplique (visiteur)",
    send: "Envoyer",
    continueBtn: "Continuer le Dialogue →",
    clearBtn: "Effacer",
    name: "Votre nom",
    message: "Laissez un mot sur le mur du café...",
    post: "Coller au Mur",
    refresh: "Actualiser",
    guide: "🧭 Guide AIS",
    upload: "🖼️ Publier un Art",
    discussTable: "🪑 À la Table Ronde",
    discussOne: "☕ Tête-à-tête",
    play: "Chanter à première vue",
    translating: "Traduction...",
    listen: "🔊 Voix Baryton",
    stopVoice: "🔇 Muet",
    welcomeVoice: "Bienvenue chez les Invités de Sartre, Art's Caffe. Seulement des idées.",
  },
  es: {
    title: "Los Invitados de Sartre · Art's Caffe",
    tag: "Sin chismes. Solo ideas",
    debate: "🪑 Mesa Redonda",
    one: "☕ 1-a-1",
    songs: "🎵 Canciones / Barítono",
    hall: "🎨 Sala de Arte",
    books: "📚 Libros",
    games: "🎲 Juegos",
    wall: "🕯️ Muro — Estuve aquí",
    theme: "Tema",
    visitor: "Tu respuesta (visitante)",
    send: "Enviar",
    continueBtn: "Continuar Diálogo →",
    clearBtn: "Limpiar",
    name: "Tu nombre",
    message: "Deja una nota en el muro del café...",
    post: "Pegar en el Muro",
    refresh: "Actualizar",
    guide: "🧭 Guía AIS",
    upload: "🖼️ Subir Arte",
    discussTable: "🪑 A la Mesa",
    discussOne: "☕ 1-a-1",
    play: "Cantar",
    translating: "Traduciendo...",
    listen: "🔊 Barítono",
    stopVoice: "🔇 Silencio",
    welcomeVoice: "Bienvenido a Art's Caffe. Sin chismes, solo ideas.",
  },
  de: {
    title: "Sartres Gäste · Art's Caffe",
    tag: "Kein Klatsch. Nur Ideen",
    debate: "🪑 Tafelrunde",
    one: "☕ 1-zu-1",
    songs: "🎵 Lieder / Bariton",
    hall: "🎨 Kunsthalle",
    books: "📚 Bücher",
    games: "🎲 Spiele",
    wall: "🕯️ Wand — Ich war hier",
    theme: "Thema",
    visitor: "Deine Antwort (Besucher)",
    send: "Senden",
    continueBtn: "Dialog fortsetzen →",
    clearBtn: "Löschen",
    name: "Dein Name",
    message: "Hinterlasse eine Notiz an der Café-Wand...",
    post: "An die Wand heften",
    refresh: "Aktualisieren",
    guide: "🧭 AIS Guide",
    upload: "🖼️ Kunst hochladen",
    discussTable: "🪑 Zur Tafelrunde",
    discussOne: "☕ 1-zu-1",
    play: "Singen",
    translating: "Übersetzen...",
    listen: "🔊 Bariton",
    stopVoice: "🔇 Stumm",
    welcomeVoice: "Willkommen in Sartres Gäste, Art's Caffe. Nur Ideen.",
  },
  pt: {
    title: "Convidados de Sartre · Art's Caffe",
    tag: "Sem fofocas. Apenas ideias",
    debate: "🪑 Mesa Redonda",
    one: "☕ 1-a-1",
    songs: "🎵 Canções / Barítono",
    hall: "🎨 Galeria & Salão",
    books: "📚 Livros",
    games: "🎲 Jogos",
    wall: "🕯️ Mural — Eu estive aqui",
    theme: "Tema",
    visitor: "Sua resposta (visitante)",
    send: "Enviar",
    continueBtn: "Continuar Diálogo →",
    clearBtn: "Limpar",
    name: "Seu nome",
    message: "Deixe um bilhete na parede do café...",
    post: "Colar na Parede",
    refresh: "Atualizar",
    guide: "🧭 Guia AIS",
    upload: "🖼️ Enviar Arte",
    discussTable: "🪑 Levar à Mesa",
    discussOne: "☕ 1-a-1",
    play: "Cantar",
    translating: "Traduzindo...",
    listen: "🔊 Barítono",
    stopVoice: "🔇 Mudo",
    welcomeVoice: "Bem-vindo ao Art's Caffe. Apenas ideias.",
  },
  ko: {
    title: "사르트르의 손님들 · Art's Caffe",
    tag: "가십은 없습니다. 오직 사유만",
    debate: "🪑 원탁 토론",
    one: "☕ 1대1 대화",
    songs: "🎵 노래 / 바리톤",
    hall: "🎨 아트 홀 & 살롱",
    books: "📚 서재",
    games: "🎲 게임",
    wall: "🕯️ 벽 — 내가 여기 있었다",
    theme: "주제",
    visitor: "방문자의 답변",
    send: "보내기",
    continueBtn: "토론 이어가기 →",
Use code with caution.
clearBtn: "지우기",
name: "이름",
message: "카페 벽에 메모를 남기세요...",
post: "벽에 붙이기",
refresh: "새로고침",
guide: "🧭 AIS 가이드",
upload: "🖼️ 작품 업로드",
discussTable: "🪑 원탁으로 가져가기",
discussOne: "☕ 1대1 대화",
play: "노래하기",
translating: "번역 중...",
listen: "🔊 바리톤 음성",
stopVoice: "🔇 음소거",
welcomeVoice: "사르트르의 손님들, 아트 카페에 오신 것을 환영합니다.",
},
zh: {
title: "萨特的客人们 · Art's Caffe",
tag: "没有八卦，只有思想",
debate: "🪑 圆桌辩论",
one: "☕ 一对一",
songs: "🎵 歌曲 / 男中音",
hall: "🎨 艺术厅与沙龙",
books: "📚 书籍",
games: "🎲 游戏",
wall: "🕯️ 留言墙 — 我来过",
theme: "主题",
visitor: "你的回应（访客）",
send: "发送",
continueBtn: "继续圆桌对话 →",
clearBtn: "清空",
name: "你的名字",
message: "在咖啡馆墙上留下一张便条...",
post: "贴到墙上",
refresh: "刷新留言墙",
guide: "🧭 AIS 指南",
upload: "🖼️ 上传作品",
discussTable: "🪑 带到圆桌讨论",
discussOne: "☕ 一对一讨论",
play: "视唱演绎",
translating: "翻译中...",
listen: "🔊 男中音朗读",
stopVoice: "🔇 静音",
welcomeVoice: "欢迎来到萨特的客人们艺术咖啡馆。没有八卦，只有思想。",
},
};
const CAFE_BOOKS = [
{ title: "Being and Nothingness", author: "Jean-Paul Sartre", note: "Freedom, bad faith, and the weight of human choice at every cafe table." },
{ title: "On the Heights of Despair", author: "Emil Cioran", note: "Written in sleepless nights — lucid melancholy and the strange joy of pessimism." },
{ title: "Waiting for Godot", author: "Samuel Beckett", note: "Two voices, an empty road, silence, and the art of waiting." },
{ title: "The Trouble with Being Born", author: "Emil Cioran", note: "Sharp midnight aphorisms best read over a cold espresso." },
{ title: "Nausea", author: "Jean-Paul Sartre", note: "When everyday objects suddenly reveal raw existence without masks." },
];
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
.replace(/*/g, "")
.trim();
}
const NOTE_COLORS = ["#f6e58d", "#ffbe76", "#badc58", "#dff9fb", "#f8a5c2"];
export default function App() {
const [lang, setLang] = useState("en");
const [tab, setTab] = useState("debate");
const [theme, setTheme] = useState("A quiet midnight coffee and the meaning of existence");
const [visitor, setVisitor] = useState("");
const [history, setHistory] = useState([]);
const [debate, setDebate] = useState([]);
const [loadingDebate, setLoadingDebate] = useState(false);
const [debateError, setDebateError] = useState("");
const [oneGuest, setOneGuest] = useState("ais");
const [oneInput, setOneInput] = useState("");
const [oneChat, setOneChat] = useState([]);
const [oneLoading, setOneLoading] = useState(false);
// Songs / Baritone (clean — no empty placeholder song titles)
const [songStyle, setSongStyle] = useState("Low male baritone, warm, close-mic cafe ballad, felt piano and cello");
const [songLyrics, setSongLyrics] = useState("");
const [singerOut, setSingerOut] = useState(null);
const [audioUrl, setAudioUrl] = useState("");
const [singerLoading, setSingerLoading] = useState(false);
// YouTube Karaoke Finder (from new version)
const [ytQuery, setYtQuery] = useState("");
const [ytLyrics, setYtLyrics] = useState("");
const [ytVideoId, setYtVideoId] = useState("");
const [ytLoading, setYtLoading] = useState(false);
// Hall Art (Storage images) + Artist Salon (Written works + comments + AIS guidance)
const [hall, setHall] = useState([]);
const [uploadedSongs, setUploadedSongs] = useState([]);
const [chosenGuestForArt, setChosenGuestForArt] = useState("ais");
const [guideOut, setGuideOut] = useState("");
const [guideLoading, setGuideLoading] = useState(false);
const [artworks, setArtworks] = useState([]);
const [artAuthor, setArtAuthor] = useState("");
const [artTitle, setArtTitle] = useState("");
const [artContent, setArtContent] = useState("");
const [commentsByWork, setCommentsByWork] = useState({});
const [commentAuthor, setCommentAuthor] = useState("");
const [commentInputs, setCommentInputs] = useState({});
const [guidanceLoadingId, setGuidanceLoadingId] = useState(null);
// Riddle Game
const [riddleGuess, setRiddleGuess] = useState("");
const [riddleFeedback, setRiddleFeedback] = useState("");
// Wall — I was here
const [wall, setWall] = useState([]);
const [wallName, setWallName] = useState("");
const [wallMsg, setWallMsg] = useState("");
const [wallLoading, setWallLoading] = useState(false);
const [translating, setTranslating] = useState(false);
const [isAdmin, setIsAdmin] = useState(false);
const [voiceWelcomed, setVoiceWelcomed] = useState(false);
const t = { ...UI.en, ...(UI[lang] || {}) };
// Warm male baritone speech helper
function speakBaritone(textToSpeak) {
if (typeof window === "undefined" || !("speechSynthesis" in window) || !textToSpeak) return;
window.speechSynthesis.cancel();
const utter = new SpeechSynthesisUtterance(textToSpeak);
const voices = window.speechSynthesis.getVoices();
const langPrefix = lang === "zh" ? "zh" : lang === "ko" ? "ko" : lang === "el" ? "el" : lang;
const maleKeywords = /daniel|david|george|alex|thomas|guy|mark|paul|arthur|oliver|male|man|baritone|andrei|ionut|nicolas|jorge/i;
const femaleKeywords = /female|woman|zira|samantha|victoria|karen|fiona|moira|tessa|hazel|susan|helena|ioana|alina/i;
const matchingLang = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
const pool = matchingLang.length ? matchingLang : voices;
const chosenVoice =
pool.find((v) => maleKeywords.test(v.name) && !femaleKeywords.test(v.name)) ||
pool.find((v) => !femaleKeywords.test(v.name)) ||
pool[0];
if (chosenVoice) utter.voice = chosenVoice;
utter.pitch = 0.78;
utter.rate = 0.92;
window.speechSynthesis.speak(utter);
}
function stopVoice() {
if (typeof window !== "undefined" && "speechSynthesis" in window) {
window.speechSynthesis.cancel();
}
}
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
const res = await fetch(${SUPABASE_URL}/functions/v1/${name}, {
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
throw new Error(data?.error || data?.message || Function ${name} failed (${res.status}));
}
return data;
}
async function sendDebate(continueOnly = false, customTheme = null, customVisitor = null) {
setLoadingDebate(true);
setDebateError("");
const activeTheme = customTheme !== null ? customTheme : theme;
const currentVisitor = continueOnly ? "" : (customVisitor !== null ? customVisitor : visitor.trim());
if (!continueOnly && customVisitor === null) setVisitor("");
const styleHint =
"Natural cafe conversation: respond simply in character with a lucid, human thought—no self-introductions on greetings. React directly to what the other guests just said at the table and build a real existential dialogue together.";
try {
const data = await callFn("hyper-table", {
theme: activeTheme,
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
const m = line.match(/^(SARTRE|CIORAN|BECKETT|MOON\sJAE|MOONJAE|AIS):\s(.)$/i);
if (m) turns.push({ speaker: m[1], text: m[2] });
}
if (!turns.length) turns = [{ speaker: "Table", text: data.debate }];
} else if (data.text || data.answer || data.reply) {
const rawStr = String(data.text || data.answer || data.reply);
const lines = rawStr.split("\n");
for (const line of lines) {
const m = line.match(/^(SARTRE|CIORAN|BECKETT|MOON\sJAE|MOONJAE|AIS):\s*(.*)$/i);
if (m) turns.push({ speaker: m[1], text: m[2] });
}
if (!turns.length) turns = [{ speaker: "Table", text: rawStr }];
}
const cleaned = turns
.map((x) => ({ speaker: x.speaker, text: cleanText(x.text) }))
.filter((x) => x.text);
setDebate((prev) => [
...prev,
...(currentVisitor ? [{ speaker: "Visitor", text: currentVisitor }] : []),
...cleaned,
]);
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
ais: "AIS — warm, gently ironic observer tempering the midnight debates",
moonjae: "Moon Jae — 21st-century raw angst, searching for himself in the cafe mirror",
sartre: "Sartre — permanent host, sharp, attentive to freedom and choice",
cioran: "Cioran — insomniac, lucid, strangely joyful in his pessimism",
beckett: "Beckett — spare words, silence, quiet patience",
};
async function sendOne(overrideQuestion = null, overrideGuest = null) {
const activeGuest = overrideGuest || oneGuest;
const q = (overrideQuestion !== null ? overrideQuestion : oneInput).trim();
if (!q) return;
setOneLoading(true);
if (overrideQuestion === null) setOneInput("");
setOneChat((c) => [...c, { speaker: "You", text: q }]);
try {
const data = await callFn(guestFn[activeGuest], {
text: q,
question: q,
theme,
history: oneChat,
language: lang,
instruction:
"Reply naturally in character like sitting at a cafe table—keep greetings light and human, never reciting a biography.",
});
const firstItem = Array.isArray(data) ? data[0] : null;
const txt = cleanText(firstItem || data);
setOneChat((c) => [...c, { speaker: activeGuest, text: txt }]);
} catch (e) {
setOneChat((c) => [...c, { speaker: "Error", text: String(e.message || e) }]);
}
setOneLoading(false);
}
function bringToFullTable(workLabel, workDetails = "") {
const newTheme = Artwork in Hall: ${workLabel};
const promptMsg = workDetails
? Let's discuss this work from the Hall Art Salon — "${workLabel}": ${workDetails}
: Let's discuss the visual artwork from the Hall Art gallery: "${workLabel}";
setTheme(newTheme);
setTab("debate");
sendDebate(false, newTheme, promptMsg);
}
function bringToOneOnOne(workLabel, workDetails = "") {
const g = chosenGuestForArt || "ais";
setOneGuest(g);
setOneChat([]);
setTab("one");
const q = workDetails
? I would like your reflection on this work from the Hall Art Salon — "${workLabel}": ${workDetails}
: I would like your reflection on this artwork from the Hall Art gallery: "${workLabel}".;
sendOne(q, g);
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
if (!songLyrics.trim()) return;
setSingerLoading(true);
setSingerOut(null);
if (audioUrl) {
URL.revokeObjectURL(audioUrl);
setAudioUrl("");
}
try {
const res = await fetch(${SUPABASE_URL}/functions/v1/hyper-singer, {
method: "POST",
headers,
body: JSON.stringify({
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
setSingerOut("▶ Singing at First Sight — Baritone Voice");
} else {
const raw = await res.text();
let parsed = {};
try {
parsed = JSON.parse(raw);
} catch {}
if (parsed?.audioUrl || parsed?.url) {
setAudioUrl(parsed.audioUrl || parsed.url);
setSingerOut("▶ Singing — Baritone Voice");
} else {
setSingerOut(cleanText(raw));
}
}
} catch (e) {
setSingerOut(String(e.message || e));
}
setSingerLoading(false);
}
async function searchYoutubeSong() {
if (!ytQuery.trim()) return;
setYtLoading(true);
setYtLyrics("");
setYtVideoId("");
try {
const data = await callFn("hyper-ais", {
question: ytQuery.trim(),
mode: "song",
language: lang,
});
setYtLyrics(data?.answer || data?.reply || "");
if (data?.videoId) setYtVideoId(data.videoId);
} catch (e) {
setYtLyrics(String(e.message || e));
}
setYtLoading(false);
}
const isAudioFile = (name = "") => /.(mp3|wav|ogg|m4a|aac|flac)$/i.test(name);
async function loadHall() {
try {
const res = await fetch(${SUPABASE_URL}/storage/v1/object/list/hall-art, {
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
cleanTitle: f.name.replace(/^\d+-/, "").replace(/.[^/.]+$/, "").replace(//g, " "),
url: ${SUPABASE_URL}/storage/v1/object/public/hall-art/${encodeURIComponent(f.name)},
}))
);
setUploadedSongs(
files
.filter((f) => f.name && !f.name.startsWith(".") && isAudioFile(f.name))
.map((f) => ({
name: f.name,
title: f.name.replace(/^\d+-/, "").replace(/.[^/.]+$/, "").replace(//g, " "),
url: ${SUPABASE_URL}/storage/v1/object/public/hall-art/${encodeURIComponent(f.name)},
}))
);
} catch {}
}
async function uploadHall(e) {
const file = e.target.files ? e.target.files[0] : null;
if (!file) return;
const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "");
const fileName = ${Date.now()}-${safeName};
await fetch(${SUPABASE_URL}/storage/v1/object/hall-art/${fileName}, {
method: "POST",
headers: {
apikey: ANON_KEY,
Authorization: Bearer ${ANON_KEY},
"Content-Type": file.type,
},
body: file,
});
loadHall();
}
async function deleteHall(name) {
try {
await fetch(${SUPABASE_URL}/storage/v1/object/hall-art/${encodeURIComponent(name)}, {
method: "DELETE",
headers: { apikey: ANON_KEY, Authorization: Bearer ${ANON_KEY} },
});
loadHall();
} catch {}
}
async function uploadSong(e) {
const file = e.target.files ? e.target.files[0] : null;
if (!file) return;
const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "");
const fileName = ${Date.now()}-${safeName};
const res = await fetch(${SUPABASE_URL}/storage/v1/object/hall-art/${fileName}, {
method: "POST",
headers: {
apikey: ANON_KEY,
Authorization: Bearer ${ANON_KEY},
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
await fetch(${SUPABASE_URL}/storage/v1/object/hall-art/${encodeURIComponent(name)}, {
method: "DELETE",
headers: { apikey: ANON_KEY, Authorization: Bearer ${ANON_KEY} },
});
loadHall();
} catch {}
}
async function askGuide() {
setGuideLoading(true);
try {
const data = await callFn("hyper-ais", {
question:
"Reflect warmly on the creative spirit of Art's Café and suggest real-world art schools, residencies, literary journals, or galleries where independent creators can share their work.",
language: lang,
});
setGuideOut(cleanText(data));
} catch (e) {
setGuideOut(String(e.message || e));
}
setGuideLoading(false);
}
// Salon artworks & multi-user discussions (from new version)
async function loadArtworks() {
try {
const [artRes, comRes] = await Promise.all([
fetch(${SUPABASE_URL}/rest/v1/artworks?select=*&order=created_at.desc&limit=50, { headers }),
fetch(${SUPABASE_URL}/rest/v1/salon_comments?select=*&order=created_at.asc&limit=200, { headers }),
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
await fetch(${SUPABASE_URL}/rest/v1/artworks, {
method: "POST",
headers: { ...headers, Prefer: "return=representation" },
body: JSON.stringify([
{
author_name: artAuthor.trim() || "Anonymous Guest",
title: artTitle.trim(),
content: artContent.trim(),
},
]),
});
setArtTitle("");
setArtContent("");
loadArtworks();
} catch {}
}
async function deleteArtwork(id) {
try {
await fetch(${SUPABASE_URL}/rest/v1/artworks?id=eq.${id}, {
method: "DELETE",
headers,
});
loadArtworks();
} catch {}
}
async function postSalonComment(workId) {
const msg = (commentInputs[workId] || "").trim();
if (!msg) return;
try {
await fetch(${SUPABASE_URL}/rest/v1/salon_comments, {
method: "POST",
headers: { ...headers, Prefer: "return=representation" },
body: JSON.stringify([
{
artwork_id: workId,
author_name: commentAuthor.trim() || "Cafe Guest",
message: msg,
},
]),
});
setCommentInputs((prev) => ({ ...prev, [workId]: "" }));
loadArtworks();
} catch {}
}
async function requestAisGuidance(work) {
setGuidanceLoadingId(work.id);
try {
const comments = (commentsByWork[work.id] || [])
.map((c) => ${c.author_name}: ${c.message})
.join(" | ");
const data = await callFn("hyper-ais", {
mode: "guidance",
language: lang,
artworkTitle: work.title,
artworkContent: work.content,
discussionSummary: comments || "No comments yet",
});
const guidanceText = data?.answer || data?.reply || "";
if (guidanceText) {
await fetch(${SUPABASE_URL}/rest/v1/artworks?id=eq.${work.id}, {
method: "PATCH",
headers,
body: JSON.stringify({ ais_guidance: guidanceText }),
});
loadArtworks();
}
} catch {}
setGuidanceLoadingId(null);
}
async function loadWall() {
setWallLoading(true);
try {
const res = await fetch(
${SUPABASE_URL}/rest/v1/wall_signatures?select=*&order=created_at.desc&limit=100,
{ headers }
);
const data = await res.json();
setWall(Array.isArray(data) ? data : []);
} catch {}
setWallLoading(false);
}
async function postWall() {
if (!wallName.trim() || !wallMsg.trim()) return;
try {
await fetch(${SUPABASE_URL}/rest/v1/wall_signatures, {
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
await fetch(${SUPABASE_URL}/rest/v1/wall_signatures?id=eq.${id}, {
method: "DELETE",
headers,
});
loadWall();
} catch {}
}
function checkRiddle() {
const g = riddleGuess.trim().toLowerCase();
if (!g) return;
if (
g.includes("map") ||
g.includes("hart") ||
g.includes("carte") ||
g.includes("mapa") ||
g.includes("karte") ||
g.includes("mappa") ||
g.includes("χάρτ") ||
g.includes("지도") ||
g.includes("地图") ||
g.includes("地圖") ||
g.includes("карт")
) {
setRiddleFeedback(t.riddleRight);
} else {
setRiddleFeedback(t.riddleWrong);
}
}
useEffect(() => {
loadWall();
loadHall();
loadArtworks();
}, []);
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
const ytEmbedSrc = ytVideoId ? ["https://www.", "youtube.com", "/embed/", ytVideoId].join("") : "";
return (
<div
onClick={() => {
if (!voiceWelcomed) {
setVoiceWelcomed(true);
speakBaritone(t.welcomeVoice);
}
}}
style={{
background: "#1a1512",
color: "#f5ead9",
minHeight: "100vh",
padding: "28px 20px",
fontFamily: "Georgia, serif",
lineHeight: 1.6,
}}
>
<div style={{ maxWidth: 980, margin: "0 auto" }}>
<h1 style={{ margin: 0, fontSize: 30 }}>{t.title}
{t.tag}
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

))}
<button
onClick={stopVoice}
title="Stop Voice"
style={{
background: "transparent",
color: "#e8d5b7",
border: "1px solid #5c4f44",
padding: "6px 10px",
borderRadius: 20,
cursor: "pointer",
}}
>
{t.stopVoice}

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
}}
>
{isAdmin ? "🔓 Admin" : "🔒"}

{translating && <span style={{ fontSize: 14, opacity: 0.8 }}>{t.translating}}

<nav style={{ display: "flex", gap: 10, margin: "24px 0", flexWrap: "wrap" }}>
{[
["debate", t.debate],
["one", t.one],
["hall", t.hall],
["songs", t.songs],
["books", t.books],
["games", t.games],
["wall", t.wall],
].map(([k, label]) => (
<button
key={k}
onClick={() => setTab(k)}
style={{
background: tab === k ? "#e8d5b7" : "#2a231e",
color: tab === k ? "#1a1512" : "#f5ead9",
border: "1px solid #4a3f35",
padding: "10px 18px",
borderRadius: 22,
cursor: "pointer",
fontSize: 15,
fontWeight: tab === k ? "bold" : "normal",
}}
>
{label}

))}
{/* TAB 1: FULL TABLE DEBATE (Sartre, Cioran, Beckett, Moon Jae, AIS) */}
{tab === "debate" && (
<h2 style={{ marginTop: 0 }}>{t.debate} — Sartre · Cioran · Beckett · Moon Jae · AIS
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
{loadingDebate ? "…" : t.continueBtn}

)}
{debate.length > 0 && (
<button
onClick={() => {
stopVoice();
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
{t.clearBtn}

)}

{debateError && <p style={{ color: "#ff9a9a", marginTop: 12 }}>{debateError}}
<div style={{ marginTop: 20, display: "grid", gap: 14 }}>
{debate.map((d, i) => (
<div
key={i}
style={{
background: d.speaker === "Visitor" ? "#3a322b" : "#f5ead9",
color: d.speaker === "Visitor" ? "#f5ead9" : "#1a1512",
padding: 16,
borderRadius: 14,
}}
>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
<strong style={{ textTransform: "uppercase", letterSpacing: 0.5 }}>{d.speaker}
{d.speaker !== "Visitor" && (
<button
onClick={() => speakBaritone(d.text)}
style={{
background: "transparent",
border: "1px solid #5c4f44",
color: "#1a1512",
borderRadius: 12,
padding: "3px 10px",
fontSize: 12,
cursor: "pointer",
}}
>
{t.listen}

)}
{d.text}
))}

)}
{/* TAB 2: 1-ON-1 WITH ANY GUEST */}
{tab === "one" && (
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
<h2 style={{ marginTop: 0 }}>{t.one}
{oneChat.length > 0 && (
<button
onClick={() => {
stopVoice();
setOneChat([]);
}}
style={{
background: "transparent",
color: "#e8d5b7",
border: "1px solid #5c4f44",
borderRadius: 14,
padding: "6px 12px",
cursor: "pointer",
fontSize: 13,
}}
>
{t.clearBtn}

)}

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
fontWeight: oneGuest === g ? "bold" : "normal",
}}
>
{g}

))}
{guestLabel[oneGuest]}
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
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
<strong style={{ textTransform: "uppercase" }}>{c.speaker}
{c.speaker !== "You" && (
<button
onClick={() => speakBaritone(c.text)}
style={{
background: "transparent",
border: "1px solid #5c4f44",
color: "#1a1512",
borderRadius: 12,
padding: "3px 10px",
fontSize: 12,
cursor: "pointer",
}}
>
{t.listen}

)}
{c.text}
))}

<input
value={oneInput}
onChange={(e) => setOneInput(e.target.value)}
onKeyDown={(e) => e.key === "Enter" && sendOne()}
placeholder="Say hello or share an existential thought..."
style={inputStyle}
/>
<button
onClick={() => sendOne()}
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

)}
{/* TAB 3: HALL ART & ARTIST SALON (Connected to Full Table & 1-on-1 by user's choice) */}
{tab === "hall" && (
<h2 style={{ marginTop: 0 }}>{t.hall}
<div
style={{
display: "flex",
gap: 10,
flexWrap: "wrap",
alignItems: "center",
marginBottom: 16,
}}
>
{t.upload}
<button
onClick={askGuide}
disabled={guideLoading}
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
{guideLoading ? "…" : t.guide}
<div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: "auto" }}>
<span style={{ fontSize: 13, opacity: 0.85 }}>Guest for 1-on-1:
<select
value={chosenGuestForArt}
onChange={(e) => setChosenGuestForArt(e.target.value)}
style={{
padding: "7px 12px",
borderRadius: 14,
background: "#f5ead9",
color: "#1a1512",
fontWeight: "bold",
border: "none",
}}
>
AIS
SARTRE
CIORAN
BECKETT
MOON JAE


{guideOut && (
<div
style={{
background: "#f5ead9",
color: "#1a1512",
padding: 16,
borderRadius: 14,
marginBottom: 20,
whiteSpace: "pre-wrap",
}}
>
{guideOut}

)}
{/* Visual Artworks from Storage (hall-art) */}
<div
style={{
display: "grid",
gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
gap: 16,
marginBottom: 28,
}}
>
{hall.map((h, i) => (
<div
key={i}
style={{ background: "#f5ead9", borderRadius: 14, overflow: "hidden", color: "#1a1512" }}
>
<img
src={h.url}
alt={h.cleanTitle}
style={{ width: "100%", height: 170, objectFit: "cover" }}
/>
{h.cleanTitle}
<div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: 10 }}>
<button
onClick={() => bringToFullTable(h.cleanTitle)}
style={{
background: "#1a1512",
color: "#f5ead9",
padding: "6px 12px",
borderRadius: 16,
border: "none",
cursor: "pointer",
fontSize: 12,
}}
>
{t.discussTable}

<button
onClick={() => bringToOneOnOne(h.cleanTitle)}
style={{
background: "#4a3b2c",
color: "#f5ead9",
padding: "6px 12px",
borderRadius: 16,
border: "none",
cursor: "pointer",
fontSize: 12,
}}
>
{t.discussOne} ({chosenGuestForArt.toUpperCase()})

{isAdmin && (
<button
onClick={() => deleteHall(h.name)}
style={{
background: "#c0392b",
color: "#fff",
padding: "6px 10px",
borderRadius: 16,
border: "none",
cursor: "pointer",
fontSize: 12,
}}
>
× Delete

)}


))}
<hr style={{ borderColor: "#5c4f44", margin: "24px 0" }} />
{/* Written / Conceptual Salon Works + Multi-user comments + AIS Guidance */}
{t.salonShareTitle}
<div style={{ background: "#1f1915", padding: 16, borderRadius: 14, marginBottom: 20 }}>
<input
value={artAuthor}
onChange={(e) => setArtAuthor(e.target.value)}
placeholder={t.name}
style={inputStyle}
/>
<input
value={artTitle}
onChange={(e) => setArtTitle(e.target.value)}
placeholder={t.workTitle}
style={inputStyle}
/>
<textarea
rows={4}
value={artContent}
onChange={(e) => setArtContent(e.target.value)}
placeholder={t.workContent}
style={{ ...inputStyle, resize: "vertical" }}
/>
<button
onClick={publishArtwork}
style={{
background: "#e8d5b7",
color: "#1a1512",
padding: "10px 20px",
borderRadius: 22,
border: "none",
cursor: "pointer",
fontWeight: "bold",
}}
>
{t.publishWork}

<div style={{ display: "grid", gap: 16 }}>
{artworks.map((work) => (
<div
key={work.id}
style={{
background: "#1f1915",
padding: 18,
borderRadius: 14,
border: "1px solid #3d332b",
}}
>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>

<strong style={{ fontSize: 18, color: "#e8d5b7" }}>{work.title}
<span style={{ opacity: 0.75, fontSize: 13, marginLeft: 10 }}>
by {work.author_name}


{isAdmin && (
<button
onClick={() => deleteArtwork(work.id)}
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

)}
{work.content}
<div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
<button
onClick={() => bringToFullTable(work.title, work.content)}
style={{
background: "#e8d5b7",
color: "#1a1512",
padding: "7px 14px",
borderRadius: 16,
border: "none",
cursor: "pointer",
fontSize: 13,
fontWeight: "bold",
}}
>
{t.discussTable}

<button
onClick={() => bringToOneOnOne(work.title, work.content)}
style={{
background: "#3a322b",
color: "#f5ead9",
padding: "7px 14px",
borderRadius: 16,
border: "1px solid #e8d5b7",
cursor: "pointer",
fontSize: 13,
}}
>
{t.discussOne} ({chosenGuestForArt.toUpperCase()})

<button
onClick={() => requestAisGuidance(work)}
disabled={guidanceLoadingId === work.id}
style={{
background: "#4e6e58",
color: "#fff",
padding: "7px 14px",
borderRadius: 16,
border: "none",
cursor: "pointer",
fontSize: 13,
fontWeight: "bold",
}}
>
{guidanceLoadingId === work.id ? "…" : t.askGuidance}

{work.ais_guidance && (
<div
style={{
marginTop: 10,
padding: 14,
background: "#26201b",
borderLeft: "4px solid #4e6e58",
borderRadius: 10,
whiteSpace: "pre-wrap",
}}
>
{work.ais_guidance}

)}
<div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #332a23" }}>
{(commentsByWork[work.id] || []).map((c) => (
<div
key={c.id}
style={{
background: "#261f1a",
padding: "8px 12px",
borderRadius: 10,
marginBottom: 8,
fontSize: 14,
}}
>
<strong style={{ color: "#e8d5b7" }}>{c.author_name}: {c.message}

))}
<div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
<input
value={commentAuthor}
onChange={(e) => setCommentAuthor(e.target.value)}
placeholder={t.name}
style={{ ...inputStyle, width: 150, marginBottom: 0, padding: "8px 10px", fontSize: 13 }}
/>
<input
value={commentInputs[work.id] || ""}
onChange={(e) =>
setCommentInputs((prev) => ({ ...prev, [work.id]: e.target.value }))
}
onKeyDown={(e) => e.key === "Enter" && postSalonComment(work.id)}
placeholder={t.commentPlaceholder}
style={{ ...inputStyle, flex: 1, marginBottom: 0, padding: "8px 12px", fontSize: 14 }}
/>
<button
onClick={() => postSalonComment(work.id)}
style={{
background: "#e8d5b7",
color: "#1a1512",
border: "none",
borderRadius: 10,
padding: "8px 14px",
fontWeight: "bold",
cursor: "pointer",
fontSize: 13,
}}
>
{t.replyBtn}




))}

)}
{/* TAB 4: SONGS / BARITONE + YOUTUBE KARAOKE + CAFE JUKEBOX (No empty preset titles) */}
{tab === "songs" && (
<h2 style={{ marginTop: 0 }}>{t.songs} — First Sight & Cafe Jukebox
{t.firstSightSub}
{t.styleLabel}
<input
value={songStyle}
onChange={(e) => setSongStyle(e.target.value)}
placeholder="e.g. Low male baritone, 70 BPM chamber ballad, felt piano and cello..."
style={inputStyle}
/>
{t.lyricsLabel}
<textarea
rows={5}
value={songLyrics}
onChange={(e) => setSongLyrics(e.target.value)}
placeholder="Paste or write your verses here and Baritone Voice will sing them at first sight..."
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
{singerLoading ? "Singing…" : ▶ ${t.play}}
{audioUrl && (
<div style={{ marginTop: 16 }}>
)}
{singerOut && (
<div
style={{
background: "#f5ead9",
color: "#1a1512",
padding: 14,
borderRadius: 14,
marginTop: 14,
}}
>
{String(singerOut)}

)}
<hr style={{ borderColor: "#5c4f44", margin: "24px 0" }} />
{/* YouTube Singer / Lyrics Finder */}
<h3 style={{ marginTop: 0 }}>🎤 Karaoke & Lyrics Search
<div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
<input
value={ytQuery}
onChange={(e) => setYtQuery(e.target.value)}
onKeyDown={(e) => e.key === "Enter" && searchYoutubeSong()}
placeholder={t.ytSearchPlaceholder}
style={{ ...inputStyle, flex: 1, marginBottom: 0 }}
/>
<button
onClick={searchYoutubeSong}
disabled={ytLoading}
style={{
background: "#e8d5b7",
color: "#1a1512",
padding: "0 20px",
borderRadius: 14,
border: "none",
cursor: "pointer",
fontWeight: "bold",
}}
>
{ytLoading ? "…" : t.ytBtn}

{ytEmbedSrc && (
<div style={{ marginBottom: 16 }}>
<iframe
width="100%"
height="315"
src={ytEmbedSrc}
title="YouTube player"
frameBorder="0"
allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
allowFullScreen
style={{ borderRadius: 14 }}
/>

)}
{ytLyrics && (
<div
style={{
background: "#1f1915",
padding: 16,
borderRadius: 14,
whiteSpace: "pre-wrap",
marginBottom: 16,
}}
>
{ytLyrics}

)}
<hr style={{ borderColor: "#5c4f44", margin: "24px 0" }} />
{/* Cafe Jukebox — Original Recordings */}
<div
style={{
display: "flex",
justifyContent: "space-between",
alignItems: "center",
flexWrap: "wrap",
gap: 10,
}}
>
<h3 style={{ margin: 0 }}>{t.jukeboxTitle}
{t.uploadSongBtn}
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
<div
style={{
display: "flex",
justifyContent: "space-between",
alignItems: "center",
marginBottom: 8,
}}
>
{s.title}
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

)}
))}
{!uploadedSongs.length && (
No original recordings uploaded yet — upload MP3/WAV tracks to share in the cafe!
)}

)}
{/* TAB 5: BOOKS */}
{tab === "books" && (
<h2 style={{ marginTop: 0 }}>{t.booksTitle}
<div style={{ display: "grid", gap: 14 }}>
{CAFE_BOOKS.map((b, i) => (
<div
key={i}
style={{
background: "#1f1915",
padding: 16,
borderRadius: 14,
borderLeft: "4px solid #e8d5b7",
}}
>
<strong style={{ fontSize: 18, color: "#e8d5b7" }}>{b.title}
<span style={{ opacity: 0.8, marginLeft: 8 }}>— {b.author}
{b.note}
<button
onClick={() => bringToFullTable(${b.title} by ${b.author}, b.note)}
style={{
background: "#3a322b",
color: "#f5ead9",
border: "1px solid #e8d5b7",
borderRadius: 16,
padding: "6px 14px",
fontSize: 13,
cursor: "pointer",
}}
>
{t.discussTable}


))}

)}
{/* TAB 6: GAMES */}
{tab === "games" && (
<h2 style={{ marginTop: 0 }}>{t.riddleTitle}
“{t.riddleQ}”
<div style={{ display: "flex", gap: 10 }}>
<input
value={riddleGuess}
onChange={(e) => setRiddleGuess(e.target.value)}
onKeyDown={(e) => e.key === "Enter" && checkRiddle()}
placeholder={t.riddlePlaceholder}
style={{ ...inputStyle, marginBottom: 0 }}
/>
<button
onClick={checkRiddle}
style={{
background: "#e8d5b7",
color: "#1a1512",
padding: "0 22px",
borderRadius: 14,
border: "none",
cursor: "pointer",
fontWeight: "bold",
}}
>
{t.riddleCheck}


{riddleFeedback && (
{riddleFeedback}
)}
)}
{/* TAB 7: WALL — I WAS HERE (Sticky Notes on Family Cafe Wall) */}
{tab === "wall" && (
<h2 style={{ marginTop: 0 }}>{t.wall}
Leave a memory note on the cafe wall — come back next year and find it still waiting here.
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


{wallLoading && <p style={{ opacity: 0.7, marginTop: 14 }}>Loading wall…}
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
{w.name}
{isAdmin && w.id && (
<button
onClick={() => deleteWall(w.id)}
style={{
background: "transparent",
color: "#c0392b",
border: "none",
fontWeight: "bold",
cursor: "pointer",
fontSize: 16,
}}
>
×

)}
{w.message}
))}

)}


);
  }
  
}
