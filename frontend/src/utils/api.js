import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests automatically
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

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  register: (userData) =>
    api.post('/auth/register', userData),
  getMe: () =>
    api.get('/auth/me'),
};

// Admin API calls
export const adminAPI = {
  // User Management
  getPlatformOverview: () =>
    api.get('/admin/overview'),
  getAllUsers: (params = {}) =>
    api.get('/admin/users', { params }),
  updateUser: (userId, userData) =>
    api.patch(`/admin/users/${userId}`, userData),
  createUser: (userData) =>
    api.post('/admin/users', userData),

  // Course Management
  getAllCourses: (params = {}) =>
    api.get('/admin/courses', { params }),
  updateCourse: (courseId, courseData) =>
    api.patch(`/admin/courses/${courseId}`, courseData),
  createCourse: (courseData) =>
    api.post('/admin/courses', courseData),
  deleteCourse: (courseId) =>
    api.delete(`/admin/courses/${courseId}`),

  // Financial Management
  getFinancialOverview: () =>
    api.get('/admin/financial/overview'),
  getTransactions: (params = {}) =>
    api.get('/admin/financial/transactions', { params }),
  updatePayout: (payoutId, payoutData) =>
    api.patch(`/admin/financial/payouts/${payoutId}`, payoutData),

  // Enrollment Management
  getEnrollments: (params = {}) =>
    api.get('/admin/enrollments', { params }),
  updateEnrollment: (enrollmentId, enrollmentData) =>
    api.patch(`/admin/enrollments/${enrollmentId}`, enrollmentData),

  // System Settings
  getSettings: () =>
    api.get('/admin/settings'),
  updateSettings: (settings) =>
    api.put('/admin/settings', { settings }),
};

export default api;