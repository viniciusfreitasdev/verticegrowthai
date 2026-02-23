export default function Footer() {
  return (
    <footer className="pt-12 pb-8 border-t border-border bg-bg-card">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-wrap justify-between items-center gap-6">
        <a href="#" className="flex items-center gap-2.5 text-text font-bold no-underline font-heading">
          <img src="/assets/logo.png" alt="Vértice On" className="h-8" />
          Vértice On
        </a>
        <p className="text-text-muted text-[0.9rem]">© Vértice On — Growth Systems & AI. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
