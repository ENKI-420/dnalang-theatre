'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { DNA_CHARS, MATRIX_CHARS, COLORS } from '@/lib/constants';

interface RainDrop {
  x: number;
  y: number;
  speed: number;
  chars: string[];
  opacity: number;
}

interface MatrixRainProps {
  active?: boolean;
  charSet?: 'dna' | 'matrix' | 'mixed';
  density?: number;
  color?: string;
  className?: string;
}

export default function MatrixRain({
  active = true,
  charSet = 'dna',
  density = 0.03,
  color = COLORS.phi,
  className = '',
}: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropsRef = useRef<RainDrop[]>([]);
  const animationRef = useRef<number>();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const getChars = useCallback(() => {
    switch (charSet) {
      case 'matrix':
        return MATRIX_CHARS;
      case 'mixed':
        return [...DNA_CHARS, ...MATRIX_CHARS.slice(0, 10)];
      default:
        return DNA_CHARS;
    }
  }, [charSet]);

  const chars = getChars();

  const createDrop = useCallback((width: number): RainDrop => {
    const length = Math.floor(Math.random() * 15) + 5;
    return {
      x: Math.floor(Math.random() * (width / 14)) * 14,
      y: -length * 20,
      speed: Math.random() * 3 + 2,
      chars: Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]),
      opacity: Math.random() * 0.5 + 0.5,
    };
  }, [chars]);

  useEffect(() => {
    const updateDimensions = () => {
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active || dimensions.width === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    const columns = Math.floor(dimensions.width / 14);

    // Initialize drops
    dropsRef.current = Array.from({ length: Math.floor(columns * density * 10) }, () =>
      createDrop(dimensions.width)
    );

    const draw = () => {
      // Fade effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = '14px "IBM Plex Mono", monospace';

      dropsRef.current.forEach((drop, index) => {
        drop.chars.forEach((char, i) => {
          const y = drop.y + i * 20;
          if (y > 0 && y < canvas.height) {
            // Head is brightest
            if (i === 0) {
              ctx.fillStyle = '#ffffff';
              ctx.shadowColor = color;
              ctx.shadowBlur = 10;
            } else if (i < 3) {
              ctx.fillStyle = color;
              ctx.shadowColor = color;
              ctx.shadowBlur = 5;
            } else {
              const fade = 1 - (i / drop.chars.length) * 0.7;
              ctx.fillStyle = `rgba(0, 255, 0, ${fade * drop.opacity})`;
              ctx.shadowBlur = 0;
            }

            ctx.fillText(char, drop.x, y);
          }
        });

        // Update position
        drop.y += drop.speed;

        // Randomly change a character
        if (Math.random() < 0.05) {
          const idx = Math.floor(Math.random() * drop.chars.length);
          drop.chars[idx] = chars[Math.floor(Math.random() * chars.length)];
        }

        // Reset if off screen
        if (drop.y - drop.chars.length * 20 > canvas.height) {
          dropsRef.current[index] = createDrop(dimensions.width);
        }
      });

      // Spawn new drops occasionally
      if (Math.random() < density) {
        dropsRef.current.push(createDrop(dimensions.width));
      }

      // Limit total drops
      if (dropsRef.current.length > columns * 2) {
        dropsRef.current = dropsRef.current.slice(-columns * 2);
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [active, dimensions, density, color, chars, createDrop]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 ${className}`}
      style={{ width: '100%', height: '100%' }}
    />
  );
}
