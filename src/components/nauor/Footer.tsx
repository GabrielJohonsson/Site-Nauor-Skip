import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BrandLogo } from './Brand'
import { cn } from '@/lib/utils'

const footerLinks = [
  ['Soluções', '#solucoes'],
  ['Como pensamos', '#metodo'],
  ['Pilares', '#pilares'],
  ['Sobre a NAUOR', '#sobre'],
  ['Conteúdos', '#conteudos'],
  ['Contato', '#contato'],
]

export function Footer() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const update = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight
      setShowTop(available > 0 && window.scrollY / available > 0.5)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const moveTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#021812] py-14 text-white">
      <div className="technical-grid absolute inset-0 opacity-10" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1fr_1.2fr_0.8fr]">
          <div>
            <BrandLogo orientation="vertical" showTagline />
            <p className="mt-5 text-center text-sm font-medium text-[#42D392]">
              Da complexidade à direção.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#42D392]">
              Navegação
            </p>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
              {footerLinks.map(([label, href]) => (
                <button
                  key={href}
                  type="button"
                  onClick={() => moveTo(href)}
                  className="text-left text-sm text-[#A4C2B4] transition hover:text-white"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#42D392]">
              Contato
            </p>
            <a
              href="mailto:contato@naurflow.com.br"
              className="mt-6 block text-sm text-[#A4C2B4] transition hover:text-white"
            >
              contato@naurflow.com.br
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs text-[#7EA292] sm:flex-row sm:items-center sm:justify-between">
          <p>© NAUOR — Engenharia, Gestão e Tecnologia.</p>
          <p>Engenharia para navegar pela complexidade.</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => moveTo('#hero')}
        className={cn(
          'fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-[#093526] text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#0E8A58]',
          showTop ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-4 opacity-0',
        )}
        aria-label="Voltar ao topo"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  )
}
