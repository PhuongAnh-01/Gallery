import React from 'react';
import DiamondItem from './DiamondItem';
import { Landmark } from '../types';
import { motion } from 'motion/react';
import { Sparkles, Compass } from 'lucide-react';

interface DiamondGridProps {
  landmarks: Landmark[];
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  onItemClick: (landmark: Landmark) => void;
}

export default function DiamondGrid({ landmarks, activeId, setActiveId, onItemClick }: DiamondGridProps) {
  
  // Divide landmarks into 3 elegant overlapping rows for the perfect interlocking aesthetic
  const row1 = landmarks.slice(0, 4);
  const row2 = landmarks.slice(4, 8);
  const row3 = landmarks.slice(8, 12);

  return (
    <div id="diamond-grid-panel" className="relative w-full h-[calc(100vh-80px)] flex flex-col justify-center items-center px-4 overflow-y-auto sm:overflow-hidden select-none pb-12 pt-20 sm:pt-0">
      
      {/* Dynamic atmospheric guide header */}
      <div className="text-center mb-8 max-w-xl z-10 px-4">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-white/80 border border-neutral-250/70 shadow-sm rounded-full text-[10px] font-mono tracking-widest text-[#034EA2] uppercase mb-3 font-semibold"
        >
          <Compass className="w-3 h-3 animate-spin-slow text-[#F37021]" />
          <span>TRIỂN LÃM MỸ THUẬT QUY HOẠCH</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-xl sm:text-3xl font-serif text-neutral-900 tracking-wide font-medium"
        >
          Di Sản Không Gian Đại Học FPT
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xs text-neutral-500 mt-2 font-light leading-relaxed hidden sm:block"
        >
          Rê chuột lên các tác phẩm hình thoi để cảm nhận dòng chảy cảnh quan, nhấp chuột để mở không gian triển lãm đa chiều.
        </motion.p>
      </div>

      {/* Interlocking Diamond Layout Container */}
      <div 
        id="interlocking-diamond-stage" 
        className="relative flex flex-col items-center justify-center w-full max-w-6xl z-10 sm:scale-95 lg:scale-100"
      >
        
        {/* ROW 1: Sits normal */}
        <div className="flex flex-wrap sm:flex-nowrap justify-center gap-8 xs:gap-14 sm:gap-12 md:gap-16 w-full py-2">
          {row1.map(landmark => (
            <DiamondItem
              key={landmark.id}
              landmark={landmark}
              isActive={activeId === landmark.id}
              onHover={() => setActiveId(landmark.id)}
              onLeave={() => {}}
              onClick={() => onItemClick(landmark)}
            />
          ))}
        </div>

        {/* ROW 2: Shifted and Offset Interlocked */}
        <div className="flex flex-wrap sm:flex-nowrap justify-center gap-8 xs:gap-14 sm:gap-12 md:gap-16 w-full -mt-2 sm:-mt-10 md:-mt-12 py-2 sm:translate-x-12 md:translate-x-14 lg:translate-x-16">
          {row2.map(landmark => (
            <DiamondItem
              key={landmark.id}
              landmark={landmark}
              isActive={activeId === landmark.id}
              onHover={() => setActiveId(landmark.id)}
              onLeave={() => {}}
              onClick={() => onItemClick(landmark)}
            />
          ))}
        </div>

        {/* ROW 3: Sits normal again */}
        <div className="flex flex-wrap sm:flex-nowrap justify-center gap-8 xs:gap-14 sm:gap-12 md:gap-16 w-full -mt-2 sm:-mt-10 md:-mt-12 py-2">
          {row3.map(landmark => (
            <DiamondItem
              key={landmark.id}
              landmark={landmark}
              isActive={activeId === landmark.id}
              onHover={() => setActiveId(landmark.id)}
              onLeave={() => {}}
              onClick={() => onItemClick(landmark)}
            />
          ))}
        </div>

      </div>

      {/* Elegant minimalist bottom descriptor ribbon */}
      <div className="absolute bottom-6 left-12 right-12 flex justify-between items-end border-t border-neutral-200/80 pt-4 z-10 text-neutral-400 font-mono text-[9px] tracking-wider uppercase hidden md:flex">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#F37021] rounded-full animate-ping" />
          <span>CURATED GEOMETRIC LANDMARKS</span>
        </div>
        <div className="text-right">
          <span>LAYOUT INSPIRED BY VICTORIA MIRO</span>
        </div>
      </div>
    </div>
  );
}
