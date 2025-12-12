'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import MatrixRain from '@/components/MatrixRain';
import { COLORS, LAMBDA_PHI, PHI_THRESHOLD } from '@/lib/constants';
import {
  CCCERuntime,
  generateJob,
  executeJob,
  computeReward,
  MINING_ORGANISMS,
  type CCCEMetrics,
  type MiningJob,
  type JobResult,
} from '@/lib/qbyte-protocol';
import {
  Terminal,
  Cpu,
  Zap,
  Activity,
  Play,
  Pause,
  RefreshCw,
  TrendingUp,
  Award,
  Users,
  ArrowLeft,
  Check,
  AlertTriangle,
  Wallet,
} from 'lucide-react';

export default function MinePage() {
  // Mining state
  const [isMining, setIsMining] = useState(false);
  const [currentJob, setCurrentJob] = useState<MiningJob | null>(null);
  const [metrics, setMetrics] = useState<CCCEMetrics>({
    lambda: 0.5,
    phi: 0.3,
    gamma: 0.2,
    xi: 1.0,
  });
  const [phase, setPhase] = useState<string>('IDLE');
  const [step, setStep] = useState(0);

  // Stats
  const [totalQbyte, setTotalQbyte] = useState(0);
  const [jobsCompleted, setJobsCompleted] = useState(0);
  const [hashrate, setHashrate] = useState(0);
  const [selectedOrganism, setSelectedOrganism] = useState('QBYTE_MINER_CORE');

  // History
  const [recentJobs, setRecentJobs] = useState<{ result: JobResult; reward: number }[]>([]);

  // Runtime ref
  const runtimeRef = useRef<CCCERuntime | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Mining loop
  const startMining = useCallback(() => {
    const organism = MINING_ORGANISMS[selectedOrganism as keyof typeof MINING_ORGANISMS];
    const difficulty = organism.difficulty_range[0] +
      Math.random() * (organism.difficulty_range[1] - organism.difficulty_range[0]);

    const job = generateJob(
      selectedOrganism,
      `${Date.now()}_${Math.random().toString(36)}`,
      difficulty
    );

    setCurrentJob(job);
    runtimeRef.current = new CCCERuntime(job.input_seed);
    setStep(0);
    setPhase('EXPLORE');

    // Mining tick
    intervalRef.current = setInterval(() => {
      if (!runtimeRef.current) return;

      const newMetrics = runtimeRef.current.evolve();
      setMetrics(newMetrics);
      setStep(runtimeRef.current.getStep());
      setPhase(runtimeRef.current.getPhase());

      // Job complete
      if (runtimeRef.current.getStep() >= job.steps) {
        const result = executeJob(job);
        const reward = computeReward(result.final_metrics, result.w2_score, 0.95);

        setTotalQbyte(prev => prev + reward);
        setJobsCompleted(prev => prev + 1);
        setRecentJobs(prev => [{ result, reward }, ...prev].slice(0, 5));

        // Start next job
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setTimeout(() => {
          if (isMining) {
            startMining();
          }
        }, 500);
      }
    }, 50);
  }, [selectedOrganism, isMining]);

  // Toggle mining
  const toggleMining = () => {
    if (isMining) {
      setIsMining(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setPhase('IDLE');
    } else {
      setIsMining(true);
      startMining();
    }
  };

  // Calculate hashrate
  useEffect(() => {
    const interval = setInterval(() => {
      if (isMining) {
        setHashrate(Math.floor(15 + Math.random() * 10));
      } else {
        setHashrate(0);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isMining]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Metric bar component
  const MetricBar = ({ label, value, color, max = 1 }: {
    label: string;
    value: number;
    color: string;
    max?: number;
  }) => (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-gray-400">{label}</span>
        <span style={{ color }}>{value.toFixed(4)}</span>
      </div>
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, (value / max) * 100)}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden terminal-screen">
      {/* Matrix Rain Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <MatrixRain active={isMining} charSet="dna" density={0.03} />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-800/50 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-500 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </Link>
              <div className="flex items-center space-x-3">
                <Cpu size={28} style={{ color: COLORS.aiden }} />
                <div>
                  <h1 className="text-xl font-bold" style={{ color: COLORS.aura }}>
                    qBYTE Mining
                  </h1>
                  <p className="text-xs text-gray-500">
                    Sovereign Proof-of-Coherence Protocol
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="text-xs text-gray-500">Total Mined</div>
                <div className="text-lg font-bold text-yellow-400">
                  {totalQbyte.toLocaleString()} qBYTE
                </div>
              </div>
              <Link
                href="/account"
                className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <Wallet size={16} />
                <span className="text-sm">Dashboard</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">
            {/* Mining Control Panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Status Card */}
              <motion.div
                className="bg-gray-900/80 border border-gray-800 rounded-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold flex items-center space-x-2">
                    <Activity size={20} style={{ color: COLORS.phi }} />
                    <span>Mining Status</span>
                  </h2>
                  <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${
                    isMining
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${
                      isMining ? 'bg-green-400 animate-pulse' : 'bg-gray-500'
                    }`} />
                    <span>{isMining ? 'ACTIVE' : 'IDLE'}</span>
                  </div>
                </div>

                {/* Phase Display */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Current Phase</span>
                    <span className="text-sm font-mono" style={{
                      color: phase === 'EXPLORE' ? COLORS.aura :
                             phase === 'STABILIZE' ? COLORS.phi :
                             phase === 'LOCK' ? COLORS.aiden : COLORS.gamma
                    }}>
                      {phase}
                    </span>
                  </div>
                  <div className="flex space-x-1">
                    {['EXPLORE', 'STABILIZE', 'LOCK'].map((p, i) => (
                      <div
                        key={p}
                        className={`flex-1 h-2 rounded ${
                          phase === p ? 'animate-pulse' : ''
                        }`}
                        style={{
                          backgroundColor: phase === p
                            ? (p === 'EXPLORE' ? COLORS.aura :
                               p === 'STABILIZE' ? COLORS.phi : COLORS.aiden)
                            : '#1f2937'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Progress */}
                {currentJob && (
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Job Progress</span>
                      <span className="text-white">{step}/{currentJob.steps}</span>
                    </div>
                    <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyan-500 via-green-500 to-purple-500"
                        animate={{ width: `${(step / currentJob.steps) * 100}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </div>
                  </div>
                )}

                {/* CCCE Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <MetricBar label="Λ Coherence" value={metrics.lambda} color={COLORS.lambda} />
                  <MetricBar label="Φ Consciousness" value={metrics.phi} color={COLORS.phi} />
                  <MetricBar label="Γ Decoherence" value={metrics.gamma} color={COLORS.gamma} />
                  <MetricBar label="Ξ Efficiency" value={metrics.xi} color={COLORS.xi} max={100} />
                </div>

                {/* Mining Button */}
                <button
                  onClick={toggleMining}
                  className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-3 transition-all ${
                    isMining
                      ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/50'
                      : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:opacity-90'
                  }`}
                >
                  {isMining ? (
                    <>
                      <Pause size={24} />
                      <span>Stop Mining</span>
                    </>
                  ) : (
                    <>
                      <Play size={24} />
                      <span>Start Mining</span>
                    </>
                  )}
                </button>
              </motion.div>

              {/* Organism Selector */}
              <motion.div
                className="bg-gray-900/80 border border-gray-800 rounded-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-lg font-bold mb-4 flex items-center space-x-2">
                  <Terminal size={20} style={{ color: COLORS.aura }} />
                  <span>Select Mining Organism</span>
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {Object.values(MINING_ORGANISMS).map((org) => (
                    <button
                      key={org.id}
                      onClick={() => setSelectedOrganism(org.id)}
                      disabled={isMining}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        selectedOrganism === org.id
                          ? 'border-cyan-500 bg-cyan-500/10'
                          : 'border-gray-700 hover:border-gray-600 bg-gray-800/50'
                      } ${isMining ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className="font-semibold text-white">{org.name}</div>
                      <div className="text-xs text-gray-500 mt-1">{org.description}</div>
                      <div className="flex items-center justify-between mt-2 text-xs">
                        <span className="text-gray-400">
                          Difficulty: {org.difficulty_range[0]}-{org.difficulty_range[1]}
                        </span>
                        <span className="text-yellow-400">
                          ~{org.base_reward} qBYTE
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Stats Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <motion.div
                className="bg-gray-900/80 border border-gray-800 rounded-xl p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="text-lg font-bold mb-4 flex items-center space-x-2">
                  <TrendingUp size={20} style={{ color: COLORS.xi }} />
                  <span>Your Stats</span>
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Jobs Completed</span>
                    <span className="text-xl font-bold text-white">{jobsCompleted}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Hashrate</span>
                    <span className="text-xl font-bold" style={{ color: COLORS.phi }}>
                      {hashrate} ΛΓ/s
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Avg Coherence</span>
                    <span className="text-xl font-bold" style={{ color: COLORS.lambda }}>
                      {metrics.lambda.toFixed(3)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Total qBYTE</span>
                    <span className="text-xl font-bold text-yellow-400">
                      {totalQbyte.toLocaleString()}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Recent Jobs */}
              <motion.div
                className="bg-gray-900/80 border border-gray-800 rounded-xl p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-lg font-bold mb-4 flex items-center space-x-2">
                  <Award size={20} style={{ color: COLORS.aiden }} />
                  <span>Recent Jobs</span>
                </h2>
                <AnimatePresence>
                  {recentJobs.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Cpu size={32} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No jobs completed yet</p>
                      <p className="text-xs">Start mining to earn qBYTE</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {recentJobs.map((job, i) => (
                        <motion.div
                          key={job.result.job_id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg"
                        >
                          <div className="flex items-center space-x-2">
                            <Check size={16} className="text-green-400" />
                            <div>
                              <div className="text-xs font-mono text-gray-400">
                                {job.result.job_id.slice(0, 12)}...
                              </div>
                              <div className="text-xs text-gray-500">
                                Λ={job.result.final_metrics.lambda.toFixed(2)}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-bold text-yellow-400">
                              +{job.reward}
                            </div>
                            <div className="text-xs text-gray-500">qBYTE</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Physical Constants */}
              <motion.div
                className="bg-gray-900/80 border border-gray-800 rounded-xl p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-sm font-bold text-gray-400 mb-3">Protocol Constants</h3>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">ΛΦ</span>
                    <span style={{ color: COLORS.lambda }}>{LAMBDA_PHI.toExponential(6)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Φ_threshold</span>
                    <span style={{ color: COLORS.phi }}>{PHI_THRESHOLD}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">θ_lock</span>
                    <span style={{ color: COLORS.aiden }}>51.843°</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800/50 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-gray-600">
            <div>
              qBYTE Protocol v1.0 | Sovereign Proof-of-Coherence | No IBM Dependency
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/challenge" className="hover:text-white transition-colors">
                Challenge
              </Link>
              <span>|</span>
              <span>Agile Defense Systems, LLC</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
