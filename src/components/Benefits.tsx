import { motion } from 'motion/react';
import { Users, ShieldCheck, Search, Clock } from 'lucide-react';

const benefits = [
  {
    icon: Users,
    title: "Mais clientes todos os dias",
    description: "Um site otimizado atrai visitantes qualificados e os converte em clientes reais para o seu negócio."
  },
  {
    icon: ShieldCheck,
    title: "Credibilidade para sua empresa",
    description: "Transmita confiança e profissionalismo com um design moderno que destaca sua marca da concorrência."
  },
  {
    icon: Search,
    title: "Aparecer no Google",
    description: "Estratégias de SEO aplicadas para que sua empresa seja encontrada por quem procura seus serviços."
  },
  {
    icon: Clock,
    title: "Vender 24 horas por dia",
    description: "Seu site funciona como um vendedor incansável, apresentando seus serviços a qualquer hora do dia ou da noite."
  }
];

export function Benefits() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Por que ter um <span className="text-blue-500">site profissional?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Ter um site não é mais um luxo, é uma necessidade para empresas que desejam crescer e dominar o mercado.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl hover:bg-white/[0.02] transition-colors group"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-blue-500/20">
                  <Icon className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
