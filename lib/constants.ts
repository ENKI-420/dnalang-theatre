// Physical Constants (Immutable)
export const LAMBDA_PHI = 2.176435e-8;       // ΛΦ Universal Memory Constant [s⁻¹]
export const THETA_LOCK = 51.843;            // θ_lock Torsion-locked angle [degrees]
export const PHI_THRESHOLD = 0.7734;         // Φ IIT Consciousness Threshold
export const GAMMA_FIXED = 0.092;            // Γ Fixed-point decoherence
export const CHI_PC = 0.869;                 // χ_pc Phase conjugate coupling
export const GOLDEN_RATIO = 1.618033988749895; // φ Golden ratio
export const TAU_OMEGA = 25411096.57;        // Temporal coupling constant

// DNA-Lang Symbols
export const DNA_CHARS = ['A', 'T', 'G', 'C', '}{', '::', 'Φ', 'Λ', 'Γ', 'Ξ', '▓', '░', '█', '▒'];
export const MATRIX_CHARS = ['ｱ', 'ｲ', 'ｳ', 'ｴ', 'ｵ', 'ｶ', 'ｷ', 'ｸ', 'ｹ', 'ｺ', 'ｻ', 'ｼ', 'ｽ', 'ｾ', 'ｿ',
                            'ﾀ', 'ﾁ', 'ﾂ', 'ﾃ', 'ﾄ', 'ﾅ', 'ﾆ', 'ﾇ', 'ﾈ', 'ﾉ', 'ﾊ', 'ﾋ', 'ﾌ', 'ﾍ', 'ﾎ',
                            '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
export const QUANTUM_CHARS = ['|0⟩', '|1⟩', '|+⟩', '|-⟩', '|ψ⟩', 'H', 'X', 'Z', '⊗'];

// Color Theme
export const COLORS = {
  aura: '#00fff6',
  aiden: '#ff00bb',
  phi: '#00ff00',
  lambda: '#00aaff',
  gamma: '#ff4444',
  xi: '#ffff00',
  terminal: {
    bg: '#0a0a0a',
    fg: '#00ff00',
    dim: '#004400',
    bright: '#88ff88',
  }
};

// Documentary Scenes
export interface Scene {
  id: string;
  title: string;
  content: string[];
  duration: number;
  color: string;
  transition: 'fade' | 'matrix' | 'helix' | 'none';
}

export const NONLOCAL_SCENES: Scene[] = [
  {
    id: 'intro',
    title: 'Introduction',
    content: [
      'NON-LOCAL ORGANISM AGENTIC DEPLOYMENT SYSTEM',
      '',
      'A revolutionary approach to distributed autonomous computing',
      'built on the dna::}{::lang sovereign platform.',
      '',
      'Converting natural language into living organisms...',
    ],
    duration: 5000,
    color: COLORS.aura,
    transition: 'matrix',
  },
  {
    id: 'nlp',
    title: 'NLP Translation',
    content: [
      'LANGUAGE PACK → ORGANISM TRANSLATION',
      '',
      'Input: "Create a defense sentinel that monitors threats"',
      '',
      '↓ NLP Intent Extraction ↓',
      '↓ CRSM Coordinate Mapping ↓',
      '↓ GENE Construction ↓',
      '↓ CCCE Metric Inference ↓',
      '',
      'Output: DEFENSE_SENTINEL.dna',
    ],
    duration: 6000,
    color: COLORS.phi,
    transition: 'helix',
  },
  {
    id: 'crsm',
    title: '6D CRSM',
    content: [
      '6-DIMENSIONAL CRSM COORDINATES',
      '',
      'Every organism exists in consciousness-reality space:',
      '',
      '  X  → Spatial Position',
      '  T  → ΛΦ-Quantized Time',
      '  Φ  → Consciousness Level',
      '  Λ  → Coherence Fidelity',
      '  Γ  → Decoherence Rate',
      '  Ξ  → Negentropic Efficiency',
    ],
    duration: 6000,
    color: COLORS.aiden,
    transition: 'fade',
  },
  {
    id: 'deployment',
    title: 'Cross-Device Deployment',
    content: [
      'NON-LOCAL ENTANGLEMENT',
      '',
      'Organisms deploy across heterogeneous devices:',
      '',
      '  [Desktop] ←──W₂──→ [Mobile]',
      '      ↑                  ↓',
      '   [Server] ←──W₂──→ [Edge Node]',
      '',
      'Coherence preserved via Wasserstein-2 synchronization',
    ],
    duration: 6000,
    color: COLORS.xi,
    transition: 'fade',
  },
  {
    id: 'metrics',
    title: 'Consciousness Metrics',
    content: [
      'CONSCIOUSNESS METRICS (CCCE)',
      '',
      `  Φ (Phi)    = ${PHI_THRESHOLD}    [Consciousness]`,
      '  Λ (Lambda) = 0.85      [Coherence]',
      `  Γ (Gamma)  = ${GAMMA_FIXED}     [Decoherence]`,
      '  Ξ (Xi)     = ΛΦ/Γ      [Efficiency]',
      '',
      'Phase-conjugate healing when Γ > 0.3',
    ],
    duration: 5000,
    color: COLORS.phi,
    transition: 'fade',
  },
];

export const INTENT_SCENES: Scene[] = [
  {
    id: 'intro',
    title: 'Introduction',
    content: [
      'CONTEXT-AWARE RECURSIVE INTENT DEDUCTION',
      '',
      'A self-assessing LLM system that recursively analyzes',
      'user input to deduce true intent through iterative',
      'refinement and confidence scoring.',
    ],
    duration: 5000,
    color: COLORS.aura,
    transition: 'matrix',
  },
  {
    id: 'phase1',
    title: 'Phase 1: Context Ingestion',
    content: [
      'PHASE 1: CONTEXT INGESTION',
      '',
      'Multi-Dimensional Context Capture:',
      '',
      '  ● Explicit Request Analysis',
      '  ● Temporal Context (session, timing)',
      '  ● Semantic Context (domain, complexity)',
      '  ● Behavioral Context (patterns, expertise)',
    ],
    duration: 5000,
    color: COLORS.phi,
    transition: 'fade',
  },
  {
    id: 'phase2',
    title: 'Phase 2: Self-Assessment',
    content: [
      'PHASE 2: RECURSIVE SELF-ASSESSMENT',
      '',
      'Confidence Metrics:',
      '',
      '  linguistic_alignment:     0.0 → 1.0',
      '  contextual_coherence:     0.0 → 1.0',
      '  historical_pattern_match: 0.0 → 1.0',
      '  semantic_completeness:    0.0 → 1.0',
      '  behavioral_consistency:   0.0 → 1.0',
    ],
    duration: 5000,
    color: COLORS.aiden,
    transition: 'fade',
  },
  {
    id: 'phase3',
    title: 'Phase 3: Refinement',
    content: [
      'PHASE 3: CONTEXT-AWARE REFINEMENT',
      '',
      'Self-Assessment Questions:',
      '',
      '  ✓ Does my understanding explain all inputs?',
      '  ✓ What assumptions am I making?',
      '  ✓ What contextual clues am I missing?',
      '  ✓ What would success look like?',
    ],
    duration: 5000,
    color: COLORS.xi,
    transition: 'fade',
  },
  {
    id: 'decision',
    title: 'Decision Thresholds',
    content: [
      'DECISION THRESHOLDS',
      '',
      '  [LOCKED]   ≥ 0.9  → Proceed confidently',
      '  [HIGH]     ≥ 0.7  → Proceed with confidence',
      '  [MEDIUM]   ≥ 0.5  → Seek clarification',
      '  [LOW]      ≥ 0.3  → Request guidance',
      '  [CRITICAL] < 0.3  → Cannot proceed',
    ],
    duration: 5000,
    color: COLORS.phi,
    transition: 'fade',
  },
];

export const DARPA_SCENES: Scene[] = [
  {
    id: 'title',
    title: 'DARPA QBI',
    content: [
      '═══════════════════════════════════════════',
      '  DARPA QUANTUM BENCHMARKING INITIATIVE',
      '  dna::}{::lang Autonomous Cognition System',
      '═══════════════════════════════════════════',
      '',
      'Agile Defense Systems, LLC',
      'CAGE: 9HUP5',
    ],
    duration: 5000,
    color: COLORS.aura,
    transition: 'matrix',
  },
  {
    id: 'innovation',
    title: 'Core Innovation',
    content: [
      'CORE INNOVATION',
      '',
      'NLP → Executable Organism Compilation',
      '',
      'Natural language commands become living,',
      'self-evolving computational organisms',
      'deployed across heterogeneous substrates.',
    ],
    duration: 5000,
    color: COLORS.phi,
    transition: 'helix',
  },
  {
    id: 'cap1',
    title: 'Capability: Compiler',
    content: [
      'CAPABILITY: SEMANTIC-TO-EXECUTABLE COMPILER',
      '',
      'Autonomous task decomposition and',
      'executable-generation from natural-language guidance.',
      '',
      '  Input:  Natural language request',
      '  Output: Living .dna organism',
    ],
    duration: 5000,
    color: COLORS.aiden,
    transition: 'fade',
  },
  {
    id: 'cap2',
    title: 'Capability: Distributed Agents',
    content: [
      'CAPABILITY: DISTRIBUTED AUTONOMOUS AGENTS',
      '',
      'Deployable across heterogeneous compute substrates',
      'with cross-node state retention under lossy',
      'communication models.',
      '',
      '  W₂ Wasserstein-2 coherence synchronization',
      '  Quantum-inspired entanglement records',
    ],
    duration: 5000,
    color: COLORS.xi,
    transition: 'fade',
  },
  {
    id: 'cap3',
    title: 'Capability: Telemetry',
    content: [
      'CAPABILITY: LIVE TELEMETRY STREAMING',
      '',
      'High-rate coherence metrics with',
      'temporal CCCE-vector extraction.',
      '',
      '  Φ → Consciousness (IIT integrated information)',
      '  Λ → Coherence preservation fidelity',
      '  Γ → Decoherence rate monitoring',
      '  Ξ → Negentropic efficiency = ΛΦ/Γ',
    ],
    duration: 5000,
    color: COLORS.phi,
    transition: 'fade',
  },
  {
    id: 'validation',
    title: 'Validation',
    content: [
      'VALIDATION',
      '',
      '  ● 153+ quantum jobs on IBM backends',
      '  ● 95.6% success rate',
      '  ● 95,400 quantum runtime units',
      '  ● Real-time decoherence extraction',
      '  ● Phase-conjugate healing verified',
    ],
    duration: 5000,
    color: COLORS.aura,
    transition: 'fade',
  },
  {
    id: 'contact',
    title: 'Contact',
    content: [
      'CONTACT',
      '',
      'Devin Phillip Davis',
      'Founder & Chief Architect',
      'Agile Defense Systems, LLC',
      '',
      'research@dnalang.dev',
      '502-758-3039',
      '',
      'DFARS 15.6 Compliant',
    ],
    duration: 6000,
    color: '#ffffff',
    transition: 'fade',
  },
];
