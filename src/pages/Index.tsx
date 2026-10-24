import { useEffect } from 'react'
import { Hero } from '@/components/nauor/Hero'
import { BenefitsStrip } from '@/components/nauor/BenefitsStrip'
import { AboutNauorSection } from '@/components/nauor/AboutNauorSection'
import { Transformation } from '@/components/nauor/Transformation'
import {
  AboutPillarsSection,
  BrandMeaningSection,
  MethodSection,
  ProblemSection,
  SymbolSection,
} from '@/components/nauor/NarrativeSections'
import { EcosystemSection, ErpSection, SolutionsSection } from '@/components/nauor/Solutions'
import { ContactSection, ContentSection, FinalCallSection } from '@/components/nauor/ContentContact'

export default function Index() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* 1ª dobra: Hero idêntico à imagem de referência */}
      <Hero />

      {/* 2ª dobra: Faixa de 5 benefícios conforme imagem de referência */}
      <BenefitsStrip />

      {/* 3ª dobra: Seção Sobre a NAUOR idêntica à referência visual */}
      <AboutNauorSection />

      {/* Restante das seções narrativas e soluções aprovadas */}
      <Transformation />
      <ProblemSection />
      <AboutPillarsSection />
      <BrandMeaningSection />
      <SymbolSection />
      <MethodSection />
      <SolutionsSection />
      <ErpSection />
      <EcosystemSection />
      <ContentSection />
      <FinalCallSection />
      <ContactSection />
    </>
  )
}
