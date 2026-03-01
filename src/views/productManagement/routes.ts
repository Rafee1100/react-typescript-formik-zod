import type { ComponentType } from 'react';
import ProductDetailWrapper from './ProductDetailWrapper';
import ProductManagement from './ProductManagement';

export type ProductRoute = {
  path: string;
  component: ComponentType;
};

export type ProductRouteGroup = {
  name: string;
  views: ProductRoute[];
};

const routes: ProductRouteGroup[] = [
  {
    name: 'Product List',
    views: [
      {
        path: '/products',
        component: ProductManagement,
      },
      {
        path: '/products/:id',
        component: ProductDetailWrapper,
      },
    ],
  },
];

export default routes;
