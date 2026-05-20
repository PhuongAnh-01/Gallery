import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
  key?: string | number;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState<number>(0);
  const [statusText, setStatusText] = useState<string>('Ấn tuyển tọa độ Triển lãm...');

  useEffect(() => {
    const statuses = [
      'Đang khởi tạo Tọa độ Không gian Triển lãm Art...',
      'Đang liên kết dữ liệu Cơ sở đào tạo ĐH FPT...',
      'Đang nạp Bản đồ Di sản Mỹ thuật Nghệ thuật...',
      'Hoàn tất kết xuất tài nguyên thị giác...',
      'CHÀO MỪNG BẠN ĐẾN VỚI EXHI-FPT!'
    ];

    const timer = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.floor(Math.random() * 12) + 4;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 800);
          return 100;
        }
        
        // Pick status text based on progress range
        const idx = Math.min(Math.floor((next / 100) * statuses.length), statuses.length - 1);
        setStatusText(statuses[idx]);
        return next;
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      id="cinematic-loading-screen"
      className="fixed inset-0 bg-[#07070a] flex flex-col items-center justify-center z-[9999] px-6 text-white overflow-hidden"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Background elegant slow abstract circles */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-slate-500/10 rounded-full blur-[150px]" />
      </div>

      <div className="z-10 flex flex-col items-center max-w-md w-full">
        {/* Animated logo layout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="p-3 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
            <Landmark className="w-8 h-8 text-[#F37021] animate-spin-slow" />
          </div>
        </motion.div>

        {/* Text Title */}
        <motion.h1
          initial={{ opacity: 0, tracking: '-0.05em' }}
          animate={{ opacity: 1, tracking: '0.05em' }}
          transition={{ duration: 1 }}
          className="text-xs font-mono text-[#034EA2] uppercase tracking-[0.25em] mb-2 text-center font-semibold"
        >
          FPT University Art Exhibition
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-2xl font-serif tracking-normal text-white text-center mb-8"
        >
          TRÀNG KHÔNG GIAN SỐ
        </motion.div>

        {/* Custom luxury progress bar wrapper */}
        <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden relative mb-4 border border-white/5">
          <motion.div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#034EA2] via-[#51B848] to-[#F37021]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Progress stats & text indicators */}
        <div className="w-full flex justify-between items-center text-[10px] font-mono text-white/40 tracking-wider">
          <span className="animate-pulse">{statusText}</span>
          <span className="text-white/75">{progress}%</span>
        </div>
      </div>

      {/* Exhibition bottom copyright lines */}
      <div className="absolute bottom-10 z-10 text-center">
        <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">
          Inspired by High-End Contemporary Fine Art Galleries
        </p>
      </div>
    </motion.div>
  );
}
