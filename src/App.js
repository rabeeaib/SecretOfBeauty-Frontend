import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { AppProvider, useApp } from './AppContext';
import { ProductProvider } from './context/ProductContext';
import { authService } from './services/authService';
import './App.css';

// Import Pages
import Home from './pages/Home';
import Makeup from './pages/Makeup';
import SkinCare from './pages/SkinCare';
import BodyCare from './pages/BodyCare';
import Login from './pages/Login';
import Register from './pages/Register';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart';
import Orders from './pages/Orders';

function NavBar() {
  const navigate = useNavigate();
  const { favorites, cart, getCartItemsCount, user, logout } = useApp();

  const handleLogout = () => {
    logout();
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('⚠️ Are you sure you want to DELETE your account?\n\nThis will permanently delete:\n- Your profile\n- All your orders\n- Your cart and favorites\n\nThis action CANNOT be undone!')) {
      return;
    }

    try {
      await authService.deleteUser(user.id);
      alert('Account deleted successfully! ');
      logout();
      navigate('/');
    } catch (error) {
      console.error('Delete account error:', error);
      alert('Failed to delete account! ');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">
          <div className="logo-content">
            <img src={require('./assets/images/logo.png')} alt="Logo" className="logo-image" />
            <div className="logo-text">
              <h1>SecretOfBeauty</h1>
              <span> Your Beauty Secret</span>
            </div>
          </div>
        </Link>
        
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/makeup">Makeup</Link></li>
          <li><Link to="/skincare">Skin Care</Link></li>
          <li><Link to="/bodycare">Body Care</Link></li>
        </ul>

        <div className="nav-actions">
          <Link to="/favorites" className="icon-btn">
             Favorites {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </Link>
          <Link to="/orders" className="icon-btn">
             Orders
          </Link>
          <Link to="/cart" className="icon-btn cart-btn">
             Cart {getCartItemsCount() > 0 && <span className="badge">{getCartItemsCount()}</span>}
          </Link>
          
          {user ? (
            <>
              <span className="user-name" style={{ 
                color: '#ff69b4', 
                fontWeight: 'bold', 
                marginRight: '10px' 
              }}>
                👤 {user.firstName}
              </span>
              <button 
                onClick={handleLogout} 
                className="login-btn"
                style={{ cursor: 'pointer', marginRight: '5px' }}
              >
                Logout
              </button>
              <button 
                onClick={handleDeleteAccount} 
                className="login-btn"
                style={{ 
                  cursor: 'pointer', 
                  backgroundColor: '#dc3545',
                  fontSize: '12px',
                  padding: '8px 12px'
                }}
              >
                 Delete
              </button>
            </>
          ) : (
            <Link to="/login" className="login-btn">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

function AppContent() {
  return (
    <div className="App">
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/makeup" element={<Makeup />} />
          <Route path="/skincare" element={<SkinCare />} />
          <Route path="/bodycare" element={<BodyCare />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <ProductProvider>
      <AppProvider>
        <Router>
          <AppContent />
        </Router>
      </AppProvider>
    </ProductProvider>
  );
}

export default App;