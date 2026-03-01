import { useCallback, useEffect, useState } from 'react';
import * as productManagementApi from '../../../services/productServices';
import type { Product } from '../../../services/type';

export interface ProductStore {
  products: Product[];
  viewingProduct: Product | null;
  showAddProduct: boolean;
  toggleProductForm: () => void;
  createProduct: (product: Product) => Promise<void>;
  viewProduct: (product: Product | null) => void;
  deleteProduct: (productId: number) => Promise<void>;
}

type RouteConfig = {
  match?: {
    params?: {
      id?: string | number;
    };
  };
};

export default function useProductStore(config?: RouteConfig): ProductStore {
  const routeId = config?.match?.params?.id;
  const id = routeId !== undefined ? Number(routeId) : undefined;
  const [products, setProducts] = useState<Product[]>([]);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [showAddProduct, setShowAddProduct] = useState<boolean>(false);

  const toggleProductForm = () => {
    setShowAddProduct((prevStatus) => !prevStatus);
  };

  const addProductToTable = (product: Product) => {
    setProducts((prevProducts) => [product, ...prevProducts]);
  };

  const viewProduct = (product: Product | null) => {
    setViewingProduct(product);
  };

  const fetchProducts = useCallback(async () => {
    try {
      const response = await productManagementApi.getProducts();
      setProducts(response.data.products as Product[]);
    } catch (error) {
      console.log(error);
    }
  }, []);

  const fetchProduct = useCallback(
    async (productId?: number) => {
      const targetId = productId ?? id;

      if (targetId === undefined || Number.isNaN(targetId)) {
        return;
      }

      try {
        const response = await productManagementApi.getProduct(targetId);
        console.log(response);
        viewProduct(response.data as Product);
      } catch (error) {
        console.log(error);
      }
    },
    [id]
  );

  const createProduct = async (product: Product) => {
    try {
      const response = await productManagementApi.createProduct(product);
      console.log(response);
      addProductToTable(response.data as Product);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (productId: number) => {
    try {
      const response = await productManagementApi.deleteProduct(productId);
      console.log(response);
      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== productId)
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchProducts();
    })();
  }, []);

  useEffect(() => {
    (async () => {
      await fetchProduct(id);
    })();
  }, [id]);

  return {
    products,
    viewingProduct,
    createProduct,
    viewProduct,
    deleteProduct,
    showAddProduct,
    toggleProductForm,
  };
}
