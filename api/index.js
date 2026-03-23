// Exportaciones principales para facil acceso
export { api, apiFormData } from './interceptors';
export { useLoadingState, LoadingSpinner, Skeleton, LoadingButton } from './utils/loadingStates';

// Exportaciones de servicios
export { default as ContactService } from './services/contactService';
export { default as CommentService } from './services/commentService';

// Ejemplo de uso:
/*
import { 
  api, 
  ContactService, 
  CommentService, 
  useLoadingState, 
  LoadingButton 
} from '@/api';

// En un componente React:
const MyComponent = () => {
  const { isLoading, startLoading, stopLoading, error } = useLoadingState();
  
  const handleSubmit = async (data) => {
    startLoading();
    try {
      await ContactService.enviarMensaje(data);
      // Manejar éxito
    } catch (err) {
      // El error ya se maneja globalmente via interceptors
    } finally {
      stopLoading();
    }
  };
  
  return (
    <LoadingButton 
      loading={isLoading} 
      onClick={handleSubmit}
    >
      Enviar mensaje
    </LoadingButton>
  );
};
*/
