const bullets = [
  'Estrutura completa de aquisição de clientes',
  'Automação de processos e atendimento',
  'Inteligência artificial aplicada ao crescimento',
  'Sistemas personalizados para sua empresa',
]

const CheckIcon = () => (
  <span
    className="w-[22px] h-[22px] flex-shrink-0 bg-center bg-no-repeat bg-contain"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2322c55e'%3E%3Cpath d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z'/%3E%3C/svg%3E")`,
    }}
  />
)

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-[100px] pb-20"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)' }}>
      <div className="w-full max-w-[1120px] mx-auto px-6">
        <div className="max-w-[900px] pt-5">
          <h1 className="font-heading font-bold text-[clamp(2.25rem,5vw,3.25rem)] leading-[1.15] tracking-tight mb-5 reveal">
            Transforme sua empresa em uma máquina previsível de crescimento com Sistemas e Inteligência Artificial.
          </h1>
          <p className="text-xl text-text-muted mb-8 leading-[1.65] reveal reveal-delay-2">
            Na Vértice On nós estruturamos a infraestrutura digital do seu negócio para gerar mais leads, mais vendas e mais eficiência — tudo de forma automatizada e inteligente.
          </p>
          <ul className="list-none mb-10">
            {bullets.map((text, i) => (
              <li key={i} className={`flex items-center gap-3 mb-3 font-medium reveal ${i > 0 ? 'reveal-delay-3' : ''}`}>
                <CheckIcon />
                {text}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4 items-center reveal reveal-delay-4">
            <a
              href="https://wa.me/5534997820782?text=Olá%20vim%20pelo%20site%20da%20Vértice%20On%20e%20quero%20saber%20mais."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center py-4 px-8 bg-accent text-white rounded-[10px] font-bold text-[1.05rem] no-underline hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-accent transition-all duration-200"
            >
              Quero Escalar Minha Empresa
            </a>
            <a
              href="https://wa.me/5534997820782?text=Olá%20vim%20pelo%20site%20da%20Vértice%20On%20e%20quero%20saber%20mais."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center py-4 px-7 bg-transparent text-text border-2 border-border rounded-[10px] font-semibold hover:border-accent hover:text-accent hover:bg-accent-soft transition-all duration-300"
            >
              Falar com um especialista
            </a>
          </div>
          <div className="mt-12 p-5 px-6 bg-bg-card border border-border rounded-card text-[0.95rem] text-text-muted reveal reveal-delay-4">
            <strong className="text-success">Empresas que estruturam sistemas de crescimento</strong> crescem até 3x mais rápido do que empresas que operam apenas com processos manuais.
          </div>
        </div>
      </div>
    </section>
  )
}
