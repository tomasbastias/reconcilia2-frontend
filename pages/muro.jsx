import Layout from '../components/Layout';
import CommentBox from '../components/CommentBox';

const MuroPage = () => {
  return (
    <Layout>
      <div className="py-12 bg-gray-50">
        <div className="container-custom">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Muro de Expresión
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Un espacio seguro para compartir tus pensamientos, experiencias y palabras de aliento 
              con nuestra comunidad de apoyo mutuo.
            </p>
          </div>

          {/* Guidelines */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              🫂 Directrices de Comunidad
            </h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Sé respetuoso y compasivo con todos los mensajes</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Comparte desde el corazón, con honestidad y vulnerabilidad</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Este es un espacio sin juicio, donde todas las voces son valiosas</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Los mensajes son temporales y solo visibles durante tu sesión actual</span>
              </li>
            </ul>
          </div>

          {/* Comment Box Component */}
          <CommentBox />
        </div>
      </div>
    </Layout>
  );
};

export default MuroPage;
