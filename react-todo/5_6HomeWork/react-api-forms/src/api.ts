const BASE = 'https://jsonplaceholder.typicode.com';

export async function apiFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${BASE}${path}`, options);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }
  return res.json();
}

export function getUsers(signal: AbortSignal) {
  return apiFetch('/users', { signal });
}

export function getUserById(id: number, signal: AbortSignal) {
  return apiFetch(`/users/${id}`, { signal });
}