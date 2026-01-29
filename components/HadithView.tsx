import React, { useState, useEffect } from 'react';
import { Hadith, Language } from '../types';
import { fetchHadithSections, fetchHadithsBySection } from '../services/contentService';
import { TRANSLATIONS, HADITH_BOOKS } from '../constants';
import { Book, ChevronRight, Loader2, ArrowLeft, AlertCircle } from 'lucide-react';

interface Props {
  lang: Language;
}

const HadithView: React.FC<Props> = ({ lang }) => {
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [sections, setSections] = useState<Record<string, string> | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = TRANSLATIONS[lang];

  const loadSections = async (bookId: string) => {
    setLoading(true);
    setError(null);
    setSelectedBook(bookId);
    try {
      const data = await fetchHadithSections(bookId, lang);
      if (!data || Object.keys(data).length === 0) {
        throw new Error("No chapters found");
      }
      setSections(data);
    } catch (e) {
      console.error(e);
      setError("Failed to load chapters. This book might not be available right now.");
    } finally {
      setLoading(false);
    }
  };

  const loadHadiths = async (sectionId: string) => {
    if(!selectedBook) return;
    setLoading(true);
    setError(null);
    setSelectedSection(sectionId);
    try {
      const data = await fetchHadithsBySection(selectedBook, sectionId, lang);
      if (data.length === 0) setError("No Hadiths found in this chapter.");
      setHadiths(data.slice(0, 50));
    } catch (e) {
      console.error(e);
      setError("Failed to load Hadiths.");
    } finally {
      setLoading(false);
    }
  };

  const goBackToBooks = () => {
    setSelectedBook(null);
    setSections(null);
    setError(null);
  };

  const goBackToSections = () => {
    setSelectedSection(null);
    setHadiths([]);
    setError(null);
  };

  const getBookName = (key: string) => {
     // @ts-ignore
     return t[key] || key;
  }

  // 3. Hadith List View
  if (selectedBook && selectedSection) {
    return (
        <div className="animate-in slide-in-from-right duration-300 pb-20">
             <div className="sticky top-16 z-20 bg-white/95 backdrop-blur border-b border-emerald-100 p-4 flex items-center gap-4">
                <button onClick={goBackToSections} className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
                    <ArrowLeft />
                </button>
                <div>
                    <h2 className="font-serif font-bold text-emerald-900">{getBookName(HADITH_BOOKS.find(b => b.id === selectedBook)?.nameKey || '')}</h2>
                    <p className="text-xs text-slate-500">{t.chapters}: {selectedSection}</p>
                </div>
            </div>

            <div className="p-4 space-y-4">
                {loading && <div className="flex justify-center p-8"><Loader2 className="animate-spin text-emerald-600" /></div>}
                
                {!loading && error && (
                    <div className="flex flex-col items-center justify-center p-8 text-slate-500">
                        <AlertCircle className="w-10 h-10 mb-2 text-red-400" />
                        <p>{error}</p>
                    </div>
                )}

                {!loading && !error && hadiths.map((h, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between text-xs text-emerald-600 font-bold mb-3 uppercase tracking-wider">
                            <span>{t.hadith_no}: {h.hadithnumber}</span>
                            <span>{h.grades?.[0]?.grade}</span>
                        </div>
                         {/* Check if text contains Arabic characters roughly */}
                        {/[\u0600-\u06FF]/.test(h.text) ? (
                            <p className="text-xl font-arabic dir-rtl text-right leading-loose text-slate-800 mb-4">
                                {h.text}
                            </p>
                        ) : (
                            <p className="text-slate-800 font-serif leading-relaxed">
                                {h.text}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
  }

  // 2. Sections/Chapters List View
  if (selectedBook && sections) {
    return (
        <div className="animate-in slide-in-from-right duration-300 pb-20">
             <div className="sticky top-16 z-20 bg-white/95 backdrop-blur border-b border-emerald-100 p-4 flex items-center gap-4">
                <button onClick={goBackToBooks} className="p-2 hover:bg-slate-100 rounded-full text-slate-600">
                    <ArrowLeft />
                </button>
                <div>
                    <h2 className="font-serif font-bold text-emerald-900">{getBookName(HADITH_BOOKS.find(b => b.id === selectedBook)?.nameKey || '')}</h2>
                    <p className="text-xs text-slate-500">{t.chapters}</p>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center p-8"><Loader2 className="animate-spin text-emerald-600" /></div>
            ) : error ? (
                <div className="text-center p-8 text-red-500">{error}</div>
            ) : (
                <div className="p-2 grid gap-2">
                    {Object.entries(sections).map(([id, title]) => (
                        <button 
                            key={id}
                            onClick={() => loadHadiths(id)}
                            className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-lg hover:border-emerald-300 hover:shadow-sm text-left transition-all"
                        >
                            <span className="text-sm font-medium text-slate-700 line-clamp-2 flex-1 mr-2">
                                <span className="text-emerald-600 font-bold mr-2">{id}.</span>
                                {title}
                            </span>
                            <ChevronRight size={16} className="text-slate-300" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
  }

  // 1. Books Selection View
  return (
    <div className="animate-in fade-in duration-500 pb-20">
       <div className="mb-6 px-2">
        <h2 className="text-2xl font-serif font-bold text-emerald-900 mb-2">{t.tab_hadith}</h2>
        <p className="text-slate-500 text-sm">{t.select_book}</p>
      </div>

      <div className="grid gap-4">
        {HADITH_BOOKS.map((book) => (
            <button
                key={book.id}
                onClick={() => loadSections(book.id)}
                className="group relative overflow-hidden bg-gradient-to-br from-white to-slate-50 border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md hover:border-emerald-400 transition-all text-left"
            >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Book size={64} />
                </div>
                <h3 className="text-lg font-serif font-bold text-emerald-900 mb-1">
                    {getBookName(book.nameKey)}
                </h3>
                <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-1 rounded">
                    {t.btn_read}
                </span>
            </button>
        ))}
      </div>

      {loading && <div className="flex justify-center mt-8"><Loader2 className="animate-spin text-emerald-600" /></div>}
    </div>
  );
};

export default HadithView;
