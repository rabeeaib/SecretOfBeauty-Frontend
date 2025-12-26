import api from './api';

export const favoriteService = {
  // Get user's favorites
  getUserFavorites: async (userId) => {
    const response = await api.get(`/favorites/${userId}`);
    return response.data;
  },

  // Add item to favorites
  addToFavorites: async (favorite) => {
    const response = await api.post('/favorites', favorite);
    return response.data;
  },

  // Remove item from favorites
  removeFromFavorites: async (id) => {
    const response = await api.delete(`/favorites/${id}`);
    return response.data;
  },
};