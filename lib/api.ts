import { Product } from './types';

const API_URL = 'http://localhost:3001/products';

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(API_URL);
  return res.json();
}

export async function fetchProduct(id: string): Promise<Product> {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
}

export async function createProduct(product: Product) {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
}

export async function updateProduct(id: string, product: Product) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
}
