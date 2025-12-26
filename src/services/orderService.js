import axios from 'axios';

const API_URL = 'http://localhost:8080/api/orders';

export const orderService = {
  createOrder: async (userId) => {
    const response = await axios.post(`${API_URL}/create/${userId}`);
    return response.data;
  },

  getPendingOrder: async (userId) => {
    const response = await axios.get(`${API_URL}/pending/${userId}`);
    return response.data;
  },

  closePendingOrder: async (userId) => {
    const response = await axios.post(`${API_URL}/close/${userId}`);
    return response.data;
  },

  getUserOrders: async (userId) => {
    const response = await axios.get(`${API_URL}/user/${userId}`);
    return response.data;
  },

  getOrderById: async (orderId) => {
    const response = await axios.get(`${API_URL}/${orderId}`);
    return response.data;
  }
};