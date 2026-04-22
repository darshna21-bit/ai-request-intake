import Link from 'next/link';

export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      gap: '2rem',
      padding: '2rem',
      textAlign: 'center',
    }}>
      <div>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.5rem' }}>
          Request<span style={{ color: 'var(--accent)' }}>Intake</span>
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '1.1rem' }}>
          AI-powered support request management
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link href="/submit" style={{
          background: 'var(--accent)',
          color: '#fff',
          padding: '0.75rem 1.75rem',
          borderRadius: 'var(--radius)',
          fontWeight: 600,
          fontSize: '0.95rem',
          transition: 'opacity 0.15s',
        }}>
          Submit Request
        </Link>
        <Link href="/dashboard" style={{
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          color: 'var(--text)',
          padding: '0.75rem 1.75rem',
          borderRadius: 'var(--radius)',
          fontWeight: 600,
          fontSize: '0.95rem',
        }}>
          View Dashboard
        </Link>
      </div>
    </main>
  );
}
