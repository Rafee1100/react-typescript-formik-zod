import React from 'react';
import { useProduct } from './store';
import AddProductForm from './AddProductForm';

const ProductHeader = () => {
  const { showAddProduct, toggleProductForm } = useProduct();
  return (
    <>
      <div className="flex p-3">
        <h1>Product List</h1>
        <button
          onClick={() => toggleProductForm()}
          className="ml-auto bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
        >
          {showAddProduct ? 'Close Form' : 'Add Product'}
        </button>
      </div>
      {showAddProduct && <AddProductForm />}
    </>
  );
};

export default ProductHeader;
