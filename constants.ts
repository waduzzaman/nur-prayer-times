import { Dua, Language } from './types';

export const ADHAN_AUDIO_URL = "https://www.islamcan.com/audio/adhan/azan2.mp3";

export const TRANSLATIONS = {
  en: {
    app_name: "Nur Prayer Times",
    fajr: "Fajr",
    sunrise: "Sunrise",
    dhuhr: "Dhuhr",
    asr: "Asr",
    maghrib: "Maghrib",
    isha: "Isha",
    midnight: "Midnight",
    next_prayer: "Next Prayer",
    time_remaining: "Time Remaining",
    location: "Location",
    detect_location: "Detect Location",
    play_adhan: "Play Adhan",
    pause_adhan: "Pause Adhan",
    daily_dua: "Daily Dua",
    iqama_note: "Iqama is usually 10-15 minutes after Adhan.",
    settings: "Settings",
    language: "Language",
    calculation_method: "Calculation Method",
    loading: "Loading...",
    error_loc: "Please enable location or search manually.",
    footer_text: "Designed with peace and devotion.",
    date: "Date",
    hijri: "Hijri",
    adhan: "Adhan",
    iqama: "Iqama (+15m)",
    now_playing: "Now Playing: Adhan",
    // Navigation
    tab_prayer: "Prayer",
    tab_quran: "Quran",
    tab_hadith: "Hadith",
    // Quran
    surah_list: "Surah List",
    ayahs: "Ayahs",
    read: "Read",
    back: "Back",
    // Hadith
    select_book: "Select Book",
    chapters: "Chapters",
    hadith_no: "Hadith No.",
    grade: "Grade",
    bukhari: "Sahih al-Bukhari",
    muslim: "Sahih Muslim",
    tirmidhi: "Jami At-Tirmidhi",
    abudawud: "Sunan Abu Dawud",
    nasai: "Sunan an-Nasai",
    btn_read: "Read"
  },
  bn: {
    app_name: "নূর",
    fajr: "ফজর",
    sunrise: "সূর্যোদয়",
    dhuhr: "জোহর",
    asr: "আসর",
    maghrib: "মাগরিব",
    isha: "এশা",
    midnight: "মধ্যরাত",
    next_prayer: "পরবর্তী ওয়াক্ত",
    time_remaining: "সময় বাকি",
    location: "অবস্থান",
    detect_location: "অবস্থান শনাক্ত করুন",
    play_adhan: "আজান শুনুন",
    pause_adhan: "আজান বন্ধ করুন",
    daily_dua: "প্রতিদিনের দোয়া",
    iqama_note: "ইকামাত সাধারণত আজানের ১০-১৫ মিনিট পরে হয়।",
    settings: "সেটিংস",
    language: "ভাষা",
    calculation_method: "গণনা পদ্ধতি",
    loading: "লোড হচ্ছে...",
    error_loc: "অনুগ্রহ করে অবস্থান চালু করুন।",
    footer_text: "শান্তি এবং ভক্তির সাথে তৈরি।",
    date: "তারিখ",
    hijri: "হিজরি",
    adhan: "আজান",
    iqama: "ইকামাত (+১৫ মি)",
    now_playing: "এখন চলছে: আজান",
    // Navigation
    tab_prayer: "নামাজ",
    tab_quran: "কুরআন",
    tab_hadith: "হাদিস",
    // Quran
    surah_list: "সূরা তালিকা",
    ayahs: "আয়াত",
    read: "পড়ুন",
    back: "ফিরে যান",
    // Hadith
    select_book: "বই নির্বাচন করুন",
    chapters: "অধ্যায়",
    hadith_no: "হাদিস নং",
    grade: "মান",
    bukhari: "সহীহ বুখারী",
    muslim: "সহীহ মুসলিম",
    tirmidhi: "জামি আত-তিরমিজী",
    abudawud: "সুনান আবু দাউদ",
    nasai: "সুনান আন-নাসায়ী",
    btn_read: "পড়ুন"
  }
};

export const DAILY_DUAS: Dua[] = [
  {
    id: 1,
    title_en: "Dua for Knowledge",
    title_bn: "জ্ঞানের জন্য দোয়া",
    arabic: "رَّبِّ زِدْنِى عِلْمًا",
    transliteration: "Rabbi zidni 'ilma",
    translation_en: "O my Lord! Increase me in knowledge.",
    translation_bn: "হে আমার পালনকর্তা! আমার জ্ঞান বৃদ্ধি করে দিন।",
    source: "Surah Taha 20:114"
  },
  {
    id: 2,
    title_en: "Dua for Forgiveness",
    title_bn: "ক্ষমার জন্য দোয়া",
    arabic: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    transliteration: "Rabbana zalamna anfusana wa-in lam taghfir lana watarhamna lanakunanna minal-khasireen",
    translation_en: "Our Lord! We have wronged ourselves. If You forgive us not, and bestow not upon us Your Mercy, we shall certainly be of the losers.",
    translation_bn: "হে আমাদের পালনকর্তা! আমরা নিজেদের প্রতি জুলুম করেছি। যদি আপনি আমাদের ক্ষমা না করেন এবং আমাদের প্রতি দয়া না করেন, তবে আমরা অবশ্যই ক্ষতিগ্রস্তদের অন্তর্ভুক্ত হব।",
    source: "Surah Al-A'raf 7:23"
  },
  {
    id: 3,
    title_en: "Dua for Parents",
    title_bn: "পিতা-মাতার জন্য দোয়া",
    arabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    transliteration: "Rabbi irhamhuma kama rabbayanee sagheera",
    translation_en: "My Lord! Bestow on them Your Mercy as they did bring me up when I was small.",
    translation_bn: "হে আমার পালনকর্তা! তাদের উভয়ের প্রতি রহম করুন, যেমন তারা আমাকে শৈশবকালে লালন-পালন করেছেন।",
    source: "Surah Al-Isra 17:24"
  },
  {
    id: 4,
    title_en: "Dua for Good in Both Worlds",
    title_bn: "উভয় জাহানের মঙ্গলের জন্য দোয়া",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration: "Rabbana atina fid-dunya hasanatan wa fil 'akhirati hasanatan waqina 'adhaban-nar",
    translation_en: "Our Lord! Give us in this world that which is good and in the Hereafter that which is good, and save us from the torment of the Fire.",
    translation_bn: "হে আমাদের পালনকর্তা! আমাদের দুনিয়াতে কল্যাণ দিন এবং আখেরাতেও কল্যাণ দিন এবং আমাদেরকে আগুনের শাস্তি থেকে রক্ষা করুন।",
    source: "Surah Al-Baqarah 2:201"
  }
];

export const METHODS = [
  { id: 1, name: "Egyptian General Authority of Survey" },
  { id: 2, name: "Islamic Society of North America (ISNA)" },
  { id: 3, name: "Muslim World League" },
  { id: 4, name: "Umm Al-Qura University, Makkah" },
  { id: 5, name: "Egyptian General Authority of Survey" },
  { id: 12, name: "University of Islamic Sciences, Karachi" },
];

export const HADITH_BOOKS = [
  { id: 'bukhari', nameKey: 'bukhari' },
  { id: 'muslim', nameKey: 'muslim' },
  { id: 'tirmidhi', nameKey: 'tirmidhi' },
  { id: 'abudawud', nameKey: 'abudawud' },
  { id: 'nasai', nameKey: 'nasai' },
];
