import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Volume2, 
  RefreshCw, 
  CloudRain, 
  Radio, 
  Flame, 
  Waves, 
  Brain, 
  ShieldCheck, 
  Timer, 
  Play, 
  Square,
  Sparkles
} from 'lucide-react';
import { SoundscapeId, SoundscapeItem } from '../types';
import { audioEngine } from '../audio/audioEngine';

interface ToolsTabProps {
  onOpenFitTest: () => void;
  gameMode: boolean;
  onToggleGameMode: () => void;
}

const SOUNDSCAPES: SoundscapeItem[] = [
  { id: 'rain', label: 'Gentle Rain', desc: 'Relaxing ambient drizzle', color: 'from-blue-600 to-cyan-700' },
  { id: 'white', label: 'White Noise', desc: 'Focus broadband mask', color: 'from-slate-600 to-slate-800' },
  { id: 'fire', label: 'Campfire', desc: 'Crackling fireside warmth', color: 'from-amber-600 to-rose-700' },
  { id: 'ocean', label: 'Ocean Waves', desc: 'Rhythmic tidal swells', color: 'from-teal-600 to-blue-700' },
  { id: 'binaural', label: '432Hz Alpha', desc: 'Deep focus binaural beat', color: 'from-indigo-600 to-purple-700' }
];

