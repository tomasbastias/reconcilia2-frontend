import { api } from '../interceptors';

/**
 * Servicio para manejar las peticiones de comentarios
 */
class CommentService {
  /**
   * Obtiene todos los comentarios del muro
   * @returns {Promise} Promesa con la lista de comentarios
   */
  static async obtenerComentarios() {
    try {
      console.log('🔍 Obteniendo comentarios desde:', '/api/comments');
      const response = await api.get('/api/comments');
      console.log('✅ Comentarios obtenidos:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error obteniendo comentarios:', error.response?.status, error.response?.data);
      throw error;
    }
  }

  /**
   * Crea un nuevo comentario en el muro
   * @param {Object} commentData - Datos del comentario
   * @param {string} commentData.text - Texto del comentario (máx 500 caracteres)
   * @param {string} [commentData.author] - Autor del comentario (opcional, máx 100 caracteres)
   * @returns {Promise} Promesa con el comentario creado
   */
  static async crearComentario(commentData) {
    try {
      const response = await api.post('/api/comments', commentData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Elimina todos los comentarios del muro
   * @returns {Promise} Promesa con la respuesta del servidor
   */
  static async eliminarTodosComentarios() {
    try {
      const response = await api.delete('/api/comments');
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default CommentService;
