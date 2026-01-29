import React from 'react';
import { Home, BookOpen, ScrollText } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface Props {
  activeTab: 'prayer' | 'quran' | 'hadith';
  onTabChange: (tab: 'prayer' | 'quran' | 'hadith') => void;
  lang: Language;
}

const BottomNav: React.FC<Props> = ({ activeTab, onTabChange, lang }) => {
  const t = TRANSLATIONS[lang];
  
  const tabs = [
    { id: 'prayer', icon: Home, label: t.tab_prayer },
    { id: 'quran', icon: BookOpen, label: t.tab_quran },
    { id: 'hadith', icon: ScrollText, label: t.tab_hadith },
  ] as const;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe pt-2 px-6 shadow-lg z-40">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {tabs.map((tab) => {
           const isActive = activeTab === tab.id;
           return (
             <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center p-2 transition-all duration-300 ${
                    isActive ? 'text-emerald-700 -translate-y-1' : 'text-slate-400 hover:text-slate-600'
                }`}
             >
                <div className={`p-1.5 rounded-full mb-1 transition-colors ${isActive ? 'bg-emerald-100' : 'bg-transparent'}`}>
                    <tab.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[10px] font-bold tracking-wide ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                    {tab.label}
                </span>
             </button>
           )
        })}
      </div>
    </div>
  );
};

export default BottomNav;
