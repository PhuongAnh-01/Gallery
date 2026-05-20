import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark } from '../types';
import { X, ChevronLeft, ChevronRight, MapPin, Sparkles, AlertCircle } from 'lucide-react';
import BronzeDrumExhibition from './BronzeDrumExhibition';

interface GalleryModalProps {
  landmark: Landmark | null;
  onClose: () => void;
}

export default function GalleryModal({ landmark, onClose }: GalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  if (!landmark) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? landmark.galleryImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === landmark.galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      <motion.div
        id="fullscreen-gallery-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 bg-[#f6f7fa]/98 backdrop-blur-2xl z-50 flex flex-col justify-between p-6 sm:p-10 select-none overflow-y-auto sm:overflow-hidden"
      >
        {/* UPPER BAR: Header, Specs + Close button */}
        <header className="flex items-center justify-between border-b border-neutral-200 pb-4 w-full">
          {/* Piece geographic identifier */}
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#F37021] animate-pulse" />
            <span className="text-xs font-mono text-neutral-500 tracking-wider">
              {landmark.location.toUpperCase()} CAMPUS EXHIBIT
            </span>
            <span className="text-neutral-300">|</span>
            <span className="text-[10px] font-mono text-[#F37021] border border-[#F37021]/30 px-2 py-0.5 rounded-full uppercase font-semibold">
              {landmark.category}
            </span>
          </div>

          {/* Close trigger button */}
          <button
            onClick={onClose}
            className="flex items-center gap-2 group cursor-pointer border border-neutral-300/80 hover:border-[#034EA2]/50 bg-white/90 shadow-sm px-3 py-1.5 rounded-full transition-all text-neutral-600 hover:text-neutral-900"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase font-medium">ĐÓNG TRIỂN LÃM</span>
            <div className="w-5 h-5 rounded-full bg-[#034EA2]/10 text-[#034EA2] flex items-center justify-center group-hover:bg-[#034EA2] group-hover:text-white transition-colors">
              <X className="w-3.5 h-3.5" />
            </div>
          </button>
        </header>

        {/* MIDDLE STAGE: Slider image + side narrative metadata OR interactive Bronze Drum Exhibition */}
        {landmark.id === 'trong-dong-fpt' ? (
          <BronzeDrumExhibition />
        ) : (
          <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 w-full max-w-7xl mx-auto my-6 sm:overflow-hidden">
            
            {/* Left panel of stage: Cinematic picture carousell */}
            <div className="w-full lg:w-[60%] flex flex-col items-center">
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-neutral-100 border border-neutral-250/70 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center group/slider">
                
                {/* Overlay picture gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent z-10 pointer-events-none" />

                {/* Slider image rendering */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentIndex}
                    src={landmark.galleryImages[currentIndex]}
                    alt={`${landmark.title} Detail slide`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {/* Left Slider controller arrow */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 w-10 h-10 rounded-full border border-neutral-300 bg-white/90 backdrop-blur-md flex items-center justify-center text-neutral-600 hover:text-neutral-900 hover:border-[#034EA2]/50 shadow-md transform hover:scale-105 transition-all z-20 cursor-pointer"
                  title="Trước đó"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Right Slider controller arrow */}
                <button
                  onClick={handleNext}
                  className="absolute right-4 w-10 h-10 rounded-full border border-neutral-300 bg-white/90 backdrop-blur-md flex items-center justify-center text-neutral-600 hover:text-neutral-900 hover:border-[#034EA2]/50 shadow-md transform hover:scale-105 transition-all z-20 cursor-pointer"
                  title="Kế tiếp"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Slide Counter index label inside of image */}
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/75 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-mono text-white/90 z-20 uppercase tracking-widest">
                  PHOTO: {currentIndex + 1} / {landmark.galleryImages.length}
                </div>
              </div>

              {/* Slider bullet step markers */}
              <div className="flex gap-2.5 mt-4 z-10">
                {landmark.galleryImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === currentIndex 
                        ? 'bg-[#F37021] w-6' 
                        : 'bg-neutral-350 hover:bg-neutral-500'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right panel of stage: Detailed historic catalog typography prose narrative */}
            <div className="w-full lg:w-[40%] text-neutral-900 flex flex-col justify-center select-text">
              
              {/* Visual shine details badge */}
              <div className="flex items-center gap-1.5 text-xs text-[#034EA2] font-mono tracking-widest uppercase mb-4 font-semibold">
                <Sparkles className="w-4.5 h-4.5 text-[#F37021]" />
                <span>DI SẢN TRIỂN LÃM MỸ THUẬT</span>
              </div>

              {/* Landmark Title */}
              <h1 className="text-3xl sm:text-4xl font-serif leading-tight tracking-normal mb-4 font-medium text-neutral-900">
                {landmark.title}
              </h1>

              {/* Sub description text */}
              <p className="text-sm font-sans font-medium text-neutral-500 leading-relaxed mb-6 border-l-2 border-[#F37021] pl-4">
                {landmark.shortDesc}
              </p>

              {/* Large historic paragraph layout */}
              <p className="text-sm sm:text-base font-light text-neutral-700 leading-relaxed tracking-wide mb-8 font-light">
                {landmark.longDesc}
              </p>

              {/* Geometric specs table */}
              <div className="border border-[#034EA2]/18 bg-white p-4 rounded-xl space-y-2.5 shadow-sm">
                <div className="flex justify-between items-center text-xs font-mono border-b border-neutral-150 pb-2.5">
                  <span className="text-neutral-450">Vị Trí Phân Khu:</span>
                  <span className="text-neutral-850 font-semibold font-sans">Cơ sở FPT {landmark.location}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono border-b border-neutral-150 pb-2.5">
                  <span className="text-neutral-450">Tỉ Lệ Trưng Bày:</span>
                  <span className="text-neutral-850 font-semibold font-sans">Tỉ lệ thực 1:1</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-neutral-450">Trạng Thái Không Gian:</span>
                  <span className="flex items-center gap-1.5 text-emerald-600 font-semibold font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Đang mở cửa đón khách
                  </span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* LOWER BAR: Exhibition signatures */}
        <footer className="flex justify-between items-center border-t border-neutral-200 pt-4 text-[9px] font-mono text-neutral-400 uppercase tracking-widest pb-2 w-full">
          <span>FPT MUSEUM PIECE: #{landmark.id.toUpperCase()}</span>
          <span>SYSTEM CODE: 2026.EXHI.05.20</span>
        </footer>
      </motion.div>
    </AnimatePresence>
  );
}
