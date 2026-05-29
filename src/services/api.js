import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'https://garments-erp-backend.onrender.com/api',
    timeout: 60000, // Increased timeout for Render free tier cold starts
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor — attach JWT token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor — handle global errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            const { status } = error.response;

            if (status === 401) {
                // Token expired or invalid — clear storage and redirect to login
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.href = '/login';
            }

            if (status === 403) {
                console.warn('Access forbidden:', error.response.data?.message);
            }

            if (status >= 500) {
                console.error('Server error:', error.response.data?.message || 'Internal server error');
            }
        } else if (error.code === 'ECONNABORTED') {
            console.error('Request timed out. The backend may be waking up (Render free tier). Please try again.');
        } else if (!error.response) {
            console.error('Network error — check your connection or the backend status.');
        }

        return Promise.reject(error);
    }
);

export default api;
