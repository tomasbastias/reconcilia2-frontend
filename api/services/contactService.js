import { api } from '../interceptors';

/**
 * Servicio para manejar las peticiones de contacto
 */
class ContactService {
  /**
   * Envía un mensaje de contacto
   * @param {Object} contactData - Datos del contacto
   * @param {string} contactData.name - Nombre del contacto (máx 100 caracteres)
   * @param {string} contactData.email - Email del contacto
   * @param {string} contactData.message - Mensaje (entre 10 y 1000 caracteres)
   * @returns {Promise} Promesa con la respuesta del servidor
   */
  static async enviarMensaje(contactData) {
    try {
      console.log('📤 Enviando mensaje de contacto:', contactData);
      const response = await api.post('/api/contact', contactData);
      console.log('✅ Mensaje enviado exitosamente:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Error enviando mensaje:', error.response?.status, error.response?.data);
      throw error;
    }
  }
}

export default ContactService;
