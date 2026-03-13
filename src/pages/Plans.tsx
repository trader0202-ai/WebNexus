import { motion } from 'motion/react';
import { Check, Zap, ShieldCheck, Clock, Target, ArrowRight, Star, Crown } from 'lucide-react';
import { AutoCarousel } from '../components/AutoCarousel';

const plans = [
  {
    name: "STARTER",
    price: "499",
    installment: "41,58",
    idealFor: "Autônomos e Iniciantes",
    desc: "Enquanto a concorrência usa templates genéricos, você terá uma Landing Page exclusiva e ultra rápida focada em capturar leads desde o dia 1.",
    delivery: "Mesmo dia",
    features: [
      "1 página (Landing Page)", 
      "Design focado em conversão", 
      "Botão WhatsApp estratégico", 
      "Copywriting persuasivo"
    ],
    link: "https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20o%20SITE%20STARTER%20de%20499.",
    theme: "emerald"
  },
  {
    name: "PROFISSIONAL",
    price: "999",
    installment: "83,25",
    idealFor: "Pequenas Empresas",
    desc: "Sites comuns apenas informam. Este plano cria uma máquina de vendas para dominar seu nicho no Google e transmitir autoridade instantânea.",
    delivery: "Mesmo dia",
    features: [
      "Até 3 páginas otimizadas", 
      "Design premium exclusivo", 
      "SEO Avançado (Bata a concorrência)", 
      "Velocidade Nota 100"
    ],
    link: "https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20o%20SITE%20PROFISSIONAL%20de%20999.",
    theme: "purple"
  },
  {
    name: "EMPRESARIAL",
    price: "1.999",
    installment: "166,58",
    idealFor: "Médias Empresas e Lojas",
    desc: "O seu 'injusto' diferencial competitivo. Animações premium e funil de vendas que seu concorrente não consegue copiar. A máquina definitiva.",
    delivery: "Mesmo dia",
    features: [
      "Até 6 páginas completas", 
      "Animações e Design Premium", 
      "Funil de Conversão Integrado", 
      "Painel Administrativo"
    ],
    link: "https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20o%20SITE%20EMPRESARIAL%20de%201.999.",
    theme: "blue",
    badge: "MAIS VENDIDO"
  },
  {
    name: "PREMIUM",
    price: "2.999",
    installment: "249,91",
    idealFor: "Grandes Corporações",
    desc: "A solução absoluta. Sistemas sob medida, performance extrema e suporte VIP. Para quem não aceita nada menos que a liderança do mercado.",
    delivery: "Mesmo dia",
    features: [
      "Páginas ilimitadas", 
      "Sistema web sob medida", 
      "Performance extrema", 
      "Suporte VIP Prioritário 24/7"
    ],
    link: "https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20o%20SITE%20PREMIUM%20de%202.999.",
    theme: "amber",
    badge: "VIP"
  }
];

