const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function submitRequest(data: { name: string; email: string; message: string }) {
  const res = await fetch(`${BASE}/requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.message || 'Failed to submit request');
  }

  return res.json();
}

export async function fetchRequests(page = 1, category?: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (category) params.set('category', category);

  const res = await fetch(`${BASE}/requests?${params}`, {
  cache: 'no-store',
});

  if (!res.ok) throw new Error('Failed to fetch requests');

  return res.json();
}
