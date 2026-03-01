import React from 'react';

export type ProductActions = Record<string, (...args: unknown[]) => unknown>;

export const ProductActionsContext = React.createContext<
  ProductActions | undefined
>(undefined);
