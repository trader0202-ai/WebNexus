import { Outlet, Link, useLocation } from 'react-router-dom';
import { Globe, MessageCircle } from 'lucide-react';

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f0f] text-white font-sans selection:bg-blue-500/30 relative">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center group-hover:bg-blue-500 transition-colors">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold font-display text-lg tracking-tight">WebNexus</span>
          </Link>
          
          <nav className="flex items-center gap-4 md:gap-6 text-sm font-medium">
            <Link 
              to="/" 
              className={`transition-colors ${location.pathname === '/' ? 'text-blue-400' : 'text-gray-400 hover:text-white'}`}
            >
              Início
            </Link>
            <Link 
              to="/planos" 
              className={`transition-colors ${location.pathname === '/planos' ? 'text-blue-400' : 'text-gray-400 hover:text-white'}`}
            >
              Planos
            </Link>
            <a 
              href="https://wa.me/5514991853886?text=Olá%20WebNexus!%20Gostaria%20de%20saber%20mais."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-full transition-colors font-bold"
            >
              Falar no WhatsApp
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0a0a0a] py-8 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-bold font-display">WebNexus</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">Criação de Sites Profissionais de Alta Conversão</p>
          <a 
            href="https://wa.me/5514991853886" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-lg font-semibold text-blue-400 hover:text-blue-300 transition-colors block mb-6"
          >
            (14) 99185-3886
          </a>
          <div className="border-t border-white/10 pt-6">
            <p className="text-gray-400 text-xs italic">
              "Transformamos visitantes em clientes fiéis."
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/5514991853886?text=Olá%20WebNexus!%20Estou%20no%20site%20e%20gostaria%20de%20tirar%20uma%20dúvida."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-400 text-white p-4 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all hover:-translate-y-1 group flex items-center justify-center"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-white text-gray-900 text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
          Fale com um especialista
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 border-4 border-transparent border-l-white"></span>
        </span>
      </a>
    </div>
  );
}
