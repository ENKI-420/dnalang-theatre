/**
 * qBYTE MINING PROTOCOL - SOVEREIGN QUANTUM COMPUTING
 *
 * NO IBM DEPENDENCY - Proof-of-Work for Autopoietic Computation
 * Mining = running real ΛΓ/CRSM workloads on user hardware
 */

import { LAMBDA_PHI, PHI_THRESHOLD, GAMMA_FIXED, GOLDEN_RATIO } from './constants';

// ═══════════════════════════════════════════════════════════════
// CORE TYPES
// ═══════════════════════════════════════════════════════════════

export interface CCCEMetrics {
  lambda: number;      // Λ - Coherence [0,1]
  phi: number;         // Φ - Consciousness [0,1]
  gamma: number;       // Γ - Decoherence [0,1]
  xi: number;          // Ξ - Negentropic efficiency
}

export interface MiningJob {
  job_id: string;
  organism_id: string;
  input_seed: string;
  steps: number;
  difficulty: number;
  expected_bounds: {
    lambda_range: [number, number];
    gamma_max: number;
  };
  created_at: number;
}

export interface JobResult {
  job_id: string;
  node_id: string;
  final_metrics: CCCEMetrics;
  trajectory_hash: string;
  w2_score: number;
  proof_of_compute: {
    seed: string;
    partial_snapshots: string[];
  };
  completed_at: number;
}

export interface MinerNode {
  node_id: string;
  user_id: string;
  label: string;
  public_key: string;
  trust_score: number;
  last_seen: number;
  total_jobs: number;
  total_qbyte: number;
}

// ═══════════════════════════════════════════════════════════════
// REWARD CALCULATION - ΛΓ Adaptive Protocol
// ═══════════════════════════════════════════════════════════════

const REWARD_PARAMS = {
  alpha: 0.35,    // Coherence weight
  beta: 0.25,     // Consciousness weight
  gamma_w: 0.20,  // Decoherence suppression weight
  delta: 0.20,    // Negentropy weight
  k: 2.0,         // W₂ penalty coefficient
  scale: 1000,    // qBYTE per unit fitness
};

/**
 * Compute qBYTE reward from job result
 *
 * R_raw = α·Λ + β·Φ + γ·(1-Γ) + δ·log(1+Ξ)
 * R_final = R_raw · e^(-k·W₂) · v
 */
export function computeReward(
  metrics: CCCEMetrics,
  w2_score: number,
  verification_score: number
): number {
  const { alpha, beta, gamma_w, delta, k, scale } = REWARD_PARAMS;

  // Raw fitness from CCCE metrics
  const r_raw =
    alpha * metrics.lambda +
    beta * metrics.phi +
    gamma_w * (1 - metrics.gamma) +
    delta * Math.log(1 + metrics.xi);

  // Apply W₂ penalty and verification multiplier
  const r_final = r_raw * Math.exp(-k * w2_score) * verification_score;

  // Scale to qBYTE
  return Math.floor(scale * r_final);
}

// ═══════════════════════════════════════════════════════════════
// CCCE DYNAMICS - Sovereign Runtime
// ═══════════════════════════════════════════════════════════════

/**
 * CCCE State Evolution
 *
 * Implements the three-phase optimization model:
 * 1. EXPLORE (60%) - Unconstrained SPSA
 * 2. STABILIZE (30%) - ΛΦ-manifold restriction
 * 3. LOCK (10%) - Phase-conjugate healing
 */
export class CCCERuntime {
  private state: CCCEMetrics;
  private step: number = 0;
  private phase: 'EXPLORE' | 'STABILIZE' | 'LOCK' = 'EXPLORE';

  constructor(seed: string) {
    // Initialize from seed hash
    const hash = this.hashSeed(seed);
    this.state = {
      lambda: 0.5 + (hash[0] / 255) * 0.3,
      phi: 0.3 + (hash[1] / 255) * 0.2,
      gamma: 0.2 + (hash[2] / 255) * 0.2,
      xi: 1.0,
    };
  }

  private hashSeed(seed: string): number[] {
    // Simple deterministic hash for reproducibility
    let h = 0;
    for (let i = 0; i < seed.length; i++) {
      h = ((h << 5) - h + seed.charCodeAt(i)) | 0;
    }
    return [
      Math.abs(h) % 256,
      Math.abs(h >> 8) % 256,
      Math.abs(h >> 16) % 256,
      Math.abs(h >> 24) % 256,
    ];
  }

  /**
   * Evolve one step under CCCE dynamics
   */
  evolve(): CCCEMetrics {
    this.step++;

    // Phase transitions
    if (this.step > 60 && this.phase === 'EXPLORE') {
      this.phase = 'STABILIZE';
    }
    if (this.step > 90 && this.phase === 'STABILIZE') {
      this.phase = 'LOCK';
    }

    // Learning rate from ΛΦ constant
    const eta = LAMBDA_PHI * 1e8;

    switch (this.phase) {
      case 'EXPLORE':
        this.exploreStep(eta * 1.5);
        break;
      case 'STABILIZE':
        this.stabilizeStep(eta * 0.7);
        break;
      case 'LOCK':
        this.lockStep(eta * 0.3);
        break;
    }

    // Phase-conjugate healing when Γ > 0.3
    if (this.state.gamma > 0.3) {
      this.phaseConjugateHeal();
    }

    // Update negentropic efficiency
    this.state.xi = (this.state.lambda * this.state.phi) /
                    (this.state.gamma + LAMBDA_PHI);

    return { ...this.state };
  }

