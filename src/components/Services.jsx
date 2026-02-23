const services = [
  {
    title: 'CRM de Prospecção e Vendas',
    desc: 'Organização completa de leads e oportunidades.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-accent">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Automação de Atendimento',
    desc: 'Bots e fluxos inteligentes no WhatsApp, Instagram e site.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-accent">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: 'Sistemas de Follow-up',
    desc: 'Nenhum lead fica esquecido.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-accent">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <path d="M22 6l-10 7L2 6" />
      </svg>
    ),
  },
  {
    title: 'Qualificação Automática de Leads',
    desc: 'IA analisando e priorizando oportunidades.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-accent">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'Dashboards e Inteligência de Dados',
    desc: 'Você sabe exatamente o que está acontecendo no seu negócio.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-accent">
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </svg>
    ),
  },
  {
    title: 'Integração entre ferramentas',
    desc: 'Tudo funcionando como um único sistema.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-accent">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="servicos" className="py-20 md:py-[80px] bg-bg-card">
      <div className="max-w-[1120px] mx-auto px-6">
        <p className="text-[0.8rem] font-semibold uppercase tracking-widest text-accent mb-3 reveal">O Que Implementamos</p>
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 reveal">
          Estrutura de Growth Systems
        </h2>
        <p className="text-text-muted max-w-[560px] mb-8 reveal">Dependendo da necessidade da empresa, implementamos:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`p-7 bg-bg-elevated border border-border rounded-card-lg hover:border-accent hover:-translate-y-0.5 transition-all duration-300 reveal ${i > 0 ? `reveal-delay-${Math.min(i, 4)}` : ''}`}
            >
              <div className="w-12 h-12 bg-accent-soft rounded-xl flex items-center justify-center mb-4">{s.icon}</div>
              <h3 className="text-[1.1rem] mb-2">{s.title}</h3>
              <p className="text-text-muted text-[0.9rem]">{s.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-text-muted max-w-[560px] mt-8 reveal">
          <strong className="text-text">A Vértice On é ideal para:</strong> clínicas médicas e estéticas, empresas de serviços, negócios locais em crescimento, empresas que já investem em marketing e empresas que querem escalar com processos. Se sua empresa quer crescer com estrutura, nós podemos ajudar.
        </p>
      </div>
    </section>
  )
}
