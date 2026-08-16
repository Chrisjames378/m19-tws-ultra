import React, { useState } from 'react';
import { 
  Settings, 
  Touchpad, 
  Zap, 
  Ear, 
  Flashlight, 
  BatteryCharging, 
  Cpu, 
  RotateCcw, 
  ChevronRight, 
  Info,
  Radio,
  Sliders,
  Smartphone
} from 'lucide-react';
import { EarbudGestures, DeviceInfo } from '../types';
import { ThemeCustomizerCard } from './ThemeCustomizerCard';
import { useTheme } from '../context/ThemeContext';

interface SettingsTabProps {
  gestures: { left: EarbudGestures; right: EarbudGestures };
  onOpenGestureModal: () => void;
  gameMode: boolean;
  onToggleGameMode: () => void;
  wearDetection: boolean;
  onToggleWearDetection: () => void;
  isFlashlightOn: boolean;
  onToggleFlashlight: () => void;
  batteryProtection: boolean;
  onToggleBatteryProtection: () => void;
  deviceInfo: DeviceInfo;
  onSetCodec: (codec: 'AAC' | 'SBC' | 'aptX Adaptive' | 'LDAC') => void;
  onOpenFirmwareModal: () => void;
  onFactoryReset: () => void;
  phoneBattery: number;
  isPhoneCharging: boolean;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  gestures,
  onOpenGestureModal,
  gameMode,
  onToggleGameMode,
  wearDetection,
  onToggleWearDetection,
  isFlashlightOn,
  onToggleFlashlight,
  batteryProtection,
  onToggleBatteryProtection,
  deviceInfo,
  onSetCodec,
  onOpenFirmwareModal,
  onFactoryReset,
  phoneBattery,
  isPhoneCharging
}) => {
  const { theme } = useTheme();
  const [resetConfirm, setResetConfirm] = useState(false);

  return (
    <div className="flex flex-col gap-4 animate-fadeIn">
      {/* 1. App Color & Customization Hub */}
      <ThemeCustomizerCard />

      {/* 2. Connected Host Phone Status */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="text-xs font-bold text-slate-100">Samsung Galaxy A06</h4>
              {isPhoneCharging && <span className="text-[9px] text-amber-400 font-mono flex items-center gap-0.5"><Zap className="w-2.5 h-2.5" /> Charging</span>}
            </div>
            <p className="text-[10px] text-slate-400">Android 14 OneUI 6.0 Core • Host Device</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-mono font-black text-sky-400 px-2 py-0.5 rounded-lg bg-sky-950/80 border border-sky-800/80">
            {phoneBattery}%
          </span>
        </div>
      </div>

      {/* 3. Touch Gesture Customization Card */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-xl ${theme.iconBg} flex items-center justify-center`}>
              <Touchpad className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-100">Touch Sensor Remapping</h4>
              <p className="text-[10px] text-slate-400">Configure taps & holds for L and R</p>
            </div>
          </div>

          <button
            onClick={onOpenGestureModal}
            className={`text-xs px-3 py-1.5 rounded-xl ${theme.btnPrimary} font-bold transition shadow-sm`}
          >
            Customize
          </button>
        </div>

        {/* Mini Preview of Gestures */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="p-2.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-[11px]">
            <span className="font-bold" style={{ color: theme.accent }}>Left Pod (L)</span>
            <p className="text-slate-400 text-[10px] mt-0.5">2x: {gestures.left.doubleTap}</p>
            <p className="text-slate-400 text-[10px]">Hold: {gestures.left.longPress}</p>
          </div>
          <div className="p-2.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-[11px]">
            <span className="font-bold" style={{ color: theme.accent }}>Right Pod (R)</span>
            <p className="text-slate-400 text-[10px] mt-0.5">2x: {gestures.right.doubleTap}</p>
            <p className="text-slate-400 text-[10px]">Hold: {gestures.right.longPress}</p>
          </div>
        </div>
      </div>

      {/* 4. Hardware Switches */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex flex-col divide-y divide-slate-800/80">
        {/* Game Mode */}
        <div className="py-3 flex items-center justify-between first:pt-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-200">Ultra-Low Latency Mode</h4>
              <p className="text-[10px] text-slate-400">Reduces delay to ~38-40ms for FPS games</p>
            </div>
          </div>
          <button
            onClick={onToggleGameMode}
            className={`w-12 h-7 flex items-center rounded-full p-1 transition ${
              gameMode ? 'bg-amber-500' : 'bg-slate-800'
            }`}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                gameMode ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Wear Detection */}
        <div className="py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-xl ${theme.iconBg} flex items-center justify-center`}>
              <Ear className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-200">In-Ear Smart Auto-Pause</h4>
              <p className="text-[10px] text-slate-400">Pauses playback when earbud is taken off</p>
            </div>
          </div>
          <button
            onClick={onToggleWearDetection}
            className={`w-12 h-7 flex items-center rounded-full p-1 transition ${
              wearDetection ? 'bg-emerald-500' : 'bg-slate-800'
            }`}
            style={{
              backgroundColor: wearDetection ? theme.accent : undefined
            }}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                wearDetection ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Emergency Case Flashlight */}
        <div className="py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Flashlight className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-200">M19 Case Emergency Torch</h4>
              <p className="text-[10px] text-slate-400">Front 300LM LED torch on charging case</p>
            </div>
          </div>
          <button
            onClick={onToggleFlashlight}
            className={`w-12 h-7 flex items-center rounded-full p-1 transition ${
              isFlashlightOn ? 'bg-amber-500' : 'bg-slate-800'
            }`}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                isFlashlightOn ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Case Battery Health Protection */}
        <div className="py-3 flex items-center justify-between last:pb-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <BatteryCharging className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-200">Power Bank 80% Cap Protect</h4>
              <p className="text-[10px] text-slate-400">Preserves lithium cell lifespan</p>
            </div>
          </div>
          <button
            onClick={onToggleBatteryProtection}
            className={`w-12 h-7 flex items-center rounded-full p-1 transition ${
              batteryProtection ? 'bg-emerald-500' : 'bg-slate-800'
            }`}
            style={{
              backgroundColor: batteryProtection ? theme.accent : undefined
            }}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                batteryProtection ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* 5. Bluetooth Audio Codec Selection */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Radio className="w-4 h-4" style={{ color: theme.accent }} />
            Bluetooth Audio Codec
          </h4>
          <span className="text-[10px] font-mono" style={{ color: theme.accent }}>Current: {deviceInfo.codec}</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(['AAC', 'SBC', 'aptX Adaptive', 'LDAC'] as const).map((c) => {
            const isSelected = deviceInfo.codec === c;
            return (
              <button
                key={c}
                onClick={() => onSetCodec(c)}
                className={`p-2.5 rounded-2xl border text-left flex items-center justify-between transition ${
                  isSelected
                    ? 'bg-slate-950 border-slate-700 font-bold shadow-md'
                    : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
                style={{
                  borderColor: isSelected ? theme.accent : undefined,
                  color: isSelected ? theme.accent : undefined,
                }}
              >
                <span className="text-xs">{c}</span>
                <span className="text-[9px] font-mono text-slate-500">
                  {c === 'LDAC' ? '990kbps' : c === 'aptX Adaptive' ? '420kbps' : '320kbps'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 6. Firmware & Device Information */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-100">Firmware & System</h4>
              <p className="text-[10px] font-mono text-slate-400">v{deviceInfo.firmware} • M19 DSP</p>
            </div>
          </div>

          <button
            onClick={onOpenFirmwareModal}
            className="text-xs px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1"
          >
            Check OTA <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-2xl border border-slate-800/80 flex flex-col gap-1 text-[11px]">
          <div className="flex justify-between text-slate-400">
            <span>Hardware Model</span>
            <span className="text-slate-200 font-mono">{deviceInfo.model}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>MAC Address</span>
            <span className="text-slate-200 font-mono">{deviceInfo.macAddress}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Paired Host</span>
            <span className="text-sky-300 font-mono">Samsung Galaxy A06 (SM-A065F)</span>
          </div>
        </div>
      </div>

      {/* 7. Factory Reset */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 shadow-lg flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xs font-bold text-rose-400">Factory Reset Earbuds</h4>
            <p className="text-[10px] text-slate-400">Clear Bluetooth pairings and restore default EQ</p>
          </div>
          {!resetConfirm ? (
            <button
              onClick={() => setResetConfirm(true)}
              className="text-xs px-3 py-1.5 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 hover:bg-rose-900/60 transition"
            >
              Reset
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setResetConfirm(false)}
                className="text-[10px] px-2 py-1 rounded-lg bg-slate-800 text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setResetConfirm(false);
                  onFactoryReset();
                }}
                className="text-[10px] px-2 py-1 rounded-lg bg-rose-600 font-bold text-white shadow-md shadow-rose-600/30"
              >
                Confirm Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