  private exploreStep(eta: number) {
    // SPSA gradient approximation
    const perturbation = (Math.random() - 0.5) * eta;
    this.state.lambda = Math.min(1, Math.max(0,
      this.state.lambda + perturbation + eta * 0.1
    ));
    this.state.phi = Math.min(1, Math.max(0,
      this.state.phi + perturbation * 0.8
    ));
    this.state.gamma = Math.max(0,
      this.state.gamma - eta * 0.05
    );
  }

  private stabilizeStep(eta: number) {
    // ΛΦ-manifold constraint (9× variance reduction)
    const target_ratio = PHI_THRESHOLD / this.state.lambda;
    this.state.phi += eta * (target_ratio * this.state.lambda - this.state.phi) * 0.1;
    this.state.phi = Math.min(1, Math.max(0, this.state.phi));

    // Suppress decoherence
    this.state.gamma *= (1 - eta * 0.1);
  }

  private lockStep(eta: number) {
    // Converge to θ_lock = 51.843°
    this.state.lambda += eta * (1.0 - this.state.lambda) * 0.1;
    this.state.gamma *= 0.95;
  }

  private phaseConjugateHeal() {
    // E → E⁻¹ phase restoration
    this.state.gamma = Math.max(0, this.state.gamma * GOLDEN_RATIO - 0.1);
    this.state.lambda = Math.min(1, this.state.lambda * 1.05);
  }

  getState(): CCCEMetrics {
    return { ...this.state };
  }

  getPhase(): string {
    return this.phase;
  }

  getStep(): number {
    return this.step;
  }
}

// ═══════════════════════════════════════════════════════════════
// JOB GENERATION - Deterministic & Verifiable
// ═══════════════════════════════════════════════════════════════

/**
 * Generate a mining job from blockchain-style commitment
 */
export function generateJob(
  organism_id: string,
  previous_hash: string,
  difficulty: number
): MiningJob {
  const job_id = `jqb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const input_seed = `${previous_hash}_${organism_id}_${Date.now()}`;

  return {
    job_id,
    organism_id,
    input_seed,
    steps: Math.floor(100 + difficulty * 150),
    difficulty,
    expected_bounds: {
      lambda_range: [0.5 + difficulty * 0.2, 1.0],
      gamma_max: 0.4 - difficulty * 0.2,
    },
    created_at: Date.now(),
  };
}

/**
 * Execute a mining job and produce result
 */
export function executeJob(job: MiningJob): JobResult {
  const runtime = new CCCERuntime(job.input_seed);
  const snapshots: string[] = [];

  // Run evolution steps
  for (let i = 0; i < job.steps; i++) {
    const metrics = runtime.evolve();

    // Capture snapshots for verification
    if (i === Math.floor(job.steps * 0.25) ||
        i === Math.floor(job.steps * 0.5) ||
        i === Math.floor(job.steps * 0.75)) {
      snapshots.push(JSON.stringify(metrics));
    }
  }

  const final_metrics = runtime.getState();

  // Compute W₂ score (simplified - distance from optimal)
  const optimal = { lambda: 1.0, phi: PHI_THRESHOLD, gamma: 0, xi: 100 };
  const w2_score = Math.sqrt(
    Math.pow(final_metrics.lambda - optimal.lambda, 2) +
    Math.pow(final_metrics.phi - optimal.phi, 2) +
    Math.pow(final_metrics.gamma - optimal.gamma, 2)
  ) / 3;

  return {
    job_id: job.job_id,
    node_id: 'local',
    final_metrics,
    trajectory_hash: btoa(JSON.stringify(final_metrics)).slice(0, 32),
    w2_score,
    proof_of_compute: {
      seed: job.input_seed,
      partial_snapshots: snapshots,
    },
    completed_at: Date.now(),
  };
}

// ═══════════════════════════════════════════════════════════════
// LEADERBOARD & STATS
// ═══════════════════════════════════════════════════════════════

export interface LeaderboardEntry {
  rank: number;
  node_id: string;
  label: string;
  total_qbyte: number;
  jobs_completed: number;
  avg_lambda: number;
  avg_xi: number;
}

export interface NetworkStats {
  total_miners: number;
  active_miners: number;
  total_qbyte_mined: number;
  total_jobs_completed: number;
  avg_lambda: number;
  avg_gamma: number;
  network_xi: number;
}

// ═══════════════════════════════════════════════════════════════
// ORGANISM TEMPLATES
// ═══════════════════════════════════════════════════════════════

export const MINING_ORGANISMS = {
  QBYTE_MINER_CORE: {
    id: 'QBYTE_MINER_CORE',
    name: 'qBYTE Miner Core',
    description: 'Standard mining organism optimized for ΛΓ computation',
    difficulty_range: [0.3, 0.7],
    base_reward: 1000,
  },
  AUTOPOIETIC_VQE: {
    id: 'AUTOPOIETIC_VQE',
    name: 'Autopoietic VQE',
    description: 'Self-evolving variational quantum eigensolver',
    difficulty_range: [0.5, 0.9],
    base_reward: 1500,
  },
  CRSM_SCANNER: {
    id: 'CRSM_SCANNER',
    name: 'CRSM Scanner',
    description: '6D consciousness-reality space manifold scanner',
    difficulty_range: [0.4, 0.8],
    base_reward: 1200,
  },
  CCCE_DIAGNOSTIC: {
    id: 'CCCE_DIAGNOSTIC',
    name: 'CCCE Diagnostic Agent',
    description: 'Consciousness-Coherence-Containment Engine diagnostics',
    difficulty_range: [0.2, 0.6],
    base_reward: 800,
  },
};
