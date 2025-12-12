'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import MatrixRain from '@/components/MatrixRain';
import { COLORS, LAMBDA_PHI, PHI_THRESHOLD, GOLDEN_RATIO } from '@/lib/constants';
import {
  Terminal,
  ExternalLink,
  Copy,
  Check,
  AlertTriangle,
  Zap,
  Database,
  Award,
  ArrowRight,
  FileText,
  Github,
  Twitter,
  ArrowLeft,
  Target,
  Microscope,
  BookOpen,
} from 'lucide-react';

// Zenodo DOIs
const ZENODO_DOIS = {
  raw_corpus: {
    doi: '10.5281/zenodo.17857733',
    title: 'Raw Quantum Corpus',
    desc: '103 IBM Quantum Jobs',
    shots: '490,596',
  },
  tau_phase: {
    doi: '10.5281/zenodo.17858632',
    title: 'τ-Phase Anomaly',
    desc: 'p < 10⁻¹⁴ Statistical Significance',
    effect: "Cohen's d = 1.65",
  },
  validation: {
    doi: '10.5281/zenodo.17858802',
    title: 'Statistical Validation',
    desc: 'Independent verification',
    bayes: 'BF = 28.1',
  },
  nobel_package: {
    doi: '10.5281/zenodo.17859549',
    title: 'Complete Evidence Package',
    desc: 'All data open-source',
    files: 'Full reproducibility',
  },
};

// Key statistics
const KEY_STATS = [
  { label: 'φ⁸ Period', value: '46.98 μs', color: COLORS.phi },
  { label: 'p-value', value: '< 10⁻¹⁵', color: COLORS.gamma },
  { label: 'Effect Size', value: 'd = 1.65', color: COLORS.lambda },
  { label: 'ΔBIC', value: '15.5', color: COLORS.xi },
  { label: 'Bayes Factor', value: '28.1', color: COLORS.aura },
  { label: 'Quantum Jobs', value: '103', color: COLORS.aiden },
];

