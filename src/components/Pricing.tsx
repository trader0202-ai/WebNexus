import { motion } from 'motion/react';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: "SITE STARTER",
    price: "500",
    features: [
      "1 página profissional",
      "Design moderno",
      "Botão WhatsApp",
      "Site rápido"
    ],
    buttonText: "QUERO ESSE SITE",
    link: "https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20o%20SITE%20STARTER%20de%20500.",
    highlighted: false
  },
  {
    name: "SITE PROFISSIONAL",
    price: "1000",
    features: [
      "Até 3 páginas",
      "Design premium",
      "SEO básico",
      "Integração WhatsApp"
    ],
    buttonText: "QUERO ESSE SITE",
    link: "https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20o%20SITE%20PROFISSIONAL%20de%201000.",
    highlighted: false
  },
  {
    name: "SITE EMPRESARIAL",
    price: "2000",
    features: [
      "Até 6 páginas",
      "Design avançado",
      "Otimizado para Google",
      "Ultra rápido"
    ],
    buttonText: "QUERO ESSE SITE",
    link: "https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20o%20SITE%20EMPRESARIAL%20de%202000.",
    highlighted: false
  },
  {
    name: "SITE PREMIUM",
    price: "3000",
    features: [
      "Design exclusivo",
      "Páginas ilimitadas",
      "Performance máxima",
      "Suporte prioritário"
    ],
    buttonText: "QUERO O SITE PREMIUM",
    link: "https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20o%20SITE%20PREMIUM%20de%203000.",
    highlighted: true,
    badge: "MAIS COMPLETO"
  }
];

export function Pricing() {
  return (
    <section className="py-24 relative bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Escolha o site ideal para <span className="text-blue-500">seu negócio</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Planos transparentes e sem surpresas. Invista no crescimento da sua empresa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 ${
                plan.highlighted 
                  ? 'bg-gradient-to-b from-blue-900/40 to-[#0f0f0f] border border-blue-500/50 shadow-[0_0_40px_rgba(37,99,235,0.2)] transform lg:-translate-y-4' 
                  : 'glass-card'
              } flex flex-col h-full`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider flex items-center gap-1 shadow-lg shadow-blue-500/30">
                  <Zap className="w-3 h-3" />
                  {plan.badge}
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-300 mb-4">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl text-gray-400">R$</span>
                  <span className="text-5xl font-bold font-display text-white">{plan.price}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-gray-300">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.highlighted ? 'bg-blue-500/20 text-blue-400' : 'bg-white/5 text-gray-400'}`}>
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-4 rounded-xl font-semibold text-sm transition-all text-center block ${
                  plan.highlighted
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                {plan.buttonText}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
