import React, { useState, useEffect } from 'react';
import { Surah, Ayah, Language } from '../types';
import { fetchSurahs, fetchSurahDetails } from '../services/contentService';
import { TRANSLATIONS } from '../constants';
import { ChevronLeft, Loader2 } from 'lucide-react';

interface Props {
  lang: Language;
}

const QuranView: React.FC<Props> = ({ lang }) => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    loadSurahs();
  }, []);

  const loadSurahs = async () => {
    setLoading(true);
    try {
      const data = await fetchSurahs();
      setSurahs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const openSurah = async (surah: Surah) => {
    setSelectedSurah(surah);
    setLoading(true);
    try {
      // Pass nothing for language as we fetch both now
      const data = await fetchSurahDetails(surah.number);
      setAyahs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const closeSurah = () => {
    setSelectedSurah(null);
    setAyahs([]);
  };

  if (loading && !selectedSurah && surahs.length === 0) {
    return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="animate-spin text-emerald-600 w-8 h-8" />
        </div>
    );
  }

  // Reader View
  if (selectedSurah) {
    return (
      <div className="animate-in slide-in-from-right duration-300">
        <div className="sticky top-16 z-20 bg-white/95 backdrop-blur border-b border-emerald-100 p-4 flex items-center gap-4">
          <button 
            onClick={closeSurah}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-600"
          >
            <ChevronLeft />
          </button>
          <div className="flex-1">
             <h2 className="text-xl font-serif font-bold text-emerald-900">{selectedSurah.englishName}</h2>
             <p className="text-xs text-slate-500">{selectedSurah.name} • {selectedSurah.numberOfAyahs} {t.ayahs}</p>
          </div>
        </div>
        
        <div className="p-4 space-y-6 pb-24">
            {/* Bismillah */}
            <div className="text-center py-6 font-arabic text-3xl text-emerald-800">
                بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
            </div>

            {loading ? (
                <div className="flex justify-center p-8"><Loader2 className="animate-spin text-emerald-600" /></div>
            ) : (
                ayahs.map((ayah) => (
                    <div key={ayah.number} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-6 gap-4">
                            <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full min-w-[2rem] text-center mt-1">
                                {ayah.numberInSurah}
                            </span>
                            <p className="text-2xl font-arabic text-right leading-loose text-slate-800 dir-rtl w-full">
                                {ayah.text}
                            </p>
                        </div>
                        <div className="space-y-3">
                           <p className="text-slate-800 text-lg font-serif leading-relaxed border-l-2 border-emerald-200 pl-4">
                                {ayah.translationEn}
                            </p>
                            <p className="text-slate-600 text-base font-bn leading-relaxed border-l-2 border-emerald-200 pl-4">
                                {ayah.translationBn}
                            </p>
                        </div>
                    </div>
                ))
            )}
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className="animate-in fade-in duration-500 pb-20">
      <div className="mb-6 px-2">
        <h2 className="text-2xl font-serif font-bold text-emerald-900 mb-2">{t.tab_quran}</h2>
        <p className="text-slate-500 text-sm">Select a Surah to read</p>
      </div>

      <div className="grid gap-3">
        {surahs.map((surah) => (
          <button 
            key={surah.number}
            onClick={() => openSurah(surah)}
            className="flex items-center p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all text-left group"
          >
            <div className="bg-slate-100 text-slate-500 font-bold w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              {surah.number}
            </div>
            <div className="ml-4 flex-1">
              <h3 className="font-bold text-slate-800 group-hover:text-emerald-700">{surah.englishName}</h3>
              <p className="text-xs text-slate-400">{surah.englishNameTranslation}</p>
            </div>
            <div className="text-right">
                <span className="font-arabic text-lg text-emerald-800">{surah.name}</span>
                <p className="text-[10px] text-slate-400">{surah.numberOfAyahs} {t.ayahs}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuranView;