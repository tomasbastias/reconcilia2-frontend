import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container-custom">
        <div className="py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* About Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Reconcilia2</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Un espacio de apoyo y crecimiento mutuo para personas que buscan reconciliación 
                y bienestar emocional en un ambiente de confianza y respeto.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/">
                    <a className="text-gray-300 hover:text-white transition-colors duration-200">
                      Inicio
                    </a>
                  </Link>
                </li>
                <li>
                  <Link href="/muro">
                    <a className="text-gray-300 hover:text-white transition-colors duration-200">
                      Muro de Expresión
                    </a>
                  </Link>
                </li>
                <li>
                  <Link href="/formulario">
                    <a className="text-gray-300 hover:text-white transition-colors duration-200">
                      Contacto
                    </a>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contacto</h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p>Teléfono: +54 9 2616 96-2653</p>
                <p>Reuniones: Todos los lunes 20:30hs</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-8 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
              <p>&copy; 2026 Reconcilia2. Todos los derechos reservados.</p>
              <p className="mt-2 md:mt-0">
                Hecho con ❤️ para nuestra comunidad
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
