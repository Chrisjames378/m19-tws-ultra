import React, { useEffect, useRef } from 'react';
import { audioEngine } from '../audio/audioEngine';

interface AudioVisualizerProps {
  isPlaying: boolean;
  color?: string;
  barsCount?: number;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isPlaying,
  color = '#22d3ee',
  barsCount = 24
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const analyser = audioEngine.getAnalyser();
    const dataArray = analyser ? new Uint8Array(analyser.frequencyBinCount) : new Uint8Array(32);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isPlaying) {
        if (analyser) {
          analyser.getByteFrequencyData(dataArray);
        }

        const barWidth = (canvas.width / barsCount) * 0.7;
        const gap = (canvas.width - barWidth * barsCount) / (barsCount - 1);

        for (let i = 0; i < barsCount; i++) {
          // If real audio data exists, use it, else synthesize smooth wave
          let val = 0;
          if (analyser && dataArray[i]) {
            val = (dataArray[i % dataArray.length] / 255) * canvas.height;
          } else {
            const time = Date.now() * 0.005;
            val = (Math.sin(time + i * 0.4) * 0.5 + 0.5) * (canvas.height * 0.8) + canvas.height * 0.15;
          }

          const h = Math.max(4, val);
          const x = i * (barWidth + gap);
          const y = canvas.height - h;

          const gradient = ctx.createLinearGradient(0, y, 0, canvas.height);
          gradient.addColorStop(0, color);
          gradient.addColorStop(1, '#083344');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, h, 3);
          ctx.fill();
        }
      } else {
        // Idle flat bars
        const barWidth = (canvas.width / barsCount) * 0.7;
        const gap = (canvas.width - barWidth * barsCount) / (barsCount - 1);
        ctx.fillStyle = '#1e293b';

        for (let i = 0; i < barsCount; i++) {
          const x = i * (barWidth + gap);
          const h = 4;
          const y = canvas.height - h;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, h, 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, color, barsCount]);

  return (
    <div className="w-full h-12 flex items-center justify-center bg-slate-950/80 rounded-xl border border-slate-800/80 px-2 py-1 overflow-hidden">
      <canvas
        ref={canvasRef}
        width={280}
        height={40}
        className="w-full h-full"
      />
    </div>
  );
};
