import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  age: number;
}

interface MouseTrailProps {
  isDarkMode: boolean;
  color: string; // RGB string like "236, 72, 153"
  size: number;
}

const MouseTrail: React.FC<MouseTrailProps> = ({ isDarkMode, color, size }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Point[]>([]);
  const frameRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', updateSize);
    updateSize();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      // Increase density by adding interpolated points
      const lastPoint = pointsRef.current[pointsRef.current.length - 1];
      if (lastPoint) {
        const dx = e.clientX - lastPoint.x;
        const dy = e.clientY - lastPoint.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const steps = Math.max(1, Math.floor(dist / 2)); // Add a point every 2 pixels
        
        for (let i = 0; i < steps; i++) {
          pointsRef.current.push({
            x: lastPoint.x + (dx * (i + 1)) / steps,
            y: lastPoint.y + (dy * (i + 1)) / steps,
            age: 0
          });
        }
      } else {
        pointsRef.current.push({
          x: e.clientX,
          y: e.clientY,
          age: 0
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      if (!ctx || !canvas) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const trailColor = color; 

      // Draw Cursor Dot
      ctx.beginPath();
      ctx.arc(mouseRef.current.x, mouseRef.current.y, size / 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${trailColor})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = `rgb(${trailColor})`;
      ctx.fill();
      ctx.shadowBlur = 0; // Reset shadow for trail

      // Trail settings
      const maxAge = 40; // Longer tail

      // Update and draw points
      ctx.beginPath();
      for (let i = pointsRef.current.length - 1; i >= 0; i--) {
        const point = pointsRef.current[i];
        point.age++;

        if (point.age >= maxAge) {
          pointsRef.current.splice(i, 1);
          continue;
        }

        const opacity = (1 - point.age / maxAge) * 0.6;
        const currentSize = (1 - point.age / maxAge) * size;

        ctx.beginPath();
        ctx.arc(point.x, point.y, currentSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${trailColor}, ${opacity})`;
        ctx.fill();
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, [isDarkMode, color, size]);

  return (
    <canvas 
      ref={canvasRef} 
      className="pointer-events-none fixed inset-0 z-50 mix-blend-screen"
    />
  );
};

export default MouseTrail;