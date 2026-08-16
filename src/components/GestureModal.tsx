import React, { useState } from 'react';
import { X, Check, Touchpad, HelpCircle } from 'lucide-react';
import { EarbudGestures, GestureAction } from '../types';

interface GestureModalProps {
  isOpen: boolean;
  onClose: () => void;
  gestures: { left: EarbudGestures; right: EarbudGestures };
  onSaveGestures: (side: 'left' | 'right', gestureKey: keyof EarbudGestures, action: GestureAction) => void;
}

const ACTION_OPTIONS: GestureAction[] = [
  'Play/Pause',
  'Next Track',
  'Previous Track',
  'Volume Up',
  'Volume Down',
  'Voice Assistant',
  'Noise Control (ANC/Amb)',
  'Game Mode Toggle',
  'Torch / Flashlight',
  'None'
];

export const GestureModal: React.FC<GestureModalProps> = ({
  isOpen,
  onClose,
  gestures,
  onSaveGestures
}) => {
  const [selectedSide, setSelectedSide] = useState<'left' | 'right'>('left');
  const [editingGesture, setEditingGesture] = useState<keyof EarbudGestures | null>(null);

  if (!isOpen) return null;

  const currentGestures = gestures[selectedSide];

  const gestureLabels: { key: keyof EarbudGestures; title: string; desc: string }[] = [
    { key: 'singleTap', title: 'Single Tap', desc: 'Light single tap on outer earbud shell' },
    { key: 'doubleTap', title: 'Double Tap', desc: 'Two quick taps in succession' },
    { key: 'tripleTap', title: 'Triple Tap', desc: 'Three quick taps in succession' },
    { key: 'longPress', title: 'Hold (2s)', desc: 'Touch and hold capacitive sensor' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Touchpad className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">Touch Sensor Remap</h3>
              <p className="text-[11px] text-slate-400">Capacitive gesture assignment</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Earbud Side Tabs */}
        <div className="grid grid-cols-2 p-1 bg-slate-950 rounded-2xl border border-slate-800 text-xs">
          <button
            onClick={() => { setSelectedSide('left'); setEditingGesture(null); }}
            className={`py-2 rounded-xl font-bold transition ${
              selectedSide === 'left'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Left Earbud (L)
          </button>
          <button
            onClick={() => { setSelectedSide('right'); setEditingGesture(null); }}
            className={`py-2 rounded-xl font-bold transition ${
              selectedSide === 'right'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Right Earbud (R)
          </button>
        </div>

        {/* Gesture List */}
        <div className="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1">
          {gestureLabels.map(({ key, title, desc }) => {
            const isEditing = editingGesture === key;
            const currentAction = currentGestures[key];

            return (
              <div
                key={key}
                className="bg-slate-950/60 border border-slate-800/90 rounded-2xl p-3 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">{title}</h4>
                    <p className="text-[10px] text-slate-500">{desc}</p>
                  </div>
                  <button
                    onClick={() => setEditingGesture(isEditing ? null : key)}
                    className="px-2.5 py-1 text-xs rounded-xl bg-cyan-950/80 border border-cyan-800/60 text-cyan-300 hover:bg-cyan-900/60 transition font-medium"
                  >
                    {currentAction}
                  </button>
                </div>

                {/* Option Picker Drawer */}
                {isEditing && (
                  <div className="mt-2 pt-2 border-t border-slate-800/80 grid grid-cols-2 gap-1.5 animate-fadeIn">
                    {ACTION_OPTIONS.map((action) => {
                      const isSelected = currentAction === action;
                      return (
                        <button
                          key={action}
                          onClick={() => {
                            onSaveGestures(selectedSide, key, action);
                            setEditingGesture(null);
                          }}
                          className={`p-1.5 text-left text-[11px] rounded-lg border flex items-center justify-between transition ${
                            isSelected
                              ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <span className="truncate">{action}</span>
                          {isSelected && <Check className="w-3 h-3 ml-1 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Tip */}
        <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/60 text-[11px] text-slate-400 flex items-start gap-2">
          <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <span>Gestures synchronize instantly over Bluetooth 5.3 memory chip on M19.</span>
        </div>

        {/* Done Button */}
        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition"
        >
          Done & Apply
        </button>
      </div>
    </div>
  );
};
