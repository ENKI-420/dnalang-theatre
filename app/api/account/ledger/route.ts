/**
 * GET /api/account/ledger
 * Get transaction history for a node
 */
import { NextRequest, NextResponse } from 'next/server';
import { getJobResults, getNodeBalance } from '@/lib/jobs-store';

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const node_id = searchParams.get('node_id') || req.headers.get('x-node-id');
    const limit = Math.min(100, Number(searchParams.get('limit')) || 50);
    const offset = Number(searchParams.get('offset')) || 0;

    if (!node_id) {
      return NextResponse.json({
        transactions: [],
        balance: {
          balance_qbyte: 0,
          pending_rewards_qbyte: 0,
          total_earned_qbyte: 0,
          jobs_completed: 0,
        },
      });
    }

    // Get job results as transactions
    const results = getJobResults(node_id);
    const balance = getNodeBalance(node_id);

    // Sort by timestamp descending
    const sorted = results.sort((a, b) => b.completed_at - a.completed_at);

    // Apply pagination
    const paginated = sorted.slice(offset, offset + limit);

    // Convert to transaction format
    const transactions = paginated.map(r => ({
      id: r.job_id,
      type: 'mining_reward' as const,
      amount: r.reward_qbyte,
      timestamp: r.completed_at,
      details: {
        organism_id: r.job_id.split('_')[0], // Extract from job_id prefix
        metrics: r.final_metrics,
        w2_score: r.w2_score,
        trajectory_hash: r.trajectory_hash,
      },
    }));

    return NextResponse.json({
      transactions,
      balance: {
        balance_qbyte: balance.balance_qbyte,
        pending_rewards_qbyte: balance.pending_rewards_qbyte,
        total_earned_qbyte: balance.total_earned_qbyte,
        jobs_completed: balance.jobs_completed,
      },
      pagination: {
        total: results.length,
        offset,
        limit,
        hasMore: offset + limit < results.length,
      },
    });
  } catch (error) {
    console.error('[account/ledger] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
