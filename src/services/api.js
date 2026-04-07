// src/services/api.js
// API service with axios configuration
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      delete api.defaults.headers.common['Authorization'];
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const auth = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
  changePassword: (data) => api.post('/auth/change-password', data),
  resetPassword: (email) => api.post('/auth/reset-password', { email }),
};

export const talents = {
  getAll: (params) => api.get('/talents', { params }),
  getById: (id) => api.get(`/talents/${id}`),
  create: (data) => api.post('/talents', data),
  update: (id, data) => api.put(`/talents/${id}`, data),
  delete: (id) => api.delete(`/talents/${id}`),
  uploadMedia: (id, files) => {
    const formData = new FormData();
    files.forEach(file => formData.append('media', file));
    return api.post(`/talents/${id}/media`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const events = {
  getAll: (params) => api.get('/events', { params }),
  getById: (id) => api.get(`/events/${id}`),
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  delete: (id) => api.delete(`/events/${id}`),
  register: (eventId) => api.post(`/events/${eventId}/register`),
  checkRegistration: (eventId) => api.get(`/events/${eventId}/registration-status`),
  getRegistrations: (eventId) => api.get(`/events/${eventId}/registrations`),
};

export const users = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
  updateRole: (id, role) => api.put(`/users/${id}/role`, { role }),
  updateProfile: (data) => api.put('/users/profile', data),
};

export const messages = {
  getConversations: () => api.get('/messages/conversations'),
  getMessages: (userId) => api.get(`/messages/${userId}`),
  sendMessage: (userId, content) => api.post(`/messages/${userId}`, { content }),
  markAsRead: (messageId) => api.put(`/messages/${messageId}/read`),
};

export const admin = {
  getDashboardStats: () => api.get('/admin/stats'),
  getSystemLogs: () => api.get('/admin/logs'),
  approveUser: (userId) => api.put(`/admin/users/${userId}/approve`),
  rejectUser: (userId) => api.put(`/admin/users/${userId}/reject`),
  approveEvent: (eventId) => api.put(`/admin/events/${eventId}/approve`),
  rejectEvent: (eventId) => api.put(`/admin/events/${eventId}/reject`),
  getAllUsers: () => api.get('/admin/users'),
  getAllEvents: () => api.get('/admin/events'),
  getAllTalents: () => api.get('/admin/talents'),
};

// Export all services
export default {
  auth,
  talents,
  events,
  users,
  messages,
  admin,
};