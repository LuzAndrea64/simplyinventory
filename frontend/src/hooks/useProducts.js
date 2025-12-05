import { useState } from 'react';
import { apiService } from '../services/api';
import { API_ENDPOINTS } from '../config/constants';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async (userId) => {
    setLoading(true);
    setError(null);
    try {
      const endpoint = userId ? `${API_ENDPOINTS.PRODUCTS}?userId=${userId}` : API_ENDPOINTS.PRODUCTS;
      const { data } = await apiService.get(endpoint);
      setProducts(data);
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async (productData) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await apiService.post(API_ENDPOINTS.PRODUCT_CREATE, productData);
      setProducts(prev => [data, ...prev]);
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id, productData) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await apiService.put(API_ENDPOINTS.PRODUCT_UPDATE(id), productData);
      setProducts(prev => prev.map(p => p.id === id ? data : p));
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await apiService.delete(API_ENDPOINTS.PRODUCT_DELETE(id));
      setProducts(prev => prev.filter(p => p.id !== id));
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct
  };
};

