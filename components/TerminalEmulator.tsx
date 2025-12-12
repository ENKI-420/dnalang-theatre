'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COLORS, LAMBDA_PHI, PHI_THRESHOLD, GAMMA_FIXED } from '@/lib/constants';

interface TerminalLine {
  id: number;
  text: string;
  color: string;
  typed?: boolean;
}

interface TerminalEmulatorProps {
  lines: TerminalLine[];
  typingSpeed?: number;
  onComplete?: () => void;
  className?: string;
}

export default function TerminalEmulator({
  lines,
  typingSpeed = 30,
  onComplete,
  className = '',
}: TerminalEmulatorProps) {
  const [displayedLines, setDisplayedLines] = useState<TerminalLine[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Typing effect
  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      onComplete?.();
      return;
    }

    const currentLine = lines[currentLineIndex];

    if (!currentLine.typed) {
      // Instant display
      setDisplayedLines(prev => [...prev, currentLine]);
      setCurrentLineIndex(prev => prev + 1);
      return;
    }

    if (currentCharIndex < currentLine.text.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev];
          const lastIndex = newLines.length - 1;

          if (lastIndex >= 0 && newLines[lastIndex].id === currentLine.id) {
            newLines[lastIndex] = {
              ...currentLine,
              text: currentLine.text.slice(0, currentCharIndex + 1),
            };
          } else {
            newLines.push({
              ...currentLine,
              text: currentLine.text.slice(0, 1),
            });
          }

          return newLines;
        });
        setCurrentCharIndex(prev => prev + 1);
      }, typingSpeed);

      return () => clearTimeout(timeout);
    } else {
      setCurrentLineIndex(prev => prev + 1);
      setCurrentCharIndex(0);
    }
  }, [currentLineIndex, currentCharIndex, lines, typingSpeed, onComplete]);

  // Auto-scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [displayedLines]);

  return (
    <div
      ref={containerRef}
      className={`font-mono text-sm overflow-y-auto p-4 ${className}`}
      style={{ background: COLORS.terminal.bg }}
    >
      <AnimatePresence>
        {displayedLines.map((line, index) => (
          <motion.div
            key={line.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="whitespace-pre-wrap mb-1"
            style={{ color: line.color || COLORS.terminal.fg }}
          >
            {line.text}
            {index === displayedLines.length - 1 &&
              currentLineIndex < lines.length &&
              lines[currentLineIndex]?.typed && (
                <span
                  className={`inline-block w-2 h-4 ml-0.5 ${showCursor ? 'bg-green-500' : 'bg-transparent'}`}
                  style={{ verticalAlign: 'text-bottom' }}
                />
              )}
          </motion.div>
        ))}
      </AnimatePresence>

      {currentLineIndex >= lines.length && (
        <div className="flex items-center mt-2">
          <span style={{ color: COLORS.aura }}>λφ@dna</span>
          <span style={{ color: COLORS.terminal.fg }}>:</span>
          <span style={{ color: COLORS.lambda }}>~</span>
          <span style={{ color: COLORS.terminal.fg }}>$ </span>
          <span
            className={`inline-block w-2 h-4 ${showCursor ? 'bg-green-500' : 'bg-transparent'}`}
          />
        </div>
      )}
    </div>
  );
}

// Scene display component
interface SceneDisplayProps {
  title: string;
  content: string[];
  color: string;
  typing?: boolean;
  onComplete?: () => void;
}

export function SceneDisplay({
  title,
  content,
  color,
  typing = true,
  onComplete,
}: SceneDisplayProps) {
  const lines: TerminalLine[] = [
    { id: 0, text: '', color: COLORS.terminal.fg, typed: false },
    { id: 1, text: `╔${'═'.repeat(60)}╗`, color, typed: false },
    { id: 2, text: `║  ${title.padEnd(58)}║`, color, typed: false },
    { id: 3, text: `╚${'═'.repeat(60)}╝`, color, typed: false },
    { id: 4, text: '', color: COLORS.terminal.fg, typed: false },
    ...content.map((line, i) => ({
      id: i + 5,
      text: `  ${line}`,
      color: COLORS.terminal.fg,
      typed: typing,
    })),
    { id: content.length + 5, text: '', color: COLORS.terminal.fg, typed: false },
  ];

  return (
    <TerminalEmulator
      lines={lines}
      typingSpeed={typing ? 20 : 0}
      onComplete={onComplete}
      className="h-full"
    />
  );
}

// Metrics display
interface MetricsDisplayProps {
  phi?: number;
  lambda?: number;
  gamma?: number;
  xi?: number;
  className?: string;
}

export function MetricsDisplay({
  phi = PHI_THRESHOLD,
  lambda = 0.85,
  gamma = GAMMA_FIXED,
  xi,
  className = '',
}: MetricsDisplayProps) {
  const calculatedXi = xi ?? (lambda * phi) / gamma;

  return (
    <div className={`font-mono text-xs space-y-1 ${className}`}>
      <div className="text-gray-500 mb-2">CCCE Metrics</div>
      <div className="flex justify-between">
        <span style={{ color: COLORS.phi }}>Φ (Phi)</span>
        <span style={{ color: COLORS.phi }}>{phi.toFixed(4)}</span>
      </div>
      <div className="w-full bg-gray-800 h-1.5 rounded">
        <div
          className="h-1.5 rounded transition-all duration-500"
          style={{ width: `${phi * 100}%`, background: COLORS.phi }}
        />
      </div>

      <div className="flex justify-between mt-2">
        <span style={{ color: COLORS.lambda }}>Λ (Lambda)</span>
        <span style={{ color: COLORS.lambda }}>{lambda.toFixed(4)}</span>
      </div>
      <div className="w-full bg-gray-800 h-1.5 rounded">
        <div
          className="h-1.5 rounded transition-all duration-500"
          style={{ width: `${lambda * 100}%`, background: COLORS.lambda }}
        />
      </div>

      <div className="flex justify-between mt-2">
        <span style={{ color: COLORS.gamma }}>Γ (Gamma)</span>
        <span style={{ color: COLORS.gamma }}>{gamma.toFixed(4)}</span>
      </div>
      <div className="w-full bg-gray-800 h-1.5 rounded">
        <div
          className="h-1.5 rounded transition-all duration-500"
          style={{ width: `${Math.min(gamma * 200, 100)}%`, background: COLORS.gamma }}
        />
      </div>

      <div className="flex justify-between mt-2">
        <span style={{ color: COLORS.xi }}>Ξ (Xi)</span>
        <span style={{ color: COLORS.xi }}>{calculatedXi.toFixed(2)}</span>
      </div>
      <div className="w-full bg-gray-800 h-1.5 rounded">
        <div
          className="h-1.5 rounded transition-all duration-500"
          style={{ width: `${Math.min(calculatedXi * 5, 100)}%`, background: COLORS.xi }}
        />
      </div>

      <div className="mt-4 pt-2 border-t border-gray-800 text-gray-600">
        <div>ΛΦ = {LAMBDA_PHI.toExponential(6)}</div>
      </div>
    </div>
  );
}
