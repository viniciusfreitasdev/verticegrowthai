import { useReveal } from './hooks/useReveal'
import Header from './components/Header'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import Diferenciais from './components/Diferenciais'
import Results from './components/Results'
import Offer from './components/Offer'
import CTA from './components/CTA'
import FAQ from './components/FAQ'
import Closing from './components/Closing'
import Footer from './components/Footer'

export default function App() {
  useReveal('.reveal', 80)

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Services />
        <HowItWorks />
        <Diferenciais />
        <Results />
        <Offer />
        <CTA />
        <FAQ />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
