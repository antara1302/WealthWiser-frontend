import axios from 'axios';
import { BASE_URL } from './apiPaths';

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000, // 10 seconds timeout
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    }
});

//request interceptor to add auth token to headers
axiosInstance.interceptors.request.use(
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

//response interceptor to handle responses globally
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // handle errors globally
        if (error.response) {
            if (error.response.status === 401) {
                // handle unauthorized access, e.g., redirect to login
                if (window.location.pathname !== '/login') {
                    window.location.href = '/login';
                    console.error("Unauthorized! Redirecting to login...");
                }
            } else if (error.response.status === 500) {
                console.error("Server error! Please try again later.");
            }
        } else if (error.code === 'ECONNABORTED') {
            console.error("Request timeout! Please try again.");
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;