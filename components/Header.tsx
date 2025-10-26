'use client';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();

  function logout() {
    localStorage.removeItem('token');
    router.push('/login');
  }

  return (
    <div style={{ padding: 10, background: '#eee', display: 'flex', justifyContent: 'space-between' }}>
      <h1>Product Catalog</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
