const results = [
  'Responder leads mais rápido',
  'Aumentar taxa de conversão',
  'Reduzir trabalho manual',
  'Escalar vendas com previsibilidade',
  'Tomar decisões com dados',
  'Integrar equipes e ferramentas',
]

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent mx-auto mb-3">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <path d="M22 4L12 14.01l-3-3" />
  </svg>
)

export default function Results() {
  return (
    <section id="resultados" className="py-20 md:py-[80px] bg-bg-card">
      <div className="max-w-[1120px] mx-auto px-6">
        <p className="text-[0.8rem] font-semibold uppercase tracking-widest text-accent mb-3 reveal">Resultados Esperados</p>
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 reveal">
          O que empresas estruturadas conseguem
        </h2>
        <p className="text-text-muted max-w-[560px] mb-8 reveal">Empresas que estruturam seus sistemas conseguem:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-10">
          {results.map((text, i) => (
            <div
              key={text}
              className={`p-6 bg-bg-elevated border border-border rounded-card text-center hover:border-accent transition-colors duration-300 reveal ${i > 0 ? `reveal-delay-${Math.min(i, 4)}` : ''}`}
            >
              <CheckIcon />
              <p className="text-[0.95rem] font-medium">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
