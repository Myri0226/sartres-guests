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
  { code: "el", label: "Ελληνικά", flag: "🇬🇷" },
  { code: "ko", label: "한국어", flag: "🇰🇷" },
  { code: "zh", label: "中文", flag: "🇨🇳" },
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "uk", label: "Українська", flag: "🇺🇦" },
];


const UI_TEXT = {
  en: {
    subtitle: "An intellectual refuge for young artists, dialogue, and music",
    ais: "Ais (Guide)",
    salon: "Artist Salon",
    singer: "Singer & Karaoke",
    books: "Books",
    games: "Games",
    wall: "Memory Wall",
    voiceOn: "Voice: ON",
    voiceOff: "Voice: OFF",
    stopVoice: "Stop Voice",
    clearChat: "Clear Chat",
    listenReply: "Listen",
    askPlaceholder: "Ask Ais about art, schools, music, or share a thought…",
    send: "Send",
    aisThinking: "Ais is reflecting…",
    welcomeAis:
      "Welcome to Art's Café. I am Ais — your intellectual guide and warm observer here. Share your work, a song, or ask about art schools and institutions.",
    salonIntro: "Post your artwork, writing, or idea — discuss with fellow artists and request Ais's institutional guidance.",
    artistName: "Your artist name",
    mediumPlaceholder: "Medium (e.g. Oil painting, Poetry, Photography…)",
    artworkTitle: "Title of your work",
    artworkContent: "Describe your piece, paste an excerpt, or share your creative direction…",
    publishWork: "Share in Salon",
    askGuidance: "Ask Ais for Schools & Guidance",
    generatingGuidance: "Ais is researching institutions…",
    aisGuidanceTitle: "Ais — Academic & Institutional Guidance",
    commentPlaceholder: "Join the salon discussion…",
    replyBtn: "Reply",
    songPlaceholder: "Enter song title, artist, or paste lyrics…",
    playSong: "Sing (ElevenLabs)",
    karaokeBtn: "YouTube Karaoke / Try Yourself",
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
    riddleText: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
    riddlePlaceholder: "Your answer…",
    checkBtn: "Check",
    wallIntro: "Leave a memory note on the Art's Café wall — visitors can read it years later.",
    emptyWall: "No notes visible yet — be the first to leave a note on the wall!",
  },
  ro: {
    subtitle: "Un refugiu intelectual pentru tineri artiști, dialog și muzică",
    ais: "Ais (Ghid)",
    salon: "Salonul Artiștilor",
    singer: "Cântăreț & Karaoke",
    books: "Cărți",
    games: "Jocuri",
    wall: "Peretele Amintirilor",
    voiceOn: "Voce: PORNITĂ",
    voiceOff: "Voce: OPRITĂ",
    stopVoice: "Oprește Vocea",
    clearChat: "Șterge Conversația",
    listenReply: "Ascultă",
    askPlaceholder: "Întreabă-l pe Ais despre artă, școli, muzică sau împărtășește un gând…",
    send: "Trimite",
    aisThinking: "Ais reflectează…",
    welcomeAis:
      "Bine ai venit la Art's Café. Sunt Ais — ghidul tău intelectual și observatorul cald al acestui salon. Împărtășește o lucrare, o melodie sau întreabă-mă despre școli și instituții de artă.",
    salonIntro: "Publică lucrarea, textul sau ideea ta — discută cu alți artiști și cere ghidajul lui Ais pentru școli și rezidențe.",
    artistName: "Numele tău de artist",
    mediumPlaceholder: "Mediu (ex. Pictură în ulei, Poezie, Fotografie…)",
    artworkTitle: "Titlul lucrării",
    artworkContent: "Descrie lucrarea ta, lipește un fragment sau direcția ta artistică…",
    publishWork: "Publică în Salon",
    askGuidance: "Cere lui Ais Școli & Ghidaj",
    generatingGuidance: "Ais caută instituții potrivite…",
    aisGuidanceTitle: "Ais — Ghidaj Academic și Instituțional",
    commentPlaceholder: "Participă la discuția din salon…",
    replyBtn: "Răspunde",
    songPlaceholder: "Scrie numele piesei, artistul sau lipește versuri…",
    playSong: "Cântă (ElevenLabs)",
    karaokeBtn: "YouTube Karaoke / Try Yourself",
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
    riddleText: "Am orașe, dar nu am case. Am munți, dar nu am copaci. Am ape, dar nu am pești. Ce sunt?",
    riddlePlaceholder: "Răspunsul tău…",
    checkBtn: "Verifică",
    wallIntro: "Lasă o amintire pe peretele Art's Café — vizitatorii o vor putea citi peste ani.",
    emptyWall: "Nicio notiță încă — fii primul care lasă un gând pe perete!",
  },
  fr: {
    subtitle: "Un refuge intellectuel pour jeunes artistes, dialogue et musique",
    ais: "Ais (Guide)",
    salon: "Salon des Artistes",
    singer: "Chanteur & Karaoké",
    books: "Livres",
    games: "Jeux",
    wall: "Mur des Souvenirs",
    voiceOn: "Voix : ACTIVÉE",
    voiceOff: "Voix : DÉSACTIVÉE",
    stopVoice: "Arrêter la voix",
    clearChat: "Effacer le chat",
    listenReply: "Écouter",
    askPlaceholder: "Demandez à Ais sur l'art, les écoles, la musique…",
    send: "Envoyer",
    aisThinking: "Ais réfléchit…",
    welcomeAis:
      "Bienvenue à Art's Café. Je suis Ais — votre guide intellectuel et observateur bienveillant. Partagez une œuvre, une chanson ou demandez des conseils sur les écoles d'art.",
    salonIntro: "Publiez votre œuvre ou idée — échangez avec d'autres artistes et demandez les conseils d'Ais.",
    artistName: "Votre nom d'artiste",
    mediumPlaceholder: "Médium (ex. Peinture à l'huile, Poésie, Photographie…)",
    artworkTitle: "Titre de l'œuvre",
    artworkContent: "Décrivez votre œuvre ou partagez un extrait…",
    publishWork: "Publier au Salon",
    askGuidance: "Demander à Ais (Écoles & Résidences)",
    generatingGuidance: "Ais recherche des institutions…",
    aisGuidanceTitle: "Ais — Orientation Académique et Culturelle",
    commentPlaceholder: "Rejoindre la discussion du salon…",
    replyBtn: "Répondre",
    songPlaceholder: "Titre de chanson, artiste ou paroles…",
    playSong: "Chanter (ElevenLabs)",
    karaokeBtn: "YouTube Karaoké / Try Yourself",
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
    riddleText: "J'ai des villes, mais pas de maisons. J'ai des montagnes, mais pas d'arbres. J'ai de l'eau, mais pas de poissons. Qui suis-je ?",
    riddlePlaceholder: "Votre réponse…",
    checkBtn: "Vérifier",
    wallIntro: "Laissez un souvenir sur le mur d'Art's Café.",
    emptyWall: "Aucune note pour le moment — soyez le premier !",
  },
  es: {
    subtitle: "Un refugio intelectual para jóvenes artistas, diálogo y música",
    ais: "Ais (Guía)",
    salon: "Salón de Artistas",
    singer: "Cantante y Karaoke",
    books: "Libros",
    games: "Juegos",
    wall: "Muro de Recuerdos",
    voiceOn: "Voz: ACTIVADA",
    voiceOff: "Voz: APAGADA",
    stopVoice: "Detener voz",
    clearChat: "Borrar chat",
    listenReply: "Escuchar",
    askPlaceholder: "Pregunta a Ais sobre arte, escuelas, música…",
    send: "Enviar",
    aisThinking: "Ais está reflexionando…",
    welcomeAis:
      "Bienvenido a Art's Café. Soy Ais — tu guía intelectual y observador atento. Comparte tu obra, una canción o pregunta por escuelas e instituciones de arte.",
    salonIntro: "Publica tu obra o idea — debate con otros artistas y pide orientación institucional a Ais.",
    artistName: "Tu nombre artístico",
    mediumPlaceholder: "Disciplina (ej. Óleo, Poesía, Fotografía…)",
    artworkTitle: "Título de la obra",
    artworkContent: "Describe tu obra o comparte un fragmento…",
    publishWork: "Publicar en el Salón",
    askGuidance: "Pedir Guía de Escuelas a Ais",
    generatingGuidance: "Ais busca instituciones…",
    aisGuidanceTitle: "Ais — Orientación Académica e Institucional",
    commentPlaceholder: "Únete a la conversación del salón…",
    replyBtn: "Responder",
    songPlaceholder: "Título de canción, artista o letra…",
    playSong: "Cantar (ElevenLabs)",
    karaokeBtn: "YouTube Karaoke / Try Yourself",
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
riddleText: "Tengo ciudades, pero no casas. Tengo montañas, pero no árboles. Tengo agua, pero no peces. ¿Qué soy?",
riddlePlaceholder: "Tu respuesta…",
checkBtn: "Comprobar",
wallIntro: "Deja un recuerdo en el muro de Art's Café.",
emptyWall: "Aún no hay notas — ¡sé el primero en escribir!",
},
de: {
subtitle: "Ein intellektueller Zufluchtsort für junge Künstler, Dialog und Musik",
ais: "Ais (Mentor)",
salon: "Künstlersalon",
singer: "Sänger & Karaoke",
books: "Bücher",
games: "Spiele",
wall: "Erinnerungswand",
voiceOn: "Stimme: AN",
voiceOff: "Stimme: AUS",
stopVoice: "Stimme stoppen",
clearChat: "Chat löschen",
listenReply: "Anhören",
askPlaceholder: "Frag Ais nach Kunst, Hochschulen, Musik…",
send: "Senden",
aisThinking: "Ais denkt nach…",
welcomeAis:
"Willkommen im Art's Café. Ich bin Ais — dein intellektueller Wegbegleiter und aufmerksamer Beobachter. Teile deine Kunst, ein Lied oder frage nach Kunsthochschulen.",
salonIntro: "Teile dein Werk – diskutiere mit anderen Künstlern und bitte Ais um Empfehlungen für Institutionen.",
artistName: "Dein Künstlername",
mediumPlaceholder: "Medium (z. B. Ölmalerei, Poesie, Fotografie…)",
artworkTitle: "Titel des Werks",
artworkContent: "Beschreibe dein Werk oder teile einen Auszug…",
publishWork: "Im Salon veröffentlichen",
askGuidance: "Ais nach Hochschulen & Stipendien fragen",
generatingGuidance: "Ais sucht Institutionen…",
aisGuidanceTitle: "Ais — Akademische & Kulturelle Orientierung",
commentPlaceholder: "An der Diskussion teilnehmen…",
replyBtn: "Antworten",
songPlaceholder: "Songtitel, Künstler oder Liedtext…",
playSong: "Singen (ElevenLabs)",
karaokeBtn: "YouTube Karaoke / Try Yourself",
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
riddleText: "Ich habe Städte, aber keine Häuser. Ich habe Berge, aber keine Bäume. Ich habe Wasser, aber keine Fische. Was bin ich?",
riddlePlaceholder: "Deine Antwort…",
checkBtn: "Prüfen",
wallIntro: "Hinterlasse eine Erinnerung an der Wand des Art's Café.",
emptyWall: "Noch keine Notizen – sei der Erste!",
},
it: {
subtitle: "Un rifugio intellettuale per giovani artisti, dialogo e musica",
ais: "Ais (Guida)",
salon: "Salotto degli Artisti",
singer: "Cantante & Karaoke",
books: "Libri",
games: "Giochi",
wall: "Muro dei Ricordi",
voiceOn: "Voce: ATTIVA",
voiceOff: "Voce: SPENTA",
stopVoice: "Ferma voce",
clearChat: "Cancella chat",
listenReply: "Ascolta",
askPlaceholder: "Chiedi ad Ais di arte, accademie, musica…",
send: "Invia",
aisThinking: "Ais sta riflettendo…",
welcomeAis:
"Benvenuto ad Art's Café. Sono Ais — la tua guida intellettuale e osservatore attento. Condividi una tua opera, una canzone o chiedi informazioni su scuole e residenze d'arte.",
salonIntro: "Pubblica la tua opera — confrontati con altri artisti e chiedi ad Ais consigli sulle istituzioni.",
artistName: "Il tuo nome d'arte",
mediumPlaceholder: "Tecnica (es. Pittura a olio, Poesia, Fotografia…)",
artworkTitle: "Titolo dell'opera",
artworkContent: "Descrivi la tua opera o condividi un estratto…",
publishWork: "Pubblica nel Salotto",
askGuidance: "Chiedi ad Ais Scuole e Residenze",
generatingGuidance: "Ais sta cercando istituzioni…",
aisGuidanceTitle: "Ais — Orientamento Accademico e Culturale",
commentPlaceholder: "Partecipa alla discussione…",
replyBtn: "Rispondi",
songPlaceholder: "Titolo della canzone, artista o testo…",
playSong: "Canta (ElevenLabs)",
karaokeBtn: "YouTube Karaoke / Try Yourself",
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
riddleText: "Ho città, ma non case. Ho montagne, ma non alberi. Ho acqua, ma non pesci. Cosa sono?",
riddlePlaceholder: "La tua risposta…",
checkBtn: "Verifica",
wallIntro: "Lascia un ricordo sul muro di Art's Café.",
emptyWall: "Nessuna nota ancora — sii il primo a scrivere!",
},
ru: {
subtitle: "Интеллектуальное убежище для молодых художников, диалога и музыки",
ais: "Ais (Наставник)",
salon: "Салон Художников",
singer: "Певец и Караоке",
books: "Книги",
games: "Игры",
wall: "Стена Памяти",
voiceOn: "Голос: ВКЛ",
voiceOff: "Голос: ВЫКЛ",
stopVoice: "Остановить голос",
clearChat: "Очистить чат",
listenReply: "Слушать",
askPlaceholder: "Спросите Ais об искусстве, школах, музыке…",
send: "Отправить",
aisThinking: "Ais размышляет…",
welcomeAis:
"Добро пожаловать в Art's Café. Я Ais — ваш интеллектуальный проводник и внимательный наблюдатель. Поделитесь работой, песней или спросите о художественных школах.",
salonIntro: "Опубликуйте свою работу — обсудите её с другими художниками и попросите рекомендации у Ais.",
artistName: "Ваше имя",
mediumPlaceholder: "Направление (живопись, поэзия, фотография…)",
artworkTitle: "Название работы",
artworkContent: "Опишите вашу работу или поделитесь отрывком…",
publishWork: "Опубликовать в салоне",
askGuidance: "Спросить Ais о школах и резиденциях",
generatingGuidance: "Ais подбирает институции…",
aisGuidanceTitle: "Ais — Академический и культурный гид",
commentPlaceholder: "Присоединиться к обсуждению…",
replyBtn: "Ответить",
songPlaceholder: "Название песни, исполнитель или текст…",
playSong: "Спеть (ElevenLabs)",
karaokeBtn: "YouTube Караоке / Try Yourself",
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
riddleText: "У меня есть города, но нет домов. Есть горы, но нет деревьев. Есть вода, но нет рыбы. Что я?",
riddlePlaceholder: "Ваш ответ…",
checkBtn: "Проверить",
wallIntro: "Оставьте заметку на стене Art's Café.",
emptyWall: "Записей пока нет — будьте первым!",
},
uk: {
subtitle: "Інтелектуальний прихисток для молодих митців, діалогу та музики",
ais: "Ais (Гід)",
salon: "Салон Митців",
singer: "Співак і Караоке",
books: "Книги",
games: "Ігри",
wall: "Стіна Пам'яті",
voiceOn: "Голос: УВІМК",
voiceOff: "Голос: ВИМК",
stopVoice: "Зупинити голос",
clearChat: "Очистити чат",
listenReply: "Слухати",
askPlaceholder: "Запитайте Ais про мистецтво, школи, музику…",
send: "Надіслати",
aisThinking: "Ais розмірковує…",
welcomeAis:
"Ласкаво просимо до Art's Café. Я Ais — ваш інтелектуальний гід і теплий спостерігач. Поділіться роботою, піснею або запитайте про мистецькі школи.",
salonIntro: "Опублікуйте свою роботу — обговоріть її з іншими митцями та отримайте поради від Ais.",
artistName: "Ваше ім'я митця",
mediumPlaceholder: "Напрямок (живопис, поезія, фотографія…)",
artworkTitle: "Назва роботи",
artworkContent: "Опишіть вашу роботу або поділіться уривком…",
publishWork: "Опублікувати в салоні",
askGuidance: "Запитати Ais про школи та резиденції",
generatingGuidance: "Ais шукає інституції…",
aisGuidanceTitle: "Ais — Академічний та культурний гід",
commentPlaceholder: "Приєднатися до обговорення…",
replyBtn: "Відповісти",
songPlaceholder: "Назва пісні, виконавець або текст…",
playSong: "Заспівати (ElevenLabs)",
karaokeBtn: "YouTube Караоке / Try Yourself",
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
riddleText: "У мене є міста, але немає будинків. Є гори, але немає дерев. Є вода, але немає риби. Що я?",
riddlePlaceholder: "Ваша відповідь…",
checkBtn: "Перевірити",
wallIntro: "Залиште спогад на стіні Art's Café.",
    emptyWall: "Записів ще немає — будьте першим, хто залишить запис на стіні!",
  },
  el: {
    subtitle: "Ένα πνευματικό καταφύγιο για νέους καλλιτέχνες, διάλογο και μουσική",
    ais: "Ais (Οδηγός)",
    salon: "Σαλόνι Καλλιτεχνών",
    singer: "Τραγούδι & Καραόκε",
    books: "Βιβλία",
    games: "Παιχνίδια",
    wall: "Τοίχος Αναμνήσεων",
    voiceOn: "Φωνή: ΕΝΕΡΓΗ",
    voiceOff: "Φωνή: ΑΝΕΝΕΡΓΗ",
    stopVoice: "Διακοπή Φωνής",
    clearChat: "Καθαρισμός Συνομιλίας",
    listenReply: "Ακρόαση",
    askPlaceholder: "Ρωτήστε τον Ais για την τέχνη, τις σχολές, τη μουσική…",
    send: "Αποστολή",
    aisThinking: "Ο Ais σκέφτεται…",
    welcomeAis:
      "Καλώς ήρθατε στο Art's Café. Είμαι ο Ais — ο πνευματικός σας οδηγός και θερμός παρατηρητής. Μοιραστείτε το έργο σας, ένα τραγούδι ή ρωτήστε για σχολές και ιδρύματα τέχνης.",
    salonIntro: "Δημοσιεύστε το έργο, το κείμενο ή την ιδέα σας — συζητήστε με άλλους καλλιτέχνες και ζητήστε καθοδήγηση από τον Ais.",
    artistName: "Το καλλιτεχνικό σας όνομα",
    mediumPlaceholder: "Μέσο (π.χ. Ελαιογραφία, Ποίηση, Φωτογραφία…)",
    artworkTitle: "Τίτλος του έργου σας",
    artworkContent: "Περιγράψτε το έργο σας, επικολλήστε ένα απόσπασμα ή μοιραστείτε τη δημιουργική σας κατεύθυνση…",
    publishWork: "Δημοσίευση στο Σαλόνι",
    askGuidance: "Ζητήστε από τον Ais Σχολές & Καθοδήγηση",
    generatingGuidance: "Ο Ais αναζητά ιδρύματα…",
    aisGuidanceTitle: "Ais — Ακαδημαϊκή & Ιδρυματική Καθοδήγηση",
    commentPlaceholder: "Συμμετέχετε στη συζήτηση του σαλονιού…",
    replyBtn: "Απάντηση",
    songPlaceholder: "Εισαγάγετε τίτλο τραγουδιού, καλλιτέχνη ή στίχους…",
    playSong: "Τραγούδι (ElevenLabs)",
    karaokeBtn: "YouTube Καραόκε / Δοκιμάστε Μόνοι σας",
    translateLyrics: "Μετάφραση στίχων στα",
    translating: "Μετάφραση…",
    lyricsTitle: "Στίχοι",
    translatedLyricsTitle: "Μεταφρασμένοι Στίχοι",
    bookTitlePlaceholder: "Τίτλος βιβλίου ή συγγραφέας…",
    bookNotesPlaceholder: "Οι σκέψεις σας, αγαπημένο απόφθεγμα ή σημειώσεις…",
    saveBook: "Αποθήκευση Βιβλίου",
    name: "Το όνομά σας",
    message: "Αφήστε ένα σημείωμα στον τοίχο…",
    post: "Δημοσίευση",
    refresh: "Ανανέωση",
    adminLogin: "Διαχειριστής",
    adminLogout: "Έξοδος Διαχειριστή",
    riddleText: "Έχω πόλεις, αλλά όχι σπίτια. Έχω βουνά, αλλά όχι δέντρα. Έχω νερό, αλλά όχι ψάρια. Τι είμαι;",
    riddlePlaceholder: "Η απάντησή σας…",
    checkBtn: "Έλεγχος",
    wallIntro: "Αφήστε μια ανάμνηση στον τοίχο του Art's Café — οι επισκέπτες θα μπορούν να τη διαβάσουν χρόνια αργότερα.",
    emptyWall: "Δεν υπάρχουν σημειώματα ακόμα — γίνετε ο πρώτος που θα αφήσει ένα σημείωμα στον τοίχο!",
  },
  ko: {
    subtitle: "젊은 예술가들과 대화, 음악을 위한 지적 안식처",
    ais: "Ais (가이드)",
    salon: "아티스트 살롱",
    singer: "보컬 & 노래방",
    books: "도서",
    games: "게임",
    wall: "추억의 벽",
    voiceOn: "음성: 켜짐",
    voiceOff: "음성: 꺼짐",
    stopVoice: "음성 중지",
    clearChat: "대화 지우기",
    listenReply: "듣기",
    askPlaceholder: "예술, 예술학교, 음악에 대해 Ais에게 물어보거나 생각을 나누세요…",
    send: "보내기",
    aisThinking: "Ais가 사색 중입니다…",
    welcomeAis:
      "Art's Café에 오신 것을 환영합니다. 저는 Ais — 이곳의 지적 안내자이자 따뜻한 관찰자입니다. 작품이나 노래를 나누거나 예술학교 및 기관에 대해 물어보세요.",
    salonIntro: "작품, 글, 아이디어를 올리고 동료 예술가들과 대화하며 Ais에게 예술학교 및 레지던시 안내를 요청하세요.",
    artistName: "예술가 이름",
    mediumPlaceholder: "매체 (예: 유화, 시, 사진…)",
    artworkTitle: "작품 제목",
    artworkContent: "작품을 설명하거나 발췌문을 붙여넣고 창작 방향을 공유하세요…",
    publishWork: "살롱에 공유하기",
    askGuidance: "Ais에게 학교 및 진로 안내 요청",
    generatingGuidance: "Ais가 예술 기관을 조사하고 있습니다…",
    aisGuidanceTitle: "Ais — 학술 및 예술 기관 안내",
    commentPlaceholder: "살롱 대화에 참여하세요…",
    replyBtn: "답글",
    songPlaceholder: "곡 제목, 아티스트를 입력하거나 가사를 붙여넣으세요…",
    playSong: "노래 부르기 (ElevenLabs)",
    karaokeBtn: "YouTube 노래방 / 직접 불러보기",
    translateLyrics: "가사 번역 언어:",
    translating: "번역 중…",
    lyricsTitle: "가사",
    translatedLyricsTitle: "번역된 가사",
    bookTitlePlaceholder: "책 제목 또는 저자…",
    bookNotesPlaceholder: "감상, 좋아하는 인용구 또는 메모…",
    saveBook: "책 저장",
    name: "이름",
    message: "벽에 메모를 남기세요…",
    post: "게시하기",
    refresh: "새로고침",
    adminLogin: "관리자",
    adminLogout: "관리자 나가기",
    riddleText: "도시는 있지만 집은 없고, 산은 있지만 나무는 없으며, 물은 있지만 물고기는 없습니다. 나는 무엇일까요?",
    riddlePlaceholder: "정답 입력…",
    checkBtn: "확인",
    wallIntro: "Art's Café의 벽에 추억의 메모를 남기세요 — 몇 년 후에도 방문객들이 읽을 수 있습니다.",
    emptyWall: "아직 메모가 없습니다 — 벽에 첫 번째 메모를 남겨보세요!",
  },
  zh: {
    subtitle: "青年艺术家、对话与音乐的精神避风港",
    ais: "Ais（向导）",
    salon: "艺术家沙龙",
    singer: "演唱与卡拉OK",
    books: "书籍",
    games: "游戏",
    wall: "记忆之墙",
    voiceOn: "语音：开启",
    voiceOff: "语音：关闭",
    stopVoice: "停止语音",
    clearChat: "清空对话",
    listenReply: "收听",
    askPlaceholder: "向 Ais 询问艺术、艺术院校、音乐，或分享你的想法…",
    send: "发送",
    aisThinking: "Ais 正在思考…",
    welcomeAis:
      "欢迎来到 Art's Café。我是 Ais —— 这里的思想向导与温暖的观察者。欢迎分享你的作品、一首歌，或咨询艺术院校与机构。",
    salonIntro: "发布你的艺术作品、文字或灵感 —— 与其他艺术家交流，并向 Ais 咨询艺术院校与驻留项目。",
    artistName: "你的艺术家名字",
    mediumPlaceholder: "媒介（例如：油画、诗歌、摄影…）",
    artworkTitle: "作品标题",
    artworkContent: "描述你的作品、粘贴片段，或分享你的创作方向…",
    publishWork: "分享到沙龙",
    askGuidance: "向 Ais 咨询院校与指导",
    generatingGuidance: "Ais 正在检索艺术院校与机构…",
    aisGuidanceTitle: "Ais —— 学术与艺术机构指导",
    commentPlaceholder: "加入沙龙讨论…",
    replyBtn: "回复",
    songPlaceholder: "输入歌曲名称、歌手，或粘贴歌词…",
    playSong: "演唱 (ElevenLabs)",
    karaokeBtn: "YouTube 卡拉OK / 亲自试唱",
    translateLyrics: "将歌词翻译为",
    translating: "正在翻译…",
    lyricsTitle: "歌词",
    translatedLyricsTitle: "翻译歌词",
    bookTitlePlaceholder: "书名或作者…",
    bookNotesPlaceholder: "你的感悟、喜欢的引语或笔记…",
    saveBook: "保存书籍",
    name: "你的名字",
    message: "在墙上留下一段寄语…",
    post: "发布留言",
    refresh: "刷新",
    adminLogin: "管理员",
    adminLogout: "退出管理",
    riddleText: "我有城市却没有房屋，有山脉却没有树木，有水流却没有鱼儿。我是什么？",
    riddlePlaceholder: "你的答案…",
    checkBtn: "验证",
    wallIntro: "在 Art's Café 的墙上留下一份记忆 —— 多年后的访客依然能读到它。",
    emptyWall: "暂时还没有留言 —— 成为第一个在墙上留下印记的人吧！",
  },
};  
const NOTE_COLORS = ["#f9e79f", "#fadbd8", "#d4efdf", "#d6eaf8", "#fdebd0", "#e8daef"];
function extractYouTubeId(text) {
  if (!text) return null;
  const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
  const match = text.match(regExp);
  return match ? match[1] : null;

}
export default function App() {
  const [lang, setLang] = useState("en");
  const t = UI_TEXT[lang] || UI_TEXT.en;


  const [tab, setTab] = useState("ais");
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Ais Chat (Intellectual Guide & Warm Observer)
  const [messages, setMessages] = useState([{ role: "assistant", text: UI_TEXT.en.welcomeAis }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Artist Salon (Multi-user discussions + Ais Institutional Guidance)
  const [artworks, setArtworks] = useState([]);
  const [commentsByWork, setCommentsByWork] = useState({});
  const [artistName, setArtistName] = useState("");
  const [artworkMedium, setArtworkMedium] = useState("");
  const [artworkTitle, setArtworkTitle] = useState("");
  const [artworkContent, setArtworkContent] = useState("");
  const [salonLoading, setSalonLoading] = useState(false);
  const [commentInputs, setCommentInputs] = useState({});
  const [commentAuthor, setCommentAuthor] = useState("");
  const [guidanceLoadingId, setGuidanceLoadingId] = useState(null);

  // Singer & YouTube Karaoke / Try Yourself
  const [songQuery, setSongQuery] = useState("");
  const [videoId, setVideoId] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [lyrics, setLyrics] = useState("");
  const [translatedLyrics, setTranslatedLyrics] = useState("");
  const [singerLoading, setSingerLoading] = useState(false);
  const [karaokeLoading, setKaraokeLoading] = useState(false);
  const [translating, setTranslating] = useState(false);

  // Books
  const [books, setBooks] = useState([]);
  const [bookTitle, setBookTitle] = useState("");
  const [bookNotes, setBookNotes] = useState("");
  const [booksLoading, setBooksLoading] = useState(false);

  // Games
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
    if (tab === "salon") loadSalon();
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
    const clean = text.replace(/[*#_`]/g, "").replace(/https?:\/\/\S+/g, "");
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
      el: "el-GR",
      ko: "ko-KR",
      zh: "zh-CN", 
      
     };
    utter.lang = langMap[lang] || "en-US";
    utter.rate = 0.98;
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utter);
  }

  async function callEdgeFunction(fnName, payload) {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/${fnName}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${SUPABASE_KEY}`,
        apikey: SUPABASE_KEY,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || `HTTP ${res.status}`);
    }
    const contentType = res.headers.get("content-type") || "";
    if (contentType.includes("audio/")) {
      const blob = await res.blob();
      return { audioUrl: URL.createObjectURL(blob) };
    }
    return await res.json();
  }

  // 1. Ais Conversation (hyper-ais)
  async function sendAis() {
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    stopVoice();
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);
    try {
      const data = await callEdgeFunction("hyper-ais", {
        question: trimmed,
        language: LANGS.find((l) => l.code === lang)?.label || "English",
      });
      const reply = data.answer || data.reply || data.response || "Tell me more about what you are creating.";
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
      if (voiceEnabled) speakText(reply);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Ais paused for a moment — please try sending that thought again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  // 2. Artist Salon CRUD & Ais Guidance
  async function loadSalon() {
    setSalonLoading(true);
    try {
      const [worksRes, commentsRes] = await Promise.all([
        fetch(`${SUPABASE_URL}/rest/v1/artworks?select=*&order=created_at.desc`, {
          headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
        }),
        fetch(`${SUPABASE_URL}/rest/v1/salon_comments?select=*&order=created_at.asc`, {
          headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
        }),
      ]);
      if (worksRes.ok) {
        const works = await worksRes.json();
        setArtworks(Array.isArray(works) ? works : []);
      }
      if (commentsRes.ok) {
        const allComments = await commentsRes.json();
        const grouped = {};
        for (const c of Array.isArray(allComments) ? allComments : []) {
          if (!grouped[c.artwork_id]) grouped[c.artwork_id] = [];
          grouped[c.artwork_id].push(c);
        }
        setCommentsByWork(grouped);
      }
    } catch (_) {
    } finally {
      setSalonLoading(false);
    }
  }

  async function publishArtwork() {
    if (!artworkTitle.trim() || !artworkContent.trim()) return;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/artworks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          author_name: artistName.trim() || "Young Artist",
          medium: artworkMedium.trim() || "Art & Reflection",
          title: artworkTitle.trim(),
          content: artworkContent.trim(),
        }),
      });
      if (res.ok) {
        setArtworkTitle("");
        setArtworkContent("");
        loadSalon();
      }
    } catch (_) {}
  }

  async function postSalonComment(artworkId) {
    const msg = (commentInputs[artworkId] || "").trim();
    if (!msg) return;
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/salon_comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        body: JSON.stringify({
          artwork_id: artworkId,
          author_name: commentAuthor.trim() || artistName.trim() || "Salon Guest",
          message: msg,
        }),
      });
      if (res.ok) {
        setCommentInputs((prev) => ({ ...prev, [artworkId]: "" }));
        loadSalon();
      }
    } catch (_) {}
  }

  async function requestAisGuidance(work) {
    if (guidanceLoadingId) return;
    setGuidanceLoadingId(work.id);
    const targetLang = LANGS.find((l) => l.code === lang)?.label || "English";
    const workComments = commentsByWork[work.id] || [];
    const discussionSummary = workComments.length
      ? workComments.map((c) => `${c.author_name}: ${c.message}`).join(" | ")
      : "No salon comments yet.";

    try {
      const data = await callEdgeFunction("hyper-ais", {
        mode: "guidance",
        language: targetLang,
        artworkTitle: `${work.title} (${work.medium || "Art"})`,
        artworkContent: work.content,
        discussionSummary,
      });
      const guidanceText = data.answer || "";
      if (guidanceText) {
        await fetch(`${SUPABASE_URL}/rest/v1/artworks?id=eq.${work.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
          },
          body: JSON.stringify({ ais_guidance: guidanceText }),
        });
        loadSalon();
      }
    } catch (_) {
    } finally {
      setGuidanceLoadingId(null);
    }
  }

  async function deleteArtwork(id) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/artworks?id=eq.${id}`, {
        method: "DELETE",
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
      });
      loadSalon();
    } catch (_) {}
  }

  // 3. Singer (ElevenLabs Music) & YouTube Karaoke / Try Yourself
  async function handleSingerPlay() {
    const q = songQuery.trim();
    if (!q || singerLoading) return;
    stopVoice();
    setTranslatedLyrics("");
    setSingerLoading(true);
    try {
      // Dacă utilizatorul a introdus titlu scurt, cerem versurile curate de la Ais (cultură muzicală), apoi le cântăm cu hyper-singer
      let songLyrics = q;
      if (q.length < 120 && !q.includes("\n")) {
        const lyricsData = await callEdgeFunction("hyper-ais", {
          question: `Provide only the clean original lyrics for the song: "${q}". No intro or outro commentary.`,
        });
        if (lyricsData.answer) {
songLyrics = lyricsData.answer;
}
}
setLyrics(songLyrics);
const audioData = await callEdgeFunction("hyper-singer", {
lyrics: songLyrics,
});
if (audioData.audioUrl) {
setAudioUrl(audioData.audioUrl);
}
} catch (err) {
setLyrics("Could not perform the song right now. Try entering the song title or lyrics.");
} finally {
setSingerLoading(false);
}
}
async function handleYouTubeKaraoke() {
const q = songQuery.trim();
if (!q || karaokeLoading) return;
stopVoice();
setKaraokeLoading(true);
const directId = extractYouTubeId(q);
if (directId) {
setVideoId(directId);
setKaraokeLoading(false);
return;
}
try {
const [ytData, lyricsData] = await Promise.all([
callEdgeFunction("hyper-singer", {
mode: "karaoke",
query: q,
karaoke: true,
}),
!lyrics
        ? callEdgeFunction("hyper-ais", {
            question: `Provide only the clean original lyrics for karaoke singing of: "${q}". No intro or outro commentary.`,
          })
: Promise.resolve({ answer: lyrics }),
]);
if (ytData.videoId) setVideoId(ytData.videoId);
if (lyricsData?.answer && !lyrics) setLyrics(lyricsData.answer);
} catch (_) {
} finally {
setKaraokeLoading(false);
}
}
async function handleTranslateLyrics() {
if (!lyrics || translating) return;
setTranslating(true);
const targetLabel = LANGS.find((l) => l.code === lang)?.label || lang;
try {
      const data = await callEdgeFunction("hyper-ais", {
        question: `Translate the following song lyrics faithfully and poetically into ${targetLabel}. Keep line breaks intact and output only the translated lyrics:\n\n${lyrics}`,
      });

setTranslatedLyrics(data.answer || "");
} catch (_) {
setTranslatedLyrics("Translation failed. Please try again.");
} finally {
setTranslating(false);
}
}
  // 4. Books CRUD (salvare locală în browser, fără Supabase)
function loadBooks() {
  setBooksLoading(true);
  try {
    const saved = JSON.parse(localStorage.getItem("arts_cafe_books") || "[]");
    setBooks(Array.isArray(saved) ? saved : []);
  } catch (_) {
    setBooks([]);
  } finally {
    setBooksLoading(false);
  }
}

function saveBook() {
  if (!bookTitle.trim()) return;
  try {
    const saved = JSON.parse(localStorage.getItem("arts_cafe_books") || "[]");
    const newBook = {
      id: Date.now(),
      title: bookTitle.trim(),
      notes: bookNotes.trim(),
      created_at: new Date().toISOString(),
    };
    const updated = [newBook, ...(Array.isArray(saved) ? saved : [])];
    localStorage.setItem("arts_cafe_books", JSON.stringify(updated));
    setBooks(updated);
    setBookTitle("");
    setBookNotes("");
  } catch (_) {}
}

function deleteBook(id) {
  try {
    const saved = JSON.parse(localStorage.getItem("arts_cafe_books") || "[]");
    const updated = (Array.isArray(saved) ? saved : []).filter((b) => b.id !== id);
    localStorage.setItem("arts_cafe_books", JSON.stringify(updated));
    setBooks(updated);
  } catch (_) {}
}

// 5. Memory Wall CRUD
async function loadWall() {
  setWallLoading(true);
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/memory_wall?select=*&order=created_at.desc`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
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
    const res = await fetch(`${SUPABASE_URL}/rest/v1/memory_wall`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify({ name: wallName.trim() || "Guest", message: wallMsg.trim() }),
    });
    if (res.ok) {
      setWallMsg("");
      loadWall();
    }
  } catch (_) {}
}

