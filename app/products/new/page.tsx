import { getRole } from '../../../lib/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import ProductForm from '../../../components/ProductForm';

export default function NewProduct() {
  const router = useRouter();

  useEffect(() => {
    const role = getRole();
    if (!role || role === 'viewer') {
      router.push('/not-authorized');
    }
  }, [router]);

  return (
    <div>
      <h2>Add New Product</h2>
      <ProductForm />
    </div>
  );
}
