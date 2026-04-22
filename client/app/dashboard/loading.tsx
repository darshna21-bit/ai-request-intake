import styles from './dashboard.module.css';

function SkeletonCard() {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skRow} style={{ width: '40%', height: 14 }} />
      <div className={styles.skRow} style={{ width: '60%', height: 12, marginTop: 6 }} />
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <div className={styles.skPill} />
        <div className={styles.skPill} style={{ width: 56 }} />
      </div>
      <div className={styles.skRow} style={{ width: '90%', height: 12, marginTop: 14 }} />
      <div className={styles.skRow} style={{ width: '70%', height: 12, marginTop: 6 }} />
    </div>
  );
}

export default function Loading() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.topbar}>
          <div>
            <div className={styles.skRow} style={{ width: 60, height: 12, marginBottom: 12 }} />
            <div className={styles.skRow} style={{ width: 140, height: 28 }} />
          </div>
        </div>

        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
