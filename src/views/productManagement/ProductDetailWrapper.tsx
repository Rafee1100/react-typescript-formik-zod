import { useParams } from 'react-router';
import ProductDetail from './ProductDetail';
import { ProductContextProvider } from './store';
import useProductStore from './store/useProductStore';

const ProductDetailWrapper = () => {
  const { id } = useParams();
  const store = useProductStore({ match: { params: { id } } });

  return (
    <ProductContextProvider value={store}>
      <ProductDetail />
    </ProductContextProvider>
  );
};

export default ProductDetailWrapper;
