import { useState } from 'react'

const items = [
  {
    q: 'Como eu sei se minha empresa realmente precisa de um Growth System?',
    a: 'Se sua empresa depende muito de esforço manual para vender, responder clientes ou organizar leads, provavelmente já existe um gargalo de crescimento. Muitas empresas geram interesse, mas perdem oportunidades por falta de processo. Um Growth System organiza aquisição, atendimento e vendas em um fluxo previsível, permitindo crescer com mais controle e menos improviso.',
  },
  {
    q: 'Qual é a diferença entre vocês e uma agência de marketing?',
    a: 'A maioria das agências foca em gerar tráfego ou visibilidade. O foco aqui é estruturar todo o processo que transforma interesse em vendas. Isso envolve CRM bem organizado, automações, follow-ups, integração entre ferramentas e inteligência sobre os dados do negócio. O objetivo não é apenas atrair pessoas, mas criar um sistema que converte de forma consistente.',
  },
  {
    q: 'Minha empresa já usa CRM ou algumas automações. Ainda faz sentido?',
    a: 'Na maioria das vezes sim. Muitas empresas possuem ferramentas, mas não possuem um sistema claro. É comum encontrar CRM pouco usado, automações desconectadas e leads espalhados em vários canais. O trabalho é organizar tudo para que as ferramentas funcionem juntas e apoiem o crescimento do negócio.',
  },
  {
    q: 'Em quanto tempo começo a perceber resultados?',
    a: 'Algumas melhorias aparecem rapidamente, principalmente na organização e na velocidade de atendimento. Com o sistema rodando, fica mais fácil acompanhar leads, reduzir tarefas manuais e entender o funil de vendas. Resultados maiores costumam aparecer conforme os processos são utilizados e otimizados ao longo do tempo.',
  },
  {
    q: 'Vou precisar de equipe técnica para operar?',
    a: 'Não. A estrutura é pensada para ser simples de usar no dia a dia. O objetivo é facilitar a rotina da equipe, não criar complexidade. Durante a implementação também é mostrado como tudo funciona para que o time consiga operar com tranquilidade.',
  },
  {
    q: 'Isso funciona para empresas menores?',
    a: 'Sim, muitas vezes é onde o impacto é maior. Empresas em crescimento costumam sofrer com falta de organização, perda de leads e processos improvisados. Quando a estrutura certa entra cedo, o negócio ganha clareza e consegue escalar de forma mais saudável.',
  },
  {
    q: 'Automação não deixa o atendimento impessoal?',
    a: 'Quando mal feita pode acontecer. Quando bem planejada, a automação melhora a experiência. Ela ajuda a responder mais rápido, organizar informações e direcionar o cliente. Assim a equipe entra nas conversas com mais contexto e no momento certo.',
  },
  {
    q: 'Como vocês descobrem onde estou perdendo vendas?',
    a: 'É feita uma análise do processo atual de geração e atendimento de leads. Observa-se como os contatos chegam, quanto tempo levam para ser respondidos, onde as conversas param e como o follow-up acontece. Esse tipo de análise costuma revelar gargalos que muitas vezes passam despercebidos.',
  },
  {
    q: 'O diagnóstico realmente vale a pena?',
    a: 'O diagnóstico serve para mostrar de forma clara como está o funcionamento atual do crescimento da empresa. Ele ajuda a identificar perdas de oportunidades, processos que podem ser automatizados e melhorias possíveis na estrutura comercial. Mesmo antes de qualquer implementação, muitas empresas já ganham uma nova visão do próprio negócio.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="py-20 md:py-[80px] bg-bg-card">
      <div className="max-w-[1120px] mx-auto px-6">
        <p className="text-[0.8rem] font-semibold uppercase tracking-widest text-accent mb-3 reveal">FAQ</p>
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 reveal">
          Perguntas frequentes
        </h2>
        <div className="w-full mt-8">
          {items.map((item, i) => (
            <div
              key={item.q}
              className={`border-b border-border first:border-t border-border transition-colors duration-300 reveal ${i > 0 ? `reveal-delay-${Math.min(i, 4)}` : ''}`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-5 bg-transparent border-0 text-text text-base font-semibold text-left cursor-pointer font-sans hover:text-accent transition-colors"
              >
                {item.q}
                <span
                  className={`flex-shrink-0 text-accent transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </button>
              <div className={`faq-answer ${openIndex === i ? 'open' : ''}`}>
                <p className="pb-5 pr-8 text-text-muted text-[0.95rem]">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
