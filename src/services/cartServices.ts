import http from './httpServices';
import type { Cart } from './type';

const apiEndPoint = `${import.meta.env.APP_API_URL}/carts`;

export const getCarts = () => {
  return http.get(`${apiEndPoint}`);
};

export const getCart = (id: number) => {
  return http.get(`${apiEndPoint}/${id}`);
};

export const getCartByUser = (userId: number) => {
  return http.get(`${apiEndPoint}/user/${userId}`);
};

export const createCart = (cart: Cart) => {
  return http.post(`${apiEndPoint}`, {
    userId: cart.userId,
    products: cart.products.map((product) => ({
      productId: product.productId,
      quantity: product.quantity,
    })),
  });
};

export const updateCart = (cart: Cart) => {
  return http.put(`${apiEndPoint}/${cart.id}`, {
    userId: cart.userId,
    products: cart.products.map((product) => ({
      productId: product.productId,
      quantity: product.quantity,
    })),
  });
};

export const deleteCart = (id: number) => {
  return http.delete(`${apiEndPoint}/${id}`);
}
