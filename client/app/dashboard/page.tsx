import { fetchRequests } from '../../lib/api';
import Link from 'next/link';
import RequestCard from '../../components/RequestCard';
import CategoryFilter from '../../components/CategoryFilter';
import AutoRefresh from '../../components/AutoRefresh';
import styles from './dashboard.module.css';

type Props = {
  searchParams: { page?: string; category?: string };
};

export default async function DashboardPage({ searchParams }: Props) {
  const page = parseInt(searchParams.page || '1', 10);
  const category = searchParams.category || '';

  const data = await fetchRequests(page, category || undefined);

  // check if any cards are still processing
  const hasProcessing = data.data.some(
    (r: any) => r.category === null || r.urgency === null,
  );

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.topbar}>
          <div>
            <Link href="/" className={styles.back}>← Home</Link>
            <h1 className={styles.title}>Dashboard</h1>
            <p className={styles.sub}>{data.total} total requests</p>
          </div>
          <Link href="/submit" className={styles.cta}>+ New Request</Link>
        </div>

        <CategoryFilter active={category} />

        {/* auto-refresh if any cards still processing */}
        {hasProcessing && <AutoRefresh intervalMs={4000} />}

        {data.data.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>📭</div>
            <h3>No requests yet</h3>
            <p>{category ? `No requests in "${category}" category.` : 'Submit your first request to get started.'}</p>
            {category && (
              <Link href="/dashboard" className={styles.clearFilter}>Clear filter</Link>
            )}
          </div>
        ) : (
          <div className={styles.grid}>
            {data.data.map((req: any) => (
              <RequestCard key={req._id} request={req} />
            ))}
          </div>
        )}

        {data.totalPages > 1 && (
          <div className={styles.pagination}>
            {page > 1 && (
              <Link
                href={`/dashboard?page=${page - 1}${category ? `&category=${category}` : ''}`}
                className={styles.pageBtn}
              >
                ← Prev
              </Link>
            )}
            <span className={styles.pageInfo}>{page} / {data.totalPages}</span>
            {page < data.totalPages && (
              <Link
                href={`/dashboard?page=${page + 1}${category ? `&category=${category}` : ''}`}
                className={styles.pageBtn}
              >
                Next →
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}