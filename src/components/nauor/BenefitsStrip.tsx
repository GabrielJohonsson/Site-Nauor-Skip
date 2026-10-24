import { BarChart3, Brain, Crosshair, Eye, Layers } from 'lucide-react'

const benefitItems = [
  {
    icon: Eye,
    title: 'Clareza operacional',
    description: 'Visão real do que importa',
  },
  {
    icon: Crosshair,
    title: 'Controle',
    description: 'Processos sob governança',
  },
  {
    icon: Layers,
    title: 'Organização',
    description: 'Informações conectadas',
  },
  {
    icon: Brain,
    title: 'Decisão',
    description: 'Mais segurança para agir',
  },
  {
    icon: BarChart3,
    title: 'Resultado',
    description: 'Eficiência e crescimento',
  },
]

export function BenefitsStrip() {
  return (
    <section
      aria-label="Benefícios da NAUOR"
      className="relative z-10 border-b border-[#E3E8E5] bg-[#F7F8F8]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 divide-y divide-[#E3E8E5] sm:grid-cols-2 sm:divide-y-0 sm:gap-x-6 sm:gap-y-4 lg:grid-cols-5 lg:divide-x lg:divide-y-0 lg:divide-[#E3E8E5] lg:gap-0">
          {benefitItems.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className={`flex items-center gap-3.5 py-6 sm:py-5 lg:py-6 ${
                index === 0 ? 'lg:pr-6' : index === benefitItems.length - 1 ? 'lg:pl-6' : 'lg:px-6'
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center text-[#0E8A58]">
                <Icon className="h-7 w-7 stroke-[1.4]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[13.5px] font-bold leading-tight tracking-tight text-[#141C18]">
                  {title}
                </h2>
                <p className="mt-0.5 text-[12px] leading-tight text-[#62736A]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
