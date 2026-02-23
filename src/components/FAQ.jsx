import { useState } from 'react'

const items = [
  {
    q: 'Quanto tempo leva a implementação?',
    a: 'Depende da complexidade do projeto, mas normalmente entre 2 e 6 semanas.',
  },
  {
    q: 'Preciso ter equipe técnica?',
    a: 'Não. Nós cuidamos de toda a estrutura.',
  },
  {
    q: 'Funciona para empresas pequenas?',
    a: 'Sim. Estrutura é ainda mais importante para quem quer crescer.',
  },
  {
    q: 'Vocês fazem apenas automação?',
    a: 'Não. Criamos todo o sistema de crescimento.',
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
