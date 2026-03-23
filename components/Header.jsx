import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link href="/">
              <a className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">R2</span>
                </div>
                <span className="text-xl font-semibold text-gray-900">Reconcilia2</span>
              </a>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/">
              <a className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium">
                Inicio
              </a>
            </Link>
            <Link href="/muro">
              <a className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium">
                Muro
              </a>
            </Link>
            <Link href="/formulario">
              <a className="text-gray-700 hover:text-primary-600 transition-colors duration-200 font-medium">
                Contacto
              </a>
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-700 hover:text-primary-600 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/">
              <a className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium">
                Inicio
              </a>
            </Link>
            <Link href="/muro">
              <a className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium">
                Muro
              </a>
            </Link>
            <Link href="/formulario">
              <a className="block px-3 py-2 text-gray-700 hover:text-primary-600 font-medium">
                Contacto
              </a>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
