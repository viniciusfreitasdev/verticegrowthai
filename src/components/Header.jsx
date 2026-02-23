import { useState } from 'react'
import { useScrollHeader } from '../hooks/useScrollHeader'

const navLinks = [
  { href: '#problema', label: 'Problema' },
  { href: '#solucao', label: 'Solução' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#oferta', label: 'Diagnóstico' },
]

export default function Header() {
  const scrolled = useScrollHeader(40)
  const [navOpen, setNavOpen] = useState(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] py-5 bg-bg-dark/85 backdrop-blur-xl border-b transition-all duration-300 ease-smooth ${
        scrolled ? 'border-border' : 'border-transparent'
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 text-text font-bold text-[1.15rem] no-underline font-heading">
          <img src="/assets/logo.png" alt="Vértice On" className="h-9 w-auto" />
          <span>Vértice On</span>
        </a>
        <nav
          className={`flex items-center gap-8 max-md:flex-col max-md:absolute max-md:top-full max-md:left-0 max-md:right-0 max-md:py-5 max-md:px-5 max-md:bg-bg-dark max-md:border-b max-md:border-border max-md:gap-4 ${
            navOpen ? 'max-md:flex' : 'max-md:hidden'
          }`}
        >
          {navLinks.slice(0, -1).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-text-muted font-medium no-underline hover:text-text transition-colors duration-300"
              onClick={() => setNavOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/5534997820782?text=Olá%20vim%20pelo%20site%20da%20Vértice%20On%20e%20quero%20saber%20mais."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center py-2.5 px-5 bg-accent text-white border-0 rounded-lg font-semibold text-[0.95rem] no-underline hover:bg-accent-hover hover:-translate-y-0.5 transition-all duration-200"
            onClick={() => setNavOpen(false)}
          >
            Agendar Diagnóstico
          </a>
        </nav>
        <button
          type="button"
          className="md:hidden bg-transparent border-0 text-text p-2 cursor-pointer"
          aria-label="Abrir menu"
          onClick={() => setNavOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>
      </div>
    </header>
  )
}
