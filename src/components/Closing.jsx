export default function Closing() {
  const pillars = ['Estratégia', 'Sistemas', 'Inteligência']

  return (
    <section
      className="relative py-24 md:py-28 text-center bg-bg-dark overflow-hidden"
      aria-label="Conclusão"
    >
      {/* Linha decorativa superior */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" aria-hidden />

      <div className="max-w-[720px] mx-auto px-6 relative">
        <p className="text-lg md:text-xl text-text-muted mb-4 reveal">
          Crescimento não acontece por acaso.
        </p>
        <p className="font-heading font-bold text-[clamp(1.75rem,4vw,2.5rem)] text-text leading-tight tracking-tight reveal">
          Ele é construído.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-8 reveal">
          {pillars.map((label) => (
            <span
              key={label}
              className="inline-flex items-center py-2 px-4 rounded-full text-sm font-semibold bg-bg-elevated border border-border text-text-muted"
            >
              {label}
            </span>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border reveal flex flex-wrap items-baseline justify-center gap-2">
          <p className="font-heading font-bold text-xl text-text">
            Vértice On
          </p>
          <p className="text-sm text-text-muted tracking-wide">
            - Growth Systems & AI
          </p>
        </div>
      </div>

      {/* Linha decorativa inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden />
    </section>
  )
}
