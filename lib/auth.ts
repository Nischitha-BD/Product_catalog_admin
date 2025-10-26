export type UserRole = 'admin' | 'editor' | 'viewer';

export function getRole(): UserRole | null {
  const token = localStorage.getItem('token');
  if (token === 'admin') return 'admin';
  if (token === 'editor') return 'editor';
  if (token === 'viewer') return 'viewer';
  return null;
}

export function canEdit(): boolean {
  const role = getRole();
  return role === 'admin' || role === 'editor';
}

export function canPublish(): boolean {
  const role = getRole();
  return role === 'admin';
}
