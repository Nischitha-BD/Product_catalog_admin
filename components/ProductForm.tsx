'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProductForm({ product }: { product?: any }) {
  const router = useRouter();
  const [form, setForm] = useState<any>({
    id: product?.id || Date.now(),
    name: product?.name || '',
    category: product?.category || '',
    price: product?.price || 0,
    currency: product?.currency || 'INR',
    sku: product?.sku || '',
    status: product?.status || 'draft',
  });

  function save() {
    if (form.price <= 0) return alert('Price must be positive');

    const method = product ? 'PUT' : 'POST';
    const url = product
      ? `http://localhost:3001/products/${form.id}`
      : 'http://localhost:3001/products';

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    }).then(() => router.push('/products'));
  }

  return (
    <div style={{ maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
      <input type="number" placeholder="Price" value={form.price} onChange={e => setForm({...form, price: Number(e.target.value)})} />
      <select value={form.currency} onChange={e => setForm({...form, currency: e.target.value})}>
        <option value="INR">INR</option>
        <option value="USD">USD</option>
      </select>
      <input placeholder="SKU" value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} />
      <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
        <option value="archived">Archived</option>
      </select>
      <button onClick={save}>{product ? 'Update' : 'Save'}</button>
    </div>
  );
}
