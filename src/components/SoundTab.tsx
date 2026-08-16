import React, { useState } from 'react';
import { 
  Sliders, 
  SlidersHorizontal, 
  Sparkles, 
  Volume2, 
  ShieldAlert, 
  RotateCcw,
  Headphones,
  Flame,
  Radio,
  Zap,
  BookmarkPlus,
  Trash2,
  Share2,
  Check,
  Eye,
  VolumeX,
  Gauge
} from 'lucide-react';
import { Eq10Bands, EqPresetId, EqPreset, SoundEnhancers } from '../types';
import { DEFAULT_PRESETS } from '../data/eqPresets';
import { EqCurveCanvas } from './EqCurveCanvas';

export const PRESETS = DEFAULT_PRESETS;

interface SoundTabProps {
  eqPreset: EqPresetId;
  onSelectPreset: (preset: EqPreset) => void;
  eqBands: Eq10Bands;
  onUpdateBand: (bandKey: keyof Eq10Bands, val: number) => void;
  onResetEq: () => void;
  enhancers: SoundEnhancers;
  onUpdateEnhancer: (key: keyof SoundEnhancers, val: number) => void;
  isBypassed: boolean;
  onToggleBypass: () => void;
  customPresets: EqPreset[];
  onSaveCustomPreset: (name: string) => void;
  onDeleteCustomPreset: (id: string) => void;
  spatialAudio: boolean;
  onToggleSpatialAudio: () => void;
  spatialMode: 'fixed' | 'headTracking';
  onSetSpatialMode: (mode: 'fixed' | 'headTracking') => void;
  stereoBalance: number;
  onSetStereoBalance: (val: number) => void;
  volumeLimiter: boolean;
  onToggleVolumeLimiter: () => void;
}

