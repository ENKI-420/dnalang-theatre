/**
 * POST /api/jobs/submit
 * Submit completed job results and receive qBYTE reward
 */
import { NextRequest, NextResponse } from 'next/server';
import { getJob, completeJob, JobResult } from '@/lib/jobs-store';
import { computeReward, CCCEMetrics } from '@/lib/qbyte-protocol';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      job_id,
      node_id,
      final_metrics,
      w2_score,
      trajectory_hash,
    } = body;

    // Validate required fields
    if (!job_id || !node_id || !final_metrics) {
      return NextResponse.json(
        { error: 'missing required fields: job_id, node_id, final_metrics' },
        { status: 400 }
      );
    }

    // Get the job
    const job = getJob(job_id);
    if (!job) {
      return NextResponse.json(
        { error: `job not found: ${job_id}` },
        { status: 404 }
      );
    }

    // Verify node assignment
    if (job.assigned_node !== node_id) {
      return NextResponse.json(
        { error: 'job not assigned to this node' },
        { status: 403 }
      );
    }

    // Validate metrics
    const metrics: CCCEMetrics = {
      lambda: Number(final_metrics.lambda) || 0,
      phi: Number(final_metrics.phi) || 0,
      gamma: Number(final_metrics.gamma) || 1,
      xi: Number(final_metrics.xi) || 0,
    };

    // Verify metrics are within expected bounds
    const { expected_bounds } = job;
    const verification_score = verifyMetrics(metrics, expected_bounds);

    // Compute reward
    const reward = computeReward(
      metrics,
      Number(w2_score) || 0,
      verification_score
    );

    // Create result
    const result: JobResult = {
      job_id,
      node_id,
      final_metrics: metrics,
      w2_score: Number(w2_score) || 0,
      trajectory_hash: trajectory_hash || '',
      reward_qbyte: reward,
      completed_at: Date.now(),
    };

    // Complete the job
    completeJob(job_id, result);

    console.log(`[jobs/submit] Job ${job_id} completed. Reward: ${reward} qBYTE`);

    return NextResponse.json({
      status: 'ok',
      reward_qbyte: reward,
      trajectory_hash: result.trajectory_hash,
      verification_score,
    });
  } catch (error) {
    console.error('[jobs/submit] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Verify metrics against expected bounds
 * Returns a score between 0 and 1
 */
function verifyMetrics(
  metrics: CCCEMetrics,
  bounds: { lambda_range: [number, number]; gamma_max: number }
): number {
  let score = 1.0;

  // Check lambda is in range
  if (metrics.lambda < bounds.lambda_range[0]) {
    score *= 0.5 + 0.5 * (metrics.lambda / bounds.lambda_range[0]);
  }
  if (metrics.lambda > bounds.lambda_range[1]) {
    score *= 0.9; // Slight penalty for exceeding upper bound
  }

  // Check gamma is below max
  if (metrics.gamma > bounds.gamma_max) {
    const excess = (metrics.gamma - bounds.gamma_max) / bounds.gamma_max;
    score *= Math.max(0.1, 1 - excess);
  }

  // Bonus for high coherence (lambda > 0.9) and low decoherence (gamma < 0.1)
  if (metrics.lambda > 0.9 && metrics.gamma < 0.1) {
    score *= 1.1;
  }

  return Math.min(1.0, Math.max(0.0, score));
}
