import React, { useState, useEffect, useRef } from "react";

const SUPABASE_URL = "https://supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5oeGducWtndmxscHF1a295d2thIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2ODcxODMsImV4cCI6MjA4ODI2MzE4M30.t_4j04R9wD51b1oN58j7S2O9pL2-5c1vV0xR6J7wB1A";

const LANGS = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "ro", label: "Română", flag: "🇷🇴" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "uk", label: "Українська", flag: "🇺🇦" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
];

const UI_TEXT = {
  en: {
    subtitle: "A warm refuge for dialogue, reflection, and music",
    barista: "Barista",
    singer: "Singer",
    books: "Books",
    games: "Games",
    wall: "Memory Wall",
    voiceOn: "Voice: ON",
    voiceOff: "Voice: OFF",
    stopVoice: "Stop Voice",
    clearChat: "Clear Chat",
    listenReply: "Listen",
    askPlaceholder: "Ask anything, share a thought, or paste a link…",
    send: "Send",
    songPlaceholder: "Paste YouTube link, song name, or lyrics…",
    playSong: "Play & Lyrics",
    translateLyrics: "Translate Lyrics to",
    translating: "Translating…",
    lyricsTitle: "Lyrics",
    translatedLyricsTitle: "Translated Lyrics",
    bookTitlePlaceholder: "Book title or author…",
    bookNotesPlaceholder: "Your thoughts, favorite quote, or notes…",
    saveBook: "Save Book",
    name: "Your name",
    message: "Leave a note on the wall…",
    post: "Post Note",
    refresh: "Refresh",
    adminLogin: "Admin",
    adminLogout: "Exit Admin",
  },
  ro: {
    subtitle: "Un refugiu cald pentru dialog, reflecție și muzică",
    barista: "Barista",
    singer: "Cântăreț",
    books: "Cărți",
    games: "Jocuri",
    wall: "Peretele Amintirilor",
    voiceOn: "Voce: PORNITĂ",
    voiceOff: "Voce: OPRITĂ",
    stopVoice: "Oprește Vocea",
    clearChat: "Șterge Conversația",
    listenReply: "Ascultă",
    askPlaceholder: "Întreabă orice, împărtășește un gând sau lipește un link…",
    send: "Trimite",
    songPlaceholder: "Lipește link YouTube, numele piesei sau versuri…",
    playSong: "Redă & Versuri",
    translateLyrics: "Tradu versurile în",
    translating: "Se traduc versurile…",
    lyricsTitle: "Versuri",
    translatedLyricsTitle: "Versuri traduse",
    bookTitlePlaceholder: "Titlul cărții sau autorul…",
    bookNotesPlaceholder: "Gândurile tale, un citat preferat sau notițe…",
    saveBook: "Salvează Cartea",
    name: "Numele tău",
    message: "Lasă un gând pe perete…",
    post: "Postează",
    refresh: "Reîmprospătează",
    adminLogin: "Admin",
    adminLogout: "Ieși din Admin",
  },
  fr: {
    subtitle: "Un refuge chaleureux pour le dialogue, la réflexion et la musique",
    barista: "Barista",
    singer: "Chanteur",
    books: "Livres",
    games: "Jeux",
    wall: "Mur des Souvenirs",
    voiceOn: "Voix : ACTIVÉE",
    voiceOff: "Voix : DÉSACTIVÉE",
    stopVoice: "Arrêter la voix",
    clearChat: "Effacer le chat",
    listenReply: "Écouter",
    askPlaceholder: "Posez une question, partagez une pensée ou collez un lien…",
    send: "Envoyer",
    songPlaceholder: "Collez un lien YouTube, un titre ou des paroles…",
    playSong: "Lire & Paroles",
    translateLyrics: "Traduire les paroles en",
    translating: "Traduction en cours…",
    lyricsTitle: "Paroles",
    translatedLyricsTitle: "Paroles traduites",
    bookTitlePlaceholder: "Titre du livre ou auteur…",
    bookNotesPlaceholder: "Vos pensées, citation préférée ou notes…",
    saveBook: "Enregistrer",
    name: "Votre nom",
    message: "Laissez un mot sur le mur…",
    post: "Publier",
    refresh: "Actualiser",
    adminLogin: "Admin",
    adminLogout: "Quitter Admin",
  },
  es: {
    subtitle: "Un refugio cálido para el diálogo, la reflexión y la música",
    barista: "Barista",
    singer: "Cantante",
    books: "Libros",
    games: "Juegos",
    wall: "Muro de Recuerdos",
    voiceOn: "Voz: ACTIVADA",
    voiceOff: "Voz: APAGADA",
    stopVoice: "Detener voz",
    clearChat: "Borrar chat",
    listenReply: "Escuchar",
    askPlaceholder: "Pregunta lo que quieras, comparte una idea o pega un enlace…",
    send: "Enviar",
    songPlaceholder: "Pega un enlace de YouTube, canción o letra…",
    playSong: "Reproducir y Letra",
    translateLyrics: "Traducir letra al",
    translating: "Traduciendo…",
    lyricsTitle: "Letra",
    translatedLyricsTitle: "Letra traducida",
    bookTitlePlaceholder: "Título del libro o autor…",
    bookNotesPlaceholder: "Tus pensamientos, cita favorita o notas…",
    saveBook: "Guardar Libro",
    name: "Tu nombre",
    message: "Deja una nota en el muro…",
    post: "Publicar",
    refresh: "Actualizar",
    adminLogin: "Admin",
    adminLogout: "Salir de Admin",
  },
  de: {
    subtitle: "Ein warmer Zufluchtsort für Dialog, Nachdenken und Musik",
    barista: "Barista",
    singer: "Sänger",
    books: "Bücher",
    games: "Spiele",
    wall: "Erinnerungswand",
    voiceOn: "Stimme: AN",
    voiceOff: "Stimme: AUS",
    stopVoice: "Stimme stoppen",
    clearChat: "Chat löschen",
    listenReply: "Anhören",
    askPlaceholder: "Frag etwas, teile einen Gedanken oder füge einen Link ein…",
    send: "Senden",
    songPlaceholder: "YouTube-Link, Songname oder Liedtext einfügen…",
    playSong: "Abspielen & Text",
    translateLyrics: "Liedtext übersetzen auf",
    translating: "Wird übersetzt…",
    lyricsTitle: "Liedtext",
    translatedLyricsTitle: "Übersetzter Liedtext",
    bookTitlePlaceholder: "Buchtitel oder Autor…",
    bookNotesPlaceholder: "Deine Gedanken, Lieblingszitat oder Notizen…",
    saveBook: "Buch speichern",
    name: "Dein Name",
    message: "Hinterlasse eine Notiz an der Wand…",
    post: "Posten",
    refresh: "Aktualisieren",
    adminLogin: "Admin",
    adminLogout: "Admin verlassen",
  },
  it: {
    subtitle: "Un caldo rifugio per il dialogo, la riflessione e la musica",
    barista: "Barista",
    singer: "Cantante",
    books: "Libri",
    games: "Giochi",
    wall: "Muro dei Ricordi",
    voiceOn: "Voce: ATTIVA",
    voiceOff: "Voce: SPENTA",
    stopVoice: "Ferma voce",
    clearChat: "Cancella chat",
    listenReply: "Ascolta",
    askPlaceholder: "Chiedi qualcosa, condividi un pensiero o incolla un link…",
    send: "Invia",
    songPlaceholder: "Incolla link YouTube, titolo o testo…",
    playSong: "Riproduci & Testo",
    translateLyrics: "Traduci testo in",
    translating: "Traduzione in corso…",
    lyricsTitle: "Testo",
    translatedLyricsTitle: "Testo tradotto",
    bookTitlePlaceholder: "Titolo del libro o autore…",
    bookNotesPlaceholder: "I tuoi pensieri, citazione preferita o note…",
    saveBook: "Salva Libro",
    name: "Il tuo nome",
    message: "Lascia un pensiero sul muro…",
    post: "Pubblica",
    refresh: "Aggiorna",
    adminLogin: "Admin",
    adminLogout: "Esci da Admin",
  },
  ru: {
    subtitle: "Тёплое убежище для диалога, размышлений и музыки",
    barista: "Бариста",
    singer: "Певец",
    books: "Книги",
    games: "Игры",
    wall: "Стена Памяти",
    voiceOn: "Голос: ВКЛ",
    voiceOff: "Голос: ВЫКЛ",
    stopVoice: "Остановить голос",
    clearChat: "Очистить чат",
    listenReply: "Слушать",
    askPlaceholder: "Спросите что угодно, поделитесь мыслью или вставьте ссылку…",
    send: "Отправить",
    songPlaceholder: "Вставьте ссылку YouTube, название песни или текст…",
    playSong: "Слушать и текст",
    translateLyrics: "Перевести текст на",
    translating: "Перевод…",
    lyricsTitle: "Текст песни",
    translatedLyricsTitle: "Перевод текста",
    bookTitlePlaceholder: "Название книги или автор…",
    bookNotesPlaceholder: "Ваши мысли, любимая цитата или заметки…",
    saveBook: "Сохранить книгу",
    name: "Ваше имя",
    message: "Оставьте запись на стене…",
    post: "Опубликовать",
    refresh: "Обновить",
    adminLogin: "Админ",
    adminLogout: "Выйти",
  },
  uk: {
    subtitle: "Теплий прихисток для діалогу, роздумів та музики",
    barista: "Бариста",
    singer: "Співак",
    books: "Книги",
    games: "Ігри",
    wall: "Стіна Пам'яті",
    voiceOn: "Голос: УВІМК",
    voiceOff: "Голос: ВИМК",
    stopVoice: "Зупинити голос",
    clearChat: "Очистити чат",
    listenReply: "Слухати",
    askPlaceholder: "Запитайте будь-що, поділіться думкою або вставте посилання…",
    send: "Надіслати",
    songPlaceholder: "Вставте посилання YouTube, назву пісні або текст…",
    playSong: "Слухати і текст",
    translateLyrics: "Перекласти текст на",
    translating: "Переклад…",
    lyricsTitle: "Текст пісні",
    translatedLyricsTitle: "Переклад тексту",
    bookTitlePlaceholder: "Назва книги або автор…",
    bookNotesPlaceholder: "Ваші думки, улюблена цитата або нотатки…",
    saveBook: "Зберегти книгу",
    name: "Ваше ім'я",
    message: "Залиште запис на стіні…",
    post: "Опублікувати",
    refresh: "Оновити",
    adminLogin: "Адмін",
    adminLogout: "Вийти",
  },
  ar: {
    subtitle: "ملاذ دافئ للحوار والتأمل والموسيقى",
    barista: "الباريستا",
    singer: "المغني",
    books: "الكتب",
    games: "الألعاب",
    wall: "جدار الذكريات",
    voiceOn: "الصوت: مفعّل",
    voiceOff: "الصوت: متوقف",
    stopVoice: "إيقاف الصوت",
    clearChat: "مسح المحادثة",
    listenReply: "استمع",
    askPlaceholder: "اسأل أي شيء، شارك فكرة، أو الصق رابطًا…",
    send: "إرسال",
    songPlaceholder: "الصق رابط يوتيوب، اسم الأغنية، أو الكلمات…",
    playSong: "تشغيل وكلمات",
    translateLyrics: "ترجم الكلمات إلى",
    translating: "جارٍ الترجمة…",
    lyricsTitle: "كلمات الأغنية",
    translatedLyricsTitle: "الكلمات المترجمة",
    bookTitlePlaceholder: "عنوان الكتاب أو المؤلف…",
    bookNotesPlaceholder: "أفكارك، اقتباسك المفضل، أو ملاحظاتك…",
    saveBook: "حفظ الكتاب",
Use code with caution.
name: "اسمك",
message: "اترك رسالة على الجدار…",
post: "نشر",
refresh: "تحديث",
adminLogin: "مشرف",
adminLogout: "خروج",
},
};
const NOTE_COLORS = ["#f9e79f", "#fadbd8", "#d4efdf", "#d6eaf8", "#fdebd0", "#e8daef"];
function extractYouTubeId(text) {
if (!text) return null;
const regExp =
/(?:youtube.com(?:[^/]+/.+/|(?:v|e(?:mbed)?)/|.*[?&]v=)|youtu.be/)([^"&?/\s]{11})/;
const match = text.match(regExp);
return match ? match[1] : null;
}
export default function App() {
const [lang, setLang] = useState("en");
const t = UI_TEXT[lang] || UI_TEXT.en;
const isRTL = lang === "ar";
const [tab, setTab] = useState("barista");
const [voiceEnabled, setVoiceEnabled] = useState(true);
const [isSpeaking, setIsSpeaking] = useState(false);
// Admin mode
const [isAdmin, setIsAdmin] = useState(false);
// Barista Chat
const [messages, setMessages] = useState([
{
role: "assistant",
text: "Welcome to Hyper Cafe. Pull up a chair — what is on your mind today?",
},
]);
const [input, setInput] = useState("");
const [loading, setLoading] = useState(false);
const chatEndRef = useRef(null);
// Singer & Music
const [songQuery, setSongQuery] = useState("");
const [videoId, setVideoId] = useState("");
const [lyrics, setLyrics] = useState("");
const [translatedLyrics, setTranslatedLyrics] = useState("");
const [singerLoading, setSingerLoading] = useState(false);
const [translating, setTranslating] = useState(false);
// Books
const [books, setBooks] = useState([]);
const [bookTitle, setBookTitle] = useState("");
const [bookNotes, setBookNotes] = useState("");
const [booksLoading, setBooksLoading] = useState(false);
// Games (Word Association & Reflection Riddle)
const [riddle, setRiddle] = useState(
"I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?"
);
const [riddleGuess, setRiddleGuess] = useState("");
const [riddleFeedback, setRiddleFeedback] = useState("");
// Memory Wall
const [wall, setWall] = useState([]);
const [wallName, setWallName] = useState("");
const [wallMsg, setWallMsg] = useState("");
const [wallLoading, setWallLoading] = useState(false);
useEffect(() => {
chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages]);
useEffect(() => {
if (tab === "books") loadBooks();
if (tab === "wall") loadWall();
}, [tab]);
function stopVoice() {
if (typeof window !== "undefined" && "speechSynthesis" in window) {
window.speechSynthesis.cancel();
setIsSpeaking(false);
}
}
function speakText(text) {
if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
stopVoice();
const clean = text.replace(/[*#_`]/g, "").replace(/https?://\S+/g, "");
const utter = new SpeechSynthesisUtterance(clean);
const langMap = {
en: "en-US",
ro: "ro-RO",
fr: "fr-FR",
es: "es-ES",
de: "de-DE",
it: "it-IT",
ru: "ru-RU",
uk: "uk-UA",
ar: "ar-SA",
};
utter.lang = langMap[lang] || "en-US";
utter.rate = 0.98;
utter.onstart = () => setIsSpeaking(true);
utter.onend = () => setIsSpeaking(false);
utter.onerror = () => setIsSpeaking(false);
window.speechSynthesis.speak(utter);
}
async function callEdgeFunction(fnName, payload) {
const res = await fetch(${SUPABASE_URL}/functions/v1/${fnName}, {
method: "POST",
headers: {
"Content-Type": "application/json",
Authorization: Bearer ${SUPABASE_KEY},
apikey: SUPABASE_KEY,
},
body: JSON.stringify(payload),
});
if (!res.ok) {
const errText = await res.text();
throw new Error(errText || HTTP ${res.status});
}
return await res.json();
}
async function sendBarista() {
const trimmed = input.trim();
if (!trimmed || loading) return;
stopVoice();
const nextMsgs = [...messages, { role: "user", text: trimmed }];
setMessages(nextMsgs);
setInput("");
setLoading(true);
try {
const data = await callEdgeFunction("hyper-barista", {
message: trimmed,
history: nextMsgs.slice(-10),
language: lang,
});
const reply =
data.reply || data.response || data.message || "I am here with you. Tell me more.";
setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
if (voiceEnabled) speakText(reply);
} catch (err) {
setMessages((prev) => [
...prev,
{
role: "assistant",
text: "The espresso machine hissed a little too loud — please try sending that again.",
},
]);
} finally {
setLoading(false);
}
}
async function handleSinger() {
const q = songQuery.trim();
if (!q || singerLoading) return;
stopVoice();
setTranslatedLyrics("");
const ytId = extractYouTubeId(q);
if (ytId) {
setVideoId(ytId);
}
setSingerLoading(true);
try {
const data = await callEdgeFunction("hyper-singer", {
query: q,
videoId: ytId || "",
language: lang,
});
if (data.videoId && !ytId) {
setVideoId(data.videoId);
}
const foundLyrics = data.lyrics || data.reply || data.response || "";
setLyrics(foundLyrics);
} catch (err) {
setLyrics("Could not fetch lyrics right now. Try entering the song title and artist.");
} finally {
setSingerLoading(false);
}
}
async function handleTranslateLyrics() {
if (!lyrics || translating) return;
setTranslating(true);
const targetLabel = LANGS.find((l) => l.code === lang)?.label || lang;
try {
const data = await callEdgeFunction("hyper-barista", {
message: Translate the following song lyrics faithfully and poetically into ${targetLabel}. Keep line breaks intact and output only the translated lyrics:\n\n${lyrics},
language: lang,
});
setTranslatedLyrics(data.reply || data.response || "");
} catch (err) {
setTranslatedLyrics("Translation failed. Please try again.");
} finally {
setTranslating(false);
}
}
// Books CRUD via Supabase REST
async function loadBooks() {
setBooksLoading(true);
try {
const res = await fetch(${SUPABASE_URL}/rest/v1/books?select=*&order=created_at.desc, {
headers: {
apikey: SUPABASE_KEY,
Authorization: Bearer ${SUPABASE_KEY},
},
});
if (res.ok) {
const data = await res.json();
setBooks(Array.isArray(data) ? data : []);
}
} catch (_) {
} finally {
setBooksLoading(false);
}
}
async function saveBook() {
if (!bookTitle.trim()) return;
try {
const res = await fetch(${SUPABASE_URL}/rest/v1/books, {
method: "POST",
headers: {
"Content-Type": "application/json",
apikey: SUPABASE_KEY,
Authorization: Bearer ${SUPABASE_KEY},
Prefer: "return=representation",
},
body: JSON.stringify({
title: bookTitle.trim(),
notes: bookNotes.trim(),
}),
});
if (res.ok) {
setBookTitle("");
setBookNotes("");
loadBooks();
}
} catch (_) {}
}
async function deleteBook(id) {
try {
await fetch(${SUPABASE_URL}/rest/v1/books?id=eq.${id}, {
method: "DELETE",
headers: {
apikey: SUPABASE_KEY,
Authorization: Bearer ${SUPABASE_KEY},
},
});
loadBooks();
} catch (_) {}
}
// Memory Wall CRUD via Supabase REST
async function loadWall() {
setWallLoading(true);
try {
const res = await fetch(${SUPABASE_URL}/rest/v1/memory_wall?select=*&order=created_at.desc, {
headers: {
apikey: SUPABASE_KEY,
Authorization: Bearer ${SUPABASE_KEY},
},
});
if (res.ok) {
const data = await res.json();
setWall(Array.isArray(data) ? data : []);
}
} catch (_) {
} finally {
setWallLoading(false);
}
}
async function postWall() {
if (!wallMsg.trim()) return;
try {
const res = await fetch(${SUPABASE_URL}/rest/v1/memory_wall, {
method: "POST",
headers: {
"Content-Type": "application/json",
apikey: SUPABASE_KEY,
Authorization: Bearer ${SUPABASE_KEY},
Prefer: "return=representation",
},
body: JSON.stringify({
name: wallName.trim() || "Guest",
message: wallMsg.trim(),
}),
});
if (res.ok) {
setWallMsg("");
loadWall();
}
} catch (_) {}
}
async function deleteWall(id) {
try {
await fetch(${SUPABASE_URL}/rest/v1/memory_wall?id=eq.${id}, {
method: "DELETE",
headers: {
apikey: SUPABASE_KEY,
Authorization: Bearer ${SUPABASE_KEY},
},
});
loadWall();
} catch (_) {}
}
function checkRiddle() {
const g = riddleGuess.trim().toLowerCase();
if (!g) return;
if (g.includes("map")) {
setRiddleFeedback("✨ Spot on! A map has cities, mountains, and water without houses, trees, or fish.");
} else {
setRiddleFeedback("☕ Not quite — think of something you unfold on a table when traveling.");
}
}
function toggleAdmin() {
if (isAdmin) {
setIsAdmin(false);
return;
}
const pwd = window.prompt("Enter Admin password:");
if (pwd === "hypercafe2026") {
setIsAdmin(true);
}
}
const inputStyle = {
width: "100%",
padding: "12px 14px",
borderRadius: 12,
border: "1px solid #4a3f35",
background: "#1c1714",
color: "#f5ead9",
fontSize: 15,
marginBottom: 10,
boxSizing: "border-box",
};
return (
<div
dir={isRTL ? "rtl" : "ltr"}
style={{
minHeight: "100vh",
background: "linear-gradient(160deg, #171310 0%, #241d18 55%, #191411 100%)",
color: "#f5ead9",
fontFamily: "'Georgia', serif",
padding: "20px 16px 60px",
}}
>
<div style={{ maxWidth: 880, margin: "0 auto" }}>
{/* Header */}
<h1 style={{ margin: 0, fontSize: 30, color: "#e8d5b7", letterSpacing: 0.5 }}>
☕ Hyper Cafe
{t.subtitle}
<div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
<select
value={lang}
onChange={(e) => {
stopVoice();
setLang(e.target.value);
}}
style={{
background: "#2a231e",
color: "#f5ead9",
border: "1px solid #4a3f35",
borderRadius: 12,
padding: "7px 10px",
cursor: "pointer",
fontSize: 14,
}}
>
{LANGS.map((l) => (

{l.flag} {l.label}

))}
<button
onClick={() => {
if (voiceEnabled) stopVoice();
setVoiceEnabled(!voiceEnabled);
}}
style={{
background: voiceEnabled ? "#4e6e58" : "#3a322b",
color: "#fff",
border: "none",
borderRadius: 12,
padding: "8px 12px",
cursor: "pointer",
fontSize: 13,
}}
>
{voiceEnabled ? 🔊 ${t.voiceOn} : 🔇 ${t.voiceOff}}
{isSpeaking && (
<button
onClick={stopVoice}
style={{
background: "#b03a2e",
color: "#fff",
border: "none",
borderRadius: 12,
padding: "8px 12px",
cursor: "pointer",
fontSize: 13,
}}
>
⏹ {t.stopVoice}

)}
<button
onClick={toggleAdmin}
style={{
background: isAdmin ? "#d4ac0d" : "#2e2620",
color: isAdmin ? "#1a1512" : "#bfa98e",
border: "1px solid #4a3f35",
borderRadius: 12,
padding: "8px 10px",
cursor: "pointer",
fontSize: 12,
}}
>
{isAdmin ? t.adminLogout : t.adminLogin}


{/* Navigation Tabs */}
<nav style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
{[
{ id: "barista", icon: "☕", label: t.barista },
{ id: "singer", icon: "🎵", label: t.singer },
{ id: "books", icon: "📚", label: t.books },
{ id: "games", icon: "🎲", label: t.games },
{ id: "wall", icon: "🕯️", label: t.wall },
].map((item) => (
<button
key={item.id}
onClick={() => setTab(item.id)}
style={{
background: tab === item.id ? "#e8d5b7" : "#2a231e",
color: tab === item.id ? "#1a1512" : "#f5ead9",
border: "1px solid #4a3f35",
borderRadius: 20,
padding: "9px 18px",
cursor: "pointer",
fontWeight: tab === item.id ? "bold" : "normal",
fontSize: 15,
}}
>
{item.icon} {item.label}

))}
{/* TAB 1: BARISTA */}
{tab === "barista" && (
<div
style={{
display: "flex",
justifyContent: "space-between",
alignItems: "center",
marginBottom: 12,
}}
>
<h2 style={{ margin: 0 }}>☕ {t.barista}
<button
onClick={() => {
stopVoice();
setMessages([]);
}}
style={{
background: "#3a322b",
color: "#e8d5b7",
border: "none",
borderRadius: 12,
padding: "6px 12px",
cursor: "pointer",
fontSize: 13,
}}
>
{t.clearChat}

<div
style={{
maxHeight: 420,
overflowY: "auto",
padding: 12,
background: "#1c1714",
borderRadius: 14,
marginBottom: 14,
display: "flex",
flexDirection: "column",
gap: 12,
}}
>
{messages.map((m, i) => (
<div
key={i}
style={{
alignSelf: m.role === "user" ? "flex-end" : "flex-start",
background: m.role === "user" ? "#4a3b2c" : "#2f2721",
padding: "12px 16px",
borderRadius: 14,
maxWidth: "82%",
lineHeight: 1.55,
whiteSpace: "pre-wrap",
}}
>
{m.text}
{m.role === "assistant" && (
<button
onClick={() => speakText(m.text)}
style={{
marginTop: 6,
background: "transparent",
border: "1px solid #5c4d3e",
color: "#e8d5b7",
borderRadius: 10,
padding: "2px 8px",
fontSize: 12,
cursor: "pointer",
}}
>
🔊 {t.listenReply}

)}

))}
{loading && <div style={{ opacity: 0.7, fontStyle: "italic" }}>Brewing a response…}

<div style={{ display: "flex", gap: 10 }}>
<input
value={input}
onChange={(e) => setInput(e.target.value)}
onKeyDown={(e) => e.key === "Enter" && sendBarista()}
placeholder={t.askPlaceholder}
style={{ ...inputStyle, marginBottom: 0 }}
/>
<button
onClick={sendBarista}
disabled={loading}
style={{
background: "#e8d5b7",
color: "#1a1512",
border: "none",
borderRadius: 12,
padding: "0 22px",
fontWeight: "bold",
cursor: "pointer",
}}
>
{t.send}


)}
{/* TAB 2: SINGER */}
{tab === "singer" && (
<h2 style={{ marginTop: 0 }}>🎵 {t.singer}
<div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
<input
value={songQuery}
onChange={(e) => setSongQuery(e.target.value)}
onKeyDown={(e) => e.key === "Enter" && handleSinger()}
placeholder={t.songPlaceholder}
style={{ ...inputStyle, flex: 1, marginBottom: 0 }}
/>
<button
onClick={handleSinger}
disabled={singerLoading}
style={{
background: "#e8d5b7",
color: "#1a1512",
border: "none",
borderRadius: 12,
padding: "12px 20px",
fontWeight: "bold",
cursor: "pointer",
}}
>
{singerLoading ? "…" : t.playSong}

{videoId && (
<div
style={{
position: "relative",
paddingBottom: "56.25%",
height: 0,
overflow: "hidden",
borderRadius: 14,
marginBottom: 18,
}}
>
<iframe
src={https://youtube.com{videoId}}
title="Hyper Cafe Player"
allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
allowFullScreen
style={{
position: "absolute",
top: 0,
left: 0,
width: "100%",
height: "100%",
border: "none",
}}
/>

)}
{lyrics && (
<div style={{ background: "#1c1714", padding: 18, borderRadius: 14 }}>
<div
style={{
display: "flex",
justifyContent: "space-between",
alignItems: "center",
flexWrap: "wrap",
gap: 10,
marginBottom: 12,
}}
>
<h3 style={{ margin: 0 }}>{t.lyricsTitle}
<button
onClick={handleTranslateLyrics}
disabled={translating}
style={{
background: "#4e6e58",
color: "#fff",
border: "none",
borderRadius: 12,
padding: "8px 14px",
cursor: "pointer",
fontSize: 13,
}}
>
🌍 {translating ? t.translating : ${t.translateLyrics} ${LANGS.find((l) => l.code === lang)?.label}}


<pre
style={{
whiteSpace: "pre-wrap",
fontFamily: "'Georgia', serif",
lineHeight: 1.6,
margin: 0,
}}
>
{lyrics}
{translatedLyrics && (
<div
style={{
marginTop: 18,
paddingTop: 16,
borderTop: "1px solid #3a3028",
}}
>
<h3 style={{ marginTop: 0, color: "#e8d5b7" }}>{t.translatedLyricsTitle}
<pre
style={{
whiteSpace: "pre-wrap",
fontFamily: "'Georgia', serif",
lineHeight: 1.6,
margin: 0,
}}
>
{translatedLyrics}


)}

)}
)}
{/* TAB 3: BOOKS */}
{tab === "books" && (
<h2 style={{ marginTop: 0 }}>📚 {t.books}
<input
value={bookTitle}
onChange={(e) => setBookTitle(e.target.value)}
placeholder={t.bookTitlePlaceholder}
style={inputStyle}
/>
<textarea
rows={3}
value={bookNotes}
onChange={(e) => setBookNotes(e.target.value)}
placeholder={t.bookNotesPlaceholder}
style={inputStyle}
/>
<button
onClick={saveBook}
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
{t.saveBook}
<div style={{ marginTop: 22, display: "grid", gap: 14 }}>
{booksLoading && Loading shelf…}
{books.map((b) => (
<div
key={b.id}
style={{
background: "#1c1714",
padding: 16,
borderRadius: 12,
borderLeft: "4px solid #e8d5b7",
}}
>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
<strong style={{ fontSize: 17 }}>{b.title}
{isAdmin && (
<button
onClick={() => deleteBook(b.id)}
style={{
background: "#c0392b",
color: "#fff",
border: "none",
borderRadius: 10,
padding: "3px 9px",
cursor: "pointer",
}}
>
×

)}

{b.notes && <p style={{ margin: "8px 0 0", opacity: 0.85 }}>{b.notes}}

))}

)}
{/* TAB 4: GAMES */}
{tab === "games" && (
<h2 style={{ marginTop: 0 }}>🎲 {t.games}
<div style={{ background: "#1c1714", padding: 18, borderRadius: 14 }}>
{riddle}
<div style={{ display: "flex", gap: 10 }}>
<input
value={riddleGuess}
onChange={(e) => setRiddleGuess(e.target.value)}
onKeyDown={(e) => e.key === "Enter" && checkRiddle()}
placeholder="Your answer…"
style={{ ...inputStyle, marginBottom: 0 }}
/>
<button
onClick={checkRiddle}
style={{
background: "#e8d5b7",
color: "#1a1512",
border: "none",
borderRadius: 12,
padding: "0 18px",
fontWeight: "bold",
cursor: "pointer",
}}
>
Check


{riddleFeedback && <p style={{ marginTop: 12, color: "#e8d5b7" }}>{riddleFeedback}}

)}
{/* TAB 5: MEMORY WALL */}
{tab === "wall" && (
<h2 style={{ marginTop: 0 }}>🕯️ {t.wall}
Leave a memory note on the cafe wall — visitors can read it years later.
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

)}
{w.message}
{w.created_at && (
<small style={{ opacity: 0.65, fontSize: 12 }}>
{new Date(w.created_at).toLocaleDateString()}

)}

))}

{wallLoading && Loading wall…}
{!wallLoading && !wall.length && (
No notes visible yet — be the first to leave a note on the wall!
)}
)}


);
}
