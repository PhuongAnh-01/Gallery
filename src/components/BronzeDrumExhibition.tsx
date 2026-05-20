import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Sparkles, Volume2, Info, Compass, HelpCircle } from 'lucide-react';

interface Ripple {
  id: number;
  x: number;
  y: number;
  color: string;
}

export default function BronzeDrumExhibition() {
  const [activeZone, setActiveZone] = useState<'sun' | 'middle' | 'outer' | null>(null);
  const [hoveredZone, setHoveredZone] = useState<'sun' | 'middle' | 'outer' | null>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [isPlayingDemo, setIsPlayingDemo] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.8);
  const [activeTab, setActiveTab] = useState<'story' | 'symbol' | 'guide'>('story');
  
  const containerRef = useRef<HTMLDivElement>(null);
  const demoIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // Custom mallet positions
  const [pointerPos, setPointerPos] = useState({ x: 200, y: 200 });
  const [isInside, setIsInside] = useState(false);
  const [isStriking, setIsStriking] = useState(false);

  // Lazy instantiate AudioContext for browser policy
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Clean elements and intervals
  useEffect(() => {
    return () => {
      if (demoIntervalRef.current) {
        clearInterval(demoIntervalRef.current);
      }
    };
  }, []);

  // Web Audio Synthesis function for authentic metallic Bronze drum strike resonance
  const playBronzeDrumResonance = (zone: 'sun' | 'middle' | 'outer') => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtxClass();
      }
      
      const ctx = audioCtxRef.current;
      // Resume if suspended (browser security block)
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;

      // 1. Core oscillators for metallic rich bronze spectrum
      const fundamentalOsc = ctx.createOscillator(); // Low resonance body
      const overtoneNode1 = ctx.createOscillator();  // Metallic 1st partial
      const overtoneNode2 = ctx.createOscillator();  // Metallic 2nd partial
      const noiseSnare = ctx.createOscillator();     // High frequency rim friction

      // 2. Multi-channel gain envelopes to handle differential exponential decay speeds
      const gainCore = ctx.createGain();
      const gainOver1 = ctx.createGain();
      const gainOver2 = ctx.createGain();
      const gainNoise = ctx.createGain();

      const masterGain = ctx.createGain();
      
      // Feedback delay loop for elegant hollow metallic acoustic echoing
      const delayNode = ctx.createDelay(1.0);
      const delayGain = ctx.createGain();
      
      delayNode.delayTime.setValueAtTime(0.25, now);
      delayGain.gain.setValueAtTime(0.25, now);

      masterGain.connect(ctx.destination);
      
      // Wire feedback delay loop
      masterGain.connect(delayNode);
      delayNode.connect(delayGain);
      delayGain.connect(delayNode); // feedback loop
      delayGain.connect(ctx.destination);

      // Fine-grained tuning based on Concentric Bronze Rings
      let centerFrequency = 95; // Sun (TÙNG - Deep base core)
      let decay = 1.95;
      let metalRingVolume = 0.5;
      let pitchSweep = 15;

      if (zone === 'middle') {
        centerFrequency = 210; // Middle birds ring (BOONG - resonant mid-end)
        decay = 1.45;
        metalRingVolume = 0.7;
        pitchSweep = 45;
      } else if (zone === 'outer') {
        centerFrequency = 420; // Border rim (RENG - sharp high-order chime)
        decay = 0.95;
        metalRingVolume = 0.9;
        pitchSweep = 90;
      }

      // Configure direct synthesis frequency envelopes with exponential downward sweep
      fundamentalOsc.frequency.setValueAtTime(centerFrequency, now);
      fundamentalOsc.frequency.exponentialRampToValueAtTime(centerFrequency - pitchSweep, now + 0.2);

      // Set bronze-like inharmonic overtones
      overtoneNode1.frequency.setValueAtTime(centerFrequency * 2.14, now);
      overtoneNode2.frequency.setValueAtTime(centerFrequency * 3.42, now);
      noiseSnare.frequency.setValueAtTime(centerFrequency * 5.25, now);

      // Core fundamental volume curvature
      gainCore.gain.setValueAtTime(1.0, now);
      gainCore.gain.exponentialRampToValueAtTime(0.001, now + decay);

      // Overtones decay quicker than fundamental low waves
      gainOver1.gain.setValueAtTime(metalRingVolume, now);
      gainOver1.gain.exponentialRampToValueAtTime(0.001, now + (decay * 0.42));

      gainOver2.gain.setValueAtTime(metalRingVolume * 0.6, now);
      gainOver2.gain.exponentialRampToValueAtTime(0.001, now + (decay * 0.28));

      // Noise sizzle envelope mimicking acoustic mallet friction
      gainNoise.gain.setValueAtTime(0.2, now);
      gainNoise.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      // Core Lowpass resonance filtering to focus bass sound
      const bassLowpass = ctx.createBiquadFilter();
      bassLowpass.type = 'lowpass';
      bassLowpass.frequency.setValueAtTime(zone === 'sun' ? 280 : 950, now);
      bassLowpass.frequency.exponentialRampToValueAtTime(65, now + decay);

      const bandPassTone = ctx.createBiquadFilter();
      bandPassTone.type = 'bandpass';
      bandPassTone.Q.setValueAtTime(9, now);
      bandPassTone.frequency.setValueAtTime(centerFrequency * 2.3, now);

      // Master output level mapping
      masterGain.gain.setValueAtTime(volume, now);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + decay);

      // Interconnections
      fundamentalOsc.connect(gainCore);
      overtoneNode1.connect(gainOver1);
      overtoneNode2.connect(gainOver2);
      noiseSnare.connect(gainNoise);

      gainCore.connect(bassLowpass);
      gainOver1.connect(bassLowpass);
      gainOver2.connect(bassLowpass);
      gainNoise.connect(bandPassTone);

      bassLowpass.connect(masterGain);
      bandPassTone.connect(masterGain);

      // Direct start & stop sequences
      fundamentalOsc.start(now);
      overtoneNode1.start(now);
      overtoneNode2.start(now);
      noiseSnare.start(now);

      fundamentalOsc.stop(now + decay + 0.15);
      overtoneNode1.stop(now + decay + 0.15);
      overtoneNode2.stop(now + decay + 0.15);
      noiseSnare.stop(now + decay + 0.15);

    } catch (e) {
      console.warn("Web Audio API not initialized / supported in browser frame:", e);
    }
  };

  // Triggers visual feedback and sound on coordinate hit
  const triggerHit = (zone: 'sun' | 'middle' | 'outer', clientX?: number, clientY?: number) => {
    setActiveZone(zone);
    setTimeout(() => setActiveZone(null), 150);

    // Audio hit
    playBronzeDrumResonance(zone);

    // Calculate relative coordinate for ripple wave animation
    let rx = 200;
    let ry = 200;

    if (clientX !== undefined && clientY !== undefined && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      rx = clientX - rect.left;
      ry = clientY - rect.top;
    } else {
      // Defaults based on zone
      if (zone === 'sun') { rx = 200; ry = 200; }
      else if (zone === 'middle') { rx = 140; ry = 140; }
      else { rx = 90; ry = 90; }
    }

    const colMap = {
      sun: '#F37021', // FPT Orange
      middle: '#51B848', // FPT Green
      outer: '#034EA2' // FPT Blue
    };

    const newRipple: Ripple = {
      id: Date.now() + Math.random(),
      x: rx,
      y: ry,
      color: colMap[zone]
    };

    setRipples((prev) => [...prev.slice(-12), newRipple]);

    // Active mallet scale swing bounce action
    setIsStriking(true);
    setTimeout(() => setIsStriking(false), 120);
  };

  // Tracking cursor inside drum container box proportional 400x400 mapping
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width) * 400;
    const ry = ((e.clientY - rect.top) / rect.height) * 400;
    setPointerPos({ x: rx, y: ry });
  };

  // Clicking on specific parts triggers sound based on radius calculation from sun center (200, 200)
  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * 400;
    const cy = ((e.clientY - rect.top) / rect.height) * 400;

    // Radius from center (200, 200 center point of the 400x400 container coordinate space)
    const dx = cx - 200;
    const dy = cy - 200;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 48) {
      triggerHit('sun', e.clientX, e.clientY);
    } else if (dist >= 48 && dist < 125) {
      triggerHit('middle', e.clientX, e.clientY);
    } else if (dist >= 125 && dist <= 198) {
      triggerHit('outer', e.clientX, e.clientY);
    }
  };

  // Mallet triggers automatic collision checks when user is hovering and sliding!
  const lastZoneRef = useRef<'sun' | 'middle' | 'outer' | null>(null);
  
  useEffect(() => {
    if (!isInside) {
      lastZoneRef.current = null;
      setHoveredZone(null);
      return;
    }

    // Determine zone based on pointer pos
    const dx = pointerPos.x - 200;
    const dy = pointerPos.y - 200;
    const dist = Math.sqrt(dx * dx + dy * dy);

    let currentZone: 'sun' | 'middle' | 'outer' | null = null;
    if (dist < 48) {
      currentZone = 'sun';
    } else if (dist >= 48 && dist < 125) {
      currentZone = 'middle';
    } else if (dist >= 125 && dist <= 198) {
      currentZone = 'outer';
    }

    setHoveredZone(currentZone);

    // If moved from one concentric circle to another, run cross friction chime strike!
    if (currentZone && currentZone !== lastZoneRef.current) {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const screenX = rect.left + (pointerPos.x / 400) * rect.width;
        const screenY = rect.top + (pointerPos.y / 400) * rect.height;
        triggerHit(currentZone, screenX, screenY);
      }
      lastZoneRef.current = currentZone;
    }
  }, [pointerPos, isInside]);

  // Festive Rhythmic Autoplay sequences
  const playDemoBeats = () => {
    if (isPlayingDemo) {
      if (demoIntervalRef.current) clearInterval(demoIntervalRef.current);
      setIsPlayingDemo(false);
      return;
    }

    setIsPlayingDemo(true);
    let step = 0;

    // Classic Dong Son community festive rhythm loop
    const pattern: ('sun' | 'middle' | 'outer' | null)[] = [
      'sun', null, 'middle', 'middle', 
      'outer', null, 'sun', 'middle', 
      'outer', 'outer', 'sun', null,
      'middle', 'outer', 'sun', 'sun'
    ];

    demoIntervalRef.current = setInterval(() => {
      const action = pattern[step % pattern.length];
      if (action) {
        triggerHit(action);
      }
      step++;
    }, 280);
  };

  const stopDemo = () => {
    if (demoIntervalRef.current) clearInterval(demoIntervalRef.current);
    setIsPlayingDemo(false);
  };

  return (
    <div className="flex-1 flex flex-col xl:flex-row items-center justify-between gap-8 xl:gap-14 w-full max-w-7xl mx-auto my-3 overflow-visible px-2">
      
      {/* 1. LEFT COLUMN: Real Bronze Drum Image & SVG Concentric Highlights */}
      <div className="w-full xl:w-[50%] flex flex-col items-center justify-center">
        
        {/* Dynamic Drum Header Badge instruction */}
        <div className="mb-4 flex items-center justify-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#F37021] animate-pulse" />
          <span className="text-[11px] font-mono tracking-wide text-neutral-500 uppercase">
            Rê gõ tự do hoặc click lên các vành Trống Đồng thực tế để tấu sấm!
          </span>
        </div>

        {/* BRONZE DRUM INTERACTIVE CANVAS BOX */}
        <div
          ref={containerRef}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setIsInside(true)}
          onPointerLeave={() => {
            setIsInside(false);
            setHoveredZone(null);
            stopDemo();
          }}
          onClick={handleContainerClick}
          className="relative w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] bg-white rounded-3xl border border-neutral-200/90 shadow-[0_12px_45px_rgba(3,78,162,0.06)] flex items-center justify-center overflow-hidden cursor-pointer select-none"
        >
          {/* Natural Bronze Drum image of genuine antique top/tympanum */}
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Tympanum_of_a_Dong_Son_drum.jpg/600px-Tympanum_of_a_Dong_Son_drum.jpg"
            alt="Mặt Trống Đồng Đông Sơn"
            className="absolute w-[310px] h-[310px] sm:w-[360px] sm:h-[360px] rounded-full object-cover shadow-2xl pointer-events-none select-none z-10 filter brightness-[0.92] contrast-[1.05] saturate-[1.03]"
            referrerPolicy="no-referrer"
          />

          {/* Concentric grid background indicators underlay */}
          <div className="absolute inset-0 z-0 bg-[radial-gradient(#034ea2_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.03]" />

          {/* DYNAMIC SHADOW RADIAL EMITTING WAVES */}
          <AnimatePresence>
            {ripples.map((ripple) => (
              <motion.div
                key={ripple.id}
                initial={{ transform: 'scale(0.1)', opacity: 0.95 }}
                animate={{ transform: 'scale(4.8)', opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  left: ripple.x - 20,
                  top: ripple.y - 20,
                  width: 40,
                  height: 40,
                  borderRadius: '100%',
                  border: `2px solid ${ripple.color}`,
                  boxShadow: `0 0 16px ${ripple.color}35`,
                  zIndex: 25,
                  pointerEvents: 'none'
                }}
              />
            ))}
          </AnimatePresence>

          {/* HIGH PRECISION SVG OVERLAY FOR CONCENTRIC SECTORS & GLOWS */}
          <svg
            id="dong-son-drum-overlay-canvas"
            viewBox="0 0 400 400"
            className="w-[310px] h-[310px] sm:w-[360px] sm:h-[360px] absolute z-20 pointer-events-auto rounded-full overflow-hidden"
          >
            {/* 1. Zone 3: Vành Ngoài (radius 125 to 198) */}
            <g
              onMouseEnter={() => setHoveredZone('outer')}
              onMouseLeave={() => setHoveredZone(null)}
              className="group/outer-rect"
            >
              {/* Invisible interaction donut */}
              <circle
                cx="200"
                cy="200"
                r="161.5"
                fill="none"
                stroke="transparent"
                strokeWidth="73"
                className="cursor-pointer"
              />
              {/* Overlay highlight */}
              <AnimatePresence>
                {(hoveredZone === 'outer' || activeZone === 'outer') && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="161.5"
                      fill="none"
                      stroke="rgba(3, 78, 162, 0.24)"
                      strokeWidth="73"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="125"
                      fill="none"
                      stroke="#034EA2"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="198"
                      fill="none"
                      stroke="#034EA2"
                      strokeWidth="3.5"
                    />
                  </motion.g>
                )}
              </AnimatePresence>
            </g>

            {/* 2. Zone 2: Vành Giữa (radius 48 to 125) */}
            <g
              onMouseEnter={() => setHoveredZone('middle')}
              onMouseLeave={() => setHoveredZone(null)}
              className="group/middle-rect"
            >
              {/* Invisible interaction donut */}
              <circle
                cx="200"
                cy="200"
                r="86.5"
                fill="none"
                stroke="transparent"
                strokeWidth="77"
                className="cursor-pointer"
              />
              {/* Overlay highlight */}
              <AnimatePresence>
                {(hoveredZone === 'middle' || activeZone === 'middle') && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="86.5"
                      fill="none"
                      stroke="rgba(81, 184, 72, 0.24)"
                      strokeWidth="77"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="48"
                      fill="none"
                      stroke="#51B848"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="125"
                      fill="none"
                      stroke="#51B848"
                      strokeWidth="2.5"
                    />
                  </motion.g>
                )}
              </AnimatePresence>
            </g>

            {/* 3. Zone 1: Tâm Trống (radius 0 to 48) */}
            <g
              onMouseEnter={() => setHoveredZone('sun')}
              onMouseLeave={() => setHoveredZone(null)}
              className="group/sun-rect"
            >
              {/* Invisible interaction circle */}
              <circle
                cx="200"
                cy="200"
                r="48"
                fill="transparent"
                className="cursor-pointer"
              />
              {/* Overlay highlight */}
              <AnimatePresence>
                {(hoveredZone === 'sun' || activeZone === 'sun') && (
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="48"
                      fill="rgba(243, 112, 33, 0.28)"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="47"
                      fill="none"
                      stroke="#F37021"
                      strokeWidth="3.5"
                      className="animate-pulse"
                    />
                  </motion.g>
                )}
              </AnimatePresence>
            </g>
          </svg>

          {/* STRIKING MALLET (DRUM STICK) THAT CHASES THE USER CURSOR */}
          {isInside && (
            <motion.div
              id="mallet-drumstick"
              style={{
                position: 'absolute',
                left: `${(pointerPos.x / 400) * 100}%`,
                top: `${(pointerPos.y / 400) * 100}%`,
                transformOrigin: '0% 0%',
                pointerEvents: 'none',
                zIndex: 40
              }}
              animate={{
                rotate: isStriking ? 38 : -10,
                scale: isStriking ? 0.85 : 1.05
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              {/* Mallet Soft Ball rubber header (FPT Orange Accent) */}
              <div className="absolute -left-3.5 -top-3.5 w-7 h-7 rounded-full bg-gradient-to-br from-[#F37021] to-[#ea580c] border border-white shadow-[0_4px_12px_rgba(243,112,33,0.35)] flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-white/40" />
              </div>
              
              {/* Solid brass collar */}
              <div className="absolute left-[1px] top-3.5 w-1.5 h-4 bg-yellow-600/90 rounded-sm" />

              {/* Wooden shaft handle dragging down-rightwards */}
              <div className="absolute left-[1px] top-[30px] w-1.5 h-36 bg-gradient-to-b from-amber-800 to-amber-950 rounded-full origin-top shadow-sm transform rotate-[42deg]" />
            </motion.div>
          )}

          {/* Outer Ring Indicators details on live visual border hover */}
          <div className="absolute inset-x-0 bottom-4 flex justify-center items-center z-30 pointer-events-none">
            <span className="bg-neutral-855/85 backdrop-blur-md text-[10px] font-mono text-white px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-md border border-neutral-700/50 transition-all duration-150">
              {hoveredZone === 'sun' || activeZone === 'sun' ? 'Tâm Trống: Mặt Trời 12 Tia Rực Rỡ (Âm trầm Tùng)🔴' : 
               hoveredZone === 'middle' || activeZone === 'middle' ? 'Vành Giữa: Chim Lạc & Chiến Binh (Âm trung Boong)🟢' :
               hoveredZone === 'outer' || activeZone === 'outer' ? 'Vành Ngoài: Hoa Văn Kỹ Học Cổ (Âm cao Reng)🔵' : 
               'Chạm vào các vùng của trống để tấu nhạc'}
            </span>
          </div>
        </div>

        {/* DEMO AUTOPLAY & GENERAL CONTROLS GROUP */}
        <div className="mt-5 w-full max-w-sm bg-neutral-100/70 border border-neutral-200 p-3 rounded-2xl flex items-center justify-between gap-4 shadow-sm relative z-20">
          <button
            onClick={playDemoBeats}
            className={`px-4 py-2 rounded-xl text-xs font-sans font-medium flex items-center gap-2 transition-all duration-300 shadow-sm cursor-pointer ${
              isPlayingDemo
                ? 'bg-rose-600 text-white hover:bg-rose-700 shadow-rose-500/10'
                : 'bg-[#034EA2] text-white hover:bg-[#034EA2]/90 shadow-[#034EA2]/10'
            }`}
          >
            {isPlayingDemo ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>DỪNG TỰ ĐỘNG</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>TỰ ĐỘNG BIỂU DIỄN</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-neutral-400" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              title="Âm lượng nhạc cụ"
              className="w-24 h-1.5 bg-neutral-200 rounded-full appearance-none accent-[#F37021] cursor-pointer"
            />
            <span className="text-[10px] font-mono text-neutral-500 w-6 text-right">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </div>

      </div>

      {/* 2. RIGHT COLUMN: Prose stories, decorative descriptions, symbols list */}
      <div className="w-full xl:w-[50%] flex flex-col justify-center select-text">
        
        {/* Title details */}
        <div className="flex items-center gap-2 text-xs text-[#034EA2] font-mono tracking-widest uppercase mb-3 font-semibold">
          <Sparkles className="w-4.5 h-4.5 text-[#F37021]" />
          <span>TRIỂN LÃM ĐA PHƯƠNG TIỆN CHUYÊN SÂU</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif leading-tight tracking-normal mb-1 font-medium text-neutral-900">
          Trống Đồng Đông Sơn FPT
        </h1>
        <p className="text-xs font-mono text-[#F37021] uppercase tracking-[0.18em] mb-4 font-semibold">
          HỒN NƯỚC NGÀN NĂM - KHOA BẢNG RẠNG RỠ
        </p>

        {/* Navigation tabs inside article */}
        <div className="flex border-b border-neutral-200 mb-5 gap-4">
          <button
            onClick={() => setActiveTab('story')}
            className={`pb-2.5 text-xs font-sans uppercase tracking-wider font-semibold transition-all relative cursor-pointer ${
              activeTab === 'story' ? 'text-[#034EA2]' : 'text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Sự tích & Truyền thống
            {activeTab === 'story' && (
              <motion.div layoutId="drum-tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-[#034EA2]" />
            )}
          </button>
          
          <button
            onClick={() => setActiveTab('symbol')}
            className={`pb-2.5 text-xs font-sans uppercase tracking-wider font-semibold transition-all relative cursor-pointer ${
              activeTab === 'symbol' ? 'text-[#034EA2]' : 'text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Giải mã hoa văn
            {activeTab === 'symbol' && (
              <motion.div layoutId="drum-tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-[#034EA2]" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`pb-2.5 text-xs font-sans uppercase tracking-wider font-semibold transition-all relative cursor-pointer ${
              activeTab === 'guide' ? 'text-[#034EA2]' : 'text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Trải nghiệm tấu trống
            {activeTab === 'guide' && (
              <motion.div layoutId="drum-tab-underline" className="absolute bottom-0 inset-x-0 h-0.5 bg-[#034EA2]" />
            )}
          </button>
        </div>

        {/* Tab contents */}
        <div className="min-h-[190px] mb-6">
          <AnimatePresence mode="wait">
            {activeTab === 'story' && (
              <motion.div
                key="story"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="text-neutral-700 text-sm sm:text-base leading-relaxed space-y-3 font-light"
              >
                <p>
                  Đại học FPT đặt các đại tượng Trống Đồng Đông Sơn bằng thau nguyên khối đúc tinh xảo tại trung tâm các sảnh chính khu vực hành chính trong học xá Quy Nhơn, Hà Nội và TP.HCM. Đây là biểu tượng cao quý thể hiện ý chí gìn giữ báu vật văn hóa tinh thần của giang sơn tiên tổ Việt Nam.
                </p>
                <p>
                  Khi sinh viên mài dũa công nghệ thông tin tiên tiến nhất của thế kỷ 21, học xá FPT nhắc nhở các em không được làm suy suyển bản sắc cội nguồn. Sáng tạo kỹ thuật số vững vàng bắt nguồn sâu sắc từ nền móng tổ quốc vững bền.
                </p>
              </motion.div>
            )}

            {activeTab === 'symbol' && (
              <motion.div
                key="symbol"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F37021] mt-1.5 flex-shrink-0" />
                    <p className="text-neutral-700">
                      <strong className="text-neutral-900 font-semibold font-sans">Mặt trời trung tâm:</strong> Biểu tượng cho cội nguồn nguồn gốc thời gian lịch pháp canh tác lúa nước nông nghiệp cổ Đông Sơn, truyền lửa học vị dồi dào mãi tỏa rạng.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#51B848] mt-1.5 flex-shrink-0" />
                    <p className="text-neutral-700">
                      <strong className="text-neutral-900 font-semibold font-sans">Đàn chim lạc bay về:</strong> Phản ánh dòng chảy di cư, tinh thần khao khát tự do bay lượn vươn tới bốn phương đại dương hoàn cầu hóa của thanh niên FPT.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#034EA2] mt-1.5 flex-shrink-0" />
                    <p className="text-neutral-700">
                      <strong className="text-neutral-900 font-semibold font-sans">Vành hoa văn hình học:</strong> Khắc họa dải sóng lượn vô tận nảy sinh từ thuật toán nhị phân tuần hoàn, cầu nối biểu trưng giữa kỳ quan văn học cổ với toán học thời đại AI.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'guide' && (
              <motion.div
                key="guide"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="text-neutral-700 text-sm leading-relaxed space-y-3 font-light"
              >
                <div className="p-3.5 bg-[#034EA2]/5 rounded-xl border border-[#034EA2]/12 flex items-start gap-2.5">
                  <Compass className="w-5 h-5 text-[#F37021] mt-0.5 animate-spin-slow flex-shrink-0" />
                  <div>
                    <span className="text-xs font-semibold font-sans text-neutral-850 block mb-0.5">Xướng Âm Trống Sấm:</span>
                    <p className="text-xs text-neutral-600">
                      Di chuyển con chuột xung quanh mặt trống đồng. Bạn sẽ thấy cây gậy gõ thau bám sát một cách mượt mà. Hãy Click chuột vào các vùng khác nhau để tấu sấm nhạc cổ vang rực trời!
                    </p>
                  </div>
                </div>
                <ul className="text-xs space-y-1.5 text-neutral-500 font-mono mt-3">
                  <li>• Gõ tâm đỏ: Đạt âm sắc sấm truyền trầm bổng mạnh mẽ (95Hz) - Âm Tùng</li>
                  <li>• Gõ vành giữa chim Lạc: Khởi động âm Boong vang rền rực rỡ (210Hz) - Âm Boong</li>
                  <li>• Gõ thềm riềng ngoài cùng: Kích hoạt âm tiếng Reng đanh thép, trong suốt (420Hz) - Âm Reng</li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* School statistics quote */}
        <div className="border border-neutral-200/80 bg-white/50 p-4 rounded-xl flex items-center gap-3.5 shadow-sm">
          <div className="w-11 h-11 rounded-full bg-orange-100 flex items-center justify-center text-[#F37021] flex-shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-medium text-neutral-800 block">
              Trống Đồng Đông Sơn đúc nguyên khối Đại học FPT Quy Nhơn
            </span>
            <span className="text-[10px] font-mono text-neutral-450 block uppercase tracking-wider mt-0.5">
              Hình ảnh thực tế từ di sản khảo cổ - Đúc truyền thống từ thau đồng đỏ cao cấp
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
