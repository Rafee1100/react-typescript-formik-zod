export interface Cart {
  id: number;
  userId: number;
  products: {
    productId: number;
    quantity: number;
  }[];
}

export type Product = {
  id?: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image?: string;
  actions?: JSX.Element;
  tags?: string[];
};
