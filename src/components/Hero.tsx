import { motion } from 'motion/react';
import { ArrowRight, Monitor, Smartphone, Globe } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-32">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border-blue-500/30">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-sm font-medium tracking-wide text-blue-100">WebNexus Agency</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-[1.1] mb-6 tracking-tight">
              Sua empresa merece um site que <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 glow-text">vende por você.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Na WebNexus criamos sites profissionais, modernos e otimizados para transformar visitantes em clientes.
            </p>
            
            <motion.a
              href="https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20um%20site%20profissional."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all glow-box group"
            >
              CRIAR MEU SITE AGORA
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          {/* 3D Floating Elements */}
          <div className="relative h-[600px] hidden lg:block perspective-1000">
            <motion.div
              animate={{ 
                y: [-10, 10, -10],
                rotateX: [5, -5, 5],
                rotateY: [-15, -5, -15]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Main Screen */}
              <div className="relative z-20 glass-card rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#1a1a1a]">
                <div className="h-8 bg-black/40 border-b border-white/5 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                  alt="Dashboard Preview" 
                  className="w-full h-auto opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Element 1 */}
              <motion.div 
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-12 -top-12 z-30 glass-card p-4 rounded-2xl flex items-center gap-4"
                style={{ transform: 'translateZ(50px)' }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <Monitor className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <div className="text-sm font-bold">100% Responsivo</div>
                  <div className="text-xs text-gray-400">Desktop & Mobile</div>
                </div>
              </motion.div>

              {/* Floating Element 2 */}
              <motion.div 
                animate={{ y: [15, -15, 15] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -left-16 bottom-12 z-30 glass-card p-4 rounded-2xl flex items-center gap-4"
                style={{ transform: 'translateZ(80px)' }}
              >
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <div className="text-sm font-bold">SEO Otimizado</div>
                  <div className="text-xs text-gray-400">Topo do Google</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
