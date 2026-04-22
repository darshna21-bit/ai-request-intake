'use client';

import { useEffect } from 'react';
import styles from './dashboard.module.css';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.errorState}>
          <div className={styles.errorIcon}>⚠</div>
          <h2>Failed to load requests</h2>
          <p>{error.message || 'Something went wrong while fetching data.'}</p>
          <button onClick={reset} className={styles.retryBtn}>
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
