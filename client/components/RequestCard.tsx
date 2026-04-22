import styles from './RequestCard.module.css';

type Request = {
  _id: string;
  name: string;
  email: string;
  message: string;
  category: string | null;
  summary: string | null;
  urgency: string | null;
  createdAt: string;
};

const urgencyColor: Record<string, string> = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#3ecf8e',
};

const categoryLabel: Record<string, string> = {
  billing: 'Billing',
  support: 'Support',
  feedback: 'Feedback',
  general: 'General',
};

export default function RequestCard({ request }: { request: Request }) {
  const date = new Date(request.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const urgColor = request.urgency ? urgencyColor[request.urgency] : 'var(--muted)';

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div className={styles.identity}>
          <span className={styles.name}>{request.name}</span>
          <span className={styles.email}>{request.email}</span>
        </div>
        <span className={styles.date}>{date}</span>
      </div>

      <div className={styles.badges}>
        {request.category ? (
          <span className={styles.badge}>{categoryLabel[request.category] ?? request.category}</span>
        ) : (
          <span className={`${styles.badge} ${styles.pending}`}>Processing…</span>
        )}

        {request.urgency && (
          <span className={styles.urgency} style={{ color: urgColor, borderColor: urgColor }}>
            <span className={styles.dot} style={{ background: urgColor }} />
            {request.urgency}
          </span>
        )}
      </div>

      {request.summary ? (
        <p className={styles.summary}>{request.summary}</p>
      ) : (
        <p className={`${styles.summary} ${styles.summaryMuted}`}>
          {request.message.slice(0, 100)}{request.message.length > 100 ? '…' : ''}
        </p>
      )}
    </div>
  );
}
