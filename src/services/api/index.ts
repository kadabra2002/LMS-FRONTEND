import axios from 'axios';

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for authentication
api.interceptors.request.use(
  (config) => {
    // Add auth token when available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Progress Tracking API
export const progressApi = {
  getTracking: () => api.get('/progress/tracking'),
  getAssessments: () => api.get('/progress/assessments'),
  getAttendance: () => api.get('/progress/attendance'),
  getAnalytics: () => api.get('/progress/analytics'),
  createTracking: (data: any) => api.post('/progress/tracking', data),
  updateTracking: (id: string, data: any) => api.put(`/progress/tracking/${id}`, data),
  deleteTracking: (id: string) => api.delete(`/progress/tracking/${id}`),
};

// Learning Paths API
export const learningPathsApi = {
  getAll: () => api.get('/learning-paths'),
  getById: (id: string) => api.get(`/learning-paths/${id}`),
  create: (data: any) => api.post('/learning-paths', data),
  update: (id: string, data: any) => api.put(`/learning-paths/${id}`, data),
  delete: (id: string) => api.delete(`/learning-paths/${id}`),
};

// Assessments API
export const assessmentsApi = {
  getAll: () => api.get('/assessments'),
  getById: (id: string) => api.get(`/assessments/${id}`),
  create: (data: any) => api.post('/assessments', data),
  update: (id: string, data: any) => api.put(`/assessments/${id}`, data),
  delete: (id: string) => api.delete(`/assessments/${id}`),
  getResults: (id: string) => api.get(`/assessments/${id}/results`),
};

// Targets & Reminders API
export const targetsApi = {
  getAll: () => api.get('/targets'),
  getById: (id: string) => api.get(`/targets/${id}`),
  create: (data: any) => api.post('/targets', data),
  update: (id: string, data: any) => api.put(`/targets/${id}`, data),
  delete: (id: string) => api.delete(`/targets/${id}`),
  getReminders: () => api.get('/targets/reminders'),
};

// Course Scheduling API
export const schedulesApi = {
  getAll: () => api.get('/schedules'),
  getById: (id: string) => api.get(`/schedules/${id}`),
  create: (data: any) => api.post('/schedules', data),
  update: (id: string, data: any) => api.put(`/schedules/${id}`, data),
  delete: (id: string) => api.delete(`/schedules/${id}`),
  getByDate: (date: string) => api.get(`/schedules?date=${date}`),
};

// Activity Management API
export const activitiesApi = {
  getAll: () => api.get('/activities'),
  getById: (id: string) => api.get(`/activities/${id}`),
  create: (data: any) => api.post('/activities', data),
  update: (id: string, data: any) => api.put(`/activities/${id}`, data),
  delete: (id: string) => api.delete(`/activities/${id}`),
};

// Automation API
export const automationApi = {
  getAll: () => api.get('/automation'),
  getById: (id: string) => api.get(`/automation/${id}`),
  create: (data: any) => api.post('/automation', data),
  update: (id: string, data: any) => api.put(`/automation/${id}`, data),
  delete: (id: string) => api.delete(`/automation/${id}`),
  execute: (id: string) => api.post(`/automation/${id}/execute`),
};

// Localization API
export const localizationApi = {
  getAll: () => api.get('/localization'),
  getByLanguage: (language: string) => api.get(`/localization/${language}`),
  create: (data: any) => api.post('/localization', data),
  update: (id: string, data: any) => api.put(`/localization/${id}`, data),
  delete: (id: string) => api.delete(`/localization/${id}`),
};

// Analytics & Reports API
export const analyticsApi = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getReports: () => api.get('/analytics/reports'),
  getUserAnalytics: () => api.get('/analytics/users'),
  getCourseAnalytics: () => api.get('/analytics/courses'),
  getPerformanceAnalytics: () => api.get('/analytics/performance'),
  generateReport: (type: string, filters: any) => 
    api.post(`/analytics/reports/${type}`, filters),
};

export default api;