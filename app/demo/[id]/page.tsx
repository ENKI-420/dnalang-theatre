'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Documentary from '@/components/Documentary';
import { NONLOCAL_SCENES, INTENT_SCENES, DARPA_SCENES, COLORS } from '@/lib/constants';
import { ArrowLeft } from 'lucide-react';

const DEMOS = {
  nonlocal: {
    title: 'NonLocal Organism Deployment',
    scenes: NONLOCAL_SCENES,
  },
  intent: {
    title: 'Context-Aware Intent Deduction',
    scenes: INTENT_SCENES,
  },
  darpa: {
    title: 'DARPA QBI Capability Presentation',
    scenes: DARPA_SCENES,
  },
};

export default function DemoPage() {
  const params = useParams();
  const id = params.id as string;

  const demo = DEMOS[id as keyof typeof DEMOS];

  if (!demo) {
    return (
      <div className="min-h-screen flex items-center justify-center terminal-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" style={{ color: COLORS.gamma }}>
            Demo Not Found
          </h1>
          <p className="text-gray-500 mb-6">
            The requested demonstration does not exist.
          </p>
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded bg-gray-800 hover:bg-gray-700 transition-colors"
            style={{ color: COLORS.aura }}
          >
            <ArrowLeft size={16} />
            <span>Return to Theatre</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      {/* Back Button */}
      <Link
        href="/"
        className="absolute top-4 left-4 z-50 inline-flex items-center space-x-2 px-3 py-1.5 rounded bg-gray-900/80 hover:bg-gray-800 transition-colors text-sm"
        style={{ color: COLORS.aura }}
      >
        <ArrowLeft size={14} />
        <span>Back</span>
      </Link>

      {/* Documentary */}
      <Documentary
        title={demo.title}
        scenes={demo.scenes}
        onComplete={() => {
          // Optional: redirect or show completion state
        }}
      />
    </div>
  );
}
