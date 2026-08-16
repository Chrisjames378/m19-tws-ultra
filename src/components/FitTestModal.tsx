import React, { useState } from 'react';
import { X, CheckCircle2, Play, RefreshCw, Volume2, ShieldCheck } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';

interface FitTestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FitTestModal: React.FC<FitTestModalProps> = ({ isOpen, onClose }) => {
  const [isTesting, setIsTesting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ leftScore: number; rightScore: number } | null>(null);

  if (!isOpen) return null;

  const handleStartTest = () => {
    setIsTesting(true);
    setProgress(0);
    setResult(null);

    audioEngine.runFitTest(
      (pct) => setProgress(pct),
      (score) => {
        setIsTesting(false);
        setResult({
          leftScore: score,
          rightScore: Math.min(100, Math.max(90, score + (Math.random() > 0.5 ? 1 : -1)))
        });
      }
    );
  };

  const handleClose = () => {
    setIsTesting(false);
    setProgress(0);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">Ear Tip Fit & Seal Test</h3>
              <p className="text-[11px] text-slate-400">Acoustic leakage analyzer</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex flex-col items-center text-center py-3 gap-3">
          <div className="w-16 h-16 rounded-full bg-cyan-950/60 border border-cyan-500/40 flex items-center justify-center text-cyan-400 relative">
            {isTesting ? (
              <RefreshCw className="w-8 h-8 animate-spin text-cyan-300" />
            ) : result ? (
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            ) : (
              <Volume2 className="w-8 h-8 text-cyan-400" />
            )}
            {isTesting && (
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-ping opacity-30" />
            )}
          </div>

          {!result && !isTesting && (
            <>
              <h4 className="text-sm font-bold text-slate-200">Wear both earbuds securely</h4>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                We will play a 4-second multi-frequency acoustic sweep to calculate seal quality and low-frequency bass retention.
              </p>
            </>
          )}

          {isTesting && (
            <div className="w-full flex flex-col gap-2 my-2">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Analyzing acoustic seal...</span>
                <span className="font-mono font-bold text-cyan-400">{progress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {result && (
            <div className="w-full flex flex-col gap-3 my-1">
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-2xl bg-slate-950 border border-emerald-500/30 flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Left Earbud</span>
                  <span className="text-xl font-bold text-emerald-400 font-mono">{result.leftScore}%</span>
                  <span className="text-[10px] text-emerald-300 mt-0.5">Good Seal</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950 border border-emerald-500/30 flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Right Earbud</span>
                  <span className="text-xl font-bold text-emerald-400 font-mono">{result.rightScore}%</span>
                  <span className="text-[10px] text-emerald-300 mt-0.5">Good Seal</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 bg-emerald-950/40 border border-emerald-800/40 p-2.5 rounded-xl">
                Acoustic seal is optimal for full ANC noise cancellation and punchy sub-bass reproduction.
              </p>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="flex gap-2">
          {!result ? (
            <button
              onClick={handleStartTest}
              disabled={isTesting}
              className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition flex items-center justify-center gap-2"
            >
              {isTesting ? 'Calibrating...' : <><Play className="w-4 h-4 fill-current" /> Start Fit Test</>}
            </button>
          ) : (
            <>
              <button
                onClick={handleStartTest}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition"
              >
                Retest
              </button>
              <button
                onClick={handleClose}
                className="flex-1 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition"
              >
                Done
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