export function Plans() {
  return (
    <div className="py-10 md:py-20 px-4 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-[#0f0f0f] to-[#0f0f0f] -z-10" />
      <div className="container mx-auto max-w-7xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass mb-6 border-green-500/30 text-xs font-bold text-green-400 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            Risco Zero: Pague só se aprovar
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6 tracking-tight">
            Investimento que <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 glow-text">retorna em vendas</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Escolha o plano ideal para o seu momento. Todos incluem nossa garantia exclusiva: 
            <strong className="text-white"> você só paga após ver o site pronto e aprovar.</strong>
          </p>
        </motion.div>

        {/* Pricing Grid / Carousel (Optimized for Mobile) */}
        <AutoCarousel className="xl:grid xl:grid-cols-4 gap-4 pt-8 pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 mb-8 items-stretch">
          {plans.map((plan, i) => {
            let cardClasses = "glass-card hover:border-white/20";
            let badgeClasses = "";
            let buttonClasses = "bg-white/5 hover:bg-white/10 text-white border border-white/10";
            let priceColor = "text-white";
            let iconColor = "text-blue-400";
            let iconBg = "bg-white/10";

            if (plan.theme === 'blue') {
              cardClasses = "bg-gradient-to-b from-blue-900/40 to-[#0f0f0f] border-2 border-blue-500 shadow-[0_0_40px_rgba(37,99,235,0.25)] transform xl:-translate-y-4";
              badgeClasses = "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]";
              buttonClasses = "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]";
              priceColor = "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200";
              iconBg = "bg-blue-500/20";
            } else if (plan.theme === 'amber') {
              cardClasses = "bg-gradient-to-b from-amber-900/20 to-[#0f0f0f] border border-amber-500/40 shadow-[0_0_30px_rgba(245,158,11,0.15)] hover:border-amber-500/60";
              badgeClasses = "bg-gradient-to-r from-amber-500 to-yellow-400 text-amber-950 font-black shadow-[0_0_15px_rgba(245,158,11,0.4)]";
              buttonClasses = "bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white shadow-[0_0_20px_rgba(245,158,11,0.3)]";
              priceColor = "text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-100";
              iconColor = "text-amber-400";
              iconBg = "bg-amber-500/20";
            } else if (plan.theme === 'emerald') {
              cardClasses = "bg-gradient-to-b from-emerald-900/20 to-[#0f0f0f] border border-emerald-500/40 shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:border-emerald-500/60";
              buttonClasses = "bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]";
              priceColor = "text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-emerald-100";
              iconColor = "text-emerald-400";
              iconBg = "bg-emerald-500/20";
            } else if (plan.theme === 'purple') {
              cardClasses = "bg-gradient-to-b from-purple-900/20 to-[#0f0f0f] border border-purple-500/40 shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:border-purple-500/60";
              buttonClasses = "bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]";
              priceColor = "text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-100";
              iconColor = "text-purple-400";
              iconBg = "bg-purple-500/20";
            }

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
                className={`w-[260px] sm:w-[280px] xl:w-auto xl:max-w-none flex-shrink-0 snap-center xl:snap-align-none relative rounded-3xl p-5 flex flex-col transition-all duration-300 ${cardClasses}`}
              >
                {plan.badge && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wider flex items-center gap-1.5 z-10 uppercase ${badgeClasses}`}>
                    {plan.theme === "amber" ? <Crown className="w-3.5 h-3.5" /> : <Star className="w-3.5 h-3.5 fill-current" />}
                    {plan.badge}
                  </div>
                )}

                <div className="mb-5 text-center xl:text-left mt-2">
                  <h3 className={`text-xs font-bold mb-1.5 tracking-wider uppercase ${plan.theme === 'amber' ? 'text-amber-400' : plan.theme === 'emerald' ? 'text-emerald-400' : plan.theme === 'purple' ? 'text-purple-400' : 'text-blue-400'}`}>{plan.name}</h3>
                  
                  <div className="flex flex-col items-center xl:items-start mb-3">
                    <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-0.5">12x de</span>
                    <div className="flex items-baseline justify-center xl:justify-start gap-1">
                      <span className="text-lg text-gray-400 font-medium">R$</span>
                      <span className={`text-4xl font-black font-display tracking-tight ${priceColor}`}>{plan.installment}</span>
                    </div>
                    <span className="text-[10px] text-gray-500 mt-0.5">ou R$ {plan.price} à vista</span>
                  </div>
                  
                  {/* Persuasive Description */}
                  <p className="text-[12px] text-gray-300 leading-relaxed mb-4 min-h-[60px]">
                    {plan.desc}
                  </p>

                  {/* Compact Info Box */}
                  <div className="flex flex-col gap-1.5 text-[11px] text-gray-300 bg-black/30 p-2.5 rounded-xl border border-white/5">
                    <div className="flex items-center gap-2 justify-center xl:justify-start">
                      <Target className={`w-3.5 h-3.5 ${iconColor}`} />
                      <span>Para: <strong className="text-white">{plan.idealFor}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 justify-center xl:justify-start">
                      <Clock className={`w-3.5 h-3.5 ${iconColor}`} />
                      <span>Entrega: <strong className="text-white">{plan.delivery}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-5" />

                {/* Features */}
                <ul className="space-y-2.5 mb-6 flex-grow">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2.5 text-[13px]">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${iconBg} ${iconColor}`}>
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-gray-300 leading-tight">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Persuasion Block: Risk Free */}
                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-2.5 mb-5 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                  <span className="text-[11px] text-green-400 font-medium leading-tight text-left">
                    <strong>Risco Zero:</strong> Pague SÓ depois de ver o site pronto e aprovado!
                  </span>
                </div>

                <a
                  href={plan.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 rounded-xl font-bold text-[13px] transition-all flex items-center justify-center gap-2 group ${buttonClasses}`}
                >
                  CRIAR MEU SITE
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            );
          })}
        </AutoCarousel>

        {/* Guarantee Section (Compact) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden glow-border mt-8"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-blue-900/10 to-transparent opacity-50" />
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-6 border border-green-500/20">
              <ShieldCheck className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-2xl md:text-4xl font-bold font-display mb-4">
              Garantia de Risco Zero
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              Nós confiamos no nosso trabalho. Desenvolvemos o seu site e você <strong className="text-white">só realiza o pagamento se aprovar 100%</strong> do projeto. Sem letras miúdas.
            </p>
            <a
              href="https://wa.me/5514991853886?text=Olá%20WebNexus!%20Gostei%20da%20garantia%20de%20risco%20zero.%20Quero%20saber%20mais."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(22,163,74,0.4)] hover:shadow-[0_0_30px_rgba(22,163,74,0.6)] hover:-translate-y-1"
            >
              TIRAR DÚVIDAS
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
