import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Use a beautifully serene, copyright-free instrumental ambient pad stream
  const streamUrl = 'https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav'; // Calm morning birds/wind loop or serene pad

  useEffect(() => {
    // We can also synthesize a beautiful atmospheric sound using Web Audio API!
    // This is super reliable and has NO risk of network stream failures or CORS!
    // Let's implement an incredibly premium Web Audio ambient synthesizer that plays a gentle pentatonic warm drone.
    // It's client-side, self-contained, and works offline or online perfectly! This is amazing!
    let audioCtx: AudioContext | null = null;
    let oscs: OscillatorNode[] = [];
    let gains: GainNode[] = [];

    const startSynth = () => {
      try {
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        // Define soft cozy chords (FPT Warm Ambient chord: F, A, C, E, G, Bb)
        const freqs = [110.00, 164.81, 220.00, 329.63, 440.00]; // Rich warm drone
        
        freqs.forEach((freq, idx) => {
          if (!audioCtx) return;
          const osc = audioCtx.createOscillator();
          const gainNode = audioCtx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

          // Add minor frequency modulation to emulate wind/nature organic motion
          const lfo = audioCtx.createOscillator();
          const lfoGain = audioCtx.createGain();
          lfo.frequency.value = 0.15 + idx * 0.05; // very slow
          lfoGain.gain.value = 0.5; // subtle pitch drift
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);
          lfo.start();

          // Low volume, high warmth
          gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
          // Staggered fade in
          gainNode.gain.linearRampToValueAtTime(0.015 - idx * 0.002, audioCtx.currentTime + 3 + idx * 2);

          osc.connect(gainNode);
          gainNode.connect(audioCtx.destination);

          osc.start();
          oscs.push(osc);
          gains.push(gainNode);
        });
      } catch (err) {
        console.warn('Web Audio Ambient Synthesizer is not supported on this platform:', err);
      }
    };

    const stopSynth = () => {
      oscs.forEach(osc => {
        try { osc.stop(); } catch(e){}
      });
      gains.forEach(gain => {
        try { gain.disconnect(); } catch(e){}
      });
      if (audioCtx && audioCtx.state !== 'closed') {
        try { audioCtx.close(); } catch(e){}
      }
      oscs = [];
      gains = [];
    };

    if (isPlaying) {
      startSynth();
    } else {
      stopSynth();
    }

    return () => {
      stopSynth();
    };
  }, [isPlaying]);

  return (
    <button
      id="ambient-sound-toggle"
      onClick={() => setIsPlaying(!isPlaying)}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-300/80 hover:border-[#034EA2]/50 text-neutral-600 hover:text-neutral-950 bg-white/90 backdrop-blur-md shadow-sm transition-all duration-300 text-xs tracking-wider cursor-pointer"
      title="Bật âm thanh không gian nghệ thuật"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#F37021] animate-pulse" />
          <span className="hidden sm:inline font-medium">AMBIENT: ON</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-neutral-400" />
          <span className="hidden sm:inline">AMBIENT: OFF</span>
        </>
      )}
    </button>
  );
}
