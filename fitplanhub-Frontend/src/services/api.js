import axios from 'axios';

// 1. Axios Instance Create karein
// Base URL wahi dalein jahan aapka backend chal raha hai (eg: localhost:5000)
const api = axios.create({
  baseURL: 'http://localhost:5000/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Interceptor: Har request ke sath Token bhejne ke liye
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 3. API Functions
const apiService = {
  // Auth APIs
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    // Backend se { token, user } expect kar rahe hain
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.user.role);
    }
    return response.data;
  },

  signup: async (userData) => {
    const response = await api.post('/auth/signup', userData);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.user.role);
    }
    return response.data;
  },

  // User & Trainer APIs
  getUser: async (userId) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },

  toggleFollow: async (followerId, trainerId) => {
    const response = await api.post('/users/follow', { followerId, trainerId });
    return response.data;
  },

  // Plans APIs
  getPlans: async () => {
    const response = await api.get('/plans');
    return response.data;
  },

  getPlanById: async (id) => {
    const response = await api.get(`/plans/${id}`);
    return response.data;
  },

  createPlan: async (planData) => {
    const response = await api.post('/plans', planData);
    return response.data;
  },

  deletePlan: async (id) => {
    const response = await api.delete(`/plans/${id}`);
    return response.data;
  },

  subscribe: async (userId, planId) => {
    const response = await api.post('/subscriptions', { userId, planId });
    return response.data;
  }
};

export default apiService;