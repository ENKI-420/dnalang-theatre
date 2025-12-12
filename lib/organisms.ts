/**
 * Organism Registry - Server-side organism selection
 *
 * Maps organism handles to canonical runtime IDs with versioning
 */

export type OrganismRecord = {
  id: string;           // "AUTOPOIETIC_VQE_CORE"
  handle: string;       // "AUTOPOIETIC_VQE_CORE@1.0.0"
  displayName: string;  // "AUTOPOIETIC_VQE"
  description: string;
  category: string;
  defaultSteps: number;
  difficultyRange: [number, number];
  baseReward: number;
  active: boolean;
};

export const SUPPORTED_ORGANISMS: OrganismRecord[] = [
  {
    id: "QBYTE_MINER_CORE",
    handle: "QBYTE_MINER_CORE@1.0.0",
    displayName: "qBYTE Miner Core",
    description: "Standard mining organism optimized for LG computation",
    category: "miner",
    defaultSteps: 100,
    difficultyRange: [0.3, 0.7],
    baseReward: 1000,
    active: true,
  },
  {
    id: "AUTOPOIETIC_VQE_CORE",
    handle: "AUTOPOIETIC_VQE_CORE@1.0.0",
    displayName: "Autopoietic VQE",
    description: "Self-evolving variational quantum eigensolver with three-phase EXPLORE/STABILIZE/LOCK dynamics",
    category: "vqe",
    defaultSteps: 150,
    difficultyRange: [0.5, 0.9],
    baseReward: 1500,
    active: true,
  },
  {
    id: "CRSM_SCANNER_6D",
    handle: "CRSM_SCANNER_6D@0.1.0",
    displayName: "CRSM 6D Scanner",
    description: "6D consciousness-reality space manifold scanner",
    category: "scanner",
    defaultSteps: 120,
    difficultyRange: [0.4, 0.8],
    baseReward: 1200,
    active: true,
  },
  {
    id: "LAMBDA_GAMMA_STABILIZER",
    handle: "LAMBDA_GAMMA_STABILIZER@0.2.1",
    displayName: "LG Stabilizer",
    description: "Pure Lambda-Gamma stabilization workload for coherence maintenance",
    category: "stabilizer",
    defaultSteps: 80,
    difficultyRange: [0.2, 0.6],
    baseReward: 800,
    active: true,
  },
];

export type OrganismMode = "mixed" | "miner-only" | "vqe-only" | "scanner-only" | "stabilizer-only";

export function pickOrganismForJob(mode: OrganismMode = "mixed"): OrganismRecord {
  const pool = SUPPORTED_ORGANISMS.filter((o) => o.active).filter((o) => {
    if (mode === "miner-only") return o.category === "miner";
    if (mode === "vqe-only") return o.category === "vqe";
    if (mode === "scanner-only") return o.category === "scanner";
    if (mode === "stabilizer-only") return o.category === "stabilizer";
    return true; // mixed
  });

  if (pool.length === 0) {
    throw new Error(`No active organisms match mode=${mode}`);
  }

  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx];
}

export function getOrganismByHandle(handle: string): OrganismRecord | undefined {
  // Try exact match first
  let organism = SUPPORTED_ORGANISMS.find(o => o.handle === handle);
  if (organism) return organism;

  // Try base ID match (without version)
  const baseId = handle.split('@')[0];
  organism = SUPPORTED_ORGANISMS.find(o => o.id === baseId);
  return organism;
}

export function generateJobSeed(previousHash: string, organismId: string): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).slice(2, 10);
  return `${previousHash}_${organismId}_${timestamp}_${random}`;
}
