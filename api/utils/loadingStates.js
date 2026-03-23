import { useState, useCallback } from 'react';

/**
 * Hook personalizado para manejar estados de carga
 * @param {boolean} initialState - Estado inicial de carga
 * @returns {Object} Objeto con utilidades para manejar loading states
 */
export const useLoadingState = (initialState = false) => {
  const [isLoading, setIsLoading] = useState(initialState);
  const [error, setError] = useState(null);

  const startLoading = useCallback(() => {
    setIsLoading(true);
    setError(null);
  }, []);

  const stopLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  const setErrorState = useCallback((error) => {
    setError(error);
    setIsLoading(false);
  }, []);

  const reset = useCallback(() => {
    setIsLoading(false);
    setError(null);
  }, []);

  return {
    isLoading,
    error,
    startLoading,
    stopLoading,
    setErrorState,
    reset,
  };
};

/**
 * Componente Loading Spinner básico
 * @param {Object} props - Props del componente
 * @param {string} props.size - Tamaño del spinner ('sm', 'md', 'lg')
 * @param {string} props.className - Clases CSS adicionales
 */
export const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-2 border-gray-300 border-t-blue-600`}
      />
    </div>
  );
};

/**
 * Componente Skeleton para mostrar mientras carga contenido
 * @param {Object} props - Props del componente
 * @param {string} props.width - Ancho del skeleton
 * @param {string} props.height - Alto del skeleton
 * @param {string} props.className - Clases CSS adicionales
 */
export const Skeleton = ({ width = 'w-full', height = 'h-4', className = '' }) => {
  return (
    <div
      className={`${width} ${height} bg-gray-200 rounded animate-pulse ${className}`}
    />
  );
};

/**
 * Componente Button con loading state integrado
 * @param {Object} props - Props del componente
 * @param {boolean} props.loading - Estado de carga
 * @param {boolean} props.disabled - Estado deshabilitado
 * @param {string} props.children - Contenido del botón
 * @param {string} props.className - Clases CSS adicionales
 * @param {Function} props.onClick - Función onClick
 */
export const LoadingButton = ({ 
  loading = false, 
  disabled = false, 
  children, 
  className = '', 
  onClick,
  ...props 
}) => {
  return (
    <button
      className={`${className} relative inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed`}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingSpinner size="sm" />
        </div>
      )}
      <span className={loading ? 'opacity-0' : ''}>
        {children}
      </span>
    </button>
  );
};

export default {
  useLoadingState,
  LoadingSpinner,
  Skeleton,
  LoadingButton,
};
