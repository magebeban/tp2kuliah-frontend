import axios from "axios";

// Base URL backend diambil dari environment variable, dengan fallback ke
// server lokal default (lihat README / .env.example).
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Kalau ada token JWT tersimpan di localStorage, sisipkan otomatis ke
// setiap request sebagai header Authorization.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Kalau backend menolak token (401 = kedaluwarsa/tidak valid), bersihkan
// sesi yang tersimpan supaya frontend tidak "mengira" user masih login.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    return Promise.reject(error);
  }
);

export default apiClient;
