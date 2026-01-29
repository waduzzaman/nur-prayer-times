import React from 'react';
import { Dua, Language } from '../types';
import { Quote } from 'lucide-react';

interface Props {
  dua: Dua;
  lang: Language;
  titleLabel: string;
}

const DuaCard: React.FC<Props> = ({ dua, lang, titleLabel }) => {
  return (
    <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-6 shadow-sm border border-emerald-100 my-6 relative">
      <Quote className="absolute top-4 right-4 text-emerald-100 w-12 h-12 rotate-180" />
      
      <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-600 mb-4 flex items-center gap-2">
        {titleLabel}
      </h3>
      
      <div className="space-y-4 text-center">
        <h2 className="text-xl font-bold text-emerald-900">
          {lang === 'en' ? dua.title_en : dua.title_bn}
        </h2>
        
        <p className="text-2xl font-arabic text-emerald-800 leading-loose py-2 dir-rtl font-serif">
          {dua.arabic}
        </p>
        
        <p className="text-sm text-slate-500 italic">
          {dua.transliteration}
        </p>

        <p className="text-base text-slate-700 font-medium">
          {lang === 'en' ? dua.translation_en : dua.translation_bn}
        </p>
        
        <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs rounded-full font-semibold mt-2">
          {dua.source}
        </span>
      </div>
    </div>
  );
};

export default DuaCard;
