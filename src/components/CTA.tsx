import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden bg-blue-900/10">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-[#0f0f0f] to-[#0f0f0f]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-5xl md:text-7xl font-bold font-display mb-8 leading-tight tracking-tight">
            Seu concorrente já pode ter um site <span className="text-blue-500">melhor que o seu.</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12">
            Não fique para trás. Tenha um site profissional hoje e comece a dominar o seu mercado.
          </p>
          
          <motion.a
            href="https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20criar%20um%20site."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-full font-bold text-xl transition-all glow-box group"
          >
            CRIAR MEU SITE AGORA
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
