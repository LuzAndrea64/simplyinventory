export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  LOGIN: '/api/users/login',
  SIGNUP: '/api/users/signup',
  USERS: '/api/users/list',
  USER_UPDATE: (id) => `/api/users/update/${id}`,
  PRODUCTS: '/api/products/list',
  PRODUCT_CREATE: '/api/products/create',
  PRODUCT_UPDATE: (id) => `/api/products/update/${id}`,
  PRODUCT_DELETE: (id) => `/api/products/delete/${id}`,
  PRODUCT_GET: (id) => `/api/products/get/${id}`
};
