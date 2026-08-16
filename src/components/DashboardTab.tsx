import React from 'react';
import { 
  ShieldCheck, 
  Music, 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Smartphone, 
  Laptop, 
  Volume2, 
  Zap, 
  Flashlight, 
  MapPin, 
  Sparkles,
  CheckCircle2,
  Waves
} from 'lucide-react';
import { NoiseModeType } from '../types';
import { LEDCaseDisplay } from './LEDCaseDisplay';
import { RealtimeSpectrumVisualizer } from './RealtimeSpectrumVisualizer';
import { LockscreenWidgetCard } from './LockscreenWidgetCard';
import { useTheme } from '../context/ThemeContext';

interface DashboardTabProps {
  leftBattery: number;
  rightBattery: number;
  caseBattery: number;
  isCharging: boolean;
  phoneBattery: number;
  isPhoneCharging: boolean;
  isFlashlightOn: boolean;
  onToggleFlashlight: () => void;
  isPowerBankActive: boolean;
  onTogglePowerBank: () => void;
  noiseMode: NoiseModeType;
  onSetNoiseMode: (mode: NoiseModeType) => void;
  transparencyLevel: number;
  onSetTransparencyLevel: (val: number) => void;
  ancDepth: number;
  onSetAncDepth: (val: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  currentTrack: { title: string; artist: string; album: string };
  gameMode: boolean;
  onToggleGameMode: () => void;
  onOpenFitTest: () => void;
  onOpenLocator: () => void;
  isConnected: boolean;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  leftBattery,
  rightBattery,
  caseBattery,
  isCharging,
  phoneBattery,
  isPhoneCharging,
  isFlashlightOn,
  onToggleFlashlight,
  isPowerBankActive,
  onTogglePowerBank,
  noiseMode,
  onSetNoiseMode,
  transparencyLevel,
  onSetTransparencyLevel,
  ancDepth,
  onSetAncDepth,
  isPlaying,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  currentTrack,
  gameMode,
  onToggleGameMode,
  onOpenFitTest,
  onOpenLocator,
  isConnected
}) => {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col gap-4 animate-fadeIn">
      {/* 1. M19 Digital LED Mirror Charging Case */}
      <LEDCaseDisplay
        caseBattery={caseBattery}
        leftBattery={leftBattery}
        rightBattery={rightBattery}
        isCharging={isCharging}
        isFlashlightOn={isFlashlightOn}
        onToggleFlashlight={onToggleFlashlight}
        isPowerBankActive={isPowerBankActive}
        onTogglePowerBank={onTogglePowerBank}
      />

      {/* 2. Lockscreen / Galaxy A06 Unified Power Widget */}
      <LockscreenWidgetCard
        leftBattery={leftBattery}
        rightBattery={rightBattery}
        caseBattery={caseBattery}
        isCharging={isCharging}
        phoneBattery={phoneBattery}
        isPhoneCharging={isPhoneCharging}
        noiseMode={noiseMode}
        onSetNoiseMode={onSetNoiseMode}
        gameMode={gameMode}
        onToggleGameMode={onToggleGameMode}
        isConnected={isConnected}
      />

      {/* 3. Detailed Earbud Telemetry Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Left Earbud */}
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-3.5 flex flex-col justify-between shadow-md relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-1.5">
              <span 
                className="w-5 h-5 rounded-full font-bold text-[10px] flex items-center justify-center border"
                style={{ 
                  color: theme.accent, 
                  backgroundColor: 'rgba(2, 6, 23, 0.8)',
                  borderColor: theme.accent 
                }}
              >
                L
              </span>
              <span className="text-xs font-semibold text-slate-300">Left Pod</span>
            </div>
            <span className="text-[10px] text-emerald-400 flex items-center gap-1 bg-emerald-950/60 px-1.5 py-0.5 rounded-full border border-emerald-800/50">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> In Ear
            </span>
          </div>

          <div className="my-2 flex items-baseline gap-1">
            <span className="text-2xl font-black font-mono text-slate-100">{Math.round(leftBattery)}%</span>
            <span className="text-[10px] text-slate-400">~5.2h left</span>
          </div>

          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full transition-all duration-300 rounded-full"
              style={{ 
                width: `${leftBattery}%`,
                backgroundColor: theme.accent
              }}
            />
          </div>

          <div className="mt-2 text-[10px] text-slate-500 flex justify-between">
            <span>Signal: -44 dBm</span>
            <span>AAC HD</span>
          </div>
        </div>

        {/* Right Earbud */}
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-3.5 flex flex-col justify-between shadow-md relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-1.5">
              <span 
                className="w-5 h-5 rounded-full font-bold text-[10px] flex items-center justify-center border"
                style={{ 
                  color: theme.accent, 
                  backgroundColor: 'rgba(2, 6, 23, 0.8)',
                  borderColor: theme.accent 
                }}
              >
                R
              </span>
              <span className="text-xs font-semibold text-slate-300">Right Pod</span>
            </div>
            <span className="text-[10px] text-emerald-400 flex items-center gap-1 bg-emerald-950/60 px-1.5 py-0.5 rounded-full border border-emerald-800/50">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> In Ear
            </span>
          </div>

          <div className="my-2 flex items-baseline gap-1">
            <span className="text-2xl font-black font-mono text-slate-100">{Math.round(rightBattery)}%</span>
            <span className="text-[10px] text-slate-400">~5.6h left</span>
          </div>

          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full transition-all duration-300 rounded-full"
              style={{ 
                width: `${rightBattery}%`,
                backgroundColor: theme.accent
              }}
            />
          </div>

          <div className="mt-2 text-[10px] text-slate-500 flex justify-between">
            <span>Signal: -41 dBm</span>
            <span>AAC HD</span>
          </div>
        </div>
      </div>

      {/* 4. Quick Action Shortcut Pills */}
      <div className="grid grid-cols-4 gap-2">
        <button
          onClick={onToggleFlashlight}
          className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1 transition ${
            isFlashlightOn
              ? 'bg-amber-500/20 border-amber-500 text-amber-300'
              : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Flashlight className="w-4 h-4" />
          <span className="text-[10px] font-semibold">Torch</span>
        </button>

        <button
          onClick={onToggleGameMode}
          className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1 transition ${
            gameMode
              ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
              : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span className="text-[10px] font-semibold">{gameMode ? '40ms ON' : 'Game'}</span>
        </button>

        <button
          onClick={onOpenFitTest}
          className="p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-slate-200 flex flex-col items-center gap-1 transition"
        >
          <ShieldCheck className="w-4 h-4" style={{ color: theme.accent }} />
          <span className="text-[10px] font-semibold">Fit Test</span>
        </button>

        <button
          onClick={onOpenLocator}
          className="p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-slate-200 flex flex-col items-center gap-1 transition"
        >
          <MapPin className="w-4 h-4" style={{ color: theme.accent }} />
          <span className="text-[10px] font-semibold">Find Pods</span>
        </button>
      </div>

      {/* 5. Active Noise Cancellation & Transparency Suite */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" style={{ color: theme.accent }} />
            Hybrid Noise Control
          </h3>
          <span 
            className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${theme.badgeBg} ${theme.badgeBorder} ${theme.badgeText}`}
          >
            {noiseMode === 'anc' ? `ANC Active (-${ancDepth}dB)` : noiseMode === 'ambient' ? 'Vocal Pass-through' : 'Passive Standard'}
          </span>
        </div>

        {/* Mode Selector 3-way toggle */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'anc', label: 'Noise Cancel', sub: 'Isolate & Quiet' },
            { id: 'ambient', label: 'Transparency', sub: 'Hear Outside' },
            { id: 'off', label: 'Off', sub: 'Standard Pass' }
          ].map((item) => {
            const isSelected = noiseMode === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSetNoiseMode(item.id as NoiseModeType)}
                className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition ${
                  isSelected
                    ? 'bg-slate-950 border-slate-700 shadow-md'
                    : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
                style={{
                  borderColor: isSelected ? theme.accent : undefined,
                  color: isSelected ? theme.accent : undefined,
                }}
              >
                <span className="text-xs font-bold">{item.label}</span>
                <span className="text-[10px] text-slate-500 mt-1">{item.sub}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Sliders depending on mode */}
        {noiseMode === 'anc' && (
          <div className="mt-1 p-3 bg-slate-950/60 rounded-2xl border border-slate-800/80 flex flex-col gap-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">ANC Isolation Intensity</span>
              <span className="font-mono font-bold" style={{ color: theme.accent }}>-{ancDepth} dB</span>
            </div>
            <input
              type="range"
              min="20"
              max="45"
              value={ancDepth}
              onChange={(e) => onSetAncDepth(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>Comfort -20dB</span>
              <span>Ultra Deep -45dB</span>
            </div>
          </div>
        )}

        {noiseMode === 'ambient' && (
          <div className="mt-1 p-3 bg-slate-950/60 rounded-2xl border border-slate-800/80 flex flex-col gap-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Mic Transparency Level</span>
              <span className="font-mono font-bold" style={{ color: theme.accent }}>{transparencyLevel}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={transparencyLevel}
              onChange={(e) => onSetTransparencyLevel(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>Natural 30%</span>
              <span>Voice Boost 100%</span>
            </div>
          </div>
        )}
      </div>

      {/* 6. Live Synth Playback & Real-Time FFT Spectrum Visualizer */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl ${theme.iconBg} flex items-center justify-center`}>
              <Music className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-100">{currentTrack.title}</h4>
              <p className="text-[10px] text-slate-400">{currentTrack.artist} • {currentTrack.album}</p>
            </div>
          </div>

          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400 font-semibold">
            24-Bit / 96kHz
          </span>
        </div>

        {/* Live FFT Audio Visualizer Canvas with Multi-Mode Spectrum */}
        <RealtimeSpectrumVisualizer isPlaying={isPlaying} color={theme.accent} showControls={true} />

        {/* Playback Controls */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-800/80">
          <button
            onClick={onPrevTrack}
            className="p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
            title="Previous Track"
          >
            <SkipBack className="w-5 h-5" />
          </button>

          <button
            id="play-music-toggle"
            onClick={onTogglePlay}
            className={`w-13 h-13 rounded-full flex items-center justify-center transition shadow-lg ${
              isPlaying
                ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-400/25'
                : `${theme.btnPrimary} shadow-md`
            }`}
            title={isPlaying ? 'Pause Audio' : 'Play Live Synth Engine'}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={onNextTrack}
            className="p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
            title="Next Track"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 7. Dual-Device Bluetooth Multipoint Status */}
      <div className="bg-slate-900/60 border border-slate-800/70 rounded-2xl p-3 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Smartphone className="w-4 h-4" style={{ color: theme.accent }} />
          <div className="flex flex-col">
            <span className="font-semibold text-slate-200">Active Audio: Galaxy A06</span>
            <span className="text-[10px] text-slate-500">Phone battery {phoneBattery}% • AAC HD</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Laptop className="w-4 h-4 text-slate-500" />
          <span className="text-[10px] text-slate-500">Laptop (Standby)</span>
        </div>
      </div>
    </div>
  );
};
