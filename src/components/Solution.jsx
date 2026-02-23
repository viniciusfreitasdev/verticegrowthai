const cards = [
  { num: '1', title: 'Aquisição Inteligente de Clientes', desc: 'Criamos sistemas para gerar e capturar leads de forma previsível.' },
  { num: '2', title: 'Automação de Processos', desc: 'Automatizamos tarefas operacionais que consomem tempo da equipe.' },
  { num: '3', title: 'Inteligência Artificial Aplicada', desc: 'Usamos IA para atendimento, qualificação, análise e otimização.' },
]

export default function Solution() {
  return (
    <section id="solucao" className="py-20 md:py-[80px]">
      <div className="max-w-[1120px] mx-auto px-6">
        <p className="text-[0.8rem] font-semibold uppercase tracking-widest text-accent mb-3 reveal">A Solução</p>
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 reveal">
          Nós construímos Sistemas de Crescimento
        </h2>
        <p className="text-text-muted mb-8 reveal">
          A Vértice On implementa uma estrutura completa de crescimento baseada em três pilares:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {cards.map((card, i) => (
            <div
              key={card.num}
              className={`p-8 bg-bg-card border border-border rounded-card-lg hover:border-accent hover:-translate-y-1 hover:shadow-card transition-all duration-300 reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}
            >
              <span className="inline-flex items-center justify-center w-11 h-11 bg-accent-soft text-accent font-bold text-[1.1rem] rounded-[10px] mb-5">
                {card.num}
              </span>
              <h3 className="text-xl mb-2.5">{card.title}</h3>
              <p className="text-text-muted text-[0.95rem]">{card.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 py-6 px-8 bg-gradient-to-br from-accent-soft to-transparent border border-accent/30 rounded-card-lg text-[1.15rem] font-semibold text-text text-center reveal">
          Um negócio mais eficiente, escalável e lucrativo.
        </p>
      </div>
    </section>
  )
}