export const ToolsTab: React.FC<ToolsTabProps> = ({
  onOpenFitTest,
  gameMode,
  onToggleGameMode
}) => {
  // Find my earbuds state
  const [isPinging, setIsPinging] = useState(false);
  const [pingTarget, setPingTarget] = useState<'both' | 'left' | 'right'>('both');
  const [locatorStatus, setLocatorStatus] = useState('Connected • Strong Signal (-43 dBm)');
  const [pingPulses, setPingPulses] = useState(0);

  // Soundscape state
  const [activeSoundscape, setActiveSoundscape] = useState<SoundscapeId | null>(null);

  // Latency mini reaction game
  const [latencyGameState, setLatencyGameState] = useState<'idle' | 'waiting' | 'ready' | 'result'>('idle');
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [startTime, setStartTime] = useState<number>(0);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      audioEngine.stopPingChime();
      audioEngine.stopSoundscape();
    };
  }, []);

  const handleTogglePing = () => {
    if (isPinging) {
      audioEngine.stopPingChime();
      setIsPinging(false);
      setLocatorStatus('Pinging stopped.');
    } else {
      setIsPinging(true);
      setLocatorStatus(`Transmitting acoustic chirp to ${pingTarget.toUpperCase()} earbud...`);
      audioEngine.startPingChime(pingTarget, () => {
        setPingPulses((prev) => prev + 1);
      });
    }
  };

  const handleSelectSoundscape = (id: SoundscapeId) => {
    if (activeSoundscape === id) {
      audioEngine.stopSoundscape();
      setActiveSoundscape(null);
    } else {
      audioEngine.playSoundscape(id);
      setActiveSoundscape(id);
    }
  };

  // Reflex test logic
  const handleStartReflexTest = () => {
    setLatencyGameState('waiting');
    setReactionTime(null);

    const delay = 1500 + Math.random() * 2500;
    setTimeout(() => {
      setLatencyGameState('ready');
      setStartTime(Date.now());
    }, delay);
  };

  const handleReflexClick = () => {
    if (latencyGameState === 'ready') {
      const elapsed = Date.now() - startTime;
      setReactionTime(elapsed);
      setLatencyGameState('result');
    } else if (latencyGameState === 'waiting') {
      // Clicked too early
      setLatencyGameState('idle');
      alert('Too early! Wait for the green flash.');
    }
  };

  return (
    <div className="flex flex-col gap-4 animate-fadeIn">
      {/* 1. Find My Earbuds Acoustic Radar Beacon */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-5 shadow-lg flex flex-col items-center text-center relative overflow-hidden">
        {/* Radar Ring Animation */}
        {isPinging && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-32 h-32 rounded-full border border-cyan-400/40 animate-ping" />
            <div className="w-48 h-48 rounded-full border border-cyan-500/20 animate-ping delay-150" />
          </div>
        )}

        <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 mb-3 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
          <MapPin className="w-7 h-7" />
        </div>

        <h3 className="text-base font-bold text-slate-100">Find My Earbuds (Acoustic Beacon)</h3>
        <p className="text-xs text-slate-400 mt-1 max-w-xs">{locatorStatus}</p>

        {/* Target Earbud Selector */}
        <div className="grid grid-cols-3 gap-1.5 w-full my-3 p-1 bg-slate-950 rounded-2xl border border-slate-800 text-xs">
          {(['both', 'left', 'right'] as const).map((side) => (
            <button
              key={side}
              disabled={isPinging}
              onClick={() => setPingTarget(side)}
              className={`py-1.5 rounded-xl font-bold uppercase text-[11px] transition ${
                pingTarget === side
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {side === 'both' ? 'Both (L+R)' : side === 'left' ? 'Left Pod' : 'Right Pod'}
            </button>
          ))}
        </div>

        <button
          onClick={handleTogglePing}
          className={`w-full py-3 rounded-2xl font-bold text-xs shadow-lg transition flex items-center justify-center gap-2 ${
            isPinging
              ? 'bg-rose-500 hover:bg-rose-400 text-white shadow-rose-500/25 animate-pulse'
              : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/25'
          }`}
        >
          {isPinging ? (
            <>
              <Square className="w-4 h-4 fill-current" /> Stop Beacon ({pingPulses} chirps)
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" /> Trigger High-Pitch Chime
            </>
          )}
        </button>
      </div>

      {/* 2. Real Procedural Sleep & Focus Soundscapes */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Ambient Soundscapes</h3>
          </div>
          {activeSoundscape && (
            <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-1 bg-cyan-950 px-2 py-0.5 rounded-full border border-cyan-800/60">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" /> Real-time Audio
            </span>
          )}
        </div>

        <p className="text-xs text-slate-400">
          Synthesized offline relaxing noise masks generated directly inside your M19 DSP engine.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
          {SOUNDSCAPES.map((item) => {
            const isActive = activeSoundscape === item.id;
            const getIcon = () => {
              if (item.id === 'rain') return CloudRain;
              if (item.id === 'white') return Radio;
              if (item.id === 'fire') return Flame;
              if (item.id === 'ocean') return Waves;
              return Brain;
            };
            const Icon = getIcon();

            return (
              <button
                key={item.id}
                onClick={() => handleSelectSoundscape(item.id)}
                className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition ${
                  isActive
                    ? 'bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                    : 'bg-slate-950/50 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-tr ${item.color} text-white shadow-md`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">{item.label}</h4>
                    <p className="text-[10px] text-slate-500">{item.desc}</p>
                  </div>
                </div>

                <div className="w-7 h-7 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
                  {isActive ? (
                    <Square className="w-3 h-3 fill-cyan-400 text-cyan-400" />
                  ) : (
                    <Play className="w-3 h-3 fill-slate-400 text-slate-400 ml-0.5" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Earbud Fit Test Quick Banner */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-200">Ear Tip Seal Calibration</h4>
            <p className="text-[10px] text-slate-400">Measure acoustic seal for optimal bass</p>
          </div>
        </div>
        <button
          onClick={onOpenFitTest}
          className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition"
        >
          Run Test
        </button>
      </div>

      {/* 4. Audio Latency Reaction Benchmark */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Timer className="w-4 h-4 text-amber-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Gaming Audio Latency Test</h4>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
            {gameMode ? '40ms Mode ON' : 'Standard 120ms'}
          </span>
        </div>

        <p className="text-xs text-slate-400">
          Test your reaction speed with low-latency Bluetooth transmission.
        </p>

        {latencyGameState === 'idle' && (
          <button
            onClick={handleStartReflexTest}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition"
          >
            Start Reaction Benchmark
          </button>
        )}

        {latencyGameState === 'waiting' && (
          <div
            onClick={handleReflexClick}
            className="w-full py-6 rounded-2xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs font-bold text-center cursor-pointer select-none animate-pulse"
          >
            Wait for GREEN... (Do not click yet)
          </div>
        )}

        {latencyGameState === 'ready' && (
          <div
            onClick={handleReflexClick}
            className="w-full py-6 rounded-2xl bg-emerald-500 border border-emerald-400 text-slate-950 text-sm font-black text-center cursor-pointer select-none shadow-[0_0_25px_rgba(16,185,129,0.7)]"
          >
            TAP NOW!
          </div>
        )}

        {latencyGameState === 'result' && (
          <div className="flex items-center justify-between p-3 bg-slate-950 rounded-2xl border border-cyan-800/60">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Your Latency Reflex:</span>
              <p className="text-lg font-bold font-mono text-cyan-400">{reactionTime} ms</p>
            </div>
            <button
              onClick={handleStartReflexTest}
              className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
