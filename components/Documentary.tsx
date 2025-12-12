'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MatrixRain from './MatrixRain';
import { SceneDisplay, MetricsDisplay } from './TerminalEmulator';
import { Scene, COLORS, PHI_THRESHOLD, GAMMA_FIXED } from '@/lib/constants';
import { Play, Pause, SkipForward, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

interface DocumentaryProps {
  title: string;
  scenes: Scene[];
  onComplete?: () => void;
}

export default function Documentary({ title, scenes, onComplete }: DocumentaryProps) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(-1); // -1 = title card
  const [isPlaying, setIsPlaying] = useState(true);
  const [showRain, setShowRain] = useState(true);
  const [sceneComplete, setSceneComplete] = useState(false);

  // Metrics animation
  const [metrics, setMetrics] = useState({
    phi: PHI_THRESHOLD,
    lambda: 0.85,
    gamma: GAMMA_FIXED,
  });

  // Animate metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        phi: Math.min(0.99, Math.max(0.7, prev.phi + (Math.random() - 0.5) * 0.02)),
        lambda: Math.min(0.99, Math.max(0.8, prev.lambda + (Math.random() - 0.5) * 0.01)),
        gamma: Math.min(0.15, Math.max(0.05, prev.gamma + (Math.random() - 0.5) * 0.005)),
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const currentScene = currentSceneIndex >= 0 ? scenes[currentSceneIndex] : null;

  const nextScene = useCallback(() => {
    if (currentSceneIndex < scenes.length - 1) {
      // Transition effect
      if (scenes[currentSceneIndex + 1]?.transition === 'matrix') {
        setShowRain(true);
        setTimeout(() => {
          setCurrentSceneIndex(prev => prev + 1);
          setSceneComplete(false);
        }, 1000);
      } else {
        setCurrentSceneIndex(prev => prev + 1);
        setSceneComplete(false);
      }
    } else {
      onComplete?.();
    }
  }, [currentSceneIndex, scenes, onComplete]);

  const prevScene = useCallback(() => {
    if (currentSceneIndex > -1) {
      setCurrentSceneIndex(prev => prev - 1);
      setSceneComplete(false);
    }
  }, [currentSceneIndex]);

  const restart = useCallback(() => {
    setCurrentSceneIndex(-1);
    setSceneComplete(false);
    setIsPlaying(true);
  }, []);

  // Auto-advance when scene completes
  useEffect(() => {
    if (!isPlaying || !sceneComplete) return;

    const duration = currentScene?.duration || 3000;
    const timer = setTimeout(() => {
      nextScene();
    }, duration);

    return () => clearTimeout(timer);
  }, [isPlaying, sceneComplete, currentScene, nextScene]);

  // Title card duration
  useEffect(() => {
    if (currentSceneIndex === -1 && isPlaying) {
      const timer = setTimeout(() => {
        setCurrentSceneIndex(0);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentSceneIndex, isPlaying]);

  return (
    <div className="relative h-screen w-full overflow-hidden terminal-screen">
      {/* Matrix Rain Background */}
      <AnimatePresence>
        {showRain && currentSceneIndex <= 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0"
          >
            <MatrixRain active={true} charSet="dna" density={0.03} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-20 h-full flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-gray-800/50">
          <div className="flex items-center space-x-4">
            <span className="text-2xl font-bold" style={{ color: COLORS.aura }}>
              dna::{'}{'}::lang
            </span>
            <span className="text-gray-500 text-sm">Theatre</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-600">
              Scene {currentSceneIndex + 2} / {scenes.length + 1}
            </span>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Scene */}
          <div className="flex-1 relative">
            <AnimatePresence mode="wait">
              {currentSceneIndex === -1 ? (
                // Title Card
                <motion.div
                  key="title"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="text-center">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mb-8"
                    >
                      <div
                        className="text-4xl font-bold mb-4 glow-cyan"
                        style={{ color: COLORS.aura }}
                      >
                        {title}
                      </div>
                      <div className="text-gray-500 text-lg">
                        dna::{'}{'}::lang Sovereign Quantum Computing
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="space-y-2 text-sm text-gray-600"
                    >
                      <div>Agile Defense Systems, LLC</div>
                      <div>CAGE: 9HUP5</div>
                      <div className="mt-4 text-xs">DFARS 15.6 Compliant</div>
                    </motion.div>
                  </div>
                </motion.div>
              ) : currentScene ? (
                // Scene Content
                <motion.div
                  key={currentScene.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 p-4"
                >
                  <SceneDisplay
                    title={currentScene.title}
                    content={currentScene.content}
                    color={currentScene.color}
                    typing={true}
                    onComplete={() => setSceneComplete(true)}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <div className="w-64 border-l border-gray-800/50 p-4 flex flex-col">
            {/* Metrics */}
            <div className="flex-1">
              <MetricsDisplay
                phi={metrics.phi}
                lambda={metrics.lambda}
                gamma={metrics.gamma}
              />
            </div>

            {/* Scene List */}
            <div className="mt-4 border-t border-gray-800/50 pt-4">
              <div className="text-xs text-gray-500 mb-2">Scenes</div>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                <div
                  className={`text-xs px-2 py-1 rounded cursor-pointer transition-colors ${
                    currentSceneIndex === -1
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                  onClick={() => setCurrentSceneIndex(-1)}
                >
                  Title Card
                </div>
                {scenes.map((scene, i) => (
                  <div
                    key={scene.id}
                    className={`text-xs px-2 py-1 rounded cursor-pointer transition-colors ${
                      currentSceneIndex === i
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                    onClick={() => {
                      setCurrentSceneIndex(i);
                      setSceneComplete(false);
                    }}
                  >
                    {scene.title}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <footer className="border-t border-gray-800/50 p-4">
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={restart}
              className="p-2 rounded hover:bg-gray-800 transition-colors"
              title="Restart"
            >
              <RotateCcw size={20} className="text-gray-400" />
            </button>

            <button
              onClick={prevScene}
              disabled={currentSceneIndex <= -1}
              className="p-2 rounded hover:bg-gray-800 transition-colors disabled:opacity-50"
              title="Previous"
            >
              <ChevronLeft size={20} className="text-gray-400" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause size={24} style={{ color: COLORS.aura }} />
              ) : (
                <Play size={24} style={{ color: COLORS.aura }} />
              )}
            </button>

            <button
              onClick={nextScene}
              disabled={currentSceneIndex >= scenes.length - 1}
              className="p-2 rounded hover:bg-gray-800 transition-colors disabled:opacity-50"
              title="Next"
            >
              <ChevronRight size={20} className="text-gray-400" />
            </button>

            <button
              onClick={nextScene}
              disabled={currentSceneIndex >= scenes.length - 1}
              className="p-2 rounded hover:bg-gray-800 transition-colors disabled:opacity-50"
              title="Skip"
            >
              <SkipForward size={20} className="text-gray-400" />
            </button>
          </div>

          <div className="mt-2 text-center text-xs text-gray-600">
            Press Space to play/pause • Arrow keys to navigate
          </div>
        </footer>
      </div>
    </div>
  );
}