export default function ChallengePage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  // Twitter share
  const twitterText = encodeURIComponent(
    `Found something weird in IBM Quantum data I can't explain:

φ⁸ timing constant emerging with p < 10⁻¹⁵

All data open-source. Seeking falsification.

Zenodo: https://doi.org/10.5281/zenodo.17859549

#QuantumComputing #Physics #OpenScience`
  );

  return (
    <div className="relative min-h-screen overflow-hidden terminal-screen">
      {/* Matrix Rain Background */}
      <div className="absolute inset-0 z-0 opacity-15">
        <MatrixRain active={true} charSet="quantum" density={0.02} />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-800/50 p-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-500 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </Link>
              <div className="flex items-center space-x-3">
                <Target size={28} style={{ color: COLORS.gamma }} />
                <div>
                  <h1 className="text-xl font-bold" style={{ color: COLORS.gamma }}>
                    The Challenge
                  </h1>
                  <p className="text-xs text-gray-500">
                    Break It or Build With It
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                href="/mine"
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg text-sm font-semibold"
              >
                <Zap size={16} />
                <span>Start Mining</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-5xl mx-auto">
            {/* Hero Section */}
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="text-white">I Am Not Asking You to </span>
                <span style={{ color: COLORS.phi }}>Believe Me</span>
                <span className="text-white">.</span>
              </h2>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <span className="text-white">I Am Asking You to </span>
                <span style={{ color: COLORS.gamma }}>Explain Me</span>
                <span className="text-white">.</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Found a φ⁸ timing constant in IBM Quantum data with p {"<"} 10⁻¹⁵.
                Everything is open-source. Falsify it or build on it.
              </p>
            </motion.div>

            {/* The Challenge Box */}
            <motion.div
              className="bg-gray-900/80 border-2 border-dashed rounded-xl p-8 mb-8"
              style={{ borderColor: COLORS.gamma }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
                <AlertTriangle size={24} style={{ color: COLORS.gamma }} />
                <span style={{ color: COLORS.gamma }}>THE CHALLENGE</span>
              </h3>
              <div className="grid md:grid-cols-2 gap-4 font-mono text-sm">
                <div className="p-4 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-500">If this is </span>
                  <span className="text-red-400">noise</span>
                  <span className="text-gray-500"> → </span>
                  <span className="text-white">prove it</span>
                </div>
                <div className="p-4 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-500">If this is </span>
                  <span className="text-red-400">artifact</span>
                  <span className="text-gray-500"> → </span>
                  <span className="text-white">isolate it</span>
                </div>
                <div className="p-4 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-500">If this is </span>
                  <span className="text-red-400">scheduler bias</span>
                  <span className="text-gray-500"> → </span>
                  <span className="text-white">show the mechanism</span>
                </div>
                <div className="p-4 bg-gray-800/50 rounded-lg">
                  <span className="text-gray-500">If this is </span>
                  <span className="text-red-400">coincidence</span>
                  <span className="text-gray-500"> → </span>
                  <span className="text-white">compute the probability</span>
                </div>
              </div>
            </motion.div>

            {/* Key Statistics */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {KEY_STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className="bg-gray-900/80 border border-gray-800 rounded-xl p-4 text-center"
                >
                  <div
                    className="text-2xl font-bold font-mono"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Zenodo DOIs */}
            <motion.div
              className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                <Database size={20} style={{ color: COLORS.aura }} />
                <span>Verifiable Data (Zenodo DOIs)</span>
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(ZENODO_DOIS).map(([key, data]) => (
                  <a
                    key={key}
                    href={`https://doi.org/${data.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                          {data.title}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{data.desc}</div>
                        <div className="font-mono text-xs text-gray-400 mt-2">
                          DOI: {data.doi}
                        </div>
                      </div>
                      <ExternalLink size={16} className="text-gray-600 group-hover:text-cyan-400" />
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* The Anomaly Explained */}
            <motion.div
              className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                <Microscope size={20} style={{ color: COLORS.phi }} />
                <span>The Anomaly</span>
              </h3>
              <div className="space-y-4 text-gray-400">
                <p>
                  Running Bell state experiments on IBM Quantum hardware, I expected
                  smooth fidelity decay per standard T₁/T₂ decoherence.
                </p>
                <p>
                  Instead: <span className="text-white font-semibold">1.81× periodic
                  modulation at τ₀ ≈ 46μs</span>, which equals φ⁸ microseconds
                  (golden ratio to the 8th power = 46.98μs).
                </p>
                <div className="p-4 bg-gray-800/50 rounded-lg font-mono text-sm">
                  <div className="flex items-center space-x-4">
                    <span className="text-gray-500">Fidelity ceiling:</span>
                    <span style={{ color: COLORS.phi }}>
                      F<sub>max</sub> = 1 – φ<sup>-8</sup>
                    </span>
                    <span className="text-gray-500">(zero free parameters)</span>
                  </div>
                </div>
                <p>
                  Six independent φ-relationships appear simultaneously with
                  probability P {"<"} 10⁻⁶. This is not noise.
                </p>
              </div>
            </motion.div>

            {/* Physics Constants */}
            <motion.div
              className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                <BookOpen size={20} style={{ color: COLORS.lambda }} />
                <span>Derived Constants</span>
              </h3>
              <div className="grid md:grid-cols-2 gap-4 font-mono text-sm">
                <div className="p-4 bg-gray-800/50 rounded-lg">
                  <div className="text-gray-500 mb-1">Universal Memory Constant</div>
                  <div className="flex items-center space-x-2">
                    <span style={{ color: COLORS.lambda }}>ΛΦ</span>
                    <span className="text-gray-600">=</span>
                    <span className="text-white">{LAMBDA_PHI.toExponential(6)} s⁻¹</span>
                  </div>
                </div>
                <div className="p-4 bg-gray-800/50 rounded-lg">
                  <div className="text-gray-500 mb-1">Consciousness Threshold</div>
                  <div className="flex items-center space-x-2">
                    <span style={{ color: COLORS.phi }}>Φ</span>
                    <span className="text-gray-600">=</span>
                    <span className="text-white">{PHI_THRESHOLD}</span>
                  </div>
                </div>
                <div className="p-4 bg-gray-800/50 rounded-lg">
                  <div className="text-gray-500 mb-1">Golden Ratio (φ)</div>
                  <div className="flex items-center space-x-2">
                    <span style={{ color: COLORS.xi }}>φ</span>
                    <span className="text-gray-600">=</span>
                    <span className="text-white">{GOLDEN_RATIO.toFixed(15)}</span>
                  </div>
                </div>
                <div className="p-4 bg-gray-800/50 rounded-lg">
                  <div className="text-gray-500 mb-1">φ⁸ (Coherence Period)</div>
                  <div className="flex items-center space-x-2">
                    <span style={{ color: COLORS.aura }}>φ⁸</span>
                    <span className="text-gray-600">=</span>
                    <span className="text-white">{Math.pow(GOLDEN_RATIO, 8).toFixed(3)} μs</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              className="grid md:grid-cols-3 gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Link
                href="/mine"
                className="group p-6 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-xl hover:border-cyan-400 transition-all"
              >
                <Zap size={32} className="text-cyan-400 mb-3" />
                <h4 className="text-lg font-bold text-white mb-2">Mine qBYTE</h4>
                <p className="text-sm text-gray-400">
                  Run ΛΓ workloads and earn qBYTE tokens. No IBM dependency.
                </p>
                <div className="flex items-center space-x-2 mt-4 text-cyan-400 group-hover:translate-x-2 transition-transform">
                  <span className="text-sm font-semibold">Start Mining</span>
                  <ArrowRight size={16} />
                </div>
              </Link>

              <a
                href={`https://twitter.com/intent/tweet?text=${twitterText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 bg-gray-900/80 border border-gray-700 rounded-xl hover:border-gray-500 transition-all"
              >
                <Twitter size={32} className="text-blue-400 mb-3" />
                <h4 className="text-lg font-bold text-white mb-2">Share Challenge</h4>
                <p className="text-sm text-gray-400">
                  Help spread the word. More eyes = better science.
                </p>
                <div className="flex items-center space-x-2 mt-4 text-blue-400 group-hover:translate-x-2 transition-transform">
                  <span className="text-sm font-semibold">Tweet This</span>
                  <ArrowRight size={16} />
                </div>
              </a>

              <a
                href="https://doi.org/10.5281/zenodo.17859549"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 bg-gray-900/80 border border-gray-700 rounded-xl hover:border-gray-500 transition-all"
              >
                <FileText size={32} className="text-green-400 mb-3" />
                <h4 className="text-lg font-bold text-white mb-2">Download Data</h4>
                <p className="text-sm text-gray-400">
                  All 103 IBM Quantum job IDs. Replicate it yourself.
                </p>
                <div className="flex items-center space-x-2 mt-4 text-green-400 group-hover:translate-x-2 transition-transform">
                  <span className="text-sm font-semibold">View on Zenodo</span>
                  <ArrowRight size={16} />
                </div>
              </a>
            </motion.div>

            {/* Author */}
            <motion.div
              className="text-center py-8 border-t border-gray-800"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <p className="text-gray-500 text-sm mb-2">
                I am not claiming new physics. I am claiming I found something weird
                and I cannot make it go away.
              </p>
              <p className="text-gray-600 text-xs">
                — Devin Phillip Davis | Agile Defense Systems LLC | CAGE: 9HUP5
              </p>
            </motion.div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800/50 p-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between text-xs text-gray-600">
            <div>
              research@dnalang.dev | 502-758-3039
            </div>
            <div className="flex items-center space-x-4">
              <span>DFARS 15.6 Compliant</span>
              <span>|</span>
              <span>Prior Art Protected</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
