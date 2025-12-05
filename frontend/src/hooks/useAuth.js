import { useState } from 'react';
import { apiService } from '../services/api';
import { API_ENDPOINTS } from '../config/constants';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const login = async (username, password) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const { data } = await apiService.post(API_ENDPOINTS.LOGIN, {
        name: username,
        pass: password
      });
      
      setSuccess(true);
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (username, email, password) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const { data } = await apiService.post(API_ENDPOINTS.SIGNUP, {
        name: username,
        email,
        pass: password
      });
      
      setSuccess(true);
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const resetState = () => {
    setError(null);
    setSuccess(false);
  };

  return {
    login,
    signup,
    loading,
    error,
    success,
    resetState
  };
};
