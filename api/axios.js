import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9090",
});

api.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  // skip auth APIs
  const isAuthRoute =
    config.url.includes("/auth/login") ||
    config.url.includes("/auth/register");

  if (token && !isAuthRoute) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;