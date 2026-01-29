import React from 'react';
import { Language } from '../types';

interface Props {
  currentLang: Language;
  onToggle: (lang: Language) => void;
}

const LanguageSwitcher: React.FC<Props> = ({ currentLang, onToggle }) => {
  return (
    <div className="flex bg-emerald-700 rounded-lg p-1">
      <button
        onClick={() => onToggle('en')}
        className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
          currentLang === 'en'
            ? 'bg-white text-emerald-800 shadow'
            : 'text-emerald-100 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => onToggle('bn')}
        className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
          currentLang === 'bn'
            ? 'bg-white text-emerald-800 shadow'
            : 'text-emerald-100 hover:text-white'
        }`}
      >
        বাং
      </button>
    </div>
  );
};

export default LanguageSwitcher;
