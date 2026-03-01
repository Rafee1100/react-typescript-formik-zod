import http from './httpServices';

const apiEndpoint: string = `https://dummyjson.com/products`;

export const getProducts = () => {
  return http.get(`${apiEndpoint}`);
};

export const getProduct = (id: number) => {
  return http.get(`${apiEndpoint}/${id}`);
};

export const createProduct = (product: object) => {
  return http.post(apiEndpoint, product);
};
export const updateProduct = (id: number, product: object) => {
  return http.put(`${apiEndpoint}/${id}`, product);
};
export const deleteProduct = (id: number) => {
  return http.delete(`${apiEndpoint}/${id}`);
};
