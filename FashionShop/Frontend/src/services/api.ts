import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5112/api',
});

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

export const getProducts = async () => {
  const response = await api.get<Product[]>('/products');
  return response.data;
};

export const getProduct = async (id: number) => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};

export default api;
