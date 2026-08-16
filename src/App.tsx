import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Sliders, 
  MapPin, 
  Settings, 
  Power, 
  Bluetooth
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { 
  TabType, 
  NoiseModeType, 
  Eq10Bands, 
  EqPresetId, 
  EqPreset,
  SoundEnhancers,
  EarbudGestures, 
  GestureAction,
  DeviceInfo 
} from './types';
import { audioEngine } from './audio/audioEngine';
import { Header } from './components/Header';
import { DashboardTab } from './components/DashboardTab';
import { SoundTab, PRESETS } from './components/SoundTab';
import { ToolsTab } from './components/ToolsTab';
import { SettingsTab } from './components/SettingsTab';
import { GestureModal } from './components/GestureModal';
import { FitTestModal } from './components/FitTestModal';
import { FirmwareModal } from './components/FirmwareModal';
import { useTheme } from './context/ThemeContext';

const TRACKS = [
  { title: 'Neon Horizon', artist: 'CyberPulse', album: 'Synthwave Odyssey' },
  { title: 'Midnight Velocity', artist: 'Aura Driver', album: 'Retro Turbo EP' },
  { title: 'Acoustic Solitude', artist: 'HoloSound', album: 'Spatial Dreams' }
];

const STORAGE_CUSTOM_PRESETS_KEY = 'm19_custom_eq_presets';

