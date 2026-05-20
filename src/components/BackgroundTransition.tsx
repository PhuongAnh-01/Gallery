import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface BackgroundTransitionProps {
  activeImage: string;
  isZoomed?: boolean;
}

export default function BackgroundTransition({ activeImage, isZoomed = true }: BackgroundTransitionProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mouse Parallax effect calculation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate delta from center of screen normalized between -10 and 10 pixels
      const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2) * 15;
      const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2) * 15;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div id="cinematic-background-wrapper" className="absolute inset-0 overflow-hidden z-0 pointer-events-none select-none bg-[#f4f5f8]">
      {/* 1. Fullscreen Transition Image Layer */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={activeImage}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ 
            opacity: 0.22, // Soft, clean opacity for light theme readability
            scale: isZoomed ? 1.01 : 1,
            x: mousePos.x,
            y: mousePos.y
          }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ 
            opacity: { duration: 0.9, ease: 'easeInOut' },
            scale: { duration: 10, ease: 'easeOut' }, // extremely slow cinematic breath
            x: { type: 'spring', damping: 25, stiffness: 60, mass: 0.5 },
            y: { type: 'spring', damping: 25, stiffness: 60, mass: 0.5 }
          }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat w-[104%] h-[104%] -left-[2%] -top-[2%]"
          style={{ backgroundImage: `url(${activeImage})` }}
        />
      </AnimatePresence>

      {/* 2. Fullscreen Pure Light Vignette & Gradient */}
      <div 
        id="bg-vignette-overlay" 
        className="absolute inset-0 bg-gradient-to-t from-[#f6f7fa] via-[#f6f7fa]/35 to-[#f6f7fa]/80"
      />
      <div 
        id="bg-radial-glow-overlay" 
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#f6f7fa_88%)]"
      />

      {/* 3. Cinematic Photography Film Grain/Noise Overlay */}
      <div 
        id="cinematic-film-grain"
        className="absolute inset-0 opacity-[0.025] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
}
