import { useState, useEffect } from 'react'
import './App.css'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { LoginForm } from './components/LoginForm';
import { SignupForm } from './components/SignupForm';
import { ProductsPage } from './components/ProductsPage';
import { UsersPage } from './components/UsersPage';

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Cargar usuario desde localStorage al iniciar
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    navigate('/products');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <>
      <Routes>
        <Route 
          path="/" 
          element={user ? <Navigate to="/products" replace /> : <Navigate to="/login" replace />} 
        />
        <Route 
          path="/signup" 
          element={user ? <Navigate to="/products" replace /> : <SignupForm />} 
        />
        <Route 
          path="/login" 
          element={user ? <Navigate to="/products" replace /> : <LoginForm onLoginSuccess={handleLoginSuccess} />} 
        />
        <Route 
          path="/products" 
          element={user ? <ProductsPage user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} 
        />
        <Route 
          path="/users" 
          element={user ? <UsersPage user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} 
        />
      </Routes>
    </>
  )
}

export default App
