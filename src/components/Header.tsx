import React from 'react';
import { Bluetooth, Radio, Zap } from 'lucide-react';
import { DeviceInfo } from '../types';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  isConnected: boolean;
  onToggleConnection: () => void;
  gameMode: boolean;
  deviceInfo: DeviceInfo;
}

export const Header: React.FC<HeaderProps> = ({
  isConnected,
  onToggleConnection,
  gameMode,
  deviceInfo
}) => {
  const { theme } = useTheme();

  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-30 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div 
          className={`w-9 h-9 rounded-2xl flex items-center justify-center transition-all duration-300 ${
            isConnected 
              ? `${theme.iconBg} border border-slate-700 ${theme.glowClass}` 
              : 'bg-slate-800 border border-slate-700 text-slate-500'
          }`}
        >
          <Bluetooth className={`w-4.5 h-4.5 ${isConnected ? 'animate-pulse' : ''}`} />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-black tracking-wider uppercase text-slate-100">{deviceInfo.name}</h1>
            <span 
              className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-semibold"
              style={{ color: theme.accent }}
            >
              {deviceInfo.codec}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
            <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
            <span className="text-[11px]">
              {isConnected ? (
                <>
                  BT 5.3 Active {gameMode && <strong className="text-amber-400 ml-1">• 40ms Game Mode</strong>}
                </>
              ) : (
                'Disconnected'
              )}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          id="connection-toggle-btn"
          onClick={onToggleConnection}
          className={`text-xs px-3.5 py-1.5 rounded-xl border font-semibold transition ${
            isConnected
              ? 'bg-slate-800/90 hover:bg-slate-700 text-slate-300 border-slate-700'
              : `${theme.btnPrimary} border-transparent shadow-md`
          }`}
        >
          {isConnected ? 'Disconnect' : 'Connect'}
        </button>
      </div>
    </header>
  );
};
