import { useState, useEffect } from 'react';
import { CommentService } from '../api';

const CommentBox = () => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load comments when component mounts
  useEffect(() => {
    loadComments();
  }, []);

  const loadComments = async () => {
    try {
      setIsLoading(true);
      const response = await CommentService.obtenerComentarios();
      setComments(response.data || []);
    } catch (error) {
      // Error is handled globally by interceptors
      setComments([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    setIsSubmitting(true);
    
    try {
      const response = await CommentService.crearComentario({
        text: newComment.trim(),
        author: authorName.trim() || 'Anónimo'
      });
      
      // Add new comment to the list
      setComments([response.data, ...comments]);
      setNewComment('');
      setAuthorName(''); // Limpiar el campo de nombre
    } catch (error) {
      // Error is handled globally by interceptors
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClearAll = async () => {
    try {
      await CommentService.eliminarTodosComentarios();
      setComments([]);
    } catch (error) {
      // Error is handled globally by interceptors
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Comment Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Deja tu mensaje
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
              Tu nombre (opcional)
            </label>
            <input
              type="text"
              id="author"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Anónimo"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 mb-4"
              maxLength={100}
            />
          </div>
          
          <div>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Escribe aquí tus pensamientos, experiencias o palabras de aliento..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none transition-all duration-200"
              rows={4}
              maxLength={500}
            />
            <div className="text-right mt-2">
              <span className="text-sm text-gray-500">
                {newComment.length}/500 caracteres
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500 italic">
              Los comentarios se guardan en la base de datos y son persistentes.
            </div>
            
            <div className="flex space-x-3">
              {comments.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                >
                  Limpiar todos
                </button>
              )}
              
              <button
                type="submit"
                disabled={!newComment.trim() || isSubmitting}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 font-medium"
              >
                {isSubmitting ? 'Publicando...' : 'Publicar'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-100">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-400"></div>
            </div>
            <p className="text-gray-500">
              Cargando mensajes...
            </p>
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-100">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p className="text-gray-500">
              No hay mensajes aún. Sé el primero en compartir algo con la comunidad.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Mensajes de la comunidad ({comments.length})
              </h3>
            </div>
            
            {comments.map((comment) => (
              <div
                key={comment.uuid}
                className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-semibold">
                        {comment.author.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">
                        {comment.author}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(comment.timestamp).toLocaleString('es-ES', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {comment.text}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default CommentBox;
