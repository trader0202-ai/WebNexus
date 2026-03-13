import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

export function Guarantee() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto glass-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden glow-border"
        >
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-transparent opacity-50" />
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center mb-8">
              <ShieldCheck className="w-10 h-10 text-blue-500" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
              Você só paga quando o site estiver <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">pronto.</span>
            </h2>
            
            <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
              Desenvolvemos seu site e mostramos ele pronto primeiro. Somente após sua aprovação você realiza o pagamento. Risco zero para você.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
