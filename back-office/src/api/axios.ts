import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const api = axios.create({
  baseURL: 'https://ns-sae-x12-back-preprod.labs.iut-larochelle.fr',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add interceptor to handle CORS errors
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      console.error('Response error:', error.response.status);
      // Handle specific error cases
      if (error.response.status === 401) {
        // Handle unauthorized
        useAuthStore.getState().logout();
      }
    } else if (error.request) {
      console.error('Request error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;