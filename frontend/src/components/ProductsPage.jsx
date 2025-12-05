import { useState, useEffect } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useNavigate } from 'react-router-dom';

export const ProductsPage = ({ user, onLogout }) => {
  const { products, loading, error, fetchProducts, createProduct, updateProduct, deleteProduct } = useProducts();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    price: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState(null);

  useEffect(() => {
    if (user?.id) {
      fetchProducts(user.id);
    }
  }, [user?.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.name.trim()) {
      setFormError('El nombre del producto es requerido');
      return;
    }

    const productData = {
      user_id: user.id,
      name: formData.name.trim(),
      price: parseFloat(formData.price) || 0
    };

    let result;
    if (editingId) {
      result = await updateProduct(editingId, productData);
    } else {
      result = await createProduct(productData);
    }

    if (result.success) {
      setFormData({ name: '', price: '' });
      setEditingId(null);
    } else {
      setFormError(result.error);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      price: product.price || ''
    });
    setFormError(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', price: '' });
    setFormError(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      await deleteProduct(id);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container mx-auto !p-4">
      <div className="flex justify-between items-center !mb-6">
        <div>
          <h1 className="text-3xl font-bold">Inventario de Productos</h1>
          <p className="text-gray-600">Bienvenido, {user?.name}</p>
        </div>
        <div className="flex !gap-2">
          {user?.name === "admin" && (
            //botón para ver usuarios
            <button 
              onClick={() => navigate('/users')}
              className="bg-red-500 hover:bg-red-600 text-white !px-4 !py-2 !rounded mr-2"
            >
              Ver Usuarios
            </button>
          )}
          <button 
            onClick={onLogout}
            className="bg-red-500 hover:bg-red-600 text-white !px-4 !py-2 !rounded"
          >
            Cerrar sesión
          </button>
        </div>
       
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 !gap-8">
        {/* Formulario */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            {editingId ? 'Editar Producto' : 'Agregar Nuevo Producto'}
          </h2>
          <form 
            onSubmit={handleSubmit}
            className="bg-white rounded-lg shadow-md !p-6 !space-y-4"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 !mb-1">
                Nombre del Producto *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full !px-3 !py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: Laptop Dell XPS"
                value={formData.name}
                onChange={handleChange}
                disabled={loading}
                required
              />
            </div>

            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 !mb-1">
                Precio
              </label>
              <input
                type="number"
                id="price"
                name="price"
                step="0.01"
                min="0"
                className="w-full !px-3 !py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
                value={formData.price}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            {formError && (
              <div className="text-red-600 text-sm">
                {formError}
              </div>
            )}

            <div className="flex !gap-2">
              <button 
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium !py-2 !px-4 !rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? 'Procesando...' : editingId ? 'Actualizar' : 'Agregar'}
              </button>
              
              {editingId && (
                <button 
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-gray-500 hover:bg-gray-600 text-white font-medium !py-2 !px-4 !rounded-md"
                  disabled={loading}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Lista de Productos */}
        <div>
          <h2 className="text-2xl font-semibold !mb-4">Mis Productos</h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 !px-4 !py-3 !rounded !mb-4">
              {error}
            </div>
          )}

          {loading && products.length === 0 ? (
            <div className="text-center !py-8 !text-gray-500">
              Cargando productos...
            </div>
          ) : products.length === 0 ? (
            <div className="bg-gray-100 rounded-lg !p-8 text-center !text-gray-500">
              No tienes productos registrados. ¡Agrega tu primer producto!
            </div>
          ) : (
            <div className="space-y-3">
              {products.map(product => (
                <div 
                  key={product.id}
                  className="bg-white rounded-lg shadow-md !p-4 flex justify-between items-center hover:shadow-lg transition-shadow"
                >
                  <div>
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-gray-600">
                      ${parseFloat(product.price || 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex !gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white !px-3 !py-1 !rounded text-sm disabled:opacity-50"
                      disabled={loading}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-500 hover:bg-red-600 text-white !px-3 !py-1 !rounded text-sm disabled:opacity-50"
                      disabled={loading}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
