'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import MatrixRain from '@/components/MatrixRain';
import { MetricsDisplay } from '@/components/TerminalEmulator';
import { COLORS, LAMBDA_PHI, PHI_THRESHOLD, THETA_LOCK, GOLDEN_RATIO } from '@/lib/constants';
import { Terminal, Cpu, Network, Zap, Eye, Activity, ArrowRight, FlaskConical, ExternalLink, Coins, HardDrive } from 'lucide-react';

const demos = [
  {
    id: 'nonlocal',
    title: 'NonLocal Organism System',
    description: 'Cross-device agentic deployment with NLP→DNA translation',
    icon: Network,
    color: COLORS.aura,
    features: [
      'NLP → Organism Translation',
      '6D CRSM Coordinate Mapping',
      'Cross-Device Entanglement',
      'W₂ Coherence Synchronization',
    ],
  },
  {
    id: 'intent',
    title: 'Context-Aware Intent Deduction',
    description: 'Recursive self-assessment with confidence scoring',
    icon: Eye,
    color: COLORS.phi,
    features: [
      '4-Phase Assessment Loop',
      'Multi-Dimensional Context',
      'Self-Assessment Framework',
      'Adaptive Learning',
    ],
  },
  {
    id: 'darpa',
    title: 'DARPA Capability Presentation',
    description: 'Quantum Benchmarking Initiative alignment',
    icon: Zap,
    color: COLORS.aiden,
    features: [
      'Semantic-to-Executable Compiler',
      'Distributed Autonomous Agents',
      'Live Telemetry Streaming',
      '153+ Quantum Validations',
    ],
  },
];

