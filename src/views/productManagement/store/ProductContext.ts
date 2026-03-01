import React from 'react';
import type { ProductStore } from './useProductStore';

const ProductContext = React.createContext<ProductStore | undefined>(
  undefined
);

export default ProductContext;