export default function App() {
  const { theme } = useTheme();
  const [isConnected, setIsConnected] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  // Battery levels
  const [leftBattery, setLeftBattery] = useState(88);
  const [rightBattery, setRightBattery] = useState(92);
  const [caseBattery, setCaseBattery] = useState(76);
  const [isCharging, setIsCharging] = useState(false);
  const [isFlashlightOn, setIsFlashlightOn] = useState(false);
  const [isPowerBankActive, setIsPowerBankActive] = useState(false);

  // Phone Battery Telemetry (Samsung Galaxy A06)
  const [phoneBattery, setPhoneBattery] = useState(79);
  const [isPhoneCharging, setIsPhoneCharging] = useState(false);

  // Noise Control
  const [noiseMode, setNoiseMode] = useState<NoiseModeType>('anc');
  const [transparencyLevel, setTransparencyLevel] = useState(65);
  const [ancDepth, setAncDepth] = useState(42);

  // Audiophile 10-Band Equalizer & DSP Enhancers State
  const [eqPreset, setEqPreset] = useState<EqPresetId>('harman');
  const [eqBands, setEqBands] = useState<Eq10Bands>({
    hz32: 5.5,
    hz64: 4.5,
    hz125: 3.0,
    hz250: 0.5,
    hz500: -0.5,
    hz1k: 0.0,
    hz2k: 3.5,
    hz4k: 4.0,
    hz8k: 2.0,
    hz16k: -1.0,
  });

  const [enhancers, setEnhancers] = useState<SoundEnhancers>({
    preamp: 0,
    tubeWarmth: 15,
    subBassExciter: 20,
    crystalAir: 25,
    stereoWidth: 40,
  });

  const [isBypassed, setIsBypassed] = useState(false);

  // Custom User Presets
  const [customPresets, setCustomPresets] = useState<EqPreset[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CUSTOM_PRESETS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return [];
  });

  // Spatial & Volume Limiting
  const [spatialAudio, setSpatialAudio] = useState(true);
  const [spatialMode, setSpatialMode] = useState<'fixed' | 'headTracking'>('fixed');
  const [stereoBalance, setStereoBalance] = useState(0);
  const [volumeLimiter, setVolumeLimiter] = useState(true);

  // Hardware & Feature switches
  const [gameMode, setGameMode] = useState(false);
  const [wearDetection, setWearDetection] = useState(true);
  const [batteryProtection, setBatteryProtection] = useState(true);

  // Gestures
  const [gestureModalOpen, setGestureModalOpen] = useState(false);
  const [gestures, setGestures] = useState<{ left: EarbudGestures; right: EarbudGestures }>({
    left: {
      singleTap: 'Play/Pause',
      doubleTap: 'Previous Track',
      tripleTap: 'Voice Assistant',
      longPress: 'Noise Control (ANC/Amb)'
    },
    right: {
      singleTap: 'Play/Pause',
      doubleTap: 'Next Track',
      tripleTap: 'Game Mode Toggle',
      longPress: 'Torch / Flashlight'
    }
  });

  // Modals
  const [fitTestModalOpen, setFitTestModalOpen] = useState(false);
  const [firmwareModalOpen, setFirmwareModalOpen] = useState(false);

  // Device Info
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>({
    name: 'M19 TWS Ultra',
    model: 'M19-BT5.3-PRO',
    firmware: '3.0.2',
    latestFirmware: '3.1.0',
    bluetoothVersion: '5.3 Dual-Channel',
    codec: 'AAC',
    macAddress: 'FC:58:FA:7E:22:91'
  });

  // Music Player Simulation with Web Audio Engine
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  // Real-time Battery API hook for mobile browsers (Galaxy A06)
  useEffect(() => {
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        const updateBattery = () => {
          setPhoneBattery(Math.round(battery.level * 100));
          setIsPhoneCharging(battery.charging);
        };
        updateBattery();
        battery.addEventListener('levelchange', updateBattery);
        battery.addEventListener('chargingchange', updateBattery);
      }).catch(() => {
        // Fallback simulation for unsupported browsers
      });
    }
  }, []);

  // Synchronize 10-Band EQ & DSP Enhancers in real Web Audio DSP Engine
  useEffect(() => {
    audioEngine.update10BandEq(eqBands);
  }, [eqBands]);

  useEffect(() => {
    audioEngine.updateEnhancers(enhancers);
  }, [enhancers]);

  useEffect(() => {
    audioEngine.toggleAbBypass(isBypassed);
  }, [isBypassed]);

  // Persist custom presets
  useEffect(() => {
    localStorage.setItem(STORAGE_CUSTOM_PRESETS_KEY, JSON.stringify(customPresets));
  }, [customPresets]);

  // Gentle battery drain / charge simulation
  useEffect(() => {
    const timer = setInterval(() => {
      if (isCharging) {
        setCaseBattery((prev) => Math.min(100, prev + 1));
        setLeftBattery((prev) => Math.min(100, prev + 1));
        setRightBattery((prev) => Math.min(100, prev + 1));
      } else if (isPlaying) {
        setLeftBattery((prev) => Math.max(5, prev - 0.05));
        setRightBattery((prev) => Math.max(5, prev - 0.05));
      }
      if (isPowerBankActive) {
        setCaseBattery((prev) => Math.max(0, prev - 0.1));
        setPhoneBattery((prev) => Math.min(100, prev + 0.05));
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [isCharging, isPlaying, isPowerBankActive]);

  const handleToggleConnection = () => {
    setIsConnected(!isConnected);
    if (isPlaying && isConnected) {
      audioEngine.stopMusic();
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = async () => {
    if (!isConnected) return;
    if (isPlaying) {
      audioEngine.stopMusic();
      setIsPlaying(false);
    } else {
      audioEngine.startMusic();
      setIsPlaying(true);
    }
  };

  const handleNextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrevTrack = () => {
    setTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleSelectPreset = (preset: EqPreset) => {
    setEqPreset(preset.id);
    setEqBands({ ...preset.bands });
    if (preset.enhancers) {
      setEnhancers((prev) => ({ ...prev, ...preset.enhancers }));
    }
  };

  const handleUpdateBand = (bandKey: keyof Eq10Bands, val: number) => {
    setEqBands((prev) => ({ ...prev, [bandKey]: val }));
    setEqPreset('custom');
  };

  const handleUpdateEnhancer = (key: keyof SoundEnhancers, val: number) => {
    setEnhancers((prev) => ({ ...prev, [key]: val }));
  };

  const handleResetEq = () => {
    const flatPreset = PRESETS.find((p) => p.id === 'flat') || PRESETS[0];
    handleSelectPreset(flatPreset);
  };

  const handleToggleBypass = () => {
    setIsBypassed(!isBypassed);
  };

  const handleSaveCustomPreset = (name: string) => {
    const newPreset: EqPreset = {
      id: `custom-${Date.now()}` as EqPresetId,
      name,
      desc: 'Custom user audiophile tuning curve',
      category: 'Custom',
      isCustom: true,
      bands: { ...eqBands },
      enhancers: { ...enhancers }
    };
    setCustomPresets((prev) => [...prev, newPreset]);
    setEqPreset(newPreset.id);
  };

  const handleDeleteCustomPreset = (id: string) => {
    setCustomPresets((prev) => prev.filter((p) => p.id !== id));
    if (eqPreset === id) {
      handleSelectPreset(PRESETS[0]);
    }
  };

  const handleSaveGesture = (ear: 'left' | 'right', action: keyof EarbudGestures, value: GestureAction) => {
    setGestures((prev) => ({
      ...prev,
      [ear]: {
        ...prev[ear],
        [action]: value
      }
    }));
  };

  const handleFactoryReset = () => {
    handleResetEq();
    setNoiseMode('anc');
    setTransparencyLevel(65);
    setAncDepth(42);
    setSpatialAudio(true);
    setGameMode(false);
    setWearDetection(true);
    setBatteryProtection(true);
    setStereoBalance(0);
    setDeviceInfo((prev) => ({ ...prev, codec: 'AAC' }));
    alert('M19 TWS Ultra reset to factory default settings.');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none pb-24">
      {/* Top Navigation Header */}
      <Header
        isConnected={isConnected}
        onToggleConnection={handleToggleConnection}
        gameMode={gameMode}
        deviceInfo={deviceInfo}
      />

      {/* Main App Canvas */}
      <main className="flex-1 max-w-md w-full mx-auto p-4 flex flex-col gap-4">
        {!isConnected ? (
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-center gap-4 animate-fadeIn">
            <div className="w-20 h-20 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600 shadow-xl">
              <Power className="w-10 h-10" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-bold text-slate-200">M19 Earbuds Disconnected</h2>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                Remove earbuds from the LED mirror charging case or check your device's Bluetooth settings.
              </p>
            </div>
            <button
              id="reconnect-btn"
              onClick={() => setIsConnected(true)}
              className={`mt-2 px-6 py-3 rounded-2xl ${theme.btnPrimary} font-bold text-xs shadow-lg transition flex items-center gap-2`}
            >
              <Bluetooth className="w-4 h-4" /> Pair / Connect Now
            </button>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <DashboardTab
                leftBattery={leftBattery}
                rightBattery={rightBattery}
                caseBattery={caseBattery}
                isCharging={isCharging}
                phoneBattery={phoneBattery}
                isPhoneCharging={isPhoneCharging}
                isFlashlightOn={isFlashlightOn}
                onToggleFlashlight={() => setIsFlashlightOn(!isFlashlightOn)}
                isPowerBankActive={isPowerBankActive}
                onTogglePowerBank={() => setIsPowerBankActive(!isPowerBankActive)}
                noiseMode={noiseMode}
                onSetNoiseMode={setNoiseMode}
                transparencyLevel={transparencyLevel}
                onSetTransparencyLevel={setTransparencyLevel}
                ancDepth={ancDepth}
                onSetAncDepth={setAncDepth}
                isPlaying={isPlaying}
                onTogglePlay={handleTogglePlay}
                onPrevTrack={handlePrevTrack}
                onNextTrack={handleNextTrack}
                currentTrack={TRACKS[trackIndex]}
                gameMode={gameMode}
                onToggleGameMode={() => setGameMode(!gameMode)}
                onOpenFitTest={() => setFitTestModalOpen(true)}
                onOpenLocator={() => setActiveTab('tools')}
                isConnected={isConnected}
              />
            )}

            {activeTab === 'sound' && (
              <SoundTab
                eqPreset={eqPreset}
                onSelectPreset={handleSelectPreset}
                eqBands={eqBands}
                onUpdateBand={handleUpdateBand}
                onResetEq={handleResetEq}
                enhancers={enhancers}
                onUpdateEnhancer={handleUpdateEnhancer}
                isBypassed={isBypassed}
                onToggleBypass={handleToggleBypass}
                customPresets={customPresets}
                onSaveCustomPreset={handleSaveCustomPreset}
                onDeleteCustomPreset={handleDeleteCustomPreset}
                spatialAudio={spatialAudio}
                onToggleSpatialAudio={() => setSpatialAudio(!spatialAudio)}
                spatialMode={spatialMode}
                onSetSpatialMode={setSpatialMode}
                stereoBalance={stereoBalance}
                onSetStereoBalance={setStereoBalance}
                volumeLimiter={volumeLimiter}
                onToggleVolumeLimiter={() => setVolumeLimiter(!volumeLimiter)}
              />
            )}

            {activeTab === 'tools' && (
              <ToolsTab
                onOpenFitTest={() => setFitTestModalOpen(true)}
                gameMode={gameMode}
                onToggleGameMode={() => setGameMode(!gameMode)}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsTab
                gestures={gestures}
                onOpenGestureModal={() => setGestureModalOpen(true)}
                gameMode={gameMode}
                onToggleGameMode={() => setGameMode(!gameMode)}
                wearDetection={wearDetection}
                onToggleWearDetection={() => setWearDetection(!wearDetection)}
                isFlashlightOn={isFlashlightOn}
                onToggleFlashlight={() => setIsFlashlightOn(!isFlashlightOn)}
                batteryProtection={batteryProtection}
                onToggleBatteryProtection={() => setBatteryProtection(!batteryProtection)}
                deviceInfo={deviceInfo}
                onSetCodec={(codec) => setDeviceInfo((prev) => ({ ...prev, codec }))}
                onOpenFirmwareModal={() => setFirmwareModalOpen(true)}
                onFactoryReset={handleFactoryReset}
                phoneBattery={phoneBattery}
                isPhoneCharging={isPhoneCharging}
              />
            )}
          </>
        )}
      </main>

      {/* Persistent Bottom Tab Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-xl border-t border-slate-800/80 z-30 px-6 py-2.5 flex justify-around items-center max-w-md mx-auto shadow-2xl">
        {[
          { id: 'dashboard', label: 'Status', icon: Activity },
          { id: 'sound', label: 'Sound / EQ', icon: Sliders },
          { id: 'tools', label: 'Tools', icon: MapPin },
          { id: 'settings', label: 'Settings', icon: Settings }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-2xl transition ${
                isActive ? 'font-bold' : 'text-slate-500 hover:text-slate-300'
              }`}
              style={{
                color: isActive ? theme.accent : undefined
              }}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px]">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Touch Sensor Remapper Modal */}
      <GestureModal
        isOpen={gestureModalOpen}
        onClose={() => setGestureModalOpen(false)}
        gestures={gestures}
        onSaveGestures={handleSaveGesture}
      />

      {/* Ear Tip Acoustic Fit Modal */}
      <FitTestModal
        isOpen={fitTestModalOpen}
        onClose={() => setFitTestModalOpen(false)}
      />

      {/* Firmware & OTA Modal */}
      <FirmwareModal
        isOpen={firmwareModalOpen}
        onClose={() => setFirmwareModalOpen(false)}
        deviceInfo={deviceInfo}
        onUpdateFirmware={(newVer) => {
          setDeviceInfo((prev) => ({ ...prev, firmware: newVer }));
        }}
      />
      <Analytics />
    </div>
  );
}
