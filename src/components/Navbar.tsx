import React, { useState, useEffect } from 'react';
import { Landmark, Grid, LayoutList, Eye, Clock } from 'lucide-react';
import AudioPlayer from './AudioPlayer';

interface NavbarProps {
  currentView: 'grid' | 'sidebar';
  onViewChange: (view: 'grid' | 'sidebar') => void;
}

export default function Navbar({ currentView, onViewChange }: NavbarProps) {
  const [time, setTime] = useState<string>('17:35:38 UTC');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const stringTime = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      // Set to 2026-05-20 based on environment metadata
      setTime(`${stringTime} | 20.05.2026`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="absolute top-0 inset-x-0 h-20 px-6 sm:px-12 flex items-center justify-between border-b border-neutral-200/60 z-40 bg-white/60 backdrop-blur-md select-none">
      {/* 1. Left branding text: FPT UNIVERSITY */}
      <div className="flex items-center gap-3">
        {/* Exact FPT brand triple-colored overlapping visual badge */}
        <div className="flex items-center gap-1">
          <div className="flex -space-x-1.5 mr-1">
            <div className="w-4.5 h-4.5 rounded-full bg-[#034EA2] border border-white shadow-sm flex-shrink-0" />
            <div className="w-4.5 h-4.5 rounded-full bg-[#51B848] border border-white shadow-sm flex-shrink-0" />
            <div className="w-4.5 h-4.5 rounded-full bg-[#F37021] border border-white shadow-sm flex-shrink-0" />
          </div>
          <div className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center border border-neutral-200/70 text-neutral-600">
            <Landmark className="w-3.5 h-3.5 text-[#034EA2]" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-sans font-semibold tracking-[0.22em] text-neutral-850">
            ĐẠI HỌC FPT
          </span>
          <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest leading-none">
            Digital Exhibition Portal
          </span>
        </div>
      </div>

      {/* 2. Middle navigational view togglers */}
      <nav id="view-mode-selector" className="hidden md:flex items-center gap-1 bg-neutral-100/75 border border-neutral-200/80 rounded-full p-1">
        <button
          onClick={() => onViewChange('grid')}
          className={`px-4 py-1.5 rounded-full flex items-center gap-2 text-xs font-sans tracking-wide transition-all duration-300 ${
            currentView === 'grid'
              ? 'bg-[#034EA2] text-white font-medium shadow-md shadow-[#034EA2]/15'
              : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/50'
          }`}
        >
          <Grid className="w-3.5 h-3.5" />
          <span>TRIỂN LÃM KIM CƯƠNG (VICTORIA MIRO)</span>
        </button>
        <button
          onClick={() => onViewChange('sidebar')}
          className={`px-4 py-1.5 rounded-full flex items-center gap-2 text-xs font-sans tracking-wide transition-all duration-300 ${
            currentView === 'sidebar'
              ? 'bg-[#034EA2] text-white font-medium shadow-md shadow-[#034EA2]/15'
              : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/50'
          }`}
        >
          <LayoutList className="w-3.5 h-3.5" />
          <span>BẢN ĐỒ CƠ SỞ ĐÀO TẠO</span>
        </button>
      </nav>

      {/* Mobile view togglers */}
      <div className="flex md:hidden gap-1 bg-neutral-100/70 border border-neutral-200/80 rounded-full p-0.5">
        <button
          onClick={() => onViewChange('grid')}
          className={`p-2 rounded-full transition-all ${
            currentView === 'grid' ? 'bg-[#034EA2] text-white' : 'text-neutral-500'
          }`}
          title="Triển lãm kim cương"
        >
          <Grid className="w-4 h-4" />
        </button>
        <button
          onClick={() => onViewChange('sidebar')}
          className={`p-2 rounded-full transition-all ${
            currentView === 'sidebar' ? 'bg-[#034EA2] text-white' : 'text-neutral-500'
          }`}
          title="Bản đồ cơ sở đào tạo"
        >
          <LayoutList className="w-4 h-4" />
        </button>
      </div>

      {/* 3. Right status clock & sound toggles */}
      <div className="flex items-center gap-4">
        {/* Decorative Time Signature */}
        <div className="hidden lg:flex flex-col items-end text-right">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-400 tracking-wider">
            <Clock className="w-3 h-3 text-[#F37021] animate-pulse" />
            <span>EXHIBITION TIME</span>
          </div>
          <span className="text-xs font-mono text-neutral-700 tracking-widest font-medium">{time}</span>
        </div>

        {/* Ambient Synthesizer Stream */}
        <AudioPlayer />
      </div>
    </header>
  );
}
