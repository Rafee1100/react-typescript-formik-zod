import { type PropsWithChildren } from 'react';
import { ProductActionsContext, type ProductActions } from './ProductActions';

type ProductActionsContextProviderProps = PropsWithChildren<{
  value: ProductActions;
}>;

const ProductActionsContextProvider = ({
  children,
  value,
}: ProductActionsContextProviderProps) => {
  return (
    <ProductActionsContext.Provider value={value}>
      {children}
    </ProductActionsContext.Provider>
  );
};

export default ProductActionsContextProvider;
