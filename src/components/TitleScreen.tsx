import React from 'react';
import { Play, Sparkles } from 'lucide-react';
import titleArtworkBg from '../assets/images/pixel_rider_title_1797107704660.jpg';
import { soundFx } from '../utils/soundFx';

interface TitleScreenProps {
  onStartGame: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStartGame }) => {
  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#0A070D] flex flex-col justify-end select-none">
      {/* Blurred Atmospheric Background Fill with subtle pulse animation */}
      <img
        src={titleArtworkBg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover blur-lg scale-110 opacity-50 pointer-events-none animate-pulse duration-[4000ms]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1E1136]/60 via-transparent to-[#0A070D]/90 pointer-events-none" />

      {/* Floating Animated Title Artwork */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-2 sm:p-4">
        <div className="relative w-full h-full flex items-center justify-center animate-[bounce_6s_infinite_ease-in-out]">
          <div className="absolute w-72 h-72 bg-amber-500/20 rounded-full blur-3xl animate-ping duration-[3000ms] pointer-events-none" />
          <img
            src={titleArtworkBg}
            alt="Kamen Rider Pixel Rider Title Artwork"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain object-center pixelated drop-shadow-[0_12px_40px_rgba(245,158,11,0.35)]"
          />
        </div>
      </div>

      {/* Subtle Bottom Scrim behind Play Button */}
      <div className="absolute inset-x-0 bottom-0 h-32 sm:h-40 bg-gradient-to-t from-[#09070C] via-[#09070C]/60 to-transparent pointer-events-none" />

      {/* Animated PLAY Button */}
      <footer className="relative z-10 px-4 pb-8 sm:pb-12 pb-safe flex flex-col items-center justify-center gap-2 sm:gap-3 landscape-compact-title-footer">
        <div className="flex items-center gap-2 text-amber-300 font-mono text-[11px] sm:text-xs tracking-widest uppercase animate-pulse">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400" />
          <span>TAP TO START ADVENTURE</span>
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400" />
        </div>

        <button
          onClick={() => {
            soundFx.ultimate();
            onStartGame();
          }}
          className="group relative min-h-[50px] sm:min-h-[60px] px-10 sm:px-16 py-2.5 sm:py-3.5 bg-gradient-to-b from-[#FDE047] via-[#F59E0B] to-[#D97706] hover:from-[#FEF08A] hover:via-[#FBBF24] hover:to-[#B45309] text-[#090A0F] font-bold text-lg sm:text-2xl pixel-btn inline-flex items-center gap-3 cursor-pointer whitespace-nowrap shadow-[0_10px_35px_rgba(245,158,11,0.5)] transform transition-all duration-200 hover:scale-105 active:scale-95 animate-[pulse_2s_infinite]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <Play className="w-5 h-5 sm:w-7 sm:h-7 fill-current transition-transform group-hover:scale-125" />
          <span className="tracking-wider">PLAY</span>
        </button>
      </footer>
    </div>
  );
};
