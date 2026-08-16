import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Eq10Bands } from '../types';
import { audioEngine } from '../audio/audioEngine';

interface EqCurveCanvasProps {
  bands: Eq10Bands;
  onUpdateBand: (bandKey: keyof Eq10Bands, val: number) => void;
  showHarmanTarget: boolean;
  isBypassed: boolean;
}

const FREQS = [
  { key: 'hz32' as keyof Eq10Bands, freq: 32, label: '32Hz' },
  { key: 'hz64' as keyof Eq10Bands, freq: 64, label: '64Hz' },
  { key: 'hz125' as keyof Eq10Bands, freq: 125, label: '125Hz' },
  { key: 'hz250' as keyof Eq10Bands, freq: 250, label: '250Hz' },
  { key: 'hz500' as keyof Eq10Bands, freq: 500, label: '500Hz' },
  { key: 'hz1k' as keyof Eq10Bands, freq: 1000, label: '1kHz' },
  { key: 'hz2k' as keyof Eq10Bands, freq: 2000, label: '2kHz' },
  { key: 'hz4k' as keyof Eq10Bands, freq: 4000, label: '4kHz' },
  { key: 'hz8k' as keyof Eq10Bands, freq: 8000, label: '8kHz' },
  { key: 'hz16k' as keyof Eq10Bands, freq: 16000, label: '16kHz' },
];

// Harman 2024 Target Response Curve reference values for earbuds
const HARMAN_TARGET = [5.5, 4.8, 3.2, 0.5, -0.5, 0.0, 3.5, 4.2, 2.0, -1.5];

