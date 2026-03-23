import Layout from '../components/Layout';
import Link from 'next/link';

const HomePage = () => {
  return (
    <Layout>
      <div className="py-12">
        <div className="container-custom">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Bienvenidos a <span className="text-primary-600">Reconcilia2</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Un espacio seguro de apoyo mutuo donde encontramos juntos el camino hacia la reconciliación 
              y el bienestar emocional.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Group Photo */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg">
                  <img 
                    src="/img.png"
                    alt="Grupo Reconcilia2"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                ¿Qué es Reconcilia2?
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Reconcilia2 es un programa integral de autoayuda
                  diseñado para personas que buscan mejorar su calidad de vida a través del apoyo mutuo 
                  y las herramientas terapéuticas probadas.
                </p>
                <p>
                  Nuestro propósito es crear un ambiente de confianza donde cada participante pueda 
                  compartir sus experiencias, aprender de los demás y desarrollar nuevas estrategias 
                  para enfrentar los desafíos de la vida con mayor resiliencia y esperanza.
                </p>
                <p>
                  A través de reuniones semanales, talleres prácticos y actividades comunitarias, 
                  construimos juntos una red de apoyo que fortalece el crecimiento personal y la 
                  reconciliación con nosotros mismos y con los demás.
                </p>
              </div>
            </div>
          </div>

          {/* R2 Logo */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-white rounded-full shadow-lg border-4 border-primary-100">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-1">Reconcilia2</div>
                <div className="text-xs text-gray-600">Grupo de Apoyo</div>
              </div>
            </div>
          </div>

          {/* Navigation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/muro">
              <a className="group">
                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors duration-200">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Muro de Expresión</h3>
                  <p className="text-gray-600">Comparte tus pensamientos y experiencias con la comunidad en un espacio seguro y respetuoso.</p>
                </div>
              </a>
            </Link>

            <Link href="/formulario">
              <a className="group">
                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors duration-200">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Contacto</h3>
                  <p className="text-gray-600">Envíanos tus preguntas o solicitudes de información. Estamos aquí para ayudarte en tu camino.</p>
                </div>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
