/**
 * In-Memory Job Store
 *
 * Replace with proper database (Postgres/Supabase) for production
 */

import { CCCEMetrics } from './qbyte-protocol';

export interface MiningJob {
  job_id: string;
  organism_id: string;  // Handle like "AUTOPOIETIC_VQE_CORE@1.0.0"
  input_seed: string;
  steps: number;
  difficulty: number;
  expected_bounds: {
    lambda_range: [number, number];
    gamma_max: number;
  };
  status: 'queued' | 'assigned' | 'completed' | 'failed';
  assigned_node: string | null;
  created_at: number;
  assigned_at: number | null;
  completed_at: number | null;
}

export interface JobResult {
  job_id: string;
  node_id: string;
  final_metrics: CCCEMetrics;
  w2_score: number;
  trajectory_hash: string;
  reward_qbyte: number;
  completed_at: number;
}

export interface NodeBalance {
  node_id: string;
  balance_qbyte: number;
  pending_rewards_qbyte: number;
  total_earned_qbyte: number;
  jobs_completed: number;
}

// In-memory stores
const jobs = new Map<string, MiningJob>();
const results = new Map<string, JobResult>();
const balances = new Map<string, NodeBalance>();

// Job queue - jobs waiting to be assigned
const jobQueue: string[] = [];

// Genesis hash for seed generation
let lastBlockHash = '0x000000000000000000000000000000000000000000000000000000000000dead';

export function getLastBlockHash(): string {
  return lastBlockHash;
}

export function setLastBlockHash(hash: string): void {
  lastBlockHash = hash;
}

export function createJob(job: MiningJob): void {
  jobs.set(job.job_id, job);
  if (job.status === 'queued') {
    jobQueue.push(job.job_id);
  }
}

export function getJob(jobId: string): MiningJob | undefined {
  return jobs.get(jobId);
}

export function getNextJobForNode(nodeId: string): MiningJob | null {
  // Find first queued job
  while (jobQueue.length > 0) {
    const jobId = jobQueue.shift();
    if (!jobId) continue;

    const job = jobs.get(jobId);
    if (!job) continue;

    if (job.status === 'queued') {
      // Assign to this node
      job.status = 'assigned';
      job.assigned_node = nodeId;
      job.assigned_at = Date.now();
      return job;
    }
  }

  return null;
}

export function completeJob(jobId: string, result: JobResult): void {
  const job = jobs.get(jobId);
  if (job) {
    job.status = 'completed';
    job.completed_at = result.completed_at;
  }

  results.set(jobId, result);

  // Update node balance
  const nodeId = result.node_id;
  let balance = balances.get(nodeId);
  if (!balance) {
    balance = {
      node_id: nodeId,
      balance_qbyte: 0,
      pending_rewards_qbyte: 0,
      total_earned_qbyte: 0,
      jobs_completed: 0,
    };
  }

  balance.balance_qbyte += result.reward_qbyte;
  balance.total_earned_qbyte += result.reward_qbyte;
  balance.jobs_completed += 1;

  balances.set(nodeId, balance);

  // Update last block hash with trajectory hash
  lastBlockHash = result.trajectory_hash;
}

export function getNodeBalance(nodeId: string): NodeBalance {
  return balances.get(nodeId) || {
    node_id: nodeId,
    balance_qbyte: 0,
    pending_rewards_qbyte: 0,
    total_earned_qbyte: 0,
    jobs_completed: 0,
  };
}

export function getJobResults(nodeId?: string): JobResult[] {
  const allResults = Array.from(results.values());
  if (nodeId) {
    return allResults.filter(r => r.node_id === nodeId);
  }
  return allResults;
}

export function getQueuedJobCount(): number {
  return jobQueue.length;
}

export function getAllJobs(): MiningJob[] {
  return Array.from(jobs.values());
}

// Seed some initial jobs on module load
export function seedInitialJobs(count: number = 10): void {
  const { pickOrganismForJob, generateJobSeed } = require('./organisms');
  const { v4: uuidv4 } = require('uuid');

  for (let i = 0; i < count; i++) {
    const organism = pickOrganismForJob('mixed');
    const jobId = `jqb_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const difficulty = organism.difficultyRange[0] +
      Math.random() * (organism.difficultyRange[1] - organism.difficultyRange[0]);

    const job: MiningJob = {
      job_id: jobId,
      organism_id: organism.handle,
      input_seed: generateJobSeed(lastBlockHash, organism.id),
      steps: organism.defaultSteps + Math.floor(difficulty * 50),
      difficulty,
      expected_bounds: {
        lambda_range: [0.5 + difficulty * 0.2, 1.0],
        gamma_max: 0.4 - difficulty * 0.2,
      },
      status: 'queued',
      assigned_node: null,
      created_at: Date.now(),
      assigned_at: null,
      completed_at: null,
    };

    createJob(job);
  }

  console.log(`[jobs-store] Seeded ${count} initial jobs`);
}

// Auto-seed on first import
let seeded = false;
export function ensureSeeded(): void {
  if (!seeded) {
    seedInitialJobs(20);
    seeded = true;
  }
}
