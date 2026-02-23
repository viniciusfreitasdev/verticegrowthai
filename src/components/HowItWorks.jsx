const steps = [
  { num: '1', title: 'Diagnóstico Estratégico', desc: 'Analisamos o seu negócio, processos e oportunidades.' },
  { num: '2', title: 'Arquitetura de Growth System', desc: 'Desenhamos a estrutura ideal para sua empresa.' },
  { num: '3', title: 'Implementação', desc: 'Construímos automações, integrações e sistemas.' },
  { num: '4', title: 'Otimização Contínua', desc: 'Ajustamos e melhoramos constantemente.' },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 md:py-[80px]">
      <div className="max-w-[1120px] mx-auto px-6">
        <p className="text-[0.8rem] font-semibold uppercase tracking-widest text-accent mb-3 reveal">Nosso processo</p>
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 reveal">
          Como Funciona
        </h2>
        <div className="flex flex-wrap gap-6 mt-10 justify-between">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`flex-1 min-w-[220px] max-w-[260px] p-7 bg-bg-card border border-border rounded-card-lg hover:border-accent transition-colors duration-300 reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}
            >
              <span className="text-3xl font-bold text-accent opacity-50 mb-3 block">{step.num}</span>
              <h3 className="text-[1.05rem] mb-2">{step.title}</h3>
              <p className="text-text-muted text-[0.9rem]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
