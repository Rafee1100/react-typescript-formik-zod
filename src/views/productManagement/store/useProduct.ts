import { useContext } from 'react';
import type { ProductStore } from './useProductStore';
import ProductContext from './ProductContext';

export default function useProduct(): ProductStore {
  const store = useContext(ProductContext);
  if (!store) {
    throw new Error('useProduct must be used within a ProductContextProvider');
  }
  return store;
}
