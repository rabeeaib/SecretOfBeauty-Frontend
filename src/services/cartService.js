import api from './api';

export const cartService = {
  // Get user's cart items
  getUserCart: async (userId) => {
    const response = await api.get(`/cart/${userId}`);
    return response.data;
  },

  // Add item to cart
  addToCart: async (cartItem) => {
    const response = await api.post('/cart', cartItem);
    return response.data;
  },

  // Update cart item quantity
  updateCartItem: async (id, quantity) => {
    const response = await api.put(`/cart/${id}`, { quantity });
    return response.data;
  },

  // Remove item from cart
  removeFromCart: async (id) => {
    const response = await api.delete(`/cart/${id}`);
    return response.data;
  },

  // Clear entire cart
  clearCart: async (userId) => {
    const response = await api.delete(`/cart/user/${userId}`);
    return response.data;
  },
};