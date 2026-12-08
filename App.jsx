import { useState, useEffect } from "react";
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const ADMIN_PASS = "artscaffe";

const headers = {
  apikey: ANON_KEY, 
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
debate: "Full Table Debate",
one: "1-on-1",
songs: "Songs / Baritone",
hall: "Hall Art",
wall: "Wall — I was here",
theme: "Theme",
visitor: "Your reply (visitor)",
send: "Send",
continueTable: "Continue Table Dialogue →",
clearTable: "Clear Table",
liveRoundtable: "Live Roundtable",
name: "Your name",
message: "Leave a note on the cafe wall...",
post: "Stick Note to Wall",
refresh: "Refresh Wall",
wallSub: "Leave a memory note on the cafe wall — visitors can read it years later.",
wallEmpty: "No notes visible yet — be the first to leave a note on the wall!",
guide: "AIS Guide",
upload: "Upload Art",
discuss: "Discuss",
hallEmpty: "No artworks yet in hall-art bucket.",
play: "Sing with Baritone",
singing: "Singing…",
translating: "Translating...",
songsSub: "Write your own verses for Baritone First Sight, bring a song from YouTube, or translate lyrics.",
styleLabel: "1. Musical Style / Tempo (editable):",
lyricsLabel: "2. Song Lyrics (write your own or paste lyrics to translate):",
lyricsPlaceholder: "Write or paste song lyrics here...",
translateLyrics: "🌐 Translate Lyrics",
translatedLyricsTitle: "Translated Lyrics",
ytTitle: "Bring a Song from YouTube",
ytPlaceholder: "Paste a YouTube link (e.g. youtube.com...)",
jukeboxTitle: "Cafe Jukebox — Original Recordings",
uploadSongBtn: "🎵 Upload Your Song",
jukeboxEmpty: "No original recordings uploaded yet — upload MP3/WAV tracks to share in the cafe!",
translateBtn: "Translate",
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
continueTable: "Continuă Dialogul la Masă →",
clearTable: "Curăță Masa",
liveRoundtable: "Masă Rotundă Live",
name: "Numele tău",
message: "Lasă un bilețel pe peretele cafenelei...",
post: "Lipește pe Perete",
refresh: "Reîncarcă Peretele",
wallSub: "Lasă o amintire pe peretele cafenelei — vizitatorii o pot reciti peste ani.",
wallEmpty: "Niciun bilețel încă — fii primul care lasă un gând pe perete!",
guide: "Ghid AIS",
upload: "Încarcă Artă",
discuss: "Discută",
hallEmpty: "Nicio lucrare încă în Sala de Artă.",
play: "Cântă cu Baritonul",
singing: "Se cântă…",
translating: "Se traduce...",
songsSub: "Scrie propriile versuri la prima vedere, adu un cântec de pe YouTube sau tradu versurile.",
styleLabel: "1. Stil Muzical / Tempo (editabil):",
lyricsLabel: "2. Versurile Cântecului (scrie sau lipește versuri pentru traducere):",
lyricsPlaceholder: "Scrie sau lipește versurile cântecului aici...",
translateLyrics: "🌐 Tradu Versurile",
translatedLyricsTitle: "Versuri Traduse",
ytTitle: "Adu un Cântec de pe YouTube",
ytPlaceholder: "Lipește un link YouTube (ex. youtube.com...)",
jukeboxTitle: "Jukebox-ul Cafenelei — Înregistrări Originale",
uploadSongBtn: "🎵 Încarcă Cântecul Tău",
jukeboxEmpty: "Nicio înregistrare originală încă — încarcă piese MP3/WAV în cafenea!",
translateBtn: "Tradu",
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
continueTable: "Συνέχεια Διαλόγου →",
clearTable: "Καθαρισμός Τραπεζιού",
liveRoundtable: "Ζωντανή Συζήτηση",
name: "Το όνομά σου",
message: "Άφησε ένα σημείωμα στον τοίχο του καφέ...",
post: "Κόλλησε στον Τοίχο",
refresh: "Ανανέωση Τοίχου",
wallSub: "Άφησε μια ανάμνηση στον τοίχο — οι επισκέπτες μπορούν να τη διαβάσουν μετά από χρόνια.",
wallEmpty: "Δεν υπάρχουν σημειώματα ακόμα!",
guide: "Οδηγός AIS",
upload: "Ανέβασμα Έργου",
discuss: "Συζήτηση",
hallEmpty: "Δεν υπάρχουν έργα τέχνης ακόμα.",
play: "Τραγούδι με Βαρύτονο",
singing: "Τραγουδά…",
translating: "Μετάφραση...",
songsSub: "Γράψε τους δικούς σου στίχους, φέρε ένα τραγούδι από το YouTube ή μετάφρασε στίχους.",
styleLabel: "1. Μουσικό Στυλ / Τέμπο:",
lyricsLabel: "2. Στίχοι Τραγουδιού (γράψε ή επικόλλησε στίχους για μετάφραση):",
lyricsPlaceholder: "Γράψε ή επικόλλησε στίχους εδώ...",
translateLyrics: "🌐 Μετάφραση Στίχων",
translatedLyricsTitle: "Μεταφρασμένοι Στίχοι",
ytTitle: "Φέρε Τραγούδι από YouTube",
ytPlaceholder: "Επικόλλησε σύνδεσμο YouTube...",
jukeboxTitle: "Jukebox Καφέ — Πρωτότυπες Ηχογραφήσεις",
uploadSongBtn: "🎵 Ανέβασε το Τραγούδι σου",
jukeboxEmpty: "Δεν υπάρχουν ηχογραφήσεις ακόμα!",
translateBtn: "Μετάφραση",
},
ko: {
title: "사르트르의 손님들 · 아트 카페",
tag: "가십은 없다. 오직 사유만 있을 뿐",
debate: "원탁 토론",
one: "1:1 대화",
songs: "노래 / 바리톤",
hall: "아트 홀",
wall: "방명록 벽 — 다녀가다",
theme: "주제",
visitor: "방문자 답변",
send: "보내기",
continueTable: "대화 계속하기 →",
clearTable: "테이블 비우기",
liveRoundtable: "라이브 원탁",
name: "이름",
message: "카페 벽에 메모를 남겨보세요...",
post: "벽에 붙이기",
refresh: "새로고침",
wallSub: "카페 벽에 기억을 남기세요 — 몇 년 후에도 다시 볼 수 있습니다.",
wallEmpty: "아직 메모가 없습니다 — 첫 번째 메모를 남겨보세요!",
guide: "AIS 가이드",
upload: "작품 업로드",
discuss: "토론하기",
hallEmpty: "아직 등록된 작품이 없습니다.",
play: "바리톤으로 부르기",
singing: "노래하는 중…",
translating: "번역 중...",
songsSub: "직접 가사를 쓰거나, 유튜브 노래를 가져와 가사를 번역해 보세요.",
styleLabel: "1. 음악 스타일 / 템포:",
lyricsLabel: "2. 노래 가사 (직접 작성하거나 번역할 가사 붙여넣기):",
lyricsPlaceholder: "여기에 가사를 입력하거나 붙여넣으세요...",
translateLyrics: "🌐 가사 번역하기",
translatedLyricsTitle: "번역된 가사",
ytTitle: "유튜브에서 노래 가져오기",
ytPlaceholder: "유튜브 링크를 붙여넣으세요...",
jukeboxTitle: "카페 주크박스 — 오리지널 녹음",
uploadSongBtn: "🎵 내 노래 업로드",
jukeboxEmpty: "아직 업로드된 곡이 없습니다!",
translateBtn: "번역",
},
es: {
title: "Los Invitados de Sartre · Art's Caffe",
tag: "Sin chismes. Solo ideas",
debate: "Debate en la Mesa",
one: "1-a-1",
songs: "Canciones / Barítono",
hall: "Sala de Arte",
wall: "Muro — Estuve aquí",
theme: "Tema",
visitor: "Tu respuesta (visitante)",
send: "Enviar",
continueTable: "Continuar Diálogo →",
clearTable: "Limpiar Mesa",
liveRoundtable: "Mesa Redonda en Vivo",
name: "Tu nombre",
message: "Deja una nota en el muro del café...",
post: "Pegar en el Muro",
refresh: "Actualizar Muro",
wallSub: "Deja un recuerdo en el muro — los visitantes podrán leerlo años después.",
wallEmpty: "Aún no hay notas — ¡sé el primero en escribir!",
guide: "Guía AIS",
upload: "Subir Arte",
discuss: "Debatir",
hallEmpty: "Aún no hay obras en la sala.",
play: "Cantar con Barítono",
singing: "Cantando…",
translating: "Traduciendo...",
songsSub: "Escribe tus propios versos, trae una canción de YouTube o traduce la letra.",
styleLabel: "1. Estilo Musical / Tempo:",
lyricsLabel: "2. Letra de la Canción (escribe o pega la letra para traducir):",
lyricsPlaceholder: "Escribe o pega la letra aquí...",
translateLyrics: "🌐 Traducir Letra",
translatedLyricsTitle: "Letra Traducida",
ytTitle: "Traer Canción de YouTube",
ytPlaceholder: "Pega un enlace de YouTube...",
jukeboxTitle: "Jukebox del Café — Grabaciones Originales",
uploadSongBtn: "🎵 Subir Tu Canción",
jukeboxEmpty: "¡Aún no hay grabaciones originales!",
translateBtn: "Traducir",
},
zh: {
title: "萨特的客人们 · 艺术咖啡馆",
tag: "没有八卦，只有思想",
debate: "圆桌辩论",
one: "一对一",
songs: "歌曲 / 男中音",
hall: "艺术大厅",
wall: "留言墙 — 我曾来过",
theme: "主题",
visitor: "你的回应（访客）",
send: "发送",
continueTable: "继续圆桌对话 →",
clearTable: "清空桌面",
liveRoundtable: "现场圆桌",
name: "你的名字",
message: "在咖啡馆墙上留下一张便条...",
post: "贴在墙上",
refresh: "刷新留言墙",
wallSub: "在墙上留下回忆——多年后依然可以重温。",
wallEmpty: "还没有留言——成为第一个留言的人吧！",
guide: "AIS 指南",
upload: "上传作品",
discuss: "讨论",
hallEmpty: "艺术大厅暂无作品。",
play: "男中音演唱",
singing: "演唱中…",
translating: "翻译中...",
songsSub: "写下你的歌词、从 YouTube 引入歌曲，或翻译歌词内容。",
styleLabel: "1. 音乐风格 / 节奏：",
lyricsLabel: "2. 歌词（写下原创歌词或粘贴歌词进行翻译）：",
lyricsPlaceholder: "在此输入或粘贴歌词...",
translateLyrics: "🌐 翻译歌词",
translatedLyricsTitle: "翻译后的歌词",
ytTitle: "从 YouTube 引入歌曲",
ytPlaceholder: "粘贴 YouTube 链接...",
jukeboxTitle: "咖啡馆点唱机 — 原创录音",
uploadSongBtn: "🎵 上传你的歌曲",
jukeboxEmpty: "暂无原创录音上传！",
translateBtn: "翻译",
},
fr: {
title: "Les Invités de Sartre · Art's Caffe",
tag: "Pas de commérages. Rien que des idées",
debate: "Débat à la Table",
one: "1-à-1",
songs: "Chansons / Baryton",
hall: "Galerie d'Art",
wall: "Mur — J'étais ici",
theme: "Thème",
visitor: "Votre réplique (visiteur)",
send: "Envoyer",
continueTable: "Continuer le Dialogue →",
clearTable: "Effacer la Table",
liveRoundtable: "Table Ronde en Direct",
name: "Votre nom",
message: "Laissez un mot sur le mur du café...",
post: "Coller au Mur",
refresh: "Actualiser le Mur",
wallSub: "Laissez un souvenir sur le mur — les visiteurs pourront le relire dans des années.",
wallEmpty: "Aucune note pour l'instant — soyez le premier à écrire !",
guide: "Guide AIS",
upload: "Publier une Œuvre",
discuss: "Discuter",
hallEmpty: "Aucune œuvre dans la galerie pour le moment.",
play: "Chanter (Baryton)",
singing: "Chant en cours…",
translating: "Traduction...",
songsSub: "Écrivez vos propres vers, apportez un morceau YouTube ou traduisez les paroles.",
styleLabel: "1. Style Musical / Tempo :",
lyricsLabel: "2. Paroles de la Chanson (écrivez ou collez des paroles à traduire) :",
lyricsPlaceholder: "Écrivez ou collez les paroles ici...",
translateLyrics: "🌐 Traduire les Paroles",
translatedLyricsTitle: "Paroles Traduites",
ytTitle: "Apporter une Chanson depuis YouTube",
ytPlaceholder: "Collez un lien YouTube...",
jukeboxTitle: "Jukebox du Café — Enregistrements Originaux",
uploadSongBtn: "🎵 Publier Votre Chanson",
jukeboxEmpty: "Aucun enregistrement original pour l'instant !",
translateBtn: "Traduire",
},
de: {
title: "Sartres Gäste · Art's Caffe",
tag: "Kein Klatsch. Nur Ideen",
debate: "Tischdebatte",
one: "1-zu-1",
songs: "Lieder / Bariton",
hall: "Kunsthalle",
wall: "Wand — Ich war hier",
theme: "Thema",
visitor: "Deine Antwort (Besucher)",
send: "Senden",
continueTable: "Gespräch fortsetzen →",
clearTable: "Tisch leeren",
liveRoundtable: "Live-Gesprächsrunde",
name: "Dein Name",
message: "Hinterlasse eine Notiz an der Café-Wand...",
post: "An die Wand heften",
refresh: "Wand aktualisieren",
wallSub: "Hinterlasse eine Erinnerung — Besucher können sie noch Jahre später lesen.",
wallEmpty: "Noch keine Notizen — sei der Erste!",
guide: "AIS-Leitfaden",
upload: "Kunst hochladen",
discuss: "Diskutieren",
hallEmpty: "Noch keine Kunstwerke vorhanden.",
play: "Mit Bariton singen",
singing: "Singt…",
translating: "Übersetzen...",
songsSub: "Schreibe eigene Verse, bring einen YouTube-Song mit oder übersetze Liedtexte.",
styleLabel: "1. Musikstil / Tempo:",
lyricsLabel: "2. Liedtext (eigene Verse schreiben oder Text zum Übersetzen einfügen):",
lyricsPlaceholder: "Liedtext hier eingeben oder einfügen...",
translateLyrics: "🌐 Liedtext übersetzen",
translatedLyricsTitle: "Übersetzter Liedtext",
ytTitle: "Song von YouTube mitbringen",
ytPlaceholder: "YouTube-Link einfügen...",
jukeboxTitle: "Café-Jukebox — Originalaufnahmen",
uploadSongBtn: "🎵 Eigenen Song hochladen",
jukeboxEmpty: "Noch keine Originalaufnahmen hochgeladen!",
translateBtn: "Übersetzen",
},
pt: {
title: "Os Convidados de Sartre · Art's Caffe",
tag: "Sem fofocas. Apenas ideias",
debate: "Debate na Mesa",
one: "1-para-1",
songs: "Canções / Barítono",
hall: "Salão de Arte",
wall: "Mural — Estive aqui",
theme: "Tema",
visitor: "Sua resposta (visitante)",
send: "Enviar",
continueTable: "Continuar Diálogo →",
clearTable: "Limpar Mesa",
liveRoundtable: "Mesa Redonda ao Vivo",
name: "Seu nome",
message: "Deixe um bilhete no mural do café...",
post: "Colar no Mural",
refresh: "Atualizar Mural",
wallSub: "Deixe uma lembrança no mural — visitantes poderão reler anos depois.",
wallEmpty: "Nenhuma nota ainda — seja o primeiro a escrever!",
guide: "Guia AIS",
upload: "Enviar Arte",
discuss: "Discutir",
hallEmpty: "Nenhuma obra no salão ainda.",
play: "Cantar com Barítono",
singing: "Cantando…",
translating: "Traduzindo...",
songsSub: "Escreva seus próprios versos, traga uma música do YouTube ou traduza a letra.",
styleLabel: "1. Estilo Musical / Tempo:",
lyricsLabel: "2. Letra da Música (escreva ou cole a letra para traduzir):",
lyricsPlaceholder: "Escreva ou cole a letra aqui...",
translateLyrics: "🌐 Traduzir Letra",
translatedLyricsTitle: "Letra Traduzida",
ytTitle: "Trazer Música do YouTube",
ytPlaceholder: "Cole um link do YouTube...",
jukeboxTitle: "Jukebox do Café — Gravações Originais",
uploadSongBtn: "🎵 Enviar Sua Música",
jukeboxEmpty: "Nenhuma gravação original enviada ainda!",
translateBtn: "Traduzir",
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
.replace(/\n/g, "\n")
.replace(/*/g, "")
.trim();
}
const NOTE_COLORS = ["#f6e58d", "#ffbe76", "#badc58", "#dff9fb", "#f8a5c2"];
const KARAOKE_SONGS = [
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
  const [theme, setTheme] = useState("");
  const [visitor, setVisitor] = useState("");
  const [history, setHistory] = useState([]);
  const [debate, setDebate] = useState([]);
  const [loadingDebate, setLoadingDebate] = useState(false);
  const [debateError, setDebateError] = useState("");

  const [oneGuest, setOneGuest] = useState("ais");
  const [oneInput, setOneInput] = useState("");
  const [oneChat, setOneChat] = useState([]);
  const [oneLoading, setOneLoading] = useState(false);

  • const [song, setSong] = useState("custom");
const [songStyle, setSongStyle] = useState(KARAOKE_SONGS.at(0).style);
const [songLyrics, setSongLyrics] = useState("");
const [ytUrl, setYtUrl] = useState("");
const [translatedLyrics, setTranslatedLyrics] = useState("");
const [lyricsTranslating, setLyricsTranslating] = useState(false);function getYoutubeEmbedUrl(url) {
const clean = (url || "").trim();
if (!clean) return "";
const match = clean.match(/(?:youtube.com|youtu.be/|youtube.com|youtube.com)([a-zA-Z0-9_-]{11})/);
const videoId = match ? match.at(1) : "";
return videoId ? "youtube.com" + videoId : "";
}async function translateLyrics() {
if (!songLyrics.trim()) return;
setLyricsTranslating(true);
setTranslatedLyrics("");
try {
const data = await callFn("hyper-translator", {
text: songLyrics,
target: lang,
mode: "lyrics",
});
const tr = data?.translated || cleanText(data);
setTranslatedLyrics(tr);
} catch (e) {
setTranslatedLyrics(String(e.message || e));
}
setLyricsTranslating(false);
}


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

        {tab === "debate" && (<h2 style={{ marginTop: 0 }}>{t.debate} — {t.liveRoundtable}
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
{loadingDebate ? "…" : t.continueTable}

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
{t.clearTable}

)}

{debateError && <p style={{ color: "#ff9a9a", marginTop: 12 }}>{debateError}}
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
            <strong style={{ textTransform: "uppercase", letterSpacing: 0.5 }}>{d.speaker}</strong>
                  <p style={{ margin: "6px 0 0" }}>{d.text}</p>
                </div>
              ))}
            </div>
          </section>
        )} )}

          {tab === "songs" && (
          <section style={{ background: "#2a231e", padding: 24, borderRadius: 18 }}>
            <h2 style={{ marginTop: 0 }}>{t.songs} — Baritone Voice (First Sight & Lyrics)</h2>
            <p style={{ opacity: 0.8, fontStyle: "italic", marginTop: -6 }}>
              {t.songsSub}
            </p>

            <div style={{ background: "#3a322b", padding: 16, borderRadius: 14, marginBottom: 18 }}>
              <h3 style={{ marginTop: 0, marginBottom: 10 }}>🎬 {t.ytTitle}</h3>
              <input
                value={ytUrl}
                onChange={(e) => setYtUrl(e.target.value)}
                placeholder={t.ytPlaceholder}
                style={inputStyle}
              />
              {getYoutubeEmbedUrl(ytUrl) && (
                <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: 12, marginTop: 8 }}>
                  <iframe
                    src={getYoutubeEmbedUrl(ytUrl)}
                    title="Cafe YouTube Player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
                  />
                </div>
              )}
            </div>

            <label style={{ display: "block", marginBottom: 6, fontSize: 14, opacity: 0.85 }}>
              {t.styleLabel}
            </label>
            <input
              value={songStyle}
              onChange={(e) => setSongStyle(e.target.value)}
              placeholder="e.g. Low male baritone, warm, close-mic cafe ballad, slow piano"
              style={inputStyle}
            />

            <label style={{ display: "block", marginBottom: 6, fontSize: 14, opacity: 0.85 }}>
              {t.lyricsLabel}
            </label>
            <textarea
              rows={5}
              value={songLyrics}
              onChange={(e) => setSongLyrics(e.target.value)}
              placeholder={t.lyricsPlaceholder}
              style={{ ...inputStyle, resize: "vertical", whiteSpace: "pre-wrap" }}
            />

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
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
                {singerLoading ? t.singing : "▶ " + t.play}
              </button>

              <button
                onClick={translateLyrics}
                disabled={lyricsTranslating || !songLyrics.trim()}
                style={{
                  background: "#3a322b",
                  color: "#f5ead9",
                  padding: "12px 22px",
                  borderRadius: 22,
                  border: "1px solid #e8d5b7",
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: "bold",
                }}
              >
                {lyricsTranslating ? t.translating : t.translateLyrics}
              </button>
            </div>

            {translatedLyrics && (
              <div
                style={{
                  background: "#f5ead9",
                  color: "#1a1512",
                  padding: 18,
                  borderRadius: 14,
                  marginTop: 16,
                  whiteSpace: "pre-line",
                }}
              >
                <strong style={{ display: "block", marginBottom: 6 }}>{t.translatedLyricsTitle} ({lang.toUpperCase()}):</strong>
                {translatedLyrics}
              </div>
            )}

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
              <h3 style={{ margin: 0 }}>{t.jukeboxTitle}</h3>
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
                {t.uploadSongBtn}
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
                  {t.jukeboxEmpty}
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
