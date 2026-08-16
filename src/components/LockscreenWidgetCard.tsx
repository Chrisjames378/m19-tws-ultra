import React, { useState, useEffect } from 'react';
import { Smartphone, BatteryCharging, Zap, Layers, Sparkles, SlidersHorizontal, RefreshCw, Volume2, ShieldCheck, Bluetooth } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NoiseModeType } from '../types';

interface LockscreenWidgetCardProps {
  leftBattery: number;
  rightBattery: number;
  caseBattery: number;
  isCharging: boolean;
  phoneBattery: number;
  isPhoneCharging: boolean;
  noiseMode: NoiseModeType;
  onSetNoiseMode: (mode: NoiseModeType) => void;
  gameMode: boolean;
  onToggleGameMode: () => void;
  isConnected: boolean;
}

export const LockscreenWidgetCard: React.FC<LockscreenWidgetCardProps> = ({
  leftBattery,
  rightBattery,
  caseBattery,
  isCharging,
  phoneBattery,
  isPhoneCharging,
  noiseMode,
  onSetNoiseMode,
  gameMode,
  onToggleGameMode,
  isConnected,
}) => {
  const { theme } = useTheme();
  const [widgetStyle, setWidgetStyle] = useState<'galaxy' | 'compact' | 'island'>('galaxy');

  return (
    <div className="flex flex-col gap-3 rounded-3xl bg-slate-900/90 border border-slate-800 p-4 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-xl ${theme.iconBg} flex items-center justify-center`}>
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-xs font-bold text-slate-100">Live Device Widget</h3>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-mono">
                OneUI / Lockscreen
              </span>
            </div>
            <p className="text-[10px] text-slate-400">All-in-one Galaxy A06 + M19 Power Hub</p>
          </div>
        </div>

        {/* Style Selector */}
        <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-xl border border-slate-800">
          {(['galaxy', 'compact', 'island'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setWidgetStyle(st)}
              className={`px-2 py-1 rounded-lg text-[9px] font-semibold uppercase tracking-wider transition ${
                widgetStyle === st
                  ? `${theme.btnPrimary} shadow-sm`
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Galaxy A06 Lockscreen 4-Cell Widget View */}
      {widgetStyle === 'galaxy' && (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800/80 p-3.5 shadow-2xl">
          {/* Subtle Ambient Accent Glow */}
          <div
            className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: theme.accent }}
          />

          <div className="grid grid-cols-4 gap-2">
            {/* Phone Battery Cell */}
            <div className="flex flex-col items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-center relative overflow-hidden">
              <div className="flex items-center justify-between w-full text-[9px] text-slate-400">
                <span className="flex items-center gap-0.5 font-bold text-sky-400">
                  <Smartphone className="w-3 h-3" /> A06
                </span>
                {isPhoneCharging && <Zap className="w-2.5 h-2.5 text-amber-400 animate-pulse" />}
              </div>
              <div className="my-1 flex flex-col items-center">
                <span className="text-base font-black font-mono text-slate-100">{phoneBattery}%</span>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 bg-sky-400"
                    style={{ width: `${phoneBattery}%` }}
                  />
                </div>
              </div>
              <span className="text-[8px] font-mono text-slate-500">Phone</span>
            </div>

            {/* Left Earbud Cell */}
            <div className="flex flex-col items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-center relative overflow-hidden">
              <div className="flex items-center justify-between w-full text-[9px] text-slate-400">
                <span className="font-bold" style={{ color: theme.accent }}>L POD</span>
                <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-400' : 'bg-rose-500'}`} />
              </div>
              <div className="my-1 flex flex-col items-center">
                <span className="text-base font-black font-mono text-slate-100">{leftBattery}%</span>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${leftBattery}%`, backgroundColor: theme.accent }}
                  />
                </div>
              </div>
              <span className="text-[8px] font-mono text-slate-500">Earbud</span>
            </div>

            {/* Right Earbud Cell */}
            <div className="flex flex-col items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-center relative overflow-hidden">
              <div className="flex items-center justify-between w-full text-[9px] text-slate-400">
                <span className="font-bold" style={{ color: theme.accent }}>R POD</span>
                <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-400' : 'bg-rose-500'}`} />
              </div>
              <div className="my-1 flex flex-col items-center">
                <span className="text-base font-black font-mono text-slate-100">{rightBattery}%</span>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${rightBattery}%`, backgroundColor: theme.accent }}
                  />
                </div>
              </div>
              <span className="text-[8px] font-mono text-slate-500">Earbud</span>
            </div>

            {/* Mirror Case Cell */}
            <div className="flex flex-col items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-center relative overflow-hidden">
              <div className="flex items-center justify-between w-full text-[9px] text-slate-400">
                <span className="font-bold text-amber-400">CASE</span>
                {isCharging && <Zap className="w-2.5 h-2.5 text-amber-400 animate-pulse" />}
              </div>
              <div className="my-1 flex flex-col items-center">
                <span className="text-base font-black font-mono text-slate-100">{caseBattery}%</span>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 bg-amber-400"
                    style={{ width: `${caseBattery}%` }}
                  />
                </div>
              </div>
              <span className="text-[8px] font-mono text-slate-500">2000mAh</span>
            </div>
          </div>

          {/* Quick Lockscreen Switch Actions */}
          <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-800/80 text-[10px]">
            <div className="flex items-center gap-1">
              <button
                onClick={() => onSetNoiseMode(noiseMode === 'anc' ? 'ambient' : 'anc')}
                className="px-2 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/80 flex items-center gap-1 font-medium transition"
              >
                <ShieldCheck className="w-3 h-3 text-cyan-400" />
                <span>{noiseMode.toUpperCase()}</span>
              </button>

              <button
                onClick={onToggleGameMode}
                className={`px-2 py-1 rounded-lg border flex items-center gap-1 font-medium transition ${
                  gameMode
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                    : 'bg-slate-800/90 hover:bg-slate-700 text-slate-300 border-slate-700/80'
                }`}
              >
                <Zap className="w-3 h-3 text-amber-400" />
                <span>{gameMode ? '40ms Latency' : 'Game Mode'}</span>
              </button>
            </div>

            <div className="flex items-center gap-1 text-[9px] text-slate-500 font-mono">
              <Bluetooth className="w-3 h-3 text-cyan-400" />
              <span>BT 5.3 M19</span>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Island Style Widget */}
      {widgetStyle === 'island' && (
        <div className="p-3 rounded-2xl bg-black border border-slate-800 shadow-2xl flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
              <Smartphone className="w-4 h-4 text-sky-400" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-100 flex items-center gap-1.5">
                Galaxy A06 <span className="text-slate-500">•</span> M19 Ultra
              </div>
              <div className="text-[10px] text-slate-400 flex items-center gap-2">
                <span>Phone: <strong className="text-sky-300">{phoneBattery}%</strong></span>
                <span>Earbuds: <strong style={{ color: theme.accent }}>L{leftBattery}% R{rightBattery}%</strong></span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-black text-amber-400 px-2 py-1 rounded-lg bg-amber-950/60 border border-amber-800/60">
              Case {caseBattery}%
            </span>
          </div>
        </div>
      )}

      {/* Compact Status Bar Widget */}
      {widgetStyle === 'compact' && (
        <div className="p-2.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-sky-400 font-bold text-[11px]">
              <Smartphone className="w-3.5 h-3.5" /> {phoneBattery}%
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-[11px]" style={{ color: theme.accent }}>
              L {leftBattery}% • R {rightBattery}%
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-amber-400 text-[11px]">
              Case {caseBattery}%
            </span>
          </div>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 font-sans font-semibold">
            Connected
          </span>
        </div>
      )}
    </div>
  );
};