async function deleteWall(id) {
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/memory_wall?id=eq.${id}`, {
      method: "DELETE",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    loadWall();
  } catch (_) {}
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
    setRiddleFeedback("✨ Spot on! A map has cities, mountains, and water without houses, trees, or fish.");
  } else {
    setRiddleFeedback("☕ Not quite — think of something you unfold on a table when traveling.");
  }
}
// 4. Books CRUD (salvare locală în browser, fără Supabase)
function loadBooks() {
  setBooksLoading(true);
  try {
    const saved = JSON.parse(localStorage.getItem("arts_cafe_books") || "[]");
    setBooks(Array.isArray(saved) ? saved : []);
  } catch (_) {
    setBooks([]);
  } finally {
    setBooksLoading(false);
  }
}

function saveBook() {
  if (!bookTitle.trim()) return;
  try {
    const saved = JSON.parse(localStorage.getItem("arts_cafe_books") || "[]");
    const newBook = {
      id: Date.now(),
      title: bookTitle.trim(),
      notes: bookNotes.trim(),
      created_at: new Date().toISOString(),
    };
    const updated = [newBook, ...(Array.isArray(saved) ? saved : [])];
    localStorage.setItem("arts_cafe_books", JSON.stringify(updated));
    setBooks(updated);
    setBookTitle("");
    setBookNotes("");
  } catch (_) {}
}

function deleteBook(id) {
  try {
    const saved = JSON.parse(localStorage.getItem("arts_cafe_books") || "[]");
    const updated = (Array.isArray(saved) ? saved : []).filter((b) => b.id !== id);
    localStorage.setItem("arts_cafe_books", JSON.stringify(updated));
    setBooks(updated);
  } catch (_) {}
}

// 5. Memory Wall CRUD
async function loadWall() {
  setWallLoading(true);
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/memory_wall?select=*&order=created_at.desc`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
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
    const res = await fetch(`${SUPABASE_URL}/rest/v1/memory_wall`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify({ name: wallName.trim() || "Guest", message: wallMsg.trim() }),
    });
    if (res.ok) {
      setWallMsg("");
      loadWall();
    }
  } catch (_) {}
}

