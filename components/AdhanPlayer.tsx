import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { ADHAN_AUDIO_URL } from '../constants';

interface Props {
  isPlaying: boolean;
  onToggle: () => void;
  label: string;
}

const AdhanPlayer: React.FC<Props> = ({ isPlaying, onToggle, label }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.warn("Autoplay blocked", e));
      } else {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, [isPlaying]);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-emerald-900 text-white p-3 z-50 transition-transform duration-300 ${isPlaying ? 'translate-y-0' : 'translate-y-full'}`}>
      <audio ref={audioRef} src={ADHAN_AUDIO_URL} onEnded={onToggle} />
      
      <div className="container mx-auto flex items-center justify-between max-w-lg">
        <div className="flex items-center space-x-3">
          <div className="animate-pulse bg-emerald-500 w-2 h-2 rounded-full"></div>
          <span className="text-sm font-medium">{label}</span>
        </div>

        <div className="flex items-center space-x-4">
          <button onClick={onToggle} className="p-2 bg-emerald-700 rounded-full hover:bg-emerald-600 transition">
             <Pause size={18} />
          </button>
          
          <button onClick={toggleMute} className="p-2 hover:text-emerald-300 transition">
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdhanPlayer;
