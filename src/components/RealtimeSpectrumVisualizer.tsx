import React, { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../audio/audioEngine';
import { BarChart3, Activity, Waves, Sparkles, Volume2 } from 'lucide-react';

export type VisualizerMode = 'bars' | 'wave' | 'mirror';

interface RealtimeSpectrumVisualizerProps {
  isPlaying: boolean;
  color?: string;
  showControls?: boolean;
}

export const RealtimeSpectrumVisualizer: React.FC<RealtimeSpectrumVisualizerProps> = ({
  isPlaying,
  color = '#22d3ee',
  showControls = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<VisualizerMode>('bars');
  const [peakFreq, setPeakFreq] = useState<string>('0 Hz');
  const [rmsDb, setRmsDb] = useState<number>(-48);

  // Peak hold array with gravity decay
  const peaksRef = useRef<{ val: number; speed: number }[]>([]);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = rect.width * dpr;
        canvasRef.current.height = rect.height * dpr;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const analyser = audioEngine.getAnalyser();
    const fftSize = analyser ? analyser.frequencyBinCount : 64;
    const freqData = new Uint8Array(fftSize);
    const timeData = new Uint8Array(fftSize);

    // Initialize peaks
    const barCount = 36;
    if (peaksRef.current.length !== barCount) {
      peaksRef.current = Array.from({ length: barCount }, () => ({ val: 0, speed: 0 }));
    }

    let lastMetricsUpdate = 0;

    const render = (timeMs: number) => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Background subtle grid
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.25);
      ctx.lineTo(width, height * 0.25);
      ctx.moveTo(0, height * 0.5);
      ctx.lineTo(width, height * 0.5);
      ctx.moveTo(0, height * 0.75);
      ctx.lineTo(width, height * 0.75);
      ctx.stroke();

      if (isPlaying && analyser) {
        analyser.getByteFrequencyData(freqData);
        analyser.getByteTimeDomainData(timeData);

        // Calculate RMS Level and Peak Freq for telemetry
        if (timeMs - lastMetricsUpdate > 150) {
          let sumSquares = 0;
          let maxVal = 0;
          let maxIndex = 0;
          for (let i = 0; i < freqData.length; i++) {
            const v = freqData[i];
            sumSquares += (v / 255) * (v / 255);
            if (v > maxVal) {
              maxVal = v;
              maxIndex = i;
            }
          }
          const rms = Math.sqrt(sumSquares / freqData.length);
          const db = Math.max(-48, Math.round(20 * Math.log10(rms + 0.0001)));
          setRmsDb(db);

          const sampleRate = analyser.context.sampleRate || 44100;
          const nyquist = sampleRate / 2;
          const approxFreq = Math.round((maxIndex / freqData.length) * (nyquist * 0.4));
          if (approxFreq < 1000) {
            setPeakFreq(`${approxFreq} Hz`);
          } else {
            setPeakFreq(`${(approxFreq / 1000).toFixed(1)} kHz`);
          }
          lastMetricsUpdate = timeMs;
        }

        // ----------------------------------------------------
        // MODE 1: Precision FFT Frequency Bars with Peak Falloff
        // ----------------------------------------------------
        if (mode === 'bars') {
          const padX = 8;
          const usableW = width - padX * 2;
          const barWidth = usableW / barCount - 2;
          const gravity = 0.45;

          for (let i = 0; i < barCount; i++) {
            // Logarithmic bin mapping for natural human audio perception
            const binIdx = Math.min(
              freqData.length - 1,
              Math.floor(Math.pow(i / barCount, 1.4) * (freqData.length * 0.85))
            );
            const rawVal = freqData[binIdx] || 0;
            const targetH = (rawVal / 255) * (height - 10);
            const h = Math.max(3, targetH);

            const x = padX + i * (barWidth + 2);
            const y = height - h;

            // Bar Gradient (Cyan -> Indigo -> Magenta as it peaks)
            const grad = ctx.createLinearGradient(0, height, 0, y);
            grad.addColorStop(0, 'rgba(6, 182, 212, 0.4)');
            grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.85)');
            grad.addColorStop(1, 'rgba(168, 85, 247, 0.95)');

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(x, y, barWidth, h, [3, 3, 0, 0]);
            ctx.fill();

            // Peak Hold Marker physics
            const peak = peaksRef.current[i] || { val: 0, speed: 0 };
            if (h > peak.val) {
              peak.val = h;
              peak.speed = 0;
            } else {
              peak.speed += gravity;
              peak.val = Math.max(3, peak.val - peak.speed);
            }
            peaksRef.current[i] = peak;

            // Draw Peak Marker Cap
            const peakY = height - peak.val - 2;
            ctx.fillStyle = '#fcd34d'; // Amber peak tick
            ctx.shadowColor = 'rgba(252, 211, 77, 0.8)';
            ctx.shadowBlur = 4;
            ctx.beginPath();
            ctx.roundRect(x, Math.max(2, peakY), barWidth, 2, 1);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }

        // ----------------------------------------------------
        // MODE 2: Glowing Fluid Oscilloscope Waveform
        // ----------------------------------------------------
        else if (mode === 'wave') {
          ctx.beginPath();
          const sliceWidth = width / (timeData.length - 1);
          let prevX = 0;
          let prevY = height / 2;

          for (let i = 0; i < timeData.length; i++) {
            const v = timeData[i] / 128.0; // 0 to 2
            const y = (v * height) / 2;
            const x = i * sliceWidth;

            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              const xc = (prevX + x) / 2;
              const yc = (prevY + y) / 2;
              ctx.quadraticCurveTo(prevX, prevY, xc, yc);
            }
            prevX = x;
            prevY = y;
          }
          ctx.lineTo(width, prevY);

          // Glow stroke
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 2.5;
          ctx.shadowColor = 'rgba(6, 182, 212, 0.9)';
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Soft translucent fill below wave
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          const waveGrad = ctx.createLinearGradient(0, 0, 0, height);
          waveGrad.addColorStop(0, 'rgba(6, 182, 212, 0.25)');
          waveGrad.addColorStop(1, 'rgba(6, 182, 212, 0.01)');
          ctx.fillStyle = waveGrad;
          ctx.fill();
        }

        // ----------------------------------------------------
        // MODE 3: Mirror Dual Stereo Spectrum
        // ----------------------------------------------------
        else if (mode === 'mirror') {
          const halfBars = 18;
          const centerX = width / 2;
          const barW = (centerX - 10) / halfBars - 2;
          const centerY = height / 2;

          for (let i = 0; i < halfBars; i++) {
            const binIdx = Math.floor(Math.pow(i / halfBars, 1.3) * (freqData.length * 0.7));
            const rawVal = freqData[binIdx] || 0;
            const halfH = Math.max(2, (rawVal / 255) * (centerY - 6));

            // Color gradient based on frequency
            const grad = ctx.createLinearGradient(0, centerY - halfH, 0, centerY + halfH);
            grad.addColorStop(0, '#a855f7');
            grad.addColorStop(0.5, '#22d3ee');
            grad.addColorStop(1, '#a855f7');
            ctx.fillStyle = grad;

            // Right side bar
            const xR = centerX + 3 + i * (barW + 2);
            ctx.beginPath();
            ctx.roundRect(xR, centerY - halfH, barW, halfH * 2, 2);
            ctx.fill();

            // Left side mirrored bar
            const xL = centerX - 3 - (i + 1) * (barW + 2);
            ctx.beginPath();
            ctx.roundRect(xL, centerY - halfH, barW, halfH * 2, 2);
            ctx.fill();
          }

          // Center line divider
          ctx.strokeStyle = 'rgba(6, 182, 212, 0.6)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(centerX, 4);
          ctx.lineTo(centerX, height - 4);
          ctx.stroke();
        }
      } else {
        // Idle gentle breathing animation
        const padX = 8;
        const usableW = width - padX * 2;
        const barWidth = usableW / barCount - 2;
        const time = timeMs * 0.002;

        for (let i = 0; i < barCount; i++) {
          const x = padX + i * (barWidth + 2);
          const idleH = (Math.sin(time + i * 0.25) * 0.5 + 0.5) * 6 + 3;
          const y = height - idleH;

          ctx.fillStyle = '#1e293b';
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, idleH, [2, 2, 0, 0]);
          ctx.fill();
        }
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, mode, color]);

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Canvas Frame */}
      <div
        ref={containerRef}
        className="w-full h-24 relative rounded-2xl bg-gradient-to-b from-slate-950/95 to-slate-900/90 border border-slate-800/90 p-1.5 overflow-hidden shadow-inner flex flex-col justify-between"
      >
        {/* Telemetry Badge in Top-Right */}
        <div className="absolute top-2 right-2 flex items-center gap-2 z-10 pointer-events-none">
          {isPlaying ? (
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-900/90 border border-cyan-900/50 backdrop-blur-md shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-[9px] font-mono text-cyan-300 font-bold">
                {peakFreq}
              </span>
              <span className="text-[8px] font-mono text-slate-500">|</span>
              <span className="text-[9px] font-mono text-emerald-400 font-bold">
                {rmsDb} dB
              </span>
            </div>
          ) : (
            <div className="px-2 py-0.5 rounded-md bg-slate-900/80 border border-slate-800 text-[9px] font-mono text-slate-500">
              AUDIO PAUSED
            </div>
          )}
        </div>

        {/* Frequency Band Range Labels at Top */}
        <div className="flex justify-between items-center text-[8px] font-mono text-slate-600 px-2 pt-0.5 pointer-events-none z-10">
          <span>SUB 20-60Hz</span>
          <span>BASS 120Hz</span>
          <span>MID 1kHz</span>
          <span>PRESENCE 4kHz</span>
          <span>AIR 16kHz</span>
        </div>

        {/* Canvas Display */}
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Visualizer Mode Selection Tabs */}
      {showControls && (
        <div className="flex items-center justify-between text-xs px-1">
          <span className="text-[10px] text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" /> FFT Real-Time Spectrum
          </span>

          <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-xl border border-slate-800/80">
            <button
              onClick={() => setMode('bars')}
              title="10-Band Multi-Spectrum Bars with Peak-Hold"
              className={`px-2 py-1 rounded-lg text-[10px] font-medium flex items-center gap-1 transition ${
                mode === 'bars'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="w-3 h-3" />
              <span>Bars</span>
            </button>

            <button
              onClick={() => setMode('wave')}
              title="Time-Domain Oscilloscope Waveform"
              className={`px-2 py-1 rounded-lg text-[10px] font-medium flex items-center gap-1 transition ${
                mode === 'wave'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Activity className="w-3 h-3" />
              <span>Wave</span>
            </button>

            <button
              onClick={() => setMode('mirror')}
              title="Mirror Dual-Channel Spectrum"
              className={`px-2 py-1 rounded-lg text-[10px] font-medium flex items-center gap-1 transition ${
                mode === 'mirror'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Waves className="w-3 h-3" />
              <span>Mirror</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
