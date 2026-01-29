import { Surah, Ayah, Hadith, Language } from '../types';

// QURAN API
const QURAN_BASE_URL = 'https://api.alquran.cloud/v1';

export const fetchSurahs = async (): Promise<Surah[]> => {
  try {
    const response = await fetch(`${QURAN_BASE_URL}/surah`);
    if (!response.ok) throw new Error("Failed to fetch surahs");
    const data = await response.json();
    return data.data;
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const fetchSurahDetails = async (surahNumber: number): Promise<Ayah[]> => {
  // Editions: Arabic Text, English Translation (Sahih International), Bengali Translation
  const editions = 'quran-uthmani,en.sahih,bn.bengali';
  
  try {
    const response = await fetch(`${QURAN_BASE_URL}/surah/${surahNumber}/editions/${editions}`);
    if (!response.ok) throw new Error("Failed to fetch surah details");
    const data = await response.json();
    
    // data.data is array of 3 editions (Arabic, Eng, Ban)
    // Check if we got valid data
    if (!data.data || data.data.length < 3) return [];

    const arabicData = data.data[0].ayahs;
    const engData = data.data[1].ayahs;
    const banData = data.data[2].ayahs;

    return arabicData.map((ayah: any, index: number) => ({
      number: ayah.number,
      text: ayah.text,
      numberInSurah: ayah.numberInSurah,
      translationEn: engData[index] ? engData[index].text : '',
      translationBn: banData[index] ? banData[index].text : ''
    }));
  } catch (e) {
    console.error(e);
    return [];
  }
};

// HADITH API (fawazahmed0)
const HADITH_BASE_URL = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1';

export const fetchHadithSections = async (bookId: string, lang: Language): Promise<Record<string, string>> => {
  const langPrefix = lang === 'bn' ? 'ben' : 'eng';
  
  // Helper to fetch with JSON check
  const fetchJson = async (url: string) => {
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const contentType = res.headers.get("content-type");
      // Safety check: ensure we are parsing JSON, not HTML or Text error
      if (contentType && !contentType.includes("application/json")) {
        return null;
      }
      return await res.json();
    } catch (err) {
      console.warn("Fetch failed for", url, err);
      return null;
    }
  };

  // Try requested language
  let data = await fetchJson(`${HADITH_BASE_URL}/editions/${langPrefix}-${bookId}/sections.json`);

  // Fallback to English if failed and language wasn't english
  if (!data && lang !== 'en') {
    data = await fetchJson(`${HADITH_BASE_URL}/editions/eng-${bookId}/sections.json`);
  }

  if (!data) {
    throw new Error(`Could not load sections for ${bookId}`);
  }

  // The API returns { metadata: {}, sections: {} } or sometimes just the object
  if (data.sections) {
    return data.sections;
  }
  return data;
};

export const fetchHadithsBySection = async (bookId: string, sectionId: string, lang: Language): Promise<Hadith[]> => {
  const langPrefix = lang === 'bn' ? 'ben' : 'eng';
  
  const fetchHadiths = async (edition: string) => {
      try {
        const url = `${HADITH_BASE_URL}/editions/${edition}/sections/${sectionId}.json`;
        const res = await fetch(url);
        if (!res.ok) return null;
        return await res.json();
      } catch (err) {
        return null;
      }
  };

  let data = await fetchHadiths(`${langPrefix}-${bookId}`);
  
  if (!data && lang !== 'en') {
     data = await fetchHadiths(`eng-${bookId}`);
  }

  if (!data) return [];
  
  return data.hadiths || [];
};
