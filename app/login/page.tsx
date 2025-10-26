'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function login() {
    if (
      (username === 'admin' && password === 'admin123') ||
      (username === 'editor' && password === 'editor123') ||
      (username === 'viewer' && password === 'viewer123')
    ) {
      localStorage.setItem('token', username);
      router.push('/products');
    } else {
      setError('Wrong username or password');
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '50px auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <h2>Login</h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={login}>Login</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
