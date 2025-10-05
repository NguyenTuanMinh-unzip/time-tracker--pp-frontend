import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    register: (data) => api.post("/auth/register", data),
    login: (data) => api.post("/auth/login", data),
    getCurrentUser: () => api.get("/auth/me"),
};

export const timerAPI = {
    getAll: () => api.get("/timers"),
    getStats: () => api.get("/timers/stats"),
    create: (data) => api.post("/timers", data),
    update: (id, data) => api.put(`/timers/${id}`, data),
    delete: (id) => api.delete(`/timers/${id}`),
};

export default api;
