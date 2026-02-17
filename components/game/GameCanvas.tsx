import React, { useRef, useEffect } from 'react';
import { GamePhase } from '../../types';
import { Rocket } from 'lucide-react';

interface GameCanvasProps {
  phase: GamePhase;
  multiplier: number;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ phase, multiplier }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offsetRef = useRef(0);
  const requestRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle Resize
    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };
    window.addEventListener('resize', resize);
    resize();

    const drawGrid = (offset: number) => {
      if (!ctx || !canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      
      // Clear
      ctx.fillStyle = '#0b0512'; // Deep background
      ctx.fillRect(0, 0, w, h);

      // Create Gradient for floor fade
      const gradient = ctx.createLinearGradient(0, h / 2, 0, h);
      gradient.addColorStop(0, 'rgba(189, 0, 255, 0)');
      gradient.addColorStop(0.2, 'rgba(189, 0, 255, 0.1)');
      gradient.addColorStop(1, 'rgba(189, 0, 255, 0.4)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, h/2, w, h/2);

      // Perspective Grid Settings
      const horizonY = h * 0.4;
      const gridSize = 40;
      const speed = phase === GamePhase.RUNNING ? 2 * (1 + (multiplier - 1) * 0.5) : 0.5;
      
      ctx.strokeStyle = 'rgba(189, 0, 255, 0.3)';
      ctx.lineWidth = 1;

      ctx.beginPath();

      // Vertical perspective lines
      const centerX = w / 2;
      for (let i = -20; i <= 20; i++) {
        const x = centerX + (i * gridSize * 2); 
        ctx.moveTo(centerX, horizonY);
        // Fan out
        ctx.lineTo(x + (i * 100), h);
      }

      // Horizontal moving lines
      const timeOffset = (offset * speed) % gridSize;
      for (let y = horizonY; y < h; y += (gridSize * (y/horizonY * 0.5))) {
         // Simple linear simulation for horizontal lines moving down
         // In a real 3D projection this would be logarithmic, but this suffices for the "vibe"
      }
      
      // Draw simulated horizontal lines
      let currentY = horizonY;
      let gap = 10;
      while(currentY < h) {
         const yPos = currentY + (timeOffset * (currentY/h)); 
         if (yPos > horizonY && yPos < h) {
            ctx.moveTo(0, yPos);
            ctx.lineTo(w, yPos);
         }
         gap *= 1.1; // Increase gap as we get closer
         currentY += gap;
      }

      ctx.stroke();

      // Draw Stars/Particles in background
      if (phase === GamePhase.RUNNING) {
        ctx.fillStyle = '#fff';
        for(let i=0; i<20; i++) {
            const x = Math.random() * w;
            const y = Math.random() * horizonY;
            ctx.globalAlpha = Math.random();
            ctx.fillRect(x, y, 1, 1);
        }
        ctx.globalAlpha = 1;
      }
    };

    const animate = (time: number) => {
      if (phase === GamePhase.RUNNING) {
        offsetRef.current += 1;
      } else if (phase === GamePhase.IDLE) {
        offsetRef.current += 0.2;
      }
      
      drawGrid(offsetRef.current);
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [phase, multiplier]);

  // Rocket calculations
  // If running, rocket shakes a bit and has a tail
  const isCrashed = phase === GamePhase.CRASHED;
  const isRunning = phase === GamePhase.RUNNING;

  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl border border-white/5 bg-background shadow-inner">
      <canvas ref={canvasRef} className="absolute inset-0 block" />
      
      {/* Rocket Container */}
      <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ${
        isRunning ? 'animate-pulse' : ''
      }`}>
        <div className={`relative ${isRunning ? 'animate-bounce' : ''}`}>
           {/* Trail Effect */}
           {isRunning && (
             <div className="absolute right-full top-1/2 -translate-y-1/2 w-32 h-8 bg-gradient-to-r from-transparent to-blue-400 opacity-50 blur-md transform -translate-x-2" />
           )}
           
           {/* Rocket Icon */}
           <div className={`transform rotate-45 transition-all duration-300 ${isCrashed ? 'scale-0 opacity-0' : 'scale-100'}`}>
              <Rocket 
                size={64} 
                className={`text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] fill-indigo-500`} 
              />
           </div>

           {/* Engine Glow */}
           {!isCrashed && (
             <div className="absolute top-1/2 left-0 -translate-x-2 -translate-y-1/2 w-4 h-4 bg-orange-500 rounded-full blur-sm animate-ping" />
           )}
        </div>
      </div>

      {/* Explosion Effect */}
      {isCrashed && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-red-500 rounded-full blur-2xl animate-ping opacity-50 absolute"></div>
            <div className="text-red-500 font-black text-6xl font-orbitron drop-shadow-[0_0_20px_rgba(255,0,0,0.8)] animate-bounce">
                CRASHED
            </div>
        </div>
      )}

      {/* Multiplier Text */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 text-center z-10">
        {!isCrashed && (
            <>
                <div className="text-sm text-gray-400 font-bold tracking-widest uppercase mb-2">Current Payout</div>
                <div className={`text-6xl md:text-8xl font-black font-orbitron tracking-tighter tabular-nums transition-colors duration-200 ${
                    multiplier > 2 ? 'text-secondary drop-shadow-[0_0_20px_rgba(0,255,157,0.5)]' : 'text-white'
                }`}>
                {multiplier.toFixed(2)}x
                </div>
            </>
        )}
        {isCrashed && (
            <div className="mt-32 text-4xl md:text-5xl font-black font-orbitron text-red-500">
                {multiplier.toFixed(2)}x
            </div>
        )}
      </div>

    </div>
  );
};