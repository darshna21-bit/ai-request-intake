'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import styles from './CategoryFilter.module.css';

const CATEGORIES = ['', 'billing', 'support', 'feedback', 'general'];
const LABELS: Record<string, string> = {
  '': 'All',
  billing: 'Billing',
  support: 'Support',
  feedback: 'Feedback',
  general: 'General',
};

export default function CategoryFilter({ active }: { active: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleSelect(cat: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1');
    if (cat) {
      params.set('category', cat);
    } else {
      params.delete('category');
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className={styles.wrap}>
      {CATEGORIES.map((cat) => (
        <button
          key={cat || 'all'}
          onClick={() => handleSelect(cat)}
          className={`${styles.btn} ${active === cat ? styles.active : ''}`}
        >
          {LABELS[cat]}
        </button>
      ))}
    </div>
  );
}
