import { useState } from 'react';
import { apiService } from '../services/api';
import { API_ENDPOINTS } from '../config/constants';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await apiService.get(API_ENDPOINTS.USERS);
      setUsers(data);
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await apiService.delete(`/api/users/delete/${id}`);
      setUsers(prev => prev.filter(u => u.id !== id));
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (id, userData) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await apiService.put(API_ENDPOINTS.USER_UPDATE(id), userData);
      setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u));
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loading,
    error,
    fetchUsers,
    deleteUser,
    updateUser
  };
};
