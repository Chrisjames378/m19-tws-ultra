import React from 'react';
import { BatteryCharging, Zap, Flashlight, Usb } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface LEDCaseDisplayProps {
  caseBattery: number;
  leftBattery: number;
  rightBattery: number;
  isCharging: boolean;
  isFlashlightOn: boolean;
  onToggleFlashlight: () => void;
  isPowerBankActive: boolean;
  onTogglePowerBank: () => void;
}

export const LEDCaseDisplay: React.FC<LEDCaseDisplayProps> = ({
  caseBattery,
  leftBattery,
  rightBattery,
  isCharging,
  isFlashlightOn,
  onToggleFlashlight,
  isPowerBankActive,
  onTogglePowerBank
}) => {
  const { theme } = useTheme();

  // 4-bar indicator calculation for L & R
  const getBars = (percent: number) => {
    const bars = [];
    for (let i = 1; i <= 4; i++) {
      bars.push(percent >= i * 25 - 10);
    }
    return bars;
  };

  const leftBars = getBars(leftBattery);
  const rightBars = getBars(rightBattery);

  return (
    <div id="led-charging-case" className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-slate-800 p-5 shadow-2xl">
      {/* Background neon atmospheric glow */}
      <div 
        className="absolute -top-10 -right-10 w-44 h-44 rounded-full blur-3xl opacity-20 pointer-events-none" 
        style={{ backgroundColor: theme.accent }}
      />
      <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Case Header Info */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <span 
            className={`text-[10px] uppercase font-mono font-bold tracking-widest px-2.5 py-1 rounded-full border ${theme.badgeBg} ${theme.badgeBorder} ${theme.badgeText} shadow-sm`}
          >
            M19 Mirror Case
          </span>
          {isCharging && (
            <span className="flex items-center gap-1 text-[10px] text-amber-300 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded-full animate-pulse">
              <Zap className="w-3 h-3" /> Charging Case
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            id="case-flashlight-btn"
            onClick={onToggleFlashlight}
            title="Emergency LED Flashlight"
            className={`p-1.5 rounded-xl border text-xs flex items-center gap-1 transition ${
              isFlashlightOn
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.5)] font-semibold'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-amber-300'
            }`}
          >
            <Flashlight className="w-3.5 h-3.5" />
            <span className="text-[10px] hidden sm:inline">{isFlashlightOn ? 'Torch ON' : 'Torch'}</span>
          </button>

          <button
            id="case-powerbank-btn"
            onClick={onTogglePowerBank}
            title="USB Reverse Power Bank"
            className={`p-1.5 rounded-xl border text-xs flex items-center gap-1 transition ${
              isPowerBankActive
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)] font-semibold'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-emerald-400'
            }`}
          >
            <Usb className="w-3.5 h-3.5" />
            <span className="text-[10px] hidden sm:inline">{isPowerBankActive ? '5V Output' : 'PowerBank'}</span>
          </button>
        </div>
      </div>

      {/* Iconic M19 LED Digital Display Mirror Window */}
      <div className="relative mx-auto my-3 p-4 rounded-2xl bg-black/90 border-2 border-slate-800 shadow-2xl flex items-center justify-between">
        {/* Mirror Reflection Sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent rounded-2xl pointer-events-none" />

        {/* Left Earbud LED Power Bar */}
        <div className="flex flex-col items-center gap-1 z-10">
          <span className="text-[11px] font-black tracking-wider" style={{ color: theme.accent }}>L</span>
          <div className="flex flex-col-reverse gap-1 p-1 bg-slate-950 rounded-lg border border-slate-800">
            {leftBars.map((active, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: active ? theme.accent : undefined,
                  boxShadow: active ? `0 0 6px ${theme.accent}` : undefined,
                }}
                className={`w-5 h-1.5 rounded-xs transition-all duration-300 ${
                  active ? '' : 'bg-slate-900 opacity-40'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-slate-300">{Math.round(leftBattery)}%</span>
        </div>

        {/* Center Digital Percentage LED */}
        <div className="flex flex-col items-center justify-center z-10 px-4">
          <div 
            className="text-4xl font-mono font-black tracking-tighter"
            style={{ 
              color: theme.accent,
              textShadow: `0 0 15px ${theme.accent}aa`
            }}
          >
            {Math.round(caseBattery)}
            <span className="text-xl font-normal ml-0.5" style={{ color: theme.accent }}>%</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] tracking-wider uppercase font-semibold mt-0.5 text-slate-400">
            <BatteryCharging className="w-3 h-3 animate-pulse" style={{ color: theme.accent }} />
            <span>Power Storage</span>
          </div>
        </div>

        {/* Right Earbud LED Power Bar */}
        <div className="flex flex-col items-center gap-1 z-10">
          <span className="text-[11px] font-black tracking-wider" style={{ color: theme.accent }}>R</span>
          <div className="flex flex-col-reverse gap-1 p-1 bg-slate-950 rounded-lg border border-slate-800">
            {rightBars.map((active, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: active ? theme.accent : undefined,
                  boxShadow: active ? `0 0 6px ${theme.accent}` : undefined,
                }}
                className={`w-5 h-1.5 rounded-xs transition-all duration-300 ${
                  active ? '' : 'bg-slate-900 opacity-40'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-slate-300">{Math.round(rightBattery)}%</span>
        </div>
      </div>

      {/* Realistic Flashlight Beam Simulation Banner when active */}
      {isFlashlightOn && (
        <div className="mt-3 py-1.5 px-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs flex items-center justify-between animate-fadeIn">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b] animate-ping" />
            M19 Front Emergency Torch Active (300 Lumens)
          </span>
          <button 
            onClick={onToggleFlashlight}
            className="text-[10px] text-amber-400 underline hover:text-amber-200"
          >
            Turn Off
          </button>
        </div>
      )}

      {/* Reverse Powerbank status */}
      {isPowerBankActive && (
        <div className="mt-2 py-1.5 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            USB Output: 5.0V / 1.0A Fast Charge Connected
          </span>
          <span className="text-[10px] font-mono text-emerald-400 font-bold">~2,000 mAh</span>
        </div>
      )}
    </div>
  );
};
