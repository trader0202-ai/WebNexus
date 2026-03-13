import { motion } from 'motion/react';
import { ArrowRight, Users, ShieldCheck, Search, Clock, TrendingUp, CheckCircle2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AutoCarousel } from '../components/AutoCarousel';

const benefits = [
  { icon: TrendingUp, title: "Mais Vendas", desc: "Seu site otimizado para transformar visitantes em clientes reais." },
  { icon: Search, title: "Topo do Google", desc: "Seja encontrado exatamente quando seu cliente procurar por você." },
  { icon: ShieldCheck, title: "Autoridade", desc: "Transmita confiança imediata com um design premium e exclusivo." },
  { icon: Clock, title: "Vendedor 24h", desc: "Sua empresa aberta e captando leads mesmo enquanto você dorme." }
];

const steps = [
  { step: "01", title: "Alinhamento", desc: "Entendemos seu negócio e definimos a melhor estratégia." },
  { step: "02", title: "Criação", desc: "Desenvolvemos um design exclusivo e focado em conversão." },
  { step: "03", title: "Aprovação", desc: "Você avalia o site pronto e só paga se estiver 100% satisfeito." }
];

export function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-16 md:py-28 px-4 flex flex-col items-center text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0f0f0f] to-[#0f0f0f] -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border-blue-500/30 text-xs font-bold text-blue-300 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Pare de perder clientes para a concorrência
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display leading-tight mb-6 tracking-tight">
            Transforme visitantes em <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 glow-text">clientes fiéis</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Criamos sites de alta conversão, ultra rápidos e com design premium. 
            <strong className="text-white font-medium"> Risco zero:</strong> nós desenvolvemos e você só paga quando aprovar o resultado final.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              to="/planos"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1 w-full sm:w-auto"
            >
              VER PLANOS E PREÇOS
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="https://wa.me/5514991853886?text=Olá%20WebNexus!%20Quero%20um%20site%20profissional."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full font-bold text-lg transition-all w-full sm:w-auto hover:-translate-y-1"
            >
              Falar com Especialista
            </a>
          </div>

          {/* Social Proof Mini */}
          <div className="flex flex-col items-center justify-center gap-3 opacity-80">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            <p className="text-sm text-gray-400 font-medium">
              Aprovado por dezenas de empresas em todo o Brasil
            </p>
          </div>
        </motion.div>
      </section>

      {/* Pain Points / Agitation */}
      <section className="py-16 px-4 bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a]">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
                Seu site atual está <span className="text-red-400">afastando</span> seus clientes?
              </h2>
              <ul className="space-y-4">
                {[
                  "Demora mais de 3 segundos para carregar",
                  "Fica desconfigurado no celular",
                  "Design amador que não passa confiança",
                  "Não aparece nas buscas do Google"
                ].map((pain, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-400">
                    <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                    </div>
                    <span>{pain}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl border-blue-500/20 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-blue-600/5" />
              <h3 className="text-2xl font-bold mb-6 relative z-10">A Solução WebNexus</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Carregamento ultra rápido (Nota 100)",
                  "100% otimizado para qualquer celular",
                  "Design premium focado em conversão",
                  "Estrutura pronta para SEO (Google)"
                ].map((solution, i) => (
                  <li key={i} className="flex items-center gap-3 text-white font-medium">
                    <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 px-4 bg-[#0a0a0a]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Por que ter um <span className="text-blue-500">site profissional?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Um site não é um gasto, é o seu melhor funcionário. Ele trabalha 24 horas por dia, 7 dias por semana, captando clientes para você.
            </p>
          </div>

          <AutoCarousel className="gap-6 pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 items-stretch">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="w-[260px] sm:w-[280px] xl:w-auto xl:max-w-none flex-shrink-0 snap-center xl:snap-align-none glass-card p-6 sm:p-8 rounded-3xl text-center sm:text-left hover:border-blue-500/30 transition-colors"
                >
                  <div className="w-14 h-14 mx-auto sm:mx-0 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20">
                    <Icon className="w-7 h-7 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{benefit.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{benefit.desc}</p>
                </motion.div>
              );
            })}
          </AutoCarousel>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] to-[#0f0f0f] -z-10" />
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Simples, Rápido e <span className="text-green-500">Sem Risco</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Nosso processo foi desenhado para você não ter dor de cabeça.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative p-8 rounded-3xl glass-card text-center"
              >
                <div className="text-6xl font-black font-display text-white/5 absolute top-4 right-4 select-none">
                  {step.step}
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4 text-white">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] to-transparent opacity-90" />
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-6 text-white tracking-tight">
            Pronto para dominar o seu mercado?
          </h2>
          <p className="text-blue-100 mb-10 text-lg md:text-xl max-w-2xl mx-auto">
            Não deixe seu concorrente roubar os clientes que deveriam ser seus. Escolha seu plano agora e vamos construir sua máquina de vendas.
          </p>
          <Link
            to="/planos"
            className="inline-flex items-center justify-center bg-white text-blue-900 hover:bg-gray-100 px-10 py-5 rounded-full font-black text-lg transition-all shadow-2xl hover:scale-105 w-full sm:w-auto uppercase tracking-wide"
          >
            QUERO MEU SITE AGORA
          </Link>
        </div>
      </section>
    </div>
  );
}
