const others = ['Campanhas', 'Posts', 'Anúncios']
const us = ['Sistema funcionando', 'Processos organizados', 'Aquisição previsível', 'Escala real']

const CheckIcon = () => (
  <span
    className="w-5 h-5 flex-shrink-0 bg-center bg-no-repeat bg-contain"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2322c55e'%3E%3Cpath d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z'/%3E%3C/svg%3E")`,
    }}
  />
)

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="py-20 md:py-[80px]">
      <div className="max-w-[1120px] mx-auto px-6">
        <p className="text-[0.8rem] font-semibold uppercase tracking-widest text-accent mb-3 reveal">Diferencial</p>
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 reveal">
          Não somos apenas uma agência
        </h2>
        <p className="text-text-muted mb-8 reveal">
          A maioria das empresas entrega campanhas, posts e anúncios. Nós entregamos infraestrutura de crescimento.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-10">
          <div className="reveal">
            <h3 className="text-base text-text-muted mb-4">A maioria entrega:</h3>
            <ul className="list-none">
              {others.map((item) => (
                <li key={item} className="py-3.5 border-b border-border text-text-muted flex items-center gap-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <h3 className="text-base mb-4">Nós entregamos:</h3>
            <ul className="list-none">
              {us.map((item) => (
                <li key={item} className="py-3.5 border-b border-border text-text font-medium flex items-center gap-3">
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
            <span className="inline-block mt-6 py-3 px-5 bg-accent-soft text-accent font-bold rounded-lg text-base">
              Infraestrutura de crescimento
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
