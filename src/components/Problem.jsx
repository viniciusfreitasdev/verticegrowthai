import { TrendingDown, ListTodo, Clock, Hand, Plug } from 'lucide-react'

const problems = [
  { text: 'Falta de previsibilidade de vendas', icon: TrendingDown },
  { text: 'Leads desorganizados', icon: ListTodo },
  { text: 'Atendimento lento ou perdido', icon: Clock },
  { text: 'Processos manuais que travam o crescimento', icon: Hand },
  { text: 'Falta de integração entre ferramentas', icon: Plug },
]

export default function Problem() {
  return (
    <section id="problema" className="py-20 md:py-[80px] bg-bg-card">
      <div className="max-w-[1120px] mx-auto px-6">
        <p className="text-[0.8rem] font-semibold uppercase tracking-widest text-accent mb-3 reveal">O Problema</p>
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 reveal">
          A maioria das empresas tenta crescer no improviso
        </h2>
        <p className="text-text-muted mb-8 reveal">
          Muitas empresas investem em marketing, anúncios e ferramentas, mas continuam enfrentando problemas como:
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 list-none">
          {problems.map(({ text, icon: Icon }, i) => (
            <li
              key={i}
              className={`aspect-square flex flex-col items-center justify-center gap-1.5 p-3 bg-bg-elevated border border-border rounded-card text-text-muted text-center reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}
            >
              <Icon className="w-7 h-7 text-amber-400 flex-shrink-0" strokeWidth={1.5} aria-hidden />
              <span className="text-sm leading-tight">{text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 p-7 bg-bg-dark border border-border rounded-card-lg text-center reveal">
          <p className="text-[1.15rem] text-text-muted mb-2">O resultado?</p>
          <strong className="text-[1.35rem] text-text">A empresa trabalha mais… mas cresce menos do que poderia.</strong>
        </div>
      </div>
    </section>
  )
}
