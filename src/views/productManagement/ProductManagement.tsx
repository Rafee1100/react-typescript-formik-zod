import ProductHeader from './ProductHeader';
import ProductTable from './ProductTable';
import { ProductContextProvider } from './store';
import useProductStore from './store/useProductStore';

const ProductManagement = () => {
  const store = useProductStore();

  return (
    <ProductContextProvider value={store}>
      <ProductHeader/>
      <ProductTable />
    </ProductContextProvider>
  );
};

export default ProductManagement;
