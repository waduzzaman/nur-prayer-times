import React from 'react';
import { Clock } from 'lucide-react';

interface Props {
  name: string;
  time: string;
  isActive: boolean;
  isNext: boolean;
  iqamaOffset?: number; // Minutes
  labelIqama: string;
}

// Helper to convert 24h string (HH:MM) to 12h format
const formatTime12h = (time24: string) => {
  const [hours, minutes] = time24.split(':').map(Number);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  return `${h}:${minutes.toString().padStart(2, '0')} ${suffix}`;
};

// Helper to add minutes to a time string
const addMinutes = (time24: string, minsToAdd: number) => {
   const [hours, minutes] = time24.split(':').map(Number);
   const date = new Date();
   date.setHours(hours, minutes, 0, 0);
   date.setMinutes(date.getMinutes() + minsToAdd);
   
   let h = date.getHours();
   const m = date.getMinutes();
   const suffix = h >= 12 ? 'PM' : 'AM';
   h = h % 12 || 12;
   return `${h}:${m.toString().padStart(2, '0')} ${suffix}`;
}

const PrayerCard: React.FC<Props> = ({ name, time, isActive, isNext, iqamaOffset = 15, labelIqama }) => {
  // Remove (BST) or timezone info if present in time string, usually API returns "HH:MM"
  const cleanTime = time.split(' ')[0];
  const time12 = formatTime12h(cleanTime);
  const iqamaTime = addMinutes(cleanTime, iqamaOffset);

  return (
    <div 
      className={`relative overflow-hidden rounded-xl border p-4 transition-all duration-300 ${
        isActive 
          ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg scale-[1.02]' 
          : isNext 
            ? 'bg-emerald-50 border-emerald-200 text-emerald-900 ring-2 ring-emerald-400'
            : 'bg-white border-slate-100 text-slate-600 hover:shadow-md'
      }`}
    >
      {isActive && (
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Clock size={48} />
        </div>
      )}
      
      <div className="flex justify-between items-center mb-1">
        <h3 className={`text-lg font-bold ${isActive ? 'text-white' : 'text-emerald-800'}`}>
          {name}
        </h3>
        {isNext && (
            <span className="text-[10px] uppercase tracking-wider font-bold bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded-full">
                Next
            </span>
        )}
      </div>

      <div className="flex flex-col">
        <div className="flex items-baseline space-x-1">
            <span className={`text-2xl font-semibold tracking-tight ${isActive ? 'text-white' : 'text-slate-800'}`}>
            {time12}
            </span>
            <span className={`text-xs ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>Adhan</span>
        </div>
        
        {/* Iqama Time */}
        {(name !== 'Sunrise' && name !== 'Sunset' && name !== 'Midnight') && (
            <div className={`mt-1 text-sm flex items-center ${isActive ? 'text-emerald-50' : 'text-slate-500'}`}>
                <span className="opacity-75">{iqamaTime}</span>
                <span className="mx-1 opacity-50">•</span>
                <span className="opacity-75 text-xs">{labelIqama}</span>
            </div>
        )}
      </div>
    </div>
  );
};

export default PrayerCard;
