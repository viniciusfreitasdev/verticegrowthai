const items = [
  'Como sua empresa gera leads',
  'Como os leads são atendidos',
  'Onde você perde vendas',
  'O que precisa ser automatizado',
]

const CheckIcon = () => (
  <span
    className="w-5 h-5 flex-shrink-0 bg-center bg-no-repeat bg-contain"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%233b82f6'%3E%3Cpath d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z'/%3E%3C/svg%3E")`,
    }}
  />
)

export default function Offer() {
  return (
    <section id="oferta" className="py-20 md:py-[80px] bg-gradient-to-b from-bg-dark to-bg-card border-t border-border">
      <div className="max-w-[1120px] mx-auto px-6">
        <p className="text-[0.8rem] font-semibold uppercase tracking-widest text-accent mb-3 text-center reveal">Oferta</p>
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 text-center reveal">
          Diagnóstico de Growth Systems
        </h2>
        <div className="max-w-[640px] mx-auto p-12 bg-bg-elevated border-2 border-accent rounded-card-lg shadow-card reveal">
          <p className="text-text-muted max-w-[560px] mb-6">Nós vamos analisar:</p>
          <ul className="list-none mb-6">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-3 mb-3 text-text-muted">
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
          <p>E entregar um plano de implementação.</p>
          <p className="text-[0.9rem] text-text-muted mt-4">Vagas limitadas por mês.</p>
        </div>
      </div>
    </section>
  )
}
