import { useRouter } from 'next/navigation';
import { canEdit, canPublish } from '../lib/auth';

export default function ProductCard({ product }: { product: any }) {
  const router = useRouter();

  return (
    <div style={{ border: '1px solid #ccc', padding: 10, margin: '10px 0' }}>
      <h3>{product.name} ({product.status})</h3>
      <p>Category: {product.category}</p>
      <p>Price: {product.price} {product.currency}</p>
      <p>SKU: {product.sku}</p>

      {canEdit() && (
        <button onClick={() => router.push(`/products/${product.id}`)}>Edit</button>
      )}

      {canPublish() && product.status !== 'archived' && (
        <button
          style={{ marginLeft: 10 }}
          onClick={() => alert('Publish/Archive clicked (admin only)')}
        >
          {product.status === 'draft' ? 'Publish' : 'Archive'}
        </button>
      )}
    </div>
  );
}
