import React, { useState } from 'react';
import { X, Cpu, CheckCircle2, Download, AlertTriangle, RefreshCw } from 'lucide-react';
import { DeviceInfo } from '../types';

interface FirmwareModalProps {
  isOpen: boolean;
  onClose: () => void;
  deviceInfo: DeviceInfo;
  onUpdateFirmware: (newVersion: string) => void;
}

export const FirmwareModal: React.FC<FirmwareModalProps> = ({
  isOpen,
  onClose,
  deviceInfo,
  onUpdateFirmware
}) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stepText, setStepText] = useState('');

  if (!isOpen) return null;

  const hasUpdate = deviceInfo.firmware !== deviceInfo.latestFirmware;

  const handleStartUpdate = () => {
    setIsUpdating(true);
    setProgress(0);
    setStepText('Downloading OTA package from M19 CDN...');

    let p = 0;
    const timer = setInterval(() => {
      p += 10;
      setProgress(p);

      if (p === 30) setStepText('Verifying cryptographic SHA-256 signature...');
      if (p === 60) setStepText('Flashing Bluetooth 5.3 MCU EEPROM (L & R)...');
      if (p === 90) setStepText('Rebooting M19 DSP audio processor...');

      if (p >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setIsUpdating(false);
          onUpdateFirmware(deviceInfo.latestFirmware);
        }, 500);
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">Firmware & OTA</h3>
              <p className="text-[11px] text-slate-400">DSP audio firmware management</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isUpdating}
            className="p-1 rounded-full text-slate-400 hover:text-slate-200 hover:bg-slate-800 disabled:opacity-30"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info card */}
        <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl flex flex-col gap-2.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Current Version:</span>
            <span className="font-mono font-bold text-slate-200">{deviceInfo.firmware}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Latest Available:</span>
            <span className="font-mono font-bold text-cyan-400">{deviceInfo.latestFirmware}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Bluetooth Core:</span>
            <span className="font-mono text-slate-300">{deviceInfo.bluetoothVersion}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Active Codec:</span>
            <span className="font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-semibold">
              {deviceInfo.codec}
            </span>
          </div>
        </div>

        {/* Update status */}
        {isUpdating ? (
          <div className="flex flex-col gap-2 py-2">
            <div className="flex justify-between text-xs text-slate-300">
              <span className="truncate">{stepText}</span>
              <span className="font-mono font-bold text-cyan-400 ml-2">{progress}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[10px] text-amber-400 flex items-center gap-1 mt-1">
              <AlertTriangle className="w-3 h-3 shrink-0" /> Keep earbuds within 1 meter and do not close case.
            </p>
          </div>
        ) : hasUpdate ? (
          <div className="flex flex-col gap-2 text-xs">
            <h4 className="font-bold text-cyan-300">What's New in {deviceInfo.latestFirmware}:</h4>
            <ul className="text-slate-400 text-[11px] list-disc list-inside flex flex-col gap-1 pl-1">
              <li>Upgraded -45dB Hybrid ANC anti-wind algorithms</li>
              <li>Optimized 38ms ultra-low latency gaming pipeline</li>
              <li>Enhanced battery meter telemetry calibration for mirror case</li>
            </ul>
          </div>
        ) : (
          <div className="flex items-center gap-2 p-3 bg-emerald-950/40 border border-emerald-800/50 rounded-2xl text-emerald-300 text-xs">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Your M19 TWS Ultra is running the latest optimized firmware.</span>
          </div>
        )}

        {/* Buttons */}
        {!isUpdating && (
          <div className="flex gap-2">
            {hasUpdate ? (
              <button
                onClick={handleStartUpdate}
                className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Install Update (v{deviceInfo.latestFirmware})
              </button>
            ) : (
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition"
              >
                Close
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
