import { useEffect, useRef } from 'react'

export function useReveal(selector = '.reveal', offset = 80) {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current ?? document
    const elements = el.querySelectorAll ? el.querySelectorAll(selector) : []

    const reveal = () => {
      const vh = window.innerHeight
      elements.forEach((el) => {
        const top = el.getBoundingClientRect().top
        if (top < vh - offset) el.classList.add('visible')
      })
    }

    window.addEventListener('scroll', reveal, { passive: true })
    window.addEventListener('load', reveal)
    reveal()
    return () => window.removeEventListener('scroll', reveal)
  }, [selector, offset])

  return containerRef
}
