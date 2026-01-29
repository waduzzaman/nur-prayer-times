export interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Sunset: string;
  Maghrib: string;
  Isha: string;
  Imsak: string;
  Midnight: string;
  Firstthird: string;
  Lastthird: string;
}

export interface PrayerDate {
  readable: string;
  timestamp: string;
  hijri: {
    date: string;
    month: {
      en: string;
      ar: string;
    };
    year: string;
  };
}

export interface PrayerData {
  timings: PrayerTimings;
  date: PrayerDate;
  meta: {
    latitude: number;
    longitude: number;
    timezone: string;
    method: {
      name: string;
      id: number;
    };
  };
}

export interface ApiResponse {
  code: number;
  status: string;
  data: PrayerData;
}

export type Language = 'en' | 'bn';

export interface Dua {
  id: number;
  title_en: string;
  title_bn: string;
  arabic: string;
  transliteration: string;
  translation_en: string;
  translation_bn: string;
  source: string;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  city?: string;
}

// Quran Types
export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string; // Arabic
  numberInSurah: number;
  translationEn: string; 
  translationBn: string;
}

// Hadith Types
export interface HadithBook {
  id: string;
  name: string;
  collection: {
    name: string;
    has_books: boolean;
    has_chapters: boolean;
  }
}

export interface HadithSection {
  id: string; // usually number as string
  title: string;
  number: string;
}

export interface Hadith {
  hadithnumber: number;
  arabicnumber: number;
  text: string;
  grades: {
    grade: string;
    source: string;
  }[];
  reference: {
    book: number;
    hadith: number;
  };
}