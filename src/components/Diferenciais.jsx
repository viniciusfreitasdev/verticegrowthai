import { X, Check } from 'lucide-react'

const others = ['Campanhas', 'Posts', 'Anúncios']
const us = ['Sistema funcionando', 'Processos organizados', 'Aquisição previsível', 'Escala real e previsível']

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="py-20 md:py-[80px] bg-bg-card">
      <div className="max-w-[1120px] mx-auto px-6">
        <p className="text-[0.8rem] font-semibold uppercase tracking-widest text-accent mb-3 reveal">Diferencial</p>
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 reveal">
          Não somos apenas uma agência
        </h2>
        <p className="text-text-muted mb-8 reveal">
          A maioria das empresas entrega campanhas, posts e anúncios. Nós entregamos infraestrutura de crescimento.
        </p>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-10">
          {/* A maioria entrega */}
          <div
            className="reveal rounded-card-lg border-2 border-border bg-bg-elevated p-6 md:p-8 flex flex-col"
            aria-label="O que a maioria entrega"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-bg-dark border border-border">
                <X className="w-5 h-5 text-red-400" strokeWidth={2.5} aria-hidden />
              </span>
              <h3 className="font-heading font-bold text-lg text-text-muted">A maioria entrega</h3>
            </div>
            <ul className="list-none flex-1 space-y-3">
              {others.map((item) => (
                <li
                  key={item}
                  className="py-3 px-4 rounded-lg bg-bg-dark/60 border border-border text-text-muted flex items-center gap-3"
                >
                  <X className="w-4 h-4 text-red-400/90 flex-shrink-0" strokeWidth={2} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* VS no mobile */}
          <div className="flex md:hidden justify-center my-2">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-bg-dark border-2 border-accent text-accent font-heading font-bold text-sm">
              vs
            </span>
          </div>

          {/* VS / divisor no desktop */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-bg-dark border-2 border-accent text-accent font-heading font-bold text-sm shadow-card">
              vs
            </span>
          </div>

          {/* Nós entregamos */}
          <div
            className="reveal rounded-card-lg border-2 border-accent/50 bg-accent-soft/30 p-6 md:p-8 flex flex-col relative"
            aria-label="O que nós entregamos"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent">
                <Check className="w-5 h-5 text-white" strokeWidth={2.5} aria-hidden />
              </span>
              <h3 className="font-heading font-bold text-lg text-text">Nós entregamos</h3>
            </div>
            <ul className="list-none flex-1 space-y-3">
              {us.map((item) => (
                <li
                  key={item}
                  className="py-3 px-4 rounded-lg bg-bg-dark/40 border border-accent/30 text-text font-medium flex items-center gap-3"
                >
                  <Check className="w-4 h-4 text-success flex-shrink-0" strokeWidth={2.5} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-accent/30">
              <span className="inline-block py-3 px-5 bg-accent text-white font-bold rounded-lg text-base">
                Infraestrutura de crescimento
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
