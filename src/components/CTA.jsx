export default function CTA() {
  return (
    <section
      id="cta"
      className="py-24 md:py-[100px] text-center"
      style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 60%)' }}
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight leading-tight mb-4 reveal">
          Pronto para estruturar o crescimento da sua empresa?
        </h2>
        <p className="text-text-muted max-w-[560px] mx-auto mb-8 reveal">
          Clique no botão abaixo e fale com um especialista da Vértice On.
        </p>
        <div className="flex flex-wrap gap-4 justify-center items-center reveal">
          <a
            href="https://wa.me/5534997820782?text=Olá%20vim%20pelo%20site%20da%20Vértice%20On%20e%20quero%20saber%20mais."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center py-4 px-8 bg-accent text-white rounded-[10px] font-bold text-[1.05rem] no-underline hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-accent transition-all duration-200 text-[1.1rem] py-[18px] px-9"
          >
            Agendar Diagnóstico
          </a>
          <span className="text-text-muted text-[0.9rem]">ou</span>
          <a
            href="https://wa.me/5534997820782?text=Olá%20vim%20pelo%20site%20da%20Vértice%20On%20e%20quero%20saber%20mais."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center py-4 px-7 bg-transparent text-text border-2 border-border rounded-[10px] font-semibold no-underline hover:border-accent hover:text-accent hover:bg-accent-soft transition-all duration-300"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
