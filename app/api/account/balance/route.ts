/**
 * GET /api/account/balance
 * Get qBYTE balance for a node
 */
import { NextRequest, NextResponse } from 'next/server';
import { getNodeBalance } from '@/lib/jobs-store';

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    // Get node_id from query params or header
    const { searchParams } = new URL(req.url);
    const node_id = searchParams.get('node_id') || req.headers.get('x-node-id');

    if (!node_id) {
      // Return zeros if no node specified
      return NextResponse.json({
        balance_qbyte: 0,
        pending_rewards_qbyte: 0,
        total_earned_qbyte: 0,
        jobs_completed: 0,
      });
    }

    const balance = getNodeBalance(node_id);

    return NextResponse.json({
      balance_qbyte: balance.balance_qbyte,
      pending_rewards_qbyte: balance.pending_rewards_qbyte,
      total_earned_qbyte: balance.total_earned_qbyte,
      jobs_completed: balance.jobs_completed,
    });
  } catch (error) {
    console.error('[account/balance] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
