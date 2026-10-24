import { Cpu, Settings2, Users } from 'lucide-react'

const pillars = [
  {
    icon: Settings2,
    title: 'Engenharia',
    description: 'Método e estrutura para transformar desafios em soluções.',
  },
  {
    icon: Users,
    title: 'Gestão',
    description: 'Processos, pessoas e informações em harmonia.',
  },
  {
    icon: Cpu,
    title: 'Tecnologia',
    description: 'Inteligência aplicada para mais controle e melhores decisões.',
  },
]

export function AboutNauorSection() {
  return (
    <section
      id="sobre"
      className="relative isolate overflow-hidden bg-[#F2F4F3] py-20 sm:py-24 lg:py-28"
    >
      {/* Sutil textura de montanhas em baixo contraste ao fundo (CSS/SVG sem imagens raster) */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-full w-full opacity-[0.25]"
        viewBox="0 0 1600 500"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 340L140 240L280 320L440 200L590 310L730 220L890 330L1040 180L1180 290L1330 190L1470 280L1600 210V500H0Z"
          fill="#D6E0DA"
        />
        <path
          d="M0 400C220 360 410 420 630 380C820 340 1020 420 1250 370C1420 340 1520 380 1600 360V500H0Z"
          fill="#E5ECE7"
        />
      </svg>

      {/* Grid técnico sutil */}
      <div className="technical-grid-light absolute inset-0 -z-10 opacity-30" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Eyebrow SOBRE A NAUOR com traço verde */}
        <div className="reveal mb-5 flex items-center gap-3">
          <span className="h-px w-9 bg-[#0E8A58]" />
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#0E8A58]">
            SOBRE A NAUOR
          </p>
        </div>

        {/* Layout principal: 2 colunas amplas (conteúdo à esquerda, card de Significado à direita) */}
        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.9fr] lg:items-start lg:gap-14 xl:grid-cols-[1.6fr_0.85fr]">
          {/* Lado esquerdo: Título + Parágrafo introdutório + 3 colunas com divisores finos */}
          <div className="reveal flex flex-col justify-between">
            {/* Título e introdução */}
            <div className="max-w-2xl">
              <h2 className="text-balance text-[clamp(2.35rem,4.2vw,4rem)] font-bold leading-[1.08] tracking-[-0.04em] text-[#141C18]">
                Da complexidade <br />
                <span className="text-[#0E8A58]">à direção.</span>
              </h2>

              <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-[#556960]">
                Estruturamos processos, conectamos informações e aplicamos tecnologia para
                transformar desafios em caminhos claros e sustentáveis.
              </p>
            </div>

            {/* As 3 colunas: Engenharia, Gestão, Tecnologia com divisores verticais */}
            <div className="mt-14 grid grid-cols-1 divide-y divide-[#DDE3DF] pt-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:divide-[#DDE3DF]">
              {pillars.map(({ icon: Icon, title, description }, index) => (
                <div
                  key={title}
                  className={`flex flex-col py-6 sm:py-0 ${
                    index === 0
                      ? 'sm:pr-6 md:pr-8'
                      : index === pillars.length - 1
                        ? 'sm:pl-6 md:pl-8'
                        : 'sm:px-6 md:px-8'
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center text-[#0E8A58]">
                    <Icon className="h-8 w-8 stroke-[1.4]" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold text-[#141C18]">{title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#62736A]">{description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Lado direito: Card SIGNIFICADO */}
          <div
            className="reveal relative overflow-hidden rounded-[26px] border border-white/60 bg-gradient-to-br from-white/95 to-[#EDF4EF]/90 p-8 shadow-[0_20px_50px_rgba(6,35,25,0.07)] backdrop-blur-sm sm:p-10 lg:p-10"
            style={{ transitionDelay: '140ms' }}
          >
            {/* Tag verde com pontinho */}
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#0E8A58]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#556960]">
                SIGNIFICADO
              </span>
            </div>

            {/* Frase de significado em destaque */}
            <h3 className="mt-7 text-balance text-[23px] font-bold leading-[1.3] tracking-[-0.025em] text-[#141C18] sm:text-[25px]">
              NAUOR carrega a ideia de <span className="text-[#0E8A58]">navegar, organizar</span> e{' '}
              <span className="text-[#0E8A58]">orientar.</span>
            </h3>

            {/* Linha divisória sutil */}
            <div className="my-8 h-px w-full bg-[#DDE5E0]" />

            {/* Explicação de fechamento */}
            <p className="text-[14px] leading-relaxed text-[#62736A]">
              Mais do que um nome, é o nosso jeito de pensar e construir soluções.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
