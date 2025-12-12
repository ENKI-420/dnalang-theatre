/**
 * POST /api/jobs/next
 * Fetch the next available mining job for a node
 */
import { NextRequest, NextResponse } from 'next/server';
import { getNextJobForNode, ensureSeeded, seedInitialJobs, getQueuedJobCount } from '@/lib/jobs-store';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { node_id } = body;

    if (!node_id) {
      return NextResponse.json(
        { error: 'node_id required' },
        { status: 400 }
      );
    }

    // Ensure we have some jobs
    ensureSeeded();

    // If queue is low, add more jobs
    if (getQueuedJobCount() < 5) {
      seedInitialJobs(10);
    }

    const job = getNextJobForNode(node_id);

    if (!job) {
      return NextResponse.json({ job: null });
    }

    console.log(`[jobs/next] Assigned job ${job.job_id} to node ${node_id}`);

    return NextResponse.json({
      job: {
        job_id: job.job_id,
        organism_id: job.organism_id,
        input_seed: job.input_seed,
        steps: job.steps,
        difficulty: job.difficulty,
        expected_bounds: job.expected_bounds,
      }
    });
  } catch (error) {
    console.error('[jobs/next] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
