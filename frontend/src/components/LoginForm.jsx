import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export const LoginForm = ({ onLoginSuccess }) => {
  const { login, loading, error } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(formData.username, formData.password);
    
    if (result.success && result.data?.user) {
      onLoginSuccess(result.data.user);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full">
        <div className="text-center !mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Inventario</h1>
          <p className="text-gray-600 !mt-2">Ingresa tu usuario y contraseña</p>
        </div>
        
        <form 
          className="bg-white rounded-lg shadow-md !p-8 !space-y-6" 
          onSubmit={handleSubmit}
        >
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 !mb-1">
              Usuario
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className="w-full !px-3 !py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Usuario"
              value={formData.username}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 !mb-1">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="w-full !px-3 !py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Contraseña"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full !bg-blue-600 hover:bg-blue-700 text-white font-medium !py-2 !px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={loading}
          >
            {loading ? 'Cargando...' : 'Iniciar sesión'}
          </button>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 !px-4 !py-3 !rounded !text-sm">
              {error}
            </div>
          )}
        </form>
        
        <p className="text-center mt-6 text-gray-600">
          ¿No tienes cuenta?{' '}
          <a href="/signup" className="text-blue-600 hover:underline font-medium">
            Registrarme
          </a>
        </p>
      </div>
    </div>
  );
};
