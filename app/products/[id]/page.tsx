import { getRole } from '../../../lib/auth';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ProductForm from '../../../components/ProductForm';

export default function EditProduct() {
  const router = useRouter();
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const role = getRole();
    if (!role || role === 'viewer') {
      router.push('/not-authorized');
      return;
    }

    fetch(`http://localhost:3001/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id, router]);

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h2>Edit Product</h2>
      <ProductForm product={product} />
    </div>
  );
}