export const EqCurveCanvas: React.FC<EqCurveCanvasProps> = ({
  bands,
  onUpdateBand,
  showHarmanTarget,
  isBypassed,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeDragIndex, setActiveDragIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Mapping dB (-12 to +12) to Y coordinate
  const dbToY = (db: number, height: number, padTop = 24, padBottom = 24) => {
    const usableH = height - padTop - padBottom;
    const clamped = Math.max(-12, Math.min(12, db));
    // +12 is at padTop, -12 is at height - padBottom, 0 is at center
    const normalized = (12 - clamped) / 24; // 0 (top) to 1 (bottom)
    return padTop + normalized * usableH;
  };

  const yToDb = (y: number, height: number, padTop = 24, padBottom = 24) => {
    const usableH = height - padTop - padBottom;
    const normalized = (y - padTop) / usableH;
    const db = 12 - normalized * 24;
    return Math.round(Math.max(-12, Math.min(12, db)) * 2) / 2; // 0.5 dB steps
  };

  const getXForIndex = (index: number, width: number, padLeft = 28, padRight = 28) => {
    const usableW = width - padLeft - padRight;
    return padLeft + (index / (FREQS.length - 1)) * usableW;
  };

  // Render loop
  useEffect(() => {
    let animationFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const padTop = 24;
      const padBottom = 26;
      const padLeft = 32;
      const padRight = 32;

      // 1. Draw Real-time FFT Audio Spectrum in background
      const analyser = audioEngine.getAnalyser();
      if (analyser) {
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);

        const usableW = width - padLeft - padRight;
        const barCount = 48;
        const barWidth = usableW / barCount - 1.5;

        for (let i = 0; i < barCount; i++) {
          const binIndex = Math.floor((i / barCount) * (bufferLength * 0.7));
          const value = dataArray[binIndex] || 0;
          const barHeight = (value / 255) * (height - padTop - padBottom) * 0.75;
          const x = padLeft + i * (barWidth + 1.5);
          const y = height - padBottom - barHeight;

          const grad = ctx.createLinearGradient(0, height - padBottom, 0, y);
          grad.addColorStop(0, 'rgba(6, 182, 212, 0.03)');
          grad.addColorStop(0.6, 'rgba(6, 182, 212, 0.12)');
          grad.addColorStop(1, 'rgba(168, 85, 247, 0.25)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, barHeight, [2, 2, 0, 0]);
          ctx.fill();
        }
      }

      // 2. Draw dB Horizontal Grid Lines (-12, -6, 0, +6, +12 dB)
      const dbMarks = [12, 6, 0, -6, -12];
      dbMarks.forEach((db) => {
        const y = dbToY(db, height, padTop, padBottom);

        ctx.strokeStyle = db === 0 ? 'rgba(148, 163, 184, 0.25)' : 'rgba(51, 65, 85, 0.35)';
        ctx.lineWidth = db === 0 ? 1.5 : 1;
        if (db !== 0) ctx.setLineDash([3, 4]);
        else ctx.setLineDash([]);

        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(width - padRight, y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Label
        ctx.fillStyle = db === 0 ? 'rgba(148, 163, 184, 0.7)' : 'rgba(100, 116, 139, 0.5)';
        ctx.font = '9px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${db > 0 ? `+${db}` : db}dB`, padLeft - 6, y + 3);
      });

      // 3. Draw Vertical Frequency Guide Lines & Labels
      FREQS.forEach((freqObj, idx) => {
        const x = getXForIndex(idx, width, padLeft, padRight);

        ctx.strokeStyle = 'rgba(51, 65, 85, 0.25)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 4]);
        ctx.beginPath();
        ctx.moveTo(x, padTop);
        ctx.lineTo(x, height - padBottom);
        ctx.stroke();
        ctx.setLineDash([]);

        // Freq label at bottom
        ctx.fillStyle = 'rgba(148, 163, 184, 0.65)';
        ctx.font = '9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(freqObj.label, x, height - 8);
      });

      // 4. Draw Harman Target Reference Curve if enabled
      if (showHarmanTarget) {
        ctx.strokeStyle = 'rgba(234, 179, 8, 0.45)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();

        const points = HARMAN_TARGET.map((db, idx) => ({
          x: getXForIndex(idx, width, padLeft, padRight),
          y: dbToY(db, height, padTop, padBottom),
        }));

        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 0; i < points.length - 1; i++) {
          const xc = (points[i].x + points[i + 1].x) / 2;
          const yc = (points[i].y + points[i + 1].y) / 2;
          ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
        }
        ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Target badge
        ctx.fillStyle = 'rgba(234, 179, 8, 0.8)';
        ctx.font = '8px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('• Harman 2024 Target', padLeft + 6, padTop + 10);
      }

      // 5. Calculate Spline Points for Active EQ curve
      const points = FREQS.map((freqObj, idx) => {
        const db = isBypassed ? 0 : bands[freqObj.key];
        return {
          x: getXForIndex(idx, width, padLeft, padRight),
          y: dbToY(db, height, padTop, padBottom),
          db,
          freq: freqObj.label,
        };
      });

      // 6. Draw Glow Filled Gradient Under Curve
      const fillGradient = ctx.createLinearGradient(0, padTop, 0, height - padBottom);
      if (isBypassed) {
        fillGradient.addColorStop(0, 'rgba(100, 116, 139, 0.15)');
        fillGradient.addColorStop(1, 'rgba(100, 116, 139, 0.01)');
      } else {
        fillGradient.addColorStop(0, 'rgba(6, 182, 212, 0.35)');
        fillGradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.20)');
        fillGradient.addColorStop(1, 'rgba(147, 51, 234, 0.02)');
      }

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      // Smooth Catmull-Rom or Cardinal Spline curve through all points
      for (let i = 0; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);

      // Close polygon to bottom
      ctx.lineTo(points[points.length - 1].x, height - padBottom);
      ctx.lineTo(points[0].x, height - padBottom);
      ctx.closePath();
      ctx.fillStyle = fillGradient;
      ctx.fill();

      // 7. Draw High-Resolution Glowing Spline Line
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 0; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);

      ctx.strokeStyle = isBypassed ? '#64748b' : '#22d3ee';
      ctx.lineWidth = 3;
      ctx.shadowColor = isBypassed ? 'transparent' : 'rgba(6, 182, 212, 0.7)';
      ctx.shadowBlur = isBypassed ? 0 : 12;
      ctx.stroke();
      ctx.shadowBlur = 0; // reset shadow

      // 8. Draw Draggable Interactive Control Nodes on each band
      points.forEach((pt, idx) => {
        const isHovered = hoveredIndex === idx;
        const isDragging = activeDragIndex === idx;
        const radius = isDragging ? 7 : isHovered ? 6 : 4.5;

        // Outer Glow Ring
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius + (isDragging ? 4 : isHovered ? 3 : 0), 0, Math.PI * 2);
        ctx.fillStyle = isBypassed
          ? 'rgba(100, 116, 139, 0.2)'
          : isDragging
          ? 'rgba(6, 182, 212, 0.45)'
          : 'rgba(6, 182, 212, 0.2)';
        ctx.fill();

        // Inner Solid Node
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isBypassed
          ? '#94a3b8'
          : pt.db > 0
          ? '#22d3ee'
          : pt.db < 0
          ? '#f43f5e'
          : '#e2e8f0';
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Tooltip badge on hover or drag
        if (isHovered || isDragging) {
          const text = `${pt.freq}: ${pt.db > 0 ? `+${pt.db}` : pt.db} dB`;
          ctx.font = 'bold 10px sans-serif';
          const textWidth = ctx.measureText(text).width;
          const badgeY = Math.max(padTop + 14, pt.y - 16);

          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.strokeStyle = 'rgba(6, 182, 212, 0.8)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(pt.x - textWidth / 2 - 6, badgeY - 12, textWidth + 12, 18, 4);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#38bdf8';
          ctx.textAlign = 'center';
          ctx.fillText(text, pt.x, badgeY);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [bands, hoveredIndex, activeDragIndex, showHarmanTarget, isBypassed]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        canvasRef.current.width = rect.width;
        canvasRef.current.height = rect.height;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Pointer & Touch interactions
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isBypassed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const padLeft = 32;
    const padRight = 32;

    // Find nearest band
    let nearestIdx = 0;
    let minDistance = Infinity;

    FREQS.forEach((_, idx) => {
      const nodeX = getXForIndex(idx, canvas.width, padLeft, padRight);
      const dist = Math.abs(x - nodeX);
      if (dist < minDistance) {
        minDistance = dist;
        nearestIdx = idx;
      }
    });

    if (minDistance < 35) {
      setActiveDragIndex(nearestIdx);
      const newDb = yToDb(y, canvas.height);
      onUpdateBand(FREQS[nearestIdx].key, newDb);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeDragIndex !== null && !isBypassed) {
      const newDb = yToDb(y, canvas.height);
      onUpdateBand(FREQS[activeDragIndex].key, newDb);
    } else {
      // Check for hover
      const padLeft = 32;
      const padRight = 32;
      let found: number | null = null;
      FREQS.forEach((_, idx) => {
        const nodeX = getXForIndex(idx, canvas.width, padLeft, padRight);
        const nodeY = dbToY(bands[FREQS[idx].key], canvas.height);
        const dist = Math.hypot(x - nodeX, y - nodeY);
        if (dist < 18) {
          found = idx;
        }
      });
      setHoveredIndex(found);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setActiveDragIndex(null);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch (_) {}
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-52 relative rounded-2xl bg-gradient-to-b from-slate-950/90 to-slate-900/90 border border-cyan-950/60 overflow-hidden shadow-inner touch-none"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="w-full h-full cursor-crosshair block"
      />
      {isBypassed && (
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-mono font-bold text-slate-300 shadow-xl tracking-wider">
            EQ BYPASSED (FLAT 0 dB)
          </span>
        </div>
      )}
    </div>
  );
};