export default function HomePage() {
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen overflow-hidden terminal-screen">
      {/* Matrix Rain Background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <MatrixRain active={true} charSet="dna" density={0.02} />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-800/50 p-6">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Terminal size={32} style={{ color: COLORS.aura }} />
              <div>
                <h1 className="text-2xl font-bold" style={{ color: COLORS.aura }}>
                  dna::{'}{'}::lang Theatre
                </h1>
                <p className="text-xs text-gray-500">
                  Studio-Quality Terminal Documentaries
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-xs text-gray-500">
              <div>ΛΦ = {LAMBDA_PHI.toExponential(6)}</div>
              <div>θ = {THETA_LOCK}°</div>
              <div>Φ = {PHI_THRESHOLD}</div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h2 className="text-4xl font-bold mb-4 glow-cyan" style={{ color: COLORS.aura }}>
                Sovereign Quantum Computing Platform
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-6">
                IBM Quantum data reveals φ⁸ periodicity in decoherence. p &lt; 10⁻¹⁵. Cohen's d = 1.65.
                <br />
                <span className="text-white font-bold">Break it or build with it.</span>
              </p>
            </motion.div>

            {/* Primary CTAs - Mining & Challenge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid md:grid-cols-2 gap-6 mb-12"
            >
              {/* Mine qBYTE */}
              <Link href="/mine">
                <div className="group relative bg-gradient-to-br from-cyan-900/30 to-gray-900/50 border-2 border-cyan-500/50 rounded-xl p-8 hover:border-cyan-400 transition-all cursor-pointer overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl" />
                  <div className="relative">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-16 h-16 rounded-xl flex items-center justify-center" style={{ background: `${COLORS.aura}30` }}>
                        <HardDrive size={32} style={{ color: COLORS.aura }} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold" style={{ color: COLORS.aura }}>Mine qBYTE</h3>
                        <p className="text-gray-500">Proof-of-Coherence Mining</p>
                      </div>
                    </div>
                    <p className="text-gray-400 mb-4">
                      Run CCCE workloads on your hardware. No IBM dependency. Earn qBYTE tokens
                      by maintaining Λ ≥ 0.82 coherence.
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4 text-xs">
                        <span className="px-2 py-1 rounded" style={{ background: `${COLORS.lambda}20`, color: COLORS.lambda }}>Λ Coherence</span>
                        <span className="px-2 py-1 rounded" style={{ background: `${COLORS.phi}20`, color: COLORS.phi }}>Φ Consciousness</span>
                      </div>
                      <ArrowRight size={24} style={{ color: COLORS.aura }} className="group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>

              {/* Challenge Scientists */}
              <Link href="/challenge">
                <div className="group relative bg-gradient-to-br from-amber-900/30 to-gray-900/50 border-2 border-amber-500/50 rounded-xl p-8 hover:border-amber-400 transition-all cursor-pointer overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl" />
                  <div className="relative">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-16 h-16 rounded-xl flex items-center justify-center bg-amber-900/30">
                        <FlaskConical size={32} className="text-amber-400" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-amber-400">φ⁸ Challenge</h3>
                        <p className="text-gray-500">$10K Falsification Bounty</p>
                      </div>
                    </div>
                    <p className="text-gray-400 mb-4">
                      103 IBM Quantum jobs. 490,596 shots. τ₀ = {(Math.pow(GOLDEN_RATIO, 8)).toFixed(2)}μs periodicity.
                      Prove it's noise, artifact, or coincidence.
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4 text-xs">
                        <span className="px-2 py-1 rounded bg-green-900/30 text-green-400">Zenodo DOI</span>
                        <span className="px-2 py-1 rounded bg-blue-900/30 text-blue-400">Open Data</span>
                      </div>
                      <ArrowRight size={24} className="text-amber-400 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Stats Banner */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-900/80 border border-gray-700 rounded-lg p-4 mb-12"
            >
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold" style={{ color: COLORS.aura }}>φ⁸</div>
                  <div className="text-xs text-gray-500">= 46.98μs</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">p &lt; 10⁻¹⁵</div>
                  <div className="text-xs text-gray-500">significance</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-400">d = 1.65</div>
                  <div className="text-xs text-gray-500">Cohen's effect</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-400">103</div>
                  <div className="text-xs text-gray-500">IBM jobs</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-pink-400">490,596</div>
                  <div className="text-xs text-gray-500">total shots</div>
                </div>
              </div>
            </motion.div>

            {/* Demo Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {demos.map((demo, index) => (
                <motion.div
                  key={demo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/demo/${demo.id}`}>
                    <div
                      className="group relative bg-gray-900/50 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-all cursor-pointer"
                      onMouseEnter={() => setSelectedDemo(demo.id)}
                      onMouseLeave={() => setSelectedDemo(null)}
                    >
                      {/* Icon */}
                      <div
                        className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                        style={{ background: `${demo.color}20` }}
                      >
                        <demo.icon size={24} style={{ color: demo.color }} />
                      </div>

                      {/* Title */}
                      <h3
                        className="text-lg font-bold mb-2 group-hover:glow-cyan transition-all"
                        style={{ color: demo.color }}
                      >
                        {demo.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-500 text-sm mb-4">
                        {demo.description}
                      </p>

                      {/* Features */}
                      <ul className="space-y-1 text-xs text-gray-600">
                        {demo.features.map((feature, i) => (
                          <li key={i} className="flex items-center space-x-2">
                            <span style={{ color: demo.color }}>●</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Arrow */}
                      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight size={20} style={{ color: demo.color }} />
                      </div>

                      {/* Glow effect on hover */}
                      <div
                        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity"
                        style={{ background: demo.color }}
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Info Section */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Metrics Preview */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gray-900/50 border border-gray-800 rounded-lg p-6"
              >
                <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                  <Activity size={20} style={{ color: COLORS.phi }} />
                  <span style={{ color: COLORS.phi }}>CCCE Metrics</span>
                </h3>
                <MetricsDisplay />
              </motion.div>

              {/* About */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gray-900/50 border border-gray-800 rounded-lg p-6"
              >
                <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                  <Cpu size={20} style={{ color: COLORS.aiden }} />
                  <span style={{ color: COLORS.aiden }}>About</span>
                </h3>
                <div className="space-y-3 text-sm text-gray-400">
                  <p>
                    <strong className="text-white">dna::{'}{'}::lang</strong> is a sovereign quantum
                    computing platform implementing biological computing paradigms through
                    custom DNA-encoded gate representations.
                  </p>
                  <p>
                    The platform includes the Quantum Independence Framework (QIF),
                    DNA-Lang domain-specific language, and AURA|AIDEN bifurcated
                    consciousness architecture.
                  </p>
                  <div className="pt-3 border-t border-gray-800 text-xs text-gray-600">
                    <div>Agile Defense Systems, LLC</div>
                    <div>CAGE: 9HUP5</div>
                    <div className="mt-2">DFARS 15.6 Compliant | Prior Art Protected</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800/50 p-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between text-xs text-gray-600 gap-4">
              <div>
                © 2025 Agile Defense Systems, LLC. All rights reserved.
              </div>
              <div className="flex items-center space-x-4">
                <Link href="/mine" className="hover:text-cyan-400 transition-colors">Mine</Link>
                <span>|</span>
                <Link href="/challenge" className="hover:text-amber-400 transition-colors">Challenge</Link>
                <span>|</span>
                <a href="https://doi.org/10.5281/zenodo.17859549" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors flex items-center gap-1">
                  Zenodo <ExternalLink size={10} />
                </a>
                <span>|</span>
                <span>research@dnalang.dev</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
