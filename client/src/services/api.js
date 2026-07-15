// src/services/api.js — Axios instance and all API call functions

import axios from 'axios';

// Create a configured Axios instance
const api = axios.create({
  baseURL: '/api', // Proxied to http://localhost:5000/api via vite.config.js
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — automatically attach JWT token from localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('vv_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle global errors like 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If the token is expired or invalid, clear the session
    if (error.response?.status === 401) {
      localStorage.removeItem('vv_token');
      localStorage.removeItem('vv_user');
      // Redirect to login page
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─── Auth API ─────────────────────────────────────────────────

export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);

// ─── Ideas API ────────────────────────────────────────────────

export const analyzeIdea = (description) =>
  api.post('/ideas/analyze', { description });

export const getUserIdeas = () => api.get('/ideas');

export const getIdeaById = (id) => api.get(`/ideas/${id}`);

export const deleteIdea = (id) => api.delete(`/ideas/${id}`);

// ─── Profile API ──────────────────────────────────────────────

export const getUserProfile = () => api.get('/profile');

export default api;
