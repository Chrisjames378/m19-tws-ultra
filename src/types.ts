export type TabType = 'dashboard' | 'sound' | 'tools' | 'settings';

export type NoiseModeType = 'anc' | 'ambient' | 'off';

export interface Eq10Bands {
  hz32: number;   // 32Hz (-12 to +12 dB)
  hz64: number;   // 64Hz
  hz125: number;  // 125Hz
  hz250: number;  // 250Hz
  hz500: number;  // 500Hz
  hz1k: number;   // 1kHz
  hz2k: number;   // 2kHz
  hz4k: number;   // 4kHz
  hz8k: number;   // 8kHz
  hz16k: number;  // 16kHz
}

export interface SoundEnhancers {
  preamp: number;       // -12 to +12 dB
  tubeWarmth: number;   // 0 - 100%
  subBassExciter: number; // 0 - 100%
  crystalAir: number;   // 0 - 100%
  stereoWidth: number;  // 0 - 100%
}

export type EqPresetId = 
  | 'harman'
  | 'balanced' 
  | 'sonyBass' 
  | 'sennheiser'
  | 'airpods'
  | 'hiphop' 
  | 'rock'
  | 'edm' 
  | 'acoustic'
  | 'vocals' 
  | 'gaming' 
  | 'custom'
  | string;

export interface EqPreset {
  id: EqPresetId;
  name: string;
  category: 'Audiophile' | 'Genre' | 'Utility' | 'Custom';
  desc: string;
  bands: Eq10Bands;
  enhancers?: Partial<SoundEnhancers>;
  isCustom?: boolean;
}

export type SoundscapeId = 'rain' | 'white' | 'fire' | 'ocean' | 'binaural';

export interface SoundscapeItem {
  id: SoundscapeId;
  label: string;
  desc: string;
  color: string;
}

export type GestureAction = 
  | 'Play/Pause'
  | 'Next Track'
  | 'Previous Track'
  | 'Volume Up'
  | 'Volume Down'
  | 'Voice Assistant'
  | 'Noise Control (ANC/Amb)'
  | 'Game Mode Toggle'
  | 'Torch / Flashlight'
  | 'None';

export interface EarbudGestures {
  singleTap: GestureAction;
  doubleTap: GestureAction;
  tripleTap: GestureAction;
  longPress: GestureAction;
}

export interface DeviceInfo {
  name: string;
  model: string;
  firmware: string;
  latestFirmware: string;
  bluetoothVersion: string;
  codec: 'AAC' | 'SBC' | 'aptX Adaptive' | 'LDAC';
  macAddress: string;
}
