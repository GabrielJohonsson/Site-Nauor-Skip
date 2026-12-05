import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { BrandLogo } from './Brand'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Soluções', href: '#solucoes', id: 'solucoes' },
  { label: 'Como pensamos', href: '#metodo', id: 'metodo' },
  { label: 'Sobre a NAUOR', href: '#sobre', id: 'sobre' },
  { label: 'Conteúdos', href: '#conteudos', id: 'conteudos' },
  { label: 'Contato', href: '#contato', id: 'contato' },
]

const solutionLinks = [
  'Estruturação de Processos',
  'Gestão de Informações',
  'Apoiho à Decisão',
  'Tecnologia Aplicada',
]

function goToAnchor(href: string) {
  const element = document.querySelector(href)
  element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Navigation() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [desktopSolutionsOpen, setDesktopSolutionsOpen] = useState(false)
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const forceSolid = location.pathname !== '/'

  useEffect(() => {
    const sectionOrder = ['hero', 'pilares', 'sobre', 'metodo', 'solucoes', 'conteudos', 'contato']
    const updateNavigation = () => {
      setScrolled(window.scrollY > 60)
      const marker = window.scrollY + 220
      let current = 'hero'
      sectionOrder.forEach((id) => {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= marker) current = id
      })
      setActive(current)
    }

    updateNavigation()
    window.addEventListener('scroll', updateNavigation, { passive: true })
    return () => window.removeEventListener('scroll', updateNavigation)
  }, [location.pathname])

  useEffect(() => {
    const closeOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDesktopSolutionsOpen(false)
      }
    }
    document.addEventListener('mousedown', closeOutside)
    return () => document.removeEventListener('mousedown', closeOutside)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  const navigate = (href: string) => {
    setDrawerOpen(false)
    setDesktopSolutionsOpen(false)
    window.setTimeout(() => goToAnchor(href), drawerOpen ? 180 : 0)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || forceSolid
          ? 'border-b border-white/10 bg-[#0B2F27]/95 shadow-[0_10px_40px_rgba(4,31,23,0.2)] backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-7 px-5 sm:px-8 xl:px-12">
        <button type="button" onClick={() => navigate('#hero')} aria-label="Voltar ao início">
          <BrandLogo compact />
        </button>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Navegação principal">
          {links.map((link) =>
            link.id === 'solucoes' ? (
              <div
                key={link.id}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDesktopSolutionsOpen(true)}
                onMouseLeave={() => setDesktopSolutionsOpen(false)}
              >
                <button
                  type="button"
                  className={cn(
                    'nav-link flex items-center gap-1.5',
                    active === link.id && 'is-active',
                  )}
                  onClick={() => setDesktopSolutionsOpen((value) => !value)}
                  aria-expanded={desktopSolutionsOpen}
                >
                  {link.label}
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 transition-transform',
                      desktopSolutionsOpen && 'rotate-180',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'absolute left-1/2 top-full mt-4 w-72 -translate-x-1/2 rounded-2xl border border-white/10 bg-[#082E23]/95 p-2 shadow-2xl backdrop-blur-xl transition-all duration-200',
                    desktopSolutionsOpen
                      ? 'visible translate-y-0 opacity-100'
                      : 'invisible -translate-y-2 opacity-0',
                  )}
                >
                  {solutionLinks.map((solution) => (
                    <button
                      type="button"
                      key={solution}
                      onClick={() => navigate('#solucoes')}
                      className="block w-full rounded-xl px-4 py-3 text-left text-sm text-[#DCEAE4] transition hover:bg-white/10 hover:text-[#7EE0B8]"
                    >
                      {solution}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                type="button"
                key={link.id}
                onClick={() => navigate(link.href)}
                className={cn('nav-link', active === link.id && 'is-active')}
              >
                {link.label}
              </button>
            ),
          )}
        </nav>

        <button
          type="button"
          onClick={() => navigate('#contato')}
          className="group hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition hover:brightness-110 lg:flex"
          style={{
            background: 'linear-gradient(135deg, #289172, #08654E)',
            boxShadow: '0 6px 18px rgba(8,101,78,0.35)',
          }}
        >
          Falar com a NAUOR
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white xl:hidden"
          aria-label="Abrir menu"
          aria-expanded={drawerOpen}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <div
        className={cn(
          'fixed inset-0 z-[70] bg-[#041F17]/65 backdrop-blur-sm transition-opacity duration-300 xl:hidden',
          drawerOpen ? 'visible opacity-100' : 'invisible opacity-0',
        )}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={cn(
          'fixed right-0 top-0 z-[80] flex h-dvh w-full max-w-md flex-col bg-[#06281E] px-7 py-6 shadow-2xl transition-transform duration-300 xl:hidden',
          drawerOpen ? 'translate-x-0' : 'translate-x-full',
        )}
        aria-label="Menu móvel"
      >
        <div className="flex items-center justify-between">
          <BrandLogo compact />
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
            aria-label="Fechar menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-14 flex flex-1 flex-col" aria-label="Navegação móvel">
          {links.map((link, index) =>
            link.id === 'solucoes' ? (
              <div
                key={link.id}
                className="drawer-item border-b border-white/10"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setMobileSolutionsOpen((value) => !value)}
                  className="flex w-full items-center justify-between py-4 text-left text-xl font-semibold text-white"
                >
                  {link.label}
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 transition-transform',
                      mobileSolutionsOpen && 'rotate-180',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-all',
                    mobileSolutionsOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="pb-3 pl-3">
                      {solutionLinks.map((solution) => (
                        <button
                          type="button"
                          key={solution}
                          onClick={() => navigate('#solucoes')}
                          className="block py-2 text-left text-sm text-[#B9CFC5]"
                        >
                          {solution}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                key={link.id}
                onClick={() => navigate(link.href)}
                className="drawer-item border-b border-white/10 py-4 text-left text-xl font-semibold text-white"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                {link.label}
              </button>
            ),
          )}
          <button
            type="button"
            onClick={() => navigate('#contato')}
            className="mt-8 flex items-center justify-between rounded-full px-6 py-4 font-semibold text-white transition hover:brightness-110"
            style={{ background: 'linear-gradient(135deg, #289172, #08654E)' }}
          >
            Falar com a NAUOR <span>→</span>
          </button>
        </nav>
        <p className="text-xs tracking-[0.16em] text-[#7EA293]">ENGENHARIA • GESTÃO • TECNOLOGIA</p>
      </aside>
    </header>
  )
}
