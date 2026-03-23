import Layout from '../components/Layout';

const MaterialPage = () => {
  const materials = [
    {
      title: "Guía de Meditación para Principiantes",
      description: "Aprende las bases de la meditación mindfulness para reducir el estrés y encontrar paz interior.",
      type: "PDF",
      size: "2.5 MB"
    },
    {
      title: "Ejercicios de Respiración Consciente",
      description: "Técnicas de respiración para manejar la ansiedad y mejorar tu bienestar emocional.",
      type: "Video",
      size: "15 min"
    },
    {
      title: "Diario de Gratitud Semanal",
      description: "Plantilla imprimible para practicar la gratitud diaria y transformar tu perspectiva.",
      type: "PDF",
      size: "1.2 MB"
    },
    {
      title: "Taller: Comunicación Asertiva",
      description: "Aprende a expresar tus necesidades y límites de manera respetuosa y efectiva.",
      type: "Audio",
      size: "45 min"
    },
    {
      title: "Guía de Autoestima y Autoaceptación",
      description: "Ejercicios prácticos para construir una relación más sana y amorosa contigo mismo.",
      type: "PDF",
      size: "3.8 MB"
    },
    {
      title: "Meditación Guiada: Liberación de Cargas",
      description: "Sesión guiada para soltar emociones pesadas y encontrar ligereza interior.",
      type: "Audio",
      size: "20 min"
    }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'PDF':
        return (
          <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-5L9 2H4z" clipRule="evenodd" />
          </svg>
        );
      case 'Video':
        return (
          <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
        );
      case 'Audio':
        return (
          <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M18 3a1 1 0 00-1.447-.894L8.763 6H5a3 3 0 000 6h.28l1.771 5.316A1 1 0 008 18h1a1 1 0 001-1v-4.382l6.553 3.276A1 1 0 0018 15V3z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="py-12 bg-gray-50">
        <div className="container-custom">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Material de Apoyo
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Recursos cuidadosamente seleccionados para acompañarte en tu camino de crecimiento personal 
              y bienestar emocional.
            </p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button className="px-4 py-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors duration-200">
              Todos
            </button>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors duration-200 border border-gray-300">
              Meditación
            </button>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors duration-200 border border-gray-300">
              Ejercicios
            </button>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors duration-200 border border-gray-300">
              Guías
            </button>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors duration-200 border border-gray-300">
              Talleres
            </button>
          </div>

          {/* Materials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getTypeIcon(material.type)}
                    <div>
                      <span className="text-sm font-medium text-gray-900">{material.type}</span>
                      <span className="text-sm text-gray-500 ml-2">• {material.size}</span>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {material.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {material.description}
                </p>
                
                <button className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 font-medium">
                  Descargar
                </button>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              📚 Nota Importante
            </h3>
            <p className="text-blue-800 leading-relaxed">
              Este material es complementario y no reemplaza el acompañamiento profesional. 
              Si estás experimentando dificultades emocionales severas, te recomendamos buscar 
              apoyo de un profesional de la salud mental.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MaterialPage;
