/**
 * POST /api/node/register
 * Register a new mining node
 */
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

// In-memory store for now (replace with DB later)
const nodes = new Map<string, {
  id: string;
  label: string;
  public_key: string;
  created_at: number;
  last_seen: number;
  total_jobs: number;
  total_qbyte: number;
}>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { label, public_key } = body;

    if (!label) {
      return NextResponse.json(
        { error: 'label is required' },
        { status: 400 }
      );
    }

    const node_id = `node_${uuidv4().replace(/-/g, '').slice(0, 16)}`;
    const now = Date.now();

    const node = {
      id: node_id,
      label: label || 'default-node',
      public_key: public_key || '',
      created_at: now,
      last_seen: now,
      total_jobs: 0,
      total_qbyte: 0,
    };

    nodes.set(node_id, node);

    console.log(`[node/register] Registered node: ${node_id} (${label})`);

    return NextResponse.json({ node });
  } catch (error) {
    console.error('[node/register] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Export nodes map for other routes
export { nodes };
