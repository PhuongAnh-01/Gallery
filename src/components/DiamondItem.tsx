import React from 'react';
import { motion } from 'motion/react';
import { Landmark } from '../types';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface DiamondItemProps {
  landmark: Landmark;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
  key?: string;
}

export default function DiamondItem({ landmark, isActive, onHover, onLeave, onClick }: DiamondItemProps) {
  return (
    <motion.div
      className="relative flex items-center justify-center cursor-pointer group select-none diamond-interactive mx-auto sm:mx-0"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      whileHover={{ y: -5 }}
    >
      {/* 1. Rotated Square forming the Diamond */}
      <div 
        className={`w-36 h-36 xs:w-44 xs:h-43 sm:w-48 sm:h-48 transform rotate-45 border transition-all duration-700 ease-out flex items-center justify-center overflow-hidden bg-white/65 ${
          isActive 
            ? 'border-[#034EA2] bg-white shadow-[0_0_28px_rgba(3,78,162,0.15)] scale-[1.03]' 
            : 'border-neutral-200 group-hover:border-[#034EA2]/55 group-hover:bg-white/85 group-hover:shadow-[0_0_18px_rgba(3,78,162,0.08)]'
        }`}
      >
        {/* Subtle geometric lines reflecting internally inside the diamond */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neutral-300 group-hover:border-[#034EA2]/30" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neutral-300 group-hover:border-[#034EA2]/30" />
        
        {/* Diamond inner background image shimmer on hover */}
        <div 
          className="absolute inset-[3px] opacity-0 group-hover:opacity-10 transform scale-110 group-hover:scale-100 transition-all duration-[800ms] bg-cover bg-center"
          style={{ backgroundImage: `url(${landmark.thumbnail})` }}
        />
      </div>

      {/* 2. Horizontal Upright Content Division */}
      <div 
        className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4 z-10"
      >
        {/* Micro Category Tag */}
        <span 
          className={`text-[8px] font-mono tracking-widest uppercase transition-all duration-500 mb-1.5 ${
            isActive ? 'text-[#F37021] font-bold opacity-100' : 'text-neutral-500 group-hover:text-neutral-800'
          }`}
        >
          {landmark.category}
        </span>

        {/* Title text */}
        <h3 
          className={`text-xs sm:text-sm font-sans font-medium tracking-wide transition-all duration-500 max-w-[130px] sm:max-w-[150px] leading-snug ${
            isActive ? 'text-neutral-900 scale-[1.05] font-semibold' : 'text-neutral-700 group-hover:text-neutral-900'
          }`}
        >
          {landmark.title}
        </h3>

        {/* Action micro Indicator */}
        <div 
          className={`flex items-center gap-1 mt-2 transform transition-all duration-500 text-[8px] font-mono tracking-widest text-neutral-500 ${
            isActive ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
          }`}
        >
          <span>EXHIBIT</span>
          <ArrowUpRight className="w-2 sm:w-2.5 h-2 sm:h-2.5 text-[#F37021] animate-pulse" />
        </div>
      </div>

      {/* Decorative vertical connection line on active */}
      {isActive && (
        <div className="absolute top-full left-1/2 w-[1px] h-10 bg-gradient-to-b from-neutral-300 to-transparent z-0 hidden lg:block" />
      )}
    </motion.div>
  );
}
