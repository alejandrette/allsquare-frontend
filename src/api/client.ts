import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // envía las cookies httpOnly en cada petición
});

// Más adelante añadiremos aquí el interceptor que renueva el token ante un 401.