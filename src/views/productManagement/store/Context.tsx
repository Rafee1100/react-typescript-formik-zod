import { type PropsWithChildren } from 'react';
import type { ProductStore } from './useProductStore';
import ProductContext from './ProductContext';

type ProductContextProviderProps = PropsWithChildren<{
  value: ProductStore;
}>;

const ProductContextProvider = ({
  children,
  value,
}: ProductContextProviderProps) => {
  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductContextProvider;
