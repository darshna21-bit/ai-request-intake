'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AutoRefresh({ intervalMs = 4000 }: { intervalMs?: number }) {
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      router.refresh();
    }, intervalMs);

    // stop after 30 seconds — AI should be done by then
    const stop = setTimeout(() => {
      clearInterval(timer);
    }, 30000);

    return () => {
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, [intervalMs, router]);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.8rem',
      color: 'var(--muted)',
      marginBottom: '0.5rem',
      fontFamily: 'DM Mono, monospace',
    }}>
      <span style={{
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: '#3ecf8e',
        display: 'inline-block',
        animation: 'pulse-dot 1.2s ease-in-out infinite',
      }} />
      AI enrichment in progress — auto-refreshing...
      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}