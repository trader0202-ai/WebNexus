import { Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-display tracking-tight">WebNexus</h3>
              <p className="text-sm text-gray-500">Criação de Sites Profissionais</p>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-500 mb-1">Fale conosco pelo WhatsApp</p>
            <a 
              href="https://wa.me/5514991853886" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xl font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              (14) 99185-3886
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} WebNexus. Todos os direitos reservados.
          </p>
          <p className="text-gray-400 font-medium italic">
            "Transformamos ideias em presença digital."
          </p>
        </div>
      </div>
    </footer>
  );
}
