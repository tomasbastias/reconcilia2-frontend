import api, { apiFormData } from './axiosConfig';

// Función para obtener el token JWT del localStorage
const getToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

// Función para mostrar notificaciones de error
const showErrorNotification = (message, errors = []) => {
  // Puedes reemplazar esto con tu sistema de notificaciones preferido
  // (toast, alert, snackbar, etc.)
  console.error('API Error:', message);
  
  if (errors.length > 0) {
    errors.forEach(error => {
      console.error(`${error.field}: ${error.message}`);
    });
  }
  
  // Ejemplo básico con alert (reemplazar con un mejor sistema UI)
  if (typeof window !== 'undefined') {
    alert(`Error: ${message}`);
  }
};

// Interceptor de Request - Añade token JWT y headers comunes
api.interceptors.request.use(
  (config) => {
    // Añadir token JWT si existe
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log para debugging
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`, {
      data: config.data,
      params: config.params,
    });
    
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Interceptor de Response - Maneja errores globales
api.interceptors.response.use(
  (response) => {
    // Log para debugging
    console.log(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, {
      status: response.status,
      data: response.data,
    });
    
    return response;
  },
  (error) => {
    const { response } = error;
    
    if (response) {
      const { status, data } = response;
      
      switch (status) {
        case 401:
          // Token expirado o inválido
          showErrorNotification('Sesión expirada. Por favor, inicia sesión nuevamente.');
          // Redirigir al login
          if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
            window.location.href = '/login';
          }
          break;
          
        case 403:
          showErrorNotification('No tienes permisos para realizar esta acción.');
          break;
          
        case 404:
          showErrorNotification('El recurso solicitado no fue encontrado.');
          break;
          
        case 422:
          // Errores de validación
          const validationErrors = data.errors || [];
          showErrorNotification(data.message || 'Error de validación', validationErrors);
          break;
          
        case 500:
          showErrorNotification('Error interno del servidor. Por favor, intenta más tarde.');
          break;
          
        default:
          showErrorNotification(data.message || 'Error desconocido');
      }
    } else if (error.request) {
      // Error de red o servidor no responde
      showErrorNotification('Error de conexión. Verifica tu internet e intenta nuevamente.');
    } else {
      // Error en la configuración de la petición
      showErrorNotification('Error en la configuración de la petición.');
    }
    
    return Promise.reject(error);
  }
);

// Aplicar los mismos interceptores a apiFormData
apiFormData.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log(`🚀 FormData Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ FormData Request Error:', error);
    return Promise.reject(error);
  }
);

apiFormData.interceptors.response.use(
  (response) => {
    console.log(`✅ FormData Response: ${response.config.method?.toUpperCase()} ${response.config.url}`);
    return response;
  },
  (error) => {
    // Aplicar mismo manejo de errores que api
    return api.interceptors.response.handlers[1].rejected(error);
  }
);

export { api, apiFormData };
