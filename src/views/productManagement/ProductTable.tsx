import React from 'react';
import { useProduct } from './store';
import type { Product } from '../../services/type';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBan, faEye } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router';

type ProductRow = Product & {
  actions: React.ReactNode;
};

const ProductTable = () => {
  const { products: dataTable, deleteProduct } = useProduct();
  const data = React.useMemo<ProductRow[]>(() => {
    return dataTable.map((product) => {
      return {
        id: product.id,
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
        actions: (
          <div className="flex gap-2 justify-end">
            <Link
              to={`/products/${product.id}`}
            >
              <FontAwesomeIcon icon={faEye} className="text-blue-600" />
            </Link>

            <FontAwesomeIcon
              icon={faBan}
              className="text-red-600 cursor-pointer"
              onClick={() => deleteProduct(product?.id)}
            />
          </div>
        ),
      };
    });
  }, [dataTable, deleteProduct]);

  return (
    <>
      <table className="table-auto border-separate border-spacing-2 border border-gray-400 dark:border-gray-500">
        <thead>
          <tr>
            <th className="border border-gray-300 dark:border-gray-600">ID</th>
            <th className="border border-gray-300 dark:border-gray-600">
              Title
            </th>
            <th className="border border-gray-300 dark:border-gray-600">
              Price
            </th>
            <th className="border border-gray-300 dark:border-gray-600">
              Description
            </th>
            <th className="border border-gray-300 dark:border-gray-600">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td className="text-left">{product.description}</td>
              <td className="text-right">{product.actions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default ProductTable;
