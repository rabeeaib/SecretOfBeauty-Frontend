import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartService } from './services/cartService';
import { favoriteService } from './services/favoriteService';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [user, setUser] = useState(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData.user);
      loadUserData(userData.user.id);
    } else {
      // Load from localStorage if not logged in
      const savedCart = localStorage.getItem('cart');
      const savedFavorites = localStorage.getItem('favorites');
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Load cart and favorites from backend
  const loadUserData = async (userId) => {
    try {
      const userCart = await cartService.getUserCart(userId);
      const userFavorites = await favoriteService.getUserFavorites(userId);
      setCart(userCart);
      setFavorites(userFavorites);
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  // Add to Cart
  const addToCart = async (product) => {
    if (user) {
      try {
        const cartItem = {
          userId: user.id,
          productId: product.id,
          quantity: 1
        };
        const newItem = await cartService.addToCart(cartItem);
        setCart([...cart, newItem]);
      } catch (error) {
        console.error('Error adding to cart:', error);
      }
    } else {
      const existingItem = cart.find(item => item.id === product.id);
      if (existingItem) {
        updateQuantity(product.id, existingItem.quantity + 1);
      } else {
        const newCart = [...cart, { ...product, quantity: 1 }];
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
      }
    }
  };

  // Update Quantity
  const updateQuantity = async (productId, quantity) => {
    if (user) {
      try {
        const item = cart.find(item => item.product?.id === productId);
        if (item) {
          await cartService.updateCartItem(item.id, quantity);
          const updatedCart = cart.map(item =>
            item.product?.id === productId ? { ...item, quantity } : item
          );
          setCart(updatedCart);
        }
      } catch (error) {
        console.error('Error updating quantity:', error);
      }
    } else {
      const updatedCart = cart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      );
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
  };

  // Remove from Cart
  const removeFromCart = async (productId) => {
    if (user) {
      try {
        const item = cart.find(item => item.product?.id === productId);
        if (item) {
          await cartService.removeFromCart(item.id);
          setCart(cart.filter(item => item.product?.id !== productId));
        }
      } catch (error) {
        console.error('Error removing from cart:', error);
      }
    } else {
      const updatedCart = cart.filter(item => item.id !== productId);
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
  };

  // Get Cart Items Count
  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + (item.quantity || 0), 0);
  };

  // Get Cart Total
  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const price = user ? item.product?.price : item.price;
      return total + (price * item.quantity);
    }, 0);
  };

  // Add to Favorites
  const addToFavorites = async (product) => {
    if (user) {
      try {
        const favorite = {
          userId: user.id,
          productId: product.id
        };
        const newFavorite = await favoriteService.addToFavorites(favorite);
        setFavorites([...favorites, newFavorite]);
      } catch (error) {
        console.error('Error adding to favorites:', error);
      }
    } else {
      if (!favorites.find(fav => fav.id === product.id)) {
        const newFavorites = [...favorites, product];
        setFavorites(newFavorites);
        localStorage.setItem('favorites', JSON.stringify(newFavorites));
      }
    }
  };

  // Remove from Favorites
  const removeFromFavorites = async (productId) => {
    if (user) {
      try {
        const favorite = favorites.find(fav => fav.product?.id === productId);
        if (favorite) {
          await favoriteService.removeFromFavorites(favorite.id);
          setFavorites(favorites.filter(fav => fav.product?.id !== productId));
        }
      } catch (error) {
        console.error('Error removing from favorites:', error);
      }
    } else {
      const updatedFavorites = favorites.filter(fav => fav.id !== productId);
      setFavorites(updatedFavorites);
      localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    }
  };

  // Check if product is favorite
  const isFavorite = (productId) => {
    if (user) {
      return favorites.some(fav => fav.product?.id === productId);
    }
    return favorites.some(fav => fav.id === productId);
  };

  // Login
  const login = (userData) => {
    setUser(userData.user);
    localStorage.setItem('user', JSON.stringify(userData));
    loadUserData(userData.user.id);
  };

  // Logout
  const logout = () => {
    setUser(null);
    setCart([]);
    setFavorites([]);
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    localStorage.removeItem('favorites');
  };

  return (
    <AppContext.Provider value={{
      cart,
      favorites,
      user,
      addToCart,
      removeFromCart,
      updateQuantity,
      getCartItemsCount,
      getCartTotal,
      addToFavorites,
      removeFromFavorites,
      isFavorite,
      login,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);