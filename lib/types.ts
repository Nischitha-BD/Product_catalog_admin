export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  currency: 'INR' | 'USD';
  sku: string;
  status: 'draft' | 'published' | 'archived';
  version: number;
  createdAt: string;
  updatedAt: string;
};

export type UserRole = 'admin' | 'editor' | 'viewer';
