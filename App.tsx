import React, { useEffect, useState, useMemo } from 'react';
import { MapPin, Moon, Sun, Settings, Loader2, Volume2 } from 'lucide-react';

import { PrayerData, Language, Dua, GeoLocation } from './types';
import { TRANSLATIONS, DAILY_DUAS, METHODS } from './constants';
import { fetchPrayerTimes, getUserLocation } from './services/prayerService';

import LanguageSwitcher from './components/LanguageSwitcher';
import PrayerCard from './components/PrayerCard';
import DuaCard from './components/DuaCard';
import AdhanPlayer from './components/AdhanPlayer';
import BottomNav from './components/BottomNav';
import QuranView from './components/QuranView';
import HadithView from './components/HadithView';

// Helper to get today's dua based on date
const getDailyDua = (): Dua => {
  const day = new Date().getDate();
  return DAILY_DUAS[day % DAILY_DUAS.length];
};

const App: React.FC = () => {
  // State
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<'prayer' | 'quran' | 'hadith'>('prayer');
  
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [data, setData] = useState<PrayerData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [isPlayingAdhan, setIsPlayingAdhan] = useState<boolean>(false);
  const [method, setMethod] = useState<number>(2); // Default ISNA
  const [showSettings, setShowSettings] = useState<boolean>(false);

  const t = TRANSLATIONS[lang];
  const dailyDua = useMemo(() => getDailyDua(), []);

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Initial Load
  useEffect(() => {
    initializeLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch data when location or method changes
  useEffect(() => {
    if (location) {
      loadPrayerData(location, method);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location, method]);

  const initializeLocation = async () => {
    setLoading(true);
    try {
      const loc = await getUserLocation();
      setLocation(loc);
    } catch (err) {
      setError(t.error_loc);
      setLoading(false);
    }
  };

  const loadPrayerData = async (loc: GeoLocation, calcMethod: number) => {
    setLoading(true);
    try {
      const res = await fetchPrayerTimes(loc, calcMethod);
      setData(res.data);
      setError(null);
    } catch (err) {
      setError("Failed to load data.");
    } finally {
      setLoading(false);
    }
  };

  // Determine Next Prayer and Current Status
  const getPrayerStatus = () => {
    if (!data) return { current: null, next: null, timeLeft: "" };
    
    const prayers = [
      { name: 'Fajr', time: data.timings.Fajr },
      { name: 'Sunrise', time: data.timings.Sunrise },
      { name: 'Dhuhr', time: data.timings.Dhuhr },
      { name: 'Asr', time: data.timings.Asr },
      { name: 'Maghrib', time: data.timings.Maghrib },
      { name: 'Isha', time: data.timings.Isha },
    ];

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    let nextPrayerIndex = -1;

    for (let i = 0; i < prayers.length; i++) {
        const [h, m] = prayers[i].time.split(':').map(Number);
        const prayerMinutes = h * 60 + m;
        if (prayerMinutes > currentMinutes) {
            nextPrayerIndex = i;
            break;
        }
    }

    // If no next prayer found today, it's Fajr tomorrow
    if (nextPrayerIndex === -1) {
        return { 
            current: prayers[prayers.length - 1], 
            next: prayers[0], 
            timeLeft: calculateTimeLeft(prayers[0].time, true) 
        };
    }

    const currentPrayer = nextPrayerIndex === 0 ? prayers[prayers.length - 1] : prayers[nextPrayerIndex - 1];
    const nextPrayer = prayers[nextPrayerIndex];
    
    return {
        current: currentPrayer,
        next: nextPrayer,
        timeLeft: calculateTimeLeft(nextPrayer.time, false)
    };
  };

  const calculateTimeLeft = (targetTime: string, isTomorrow: boolean) => {
      const now = new Date();
      const [h, m] = targetTime.split(':').map(Number);
      const target = new Date();
      target.setHours(h, m, 0, 0);
      if (isTomorrow) target.setDate(target.getDate() + 1);

      const diffMs = target.getTime() - now.getTime();
      const diffHrs = Math.floor((diffMs % 86400000) / 3600000);
      const diffMins = Math.round(((diffMs % 86400000) % 3600000) / 60000);
      
      return `${diffHrs}h ${diffMins}m`;
  };

  const status = getPrayerStatus();

  // Helper to translate prayer names for display
  const getTranslatedName = (key: string) => {
    const lowerKey = key.toLowerCase();
    // @ts-ignore
    return t[lowerKey] || key;
  };

  // Render Prayer View
  const renderPrayerView = () => (
    <div className="animate-in fade-in pb-20">
      {loading ? (
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <Loader2 className="animate-spin text-emerald-500 w-10 h-10" />
              <p className="text-slate-500 font-medium">{t.loading}</p>
          </div>
      ) : error ? (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center border border-red-100">
              {error}
              <button onClick={initializeLocation} className="block mx-auto mt-2 text-sm underline">{t.detect_location}</button>
          </div>
      ) : data ? (
          <>
              {/* Hero / Next Prayer */}
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-3xl p-6 text-white shadow-xl shadow-emerald-200 mb-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
                      <Moon size={120} />
                  </div>
                  
                  <div className="relative z-10 text-center sm:text-left">
                      <div className="flex flex-col sm:flex-row justify-between items-end sm:items-start mb-6">
                          <div>
                              <h2 className="text-emerald-100 text-xs font-bold uppercase tracking-widest mb-2 opacity-80">
                                  {t.next_prayer}
                              </h2>
                              <div className="flex items-center justify-center sm:justify-start gap-3">
                                  <h1 className="text-5xl font-serif font-bold tracking-tight">
                                    {getTranslatedName(status.next?.name || "")}
                                  </h1>
                              </div>
                              <span className="inline-block mt-2 text-lg font-medium bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                                      {formatTime(status.next?.time || "")}
                              </span>
                          </div>
                          <div className="text-center sm:text-right mt-6 sm:mt-0 bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                              <div className="text-xs font-bold text-emerald-200 uppercase tracking-widest mb-1">{t.time_remaining}</div>
                              <div className="text-3xl font-mono font-medium tracking-tight">{status.timeLeft}</div>
                          </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs font-medium text-emerald-100 border-t border-white/10 pt-4">
                          <div className="flex items-center gap-1.5">
                              <MapPin size={14} />
                              <span>{location?.city || data.meta.timezone}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                              <Sun size={14} />
                              <span>{data.date.readable}</span>
                          </div>
                          <div className="bg-black/20 px-3 py-1 rounded-full">
                              {data.date.hijri.day} {data.date.hijri.month.en} {data.date.hijri.year}
                          </div>
                      </div>
                  </div>
              </div>

              {/* Prayer Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
                  {['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].map((pName) => {
                      // @ts-ignore
                      const time = data.timings[pName];
                      const isNext = status.next?.name === pName;
                      const isCurrent = status.current?.name === pName;

                      return (
                          <PrayerCard 
                              key={pName}
                              name={getTranslatedName(pName)}
                              time={time}
                              isNext={isNext}
                              isActive={false}
                              labelIqama={t.iqama}
                          />
                      );
                  })}
              </div>

              {/* Adhan Controls */}
              <div className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition mb-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-emerald-50 p-3 rounded-full text-emerald-600">
                          <Volume2 size={24} />
                      </div>
                      <div>
                          <h4 className="font-bold text-slate-800 font-serif">{t.play_adhan}</h4>
                          <p className="text-xs text-slate-500">Makkah Al Mukarramah</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsPlayingAdhan(!isPlayingAdhan)}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wide transition-all ${
                          isPlayingAdhan 
                          ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                          : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200'
                      }`}
                    >
                      {isPlayingAdhan ? t.pause_adhan : t.play_adhan}
                    </button>
              </div>

              {/* Daily Dua */}
              <DuaCard dua={dailyDua} lang={lang} titleLabel={t.daily_dua} />
          </>
      ) : null}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-3xl">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-1.5 rounded-lg shadow-sm">
                <Moon className="text-white w-5 h-5 fill-emerald-600" />
            </div>
            <h1 className="text-xl font-serif font-bold text-emerald-900 tracking-tight">{t.app_name}</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <LanguageSwitcher currentLang={lang} onToggle={setLang} />
            <button 
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition"
            >
                <Settings size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Settings Drawer */}
      {showSettings && (
          <div className="bg-white border-b p-4 animate-in slide-in-from-top-2">
              <div className="container mx-auto max-w-lg space-y-4">
                  <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-wider">{t.calculation_method}</label>
                      <select 
                        value={method} 
                        onChange={(e) => setMethod(Number(e.target.value))}
                        className="w-full p-2.5 rounded-lg border border-slate-200 text-sm bg-slate-50 focus:ring-2 focus:ring-emerald-500 outline-none"
                      >
                          {METHODS.map(m => (
                              <option key={m.id} value={m.id}>{m.name}</option>
                          ))}
                      </select>
                  </div>
                  <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-wider">{t.location}</label>
                      <button 
                        onClick={() => { initializeLocation(); setShowSettings(false); }}
                        className="flex items-center gap-2 text-sm text-emerald-700 font-bold hover:underline bg-emerald-50 px-4 py-2 rounded-lg w-full justify-center"
                      >
                          <MapPin size={16} /> {t.detect_location}
                      </button>
                      {location && <p className="text-xs text-slate-400 mt-2 text-center">Lat: {location.latitude.toFixed(2)}, Lng: {location.longitude.toFixed(2)}</p>}
                  </div>
              </div>
          </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-3xl min-h-[calc(100vh-140px)]">
        {activeTab === 'prayer' && renderPrayerView()}
        {activeTab === 'quran' && <QuranView lang={lang} />}
        {activeTab === 'hadith' && <HadithView lang={lang} />}
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} lang={lang} />

      {/* Adhan Player (Global) */}
      <AdhanPlayer 
        isPlaying={isPlayingAdhan} 
        onToggle={() => setIsPlayingAdhan(!isPlayingAdhan)}
        label={t.now_playing}
      />
    </div>
  );
};

// Formatting helper
const formatTime = (time24: string) => {
    if (!time24) return "";
    const [h, m] = time24.split(' ')[0].split(':').map(Number);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    return `${hour}:${m.toString().padStart(2, '0')} ${suffix}`;
};

export default App;