async function deleteWall(id) {
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/memory_wall?id=eq.${id}`, {
      method: "DELETE",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    loadWall();
  } catch (_) {}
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: 30, color: "#e8d5b7", letterSpacing: 0.5 }}>
              ☕ Art's Café
            </h1>
            <p style={{ margin: "4px 0 0", opacity: 0.85, fontSize: 14 }}>{t.subtitle}</p>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <select
              value={lang}
              onChange={(e) => {
                stopVoice();
                const nextLang = e.target.value;
                setLang(nextLang);
                setMessages([{ role: "assistant", text: (UI_TEXT[nextLang] || UI_TEXT.en).welcomeAis }]);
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
                <option key={l.code} value={l.code}>
                  {l.flag} {l.label}
                </option>
              ))}
            </select>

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
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          {[
            { id: "ais", icon: "🧭", label: t.ais },
            { id: "salon", icon: "🎨", label: t.salon },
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
            </button>
          ))}
        </nav>

{/* TAB 1: AIS (INTELLECTUAL GUIDE & WARM OBSERVER) */}
{tab === "ais" && (
<div>
<div
style={{
display: "flex",
justifyContent: "space-between",
alignItems: "center",
marginBottom: 12,
}}
>
<h2 style={{ margin: 0 }}>🧭 {t.ais}</h2>
<button
  onClick={() => {
    stopVoice();
    setMessages([{ role: "assistant", text: t.welcomeAis }]);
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
</button>
</div>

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
        </button>
      )}
    </div>
  ))}
  {loading && <div style={{ opacity: 0.7, fontStyle: "italic" }}>{t.aisThinking}</div>}
</div>

<div style={{ display: "flex", gap: 10 }}>
  <input
    value={input}
    onChange={(e) => setInput(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && sendAis()}
    placeholder={t.askPlaceholder}
    style={{ ...inputStyle, marginBottom: 0 }}
  />
  <button
    onClick={sendAis}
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
  </button>
</div>
</div>
)}
      
{/* TAB 2: ARTIST SALON (MULTI-USER DISCUSSIONS + AIS GUIDANCE) */}

{tab === "salon" && (
  <div>
    <h2 style={{ marginTop: 0 }}>🎨 {t.salon}</h2>
    <p style={{ opacity: 0.85 }}>{t.salonIntro}</p>
    <div style={{ background: "#231c17", padding: 16, borderRadius: 14, marginBottom: 22 }}>
<div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
<input
value={artistName}
onChange={(e) => setArtistName(e.target.value)}
placeholder={t.artistName}
style={{ ...inputStyle, flex: 1 }}
/>
<input
value={artworkMedium}
onChange={(e) => setArtworkMedium(e.target.value)}
placeholder={t.mediumPlaceholder}
style={{ ...inputStyle, flex: 1 }}
/>

<input
value={artworkTitle}
onChange={(e) => setArtworkTitle(e.target.value)}
placeholder={t.artworkTitle}
style={inputStyle}
/>
<textarea
rows={3}
value={artworkContent}
onChange={(e) => setArtworkContent(e.target.value)}
placeholder={t.artworkContent}
style={inputStyle}
/>
<button
onClick={publishArtwork}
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
{t.publishWork}
</button>
</div>

{salonLoading && <p style={{ opacity: 0.7 }}>Loading salon works…</p>}
<div style={{ display: "grid", gap: 18 }}>
{artworks.map((work) => (
<div
key={work.id}
style={{
background: "#1c1714",
padding: 18,
borderRadius: 14,
border: "1px solid #3a3028",
}}
>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>

<h3 style={{ margin: "0 0 4px", color: "#e8d5b7" }}>{work.title}</h3>
<small style={{ opacity: 0.75 }}>
{work.author_name} • {work.medium}</small>


{isAdmin && (
<button
onClick={() => deleteArtwork(work.id)}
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
</button>
)}
</div>

<p style={{ whiteSpace: "pre-wrap", lineHeight: 1.6, margin: "10px 0" }}>{work.content}</p>

<button
  onClick={() => requestAisGuidance(work)}
  disabled={guidanceLoadingId === work.id}
  style={{
    background: "#4e6e58",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "8px 14px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 6,
  }}
>
  🧭 {guidanceLoadingId === work.id ? t.generatingGuidance : t.askGuidance}
</button>

{work.ais_guidance && (
  <div
    style={{
      marginTop: 14,
      padding: 14,
      background: "#26201b",
      borderLeft: "4px solid #4e6e58",
      borderRadius: 10,
      whiteSpace: "pre-wrap",
      lineHeight: 1.55,
    }}
  >
    {work.ais_guidance}
  </div>
)}

{/* Multi-user Comments on this Artwork */}
<div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid #332a23" }}>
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
      <strong style={{ color: "#e8d5b7" }}>{c.author_name}:</strong> {c.message}
    </div>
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
                </button>
          </div>
        </div>
      </div>
    ))}
    </div>
  </div>
  </div>
)}

{/* TAB 3: SINGER & YOUTUBE KARAOKE / TRY YOURSELF */}

{tab === "singer" && (
  <div>
    <h2 style={{ marginTop: 0 }}>🎵 {t.singer}</h2>
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>

<input
value={songQuery}
onChange={(e) => setSongQuery(e.target.value)}
onKeyDown={(e) => e.key === "Enter" && handleSingerPlay()}
placeholder={t.songPlaceholder}
style={{ ...inputStyle, flex: 1, marginBottom: 0 }}
/>
<button
onClick={handleSingerPlay}
disabled={singerLoading}
style={{
background: "#e8d5b7",
color: "#1a1512",
border: "none",
borderRadius: 12,
padding: "12px 18px",
fontWeight: "bold",
 cursor: "pointer",
}}
>
{singerLoading ? "…" : `🎤 ${t.playSong}`}
</button>
<button
  onClick={handleYouTubeKaraoke}
  disabled={karaokeLoading}
  style={{
    background: "#4e6e58",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "12px 18px",
    fontWeight: "bold",
    cursor: "pointer",
  }}
>
  {karaokeLoading ? "…" : `🎬 ${t.karaokeBtn}`}
</button>
</div>

{audioUrl && (
  <div style={{ marginBottom: 16 }}>
    <audio controls src={audioUrl} style={{ width: "100%" }} />
  </div>
)}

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
      src={"https://youtube.com/embed/"+ videoId}
      title="Art's Café Karaoke Player"
        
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
  </div>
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
      <h3 style={{ margin: 0 }}>{t.lyricsTitle}</h3>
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
        🌍{" "}
        {translating
          ? t.translating
          : `${t.translateLyrics} ${LANGS.find((l) => l.code === lang)?.label || ""}`}
      </button>
    </div>
    <pre
      style={{
        whiteSpace: "pre-wrap",
        fontFamily: "'Georgia', serif",
        lineHeight: 1.6,
        margin: 0,
      }}
    >
      {lyrics}
    </pre>

    {translatedLyrics && (
      <div
        style={{
          marginTop: 18,
          paddingTop: 16,
          borderTop: "1px solid #3a3028",
        }}
      >
        <h3 style={{ marginTop: 0, color: "#e8d5b7" }}>{t.translatedLyricsTitle}</h3>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            fontFamily: "'Georgia', serif",
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          {translatedLyrics}
        </pre>
      </div>
    )}
  </div>
)}
  </div>
  )}


{/* TAB 4: BOOKS */}
{tab === "books" && (
  <div>
    <h2 style={{ marginTop: 0 }}>📚 {t.books}</h2>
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
    </button>

    <div style={{ marginTop: 22, display: "grid", gap: 14 }}>
      {booksLoading && <p style={{ opacity: 0.7 }}>Loading shelf…</p>}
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
            <strong style={{ fontSize: 17 }}>{b.title}</strong>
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
              </button>
            )}
          </div>
          {b.notes && <p style={{ margin: "8px 0 0", opacity: 0.85 }}>{b.notes}</p>}
        </div>
      ))}
    </div>
  </div>
)}

{/* TAB 5: GAMES */}
{tab === "games" && (
  <div>
    <h2 style={{ marginTop: 0 }}>🎲 {t.games}</h2>
    <div style={{ background: "#1c1714", padding: 18, borderRadius: 14 }}>
      <p style={{ marginTop: 0 }}>{t.riddleText}</p>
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
            border: "none",
            borderRadius: 12,
            padding: "0 18px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {t.checkBtn}
        </button>
      </div>
      {riddleFeedback && <p style={{ marginTop: 12, color: "#e8d5b7" }}>{riddleFeedback}</p>}
    </div>
  </div>
)}

{/* TAB 6: MEMORY WALL */}
{tab === "wall" && (
  <div>
    <h2 style={{ marginTop: 0 }}>🕯️ {t.wall}</h2>
    <p style={{ opacity: 0.85 }}>{t.wallIntro}</p>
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
          {wallLoading && <p style={{ opacity: 0.7 }}>Loading wall…</p>}
         {!wallLoading && !wall.length && <p style={{ opacity: 0.7 }}>{t.emptyWall}</p>}
    </div>
  )}
      </div>
    </div>
  );
}


