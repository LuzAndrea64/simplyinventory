import { useState, useEffect } from 'react';
import { useUsers } from '../hooks/useUsers';
import { useNavigate } from 'react-router-dom';

const UsersPage = ({ user, onLogout }) => {
  const { users, loading, error, fetchUsers, deleteUser, updateUser } = useUsers();
  const navigate = useNavigate();
  const [deletingUserId, setDeletingUserId] = useState(null);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: '', email: '' });
  const [updatingUserId, setUpdatingUserId] = useState(null);

  useEffect(() => {
    if (!user || user.name !== "admin") {
      navigate('/products');
      return;
    }
    fetchUsers();
  }, [user, navigate, fetchUsers]);

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este usuario?')) {
      setDeletingUserId(id);
      await deleteUser(id);
      setDeletingUserId(null);
    }
  };

  const handleEdit = (userItem) => {
    setEditingUserId(userItem.id);
    setEditFormData({ name: userItem.name, email: userItem.email });
  };

  const handleCancelEdit = () => {
    setEditingUserId(null);
    setEditFormData({ name: '', email: '' });
  };

  const handleUpdateUser = async (id) => {
    if (!editFormData.name.trim()) {
      alert('El nombre es requerido');
      return;
    }
    if (!editFormData.email.trim()) {
      alert('El email es requerido');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editFormData.email)) {
      alert('El email no es válido');
      return;
    }
    
    setUpdatingUserId(id);
    const result = await updateUser(id, editFormData);
    setUpdatingUserId(null);
    
    if (result.success) {
      setEditingUserId(null);
      setEditFormData({ name: '', email: '' });
    }
  };

  const handleEditFormChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    });
  };

  if (!user || user.name !== "admin") {
    return null;
  }

  return (
    <div className="container mx-auto !p-4">
      <div className="flex justify-between items-center !mb-6">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
          <p className="text-gray-600">Panel de Administrador - {user?.name}</p>
        </div>
        <div className="flex !gap-2">
          <button 
            onClick={() => navigate('/products')}
            className="bg-gray-500 hover:bg-gray-600 text-white !px-4 !py-2 !rounded mr-2"
          >
            Volver a Productos
          </button>
          <button 
            onClick={onLogout}
            className="bg-red-500 hover:bg-red-600 text-white !px-4 !py-2 !rounded"
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="!p-6">
          <h2 className="text-2xl font-semibold !mb-4">Lista de Usuarios</h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 !px-4 !py-3 !rounded !mb-4">
              {error}
            </div>
          )}

          {loading && users.length === 0 ? (
            <div className="text-center !py-8 !text-gray-500">
              Cargando usuarios...
            </div>
          ) : users.length === 0 ? (
            <div className="bg-gray-100 rounded-lg !p-8 text-center !text-gray-500">
              No hay usuarios registrados
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nombre
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map(userItem => (
                    <tr key={userItem.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {userItem.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {editingUserId === userItem.id ? (
                          <input
                            type="text"
                            name="name"
                            value={editFormData.name}
                            onChange={handleEditFormChange}
                            className="w-full !px-2 !py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <>
                            {userItem.name}
                            {userItem.name === "admin" && (
                              <span className="!ml-2 inline-flex items-center !px-2.5 !py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                Admin
                              </span>
                            )}
                          </>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {editingUserId === userItem.id ? (
                          <input
                            type="email"
                            name="email"
                            value={editFormData.email}
                            onChange={handleEditFormChange}
                            className="w-full !px-2 !py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          userItem.email
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {editingUserId === userItem.id ? (
                          <div className="flex !gap-2">
                            <button
                              onClick={() => handleUpdateUser(userItem.id)}
                              className="bg-green-500 hover:bg-green-600 text-white !px-3 !py-1 !rounded text-sm disabled:opacity-50"
                              disabled={updatingUserId === userItem.id}
                            >
                              {updatingUserId === userItem.id ? 'Guardando...' : 'Guardar'}
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="bg-gray-500 hover:bg-gray-600 text-white !px-3 !py-1 !rounded text-sm"
                            >
                              Cancelar
                            </button>
                          </div>
                        ) : (
                          <>
                            {userItem.name !== "admin" && (
                              <>
                              <div className="flex !gap-2">
                                <button
                                  onClick={() => handleEdit(userItem)}
                                  className="bg-yellow-500 hover:bg-yellow-600 text-white !px-3 !py-1 !rounded text-sm mr-2"
                                >
                                  Editar
                                </button>
                                <button
                                  onClick={() => handleDelete(userItem.id)}
                                  className="bg-red-500 hover:bg-red-600 text-white !px-3 !py-1 !rounded text-sm disabled:opacity-50"
                                  disabled={deletingUserId === userItem.id}
                                >
                                  {deletingUserId === userItem.id ? 'Eliminando...' : 'Eliminar'}
                                </button>
                                </div>
                              </>
                            )}
                            {userItem.name === "admin" && (
                              <span className="text-gray-400 text-sm">Protegido</span>
                            )}
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export { UsersPage };
    