export const SoundTab: React.FC<SoundTabProps> = ({
  eqPreset,
  onSelectPreset,
  eqBands,
  onUpdateBand,
  onResetEq,
  enhancers,
  onUpdateEnhancer,
  isBypassed,
  onToggleBypass,
  customPresets,
  onSaveCustomPreset,
  onDeleteCustomPreset,
  spatialAudio,
  onToggleSpatialAudio,
  spatialMode,
  onSetSpatialMode,
  stereoBalance,
  onSetStereoBalance,
  volumeLimiter,
  onToggleVolumeLimiter
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Audiophile' | 'Genre' | 'Utility' | 'Custom'>('All');
  const [showHarmanTarget, setShowHarmanTarget] = useState(true);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [newPresetName, setNewPresetName] = useState('');
  const [copiedNotification, setCopiedNotification] = useState(false);

  const allPresets = [...DEFAULT_PRESETS, ...customPresets];

  const filteredPresets = activeCategory === 'All' 
    ? allPresets 
    : allPresets.filter(p => p.category === activeCategory);

  const bandsList: { key: keyof Eq10Bands; label: string; freq: string; range: string; color: string }[] = [
    { key: 'hz32', label: 'Sub', freq: '32Hz', range: 'Deep Sub', color: 'from-cyan-500 to-blue-500' },
    { key: 'hz64', label: '808', freq: '64Hz', range: 'Kick / 808', color: 'from-blue-500 to-indigo-500' },
    { key: 'hz125', label: 'Bass', freq: '125Hz', range: 'Bassline', color: 'from-indigo-500 to-violet-500' },
    { key: 'hz250', label: 'Warmth', freq: '250Hz', range: 'Low Mid', color: 'from-violet-500 to-purple-500' },
    { key: 'hz500', label: 'Body', freq: '500Hz', range: 'Midrange', color: 'from-purple-500 to-fuchsia-500' },
    { key: 'hz1k', label: 'Vocal', freq: '1kHz', range: 'Core Voice', color: 'from-fuchsia-500 to-pink-500' },
    { key: 'hz2k', label: 'Bite', freq: '2kHz', range: 'Attack', color: 'from-pink-500 to-rose-500' },
    { key: 'hz4k', label: 'Edge', freq: '4kHz', range: 'Presence', color: 'from-amber-500 to-orange-500' },
    { key: 'hz8k', label: 'Air', freq: '8kHz', range: 'High Air', color: 'from-emerald-500 to-teal-500' },
    { key: 'hz16k', label: 'Sheen', freq: '16kHz', range: 'Sparkle', color: 'from-teal-500 to-cyan-500' },
  ];

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPresetName.trim()) return;
    onSaveCustomPreset(newPresetName.trim());
    setNewPresetName('');
    setIsSaveModalOpen(false);
  };

  const handleExportProfile = () => {
    const data = {
      name: `M19-EQ-${eqPreset}`,
      bands: eqBands,
      enhancers,
      exportDate: new Date().toISOString()
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  return (
    <div className="flex flex-col gap-4 animate-fadeIn">
      {/* 1. EQ Studio Header & Real-Time Interactive Spline Canvas */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 shadow-xl flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Audiophile Acoustic Studio
                </h3>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-700/50 text-cyan-300 font-semibold">
                  10-BAND DSP
                </span>
              </div>
              <p className="text-[10px] text-slate-400">Interactive FFT Spectrum & Bezier Spline Tuner</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* A/B Test Bypass Switch */}
            <button
              onClick={onToggleBypass}
              title="Instant A/B comparison between tuned EQ and flat bypass"
              className={`px-2.5 py-1 rounded-xl text-[10px] font-bold font-mono flex items-center gap-1.5 transition ${
                isBypassed
                  ? 'bg-amber-950/80 border border-amber-500 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                  : 'bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-300'
              }`}
            >
              {isBypassed ? <VolumeX className="w-3 h-3 text-amber-400" /> : <Gauge className="w-3 h-3 text-cyan-400" />}
              {isBypassed ? 'A/B: FLAT 0dB' : 'A/B: TUNED'}
            </button>

            {/* Harman Target Overlay Switch */}
            <button
              onClick={() => setShowHarmanTarget(!showHarmanTarget)}
              title="Toggle Harman 2024 Research Curve reference line"
              className={`px-2 py-1 rounded-xl text-[10px] font-medium transition border ${
                showHarmanTarget
                  ? 'bg-yellow-950/50 border-yellow-600/60 text-yellow-300'
                  : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300'
              }`}
            >
              Harman Line
            </button>
          </div>
        </div>

        {/* The Live Interactive EQ Curve Canvas */}
        <EqCurveCanvas
          bands={eqBands}
          onUpdateBand={onUpdateBand}
          showHarmanTarget={showHarmanTarget}
          isBypassed={isBypassed}
        />

        <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-1 border-t border-slate-800/80">
          <span className="flex items-center gap-1 text-[10px]">
            <Sparkles className="w-3 h-3 text-cyan-400" /> Drag nodes directly on curve or adjust faders below
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportProfile}
              className="text-[10px] text-slate-400 hover:text-cyan-300 flex items-center gap-1 transition"
            >
              {copiedNotification ? <Check className="w-3 h-3 text-emerald-400" /> : <Share2 className="w-3 h-3" />}
              {copiedNotification ? 'Copied JSON!' : 'Share EQ'}
            </button>
            <button
              onClick={() => setIsSaveModalOpen(true)}
              className="text-[10px] text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 transition"
            >
              <BookmarkPlus className="w-3.5 h-3.5" /> Save Preset
            </button>
            <button
              onClick={onResetEq}
              className="text-[10px] text-slate-400 hover:text-rose-400 flex items-center gap-1 transition"
            >
              <RotateCcw className="w-3 h-3" /> Reset Flat
            </button>
          </div>
        </div>
      </div>

      {/* 2. 10-Band Precision Audiophile Vertical Fader Rack */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 shadow-xl flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
            10-Band Precision Graphic Faders
          </h3>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800">
            ±12.0 dB Range (0.5 dB steps)
          </span>
        </div>

        {/* 10 Precision Sliders */}
        <div className="grid grid-cols-10 gap-1 pt-1 pb-1">
          {bandsList.map(({ key, label, freq, color }) => {
            const val = eqBands[key];
            const isBoost = val > 0;
            const isCut = val < 0;

            return (
              <div key={key} className="flex flex-col items-center gap-1.5 group">
                {/* dB Value with color feedback */}
                <span
                  onDoubleClick={() => onUpdateBand(key, 0)}
                  title="Double-click to reset band to 0dB"
                  className={`text-[9px] font-mono font-bold cursor-pointer transition ${
                    isBoost
                      ? 'text-cyan-400 scale-105'
                      : isCut
                      ? 'text-rose-400 scale-105'
                      : 'text-slate-500'
                  }`}
                >
                  {val > 0 ? `+${val.toFixed(1)}` : val === 0 ? '0.0' : val.toFixed(1)}
                </span>

                {/* Vertical Fader Track Container */}
                <div className="h-36 flex items-center justify-center relative w-full">
                  {/* Center zero line marker */}
                  <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-700/60 z-0 pointer-events-none" />

                  <input
                    type="range"
                    min="-12"
                    max="12"
                    step="0.5"
                    value={val}
                    disabled={isBypassed}
                    onChange={(e) => onUpdateBand(key, parseFloat(e.target.value))}
                    onDoubleClick={() => onUpdateBand(key, 0)}
                    className="w-32 h-2 accent-cyan-400 bg-slate-950 rounded-lg cursor-pointer transform -rotate-90 z-10 opacity-90 hover:opacity-100 transition disabled:opacity-30"
                  />
                </div>

                {/* Frequency & Label */}
                <div className="text-center mt-0.5">
                  <p className="text-[10px] font-bold text-slate-200 leading-tight">{freq}</p>
                  <p className="text-[8px] text-slate-500 truncate max-w-[28px]">{label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Audiophile DSP Enhancers Stage (Tube Warmth, 13mm Exciter, Crystal Air, Stereo Width) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 shadow-xl flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                DSP Sound Sculpting Engines
              </h3>
              <p className="text-[10px] text-slate-400">Analog harmonics & dynamic psychoacoustic processors</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Preamp Gain */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-cyan-400" /> Preamp Stage
              </span>
              <span className="font-mono text-cyan-400 font-bold text-[11px]">
                {enhancers.preamp > 0 ? `+${enhancers.preamp.toFixed(1)} dB` : `${enhancers.preamp.toFixed(1)} dB`}
              </span>
            </div>
            <input
              type="range"
              min="-12"
              max="6"
              step="0.5"
              value={enhancers.preamp}
              onChange={(e) => onUpdateEnhancer('preamp', parseFloat(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
            />
            <p className="text-[9px] text-slate-500">Master input headroom & soft-clipping safety</p>
          </div>

          {/* Vacuum Tube Analog Warmth */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" /> Vacuum Tube Warmth
              </span>
              <span className="font-mono text-amber-400 font-bold text-[11px]">{enhancers.tubeWarmth}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={enhancers.tubeWarmth}
              onChange={(e) => onUpdateEnhancer('tubeWarmth', parseInt(e.target.value))}
              className="w-full accent-amber-400 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
            />
            <p className="text-[9px] text-slate-500">Adds rich 2nd & 3rd order analog harmonic saturation</p>
          </div>

          {/* Sub-Bass Dynamic Exciter */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-blue-400" /> 13mm Driver Bass Exciter
              </span>
              <span className="font-mono text-blue-400 font-bold text-[11px]">{enhancers.subBassExciter}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={enhancers.subBassExciter}
              onChange={(e) => onUpdateEnhancer('subBassExciter', parseInt(e.target.value))}
              className="w-full accent-blue-400 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
            />
            <p className="text-[9px] text-slate-500">Subharmonic dynamic bass for heavy punch</p>
          </div>

          {/* Crystal Air High Expander */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-3 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" /> Crystal Air High Expander
              </span>
              <span className="font-mono text-teal-400 font-bold text-[11px]">{enhancers.crystalAir}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={enhancers.crystalAir}
              onChange={(e) => onUpdateEnhancer('crystalAir', parseInt(e.target.value))}
              className="w-full accent-teal-400 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
            />
            <p className="text-[9px] text-slate-500">Pristine ultra-high sheen for cymbals & vocal breath</p>
          </div>
        </div>
      </div>

      {/* 4. Curated Audiophile & Genre Preset Library */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 shadow-xl flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Curated Acoustic Presets
          </h3>
          <span className="text-[10px] text-slate-400 font-mono">
            {filteredPresets.length} {activeCategory} Curves
          </span>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {(['All', 'Audiophile', 'Genre', 'Utility', 'Custom'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition ${
                activeCategory === cat
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Presets Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {filteredPresets.map((preset) => {
            const isSelected = eqPreset === preset.id;
            return (
              <div
                key={preset.id}
                onClick={() => onSelectPreset(preset)}
                className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition cursor-pointer relative group ${
                  isSelected
                    ? 'bg-cyan-950/70 border-cyan-500 text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/30'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-950'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition">
                      {preset.name}
                    </span>
                    {preset.isCustom && (
                      <span className="text-[8px] px-1.5 py-0.2 rounded bg-purple-950 border border-purple-700 text-purple-300 font-mono">
                        User
                      </span>
                    )}
                  </div>
                  {preset.isCustom && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteCustomPreset(preset.id);
                      }}
                      className="text-slate-600 hover:text-rose-400 p-1 transition"
                      title="Delete custom preset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <span className="text-[10px] text-slate-500 mt-1 leading-relaxed">{preset.desc}</span>

                {/* Mini Harmonic Preview Bars */}
                <div className="flex items-end gap-1 mt-2.5 h-3 pt-1">
                  {(Object.values(preset.bands) as number[]).map((bVal, i) => (
                    <div
                      key={i}
                      style={{ height: `${Math.max(2, ((bVal ?? 0) + 12) / 24 * 10)}px` }}
                      className={`flex-1 rounded-sm ${
                        isSelected ? 'bg-cyan-400' : 'bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. 3D Spatial Audio & Head-Tracking Soundstage */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 shadow-xl flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-200">3D Spatial Soundstage Hologram</h4>
              <p className="text-[10px] text-slate-400">Cinematic 360° virtual audio acoustics</p>
            </div>
          </div>
          <button
            onClick={onToggleSpatialAudio}
            className={`w-12 h-7 flex items-center rounded-full p-1 transition ${
              spatialAudio ? 'bg-cyan-500' : 'bg-slate-800'
            }`}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                spatialAudio ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {spatialAudio && (
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 animate-fadeIn">
            <button
              onClick={() => onSetSpatialMode('fixed')}
              className={`p-2.5 rounded-xl border text-xs text-left transition ${
                spatialMode === 'fixed'
                  ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300 font-bold shadow-sm'
                  : 'bg-slate-950/50 border-slate-800 text-slate-400'
              }`}
            >
              Fixed Virtual Concert
            </button>
            <button
              onClick={() => onSetSpatialMode('headTracking')}
              className={`p-2.5 rounded-xl border text-xs text-left transition ${
                spatialMode === 'headTracking'
                  ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300 font-bold shadow-sm'
                  : 'bg-slate-950/50 border-slate-800 text-slate-400'
              }`}
            >
              Head-Tracking Simulated
            </button>
          </div>
        )}
      </div>

      {/* 6. Left / Right Stereo Channel Balance */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 shadow-xl flex flex-col gap-2">
        <div className="flex justify-between text-xs">
          <span className="font-semibold text-slate-300 flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 text-cyan-400" />
            L / R Stereo Channel Balance
          </span>
          <span className="font-mono text-cyan-400 text-xs">
            {stereoBalance === 0 ? 'Center Balanced' : stereoBalance < 0 ? `L +${Math.abs(stereoBalance)}` : `R +${stereoBalance}`}
          </span>
        </div>

        <input
          type="range"
          min="-10"
          max="10"
          value={stereoBalance}
          onChange={(e) => onSetStereoBalance(parseInt(e.target.value))}
          className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-500 font-mono">
          <span>100% Left</span>
          <span>Balanced</span>
          <span>100% Right</span>
        </div>
      </div>

      {/* 7. Safe Hearing Protection (85dB Decibel Limiter) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-200">85 dB Hearing Health Cap</h4>
            <p className="text-[10px] text-slate-400">WHO safe listening volume protection</p>
          </div>
        </div>
        <button
          onClick={onToggleVolumeLimiter}
          className={`w-12 h-7 flex items-center rounded-full p-1 transition ${
            volumeLimiter ? 'bg-cyan-500' : 'bg-slate-800'
          }`}
        >
          <div
            className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
              volumeLimiter ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Save Custom Preset Modal */}
      {isSaveModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 max-w-sm w-full shadow-2xl flex flex-col gap-4 animate-scaleUp">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                <BookmarkPlus className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100">Save Custom EQ Tuning</h3>
                <p className="text-xs text-slate-400">Save current 10 bands & DSP enhancers</p>
              </div>
            </div>

            <form onSubmit={handleSaveSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                value={newPresetName}
                onChange={(e) => setNewPresetName(e.target.value)}
                placeholder="e.g. My Bass Masterpiece"
                autoFocus
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsSaveModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newPresetName.trim()}
                  className="px-4 py-1.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 disabled:opacity-50 transition shadow-md shadow-cyan-500/20"
                >
                  Save Preset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
