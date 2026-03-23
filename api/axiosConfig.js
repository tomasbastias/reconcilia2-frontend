import axios from 'axios';

// Configuración base de Axios
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || '', // Usar proxy local
  timeout: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT) || 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Configuración para peticiones que no necesitan JSON (ej. multipart/form-data)
export const apiFormData = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || '', // Usar proxy local
  timeout: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT) || 10000,
  headers: {
    'Content-Type': 'multipart/form-data',
    'Accept': 'application/json',
  },
});

export default api;
