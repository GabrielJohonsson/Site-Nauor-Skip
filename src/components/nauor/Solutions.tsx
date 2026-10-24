import { Bot, CalendarRange, ChartNoAxesCombined, Network, Workflow } from 'lucide-react'

export const solutionSubjects = [
  'Estruturação de Processos',
  'Gestão de Informações',
  'Apoiho à Decisão',
  'Tecnologia Aplicada',
]

const solutions = [
  {
    name: 'NAUOR FLOW',
    category: 'Gestão operacional',
    description: 'Serviços, Processos, ERP, CRM, Atendimento, Indicadores',
    outcome: 'Estruturar e conectar a operação para ganhar controle no dia a dia.',
    subject: 'Estruturação de Processos',
    icon: Workflow,
  },
  {
    name: 'NAUOR PLAN',
    category: 'Planejamento',
    description: 'Projetos, Cronogramas, Recursos, Equipes, Capacidade, Controle',
    outcome: 'Transformar planos em capacidade visível, prioridades e execução.',
    subject: 'Gestão de Informações',
    icon: CalendarRange,
  },
  {
    name: 'IA E AGENTES',
    category: 'Inteligência aplicada',
    description: 'Automação, Análise, Assistência à decisão, Integrações, Agentes especializados',
    outcome: 'Reduzir trabalho repetitivo e ampliar a qualidade das decisões.',
    subject: 'Apoiho à Decisão',
    icon: Bot,
  },
]

function chooseSolution(subject: string) {
  window.dispatchEvent(new CustomEvent('nauor:subject', { detail: subject }))
  document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })
}

export function SolutionsSection() {
  return (
    <section id="solucoes" className="section-light relative overflow-hidden">
      <div className="technical-grid-light absolute inset-0 opacity-45" />
      <div className="section-shell relative">
        <div className="reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="eyebrow-line">SOLUÇÕES</p>
            <h2 className="section-title mt-6 text-[#17211C]">
              Um ecossistema para transformar complexidade em direção.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#5C6B63]">
            Cada solução parte do problema real que precisa ser organizado, conectado e decidido.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {solutions.map(({ name, category, description, outcome, subject, icon: Icon }, index) => (
            <article
              key={name}
              className="solution-card reveal group flex min-h-[380px] flex-col rounded-3xl border border-[#D9E2DD] bg-white p-8 shadow-[0_12px_40px_rgba(6,40,30,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#2E9E6B]/50 hover:shadow-[0_24px_60px_rgba(6,40,30,0.12)]"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#E7F5EE] text-[#176B48] transition group-hover:bg-[#2E9E6B] group-hover:text-white">
                  <Icon className="h-7 w-7 stroke-[1.5]" />
                </span>
                <span className="text-xs font-semibold text-[#9AA9A1]">0{index + 1}</span>
              </div>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E9E6B]">
                {category}
              </p>
              <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-[#17211C]">{name}</h3>
              <p className="mt-5 text-sm font-medium leading-relaxed text-[#3A4A42]">{outcome}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#6C7972]">{description}</p>
              <button
                type="button"
                onClick={() => chooseSolution(subject)}
                className="group/link mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-[#237D53]"
              >
                Conversar sobre esta solução
                <span className="transition-transform group-hover/link:translate-x-1">→</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ErpSection() {
  const features = [
    { value: 'R$ 0', label: 'Implantação' },
    { value: 'R$ 0', label: 'Integração' },
    { value: 'Sem', label: 'fidelidade' },
    { value: 'R$ 700/mês', label: 'Mensalidade' },
    { value: 'até 15', label: 'usuários' },
  ]

  return (
    <section id="erp" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="section-shell">
        <div className="overflow-hidden rounded-[2.5rem] bg-[#031d16] shadow-[0_30px_90px_rgba(3,29,22,0.22)]">
          <div className="hero-sky absolute inset-0 opacity-70" />
          <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:p-16">
            <div className="technical-grid absolute inset-0 opacity-15" />
            <div className="reveal relative z-10">
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-[#42D392]" />
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#42D392]">
                  ERP DE SERVIÇOS
                </p>
              </div>
              <h2 className="mt-5 max-w-3xl text-[clamp(2.1rem,3.8vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.04em] text-white">
                Um ERP para entrar na operação sem transformar a implantação em outro projeto.
              </h2>
              <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-[#A4C2B4]">
                Simplicidade, baixo atrito, previsibilidade, facilidade para começar.
              </p>
              <button
                type="button"
                onClick={() => chooseSolution('Tecnologia Aplicada')}
                className="primary-cta mt-8"
              >
                Quero conhecer <span>→</span>
              </button>
            </div>
            <div
              className="reveal relative z-10 grid grid-cols-2 gap-3 self-center"
              style={{ transitionDelay: '120ms' }}
            >
              {features.map(({ value, label }, index) => (
                <div
                  key={label}
                  className={`rounded-2xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur ${index === features.length - 1 ? 'col-span-2' : ''}`}
                >
                  <p className="text-2xl font-bold tracking-[-0.04em] text-[#42D392] sm:text-3xl">
                    {value}
                  </p>
                  <p className="mt-1.5 text-xs text-[#A4C2B4]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const nodes = [
  { label: 'FLOW', icon: Workflow, position: 'left-[5%] top-[12%]' },
  { label: 'PLAN', icon: CalendarRange, position: 'left-[38%] top-[2%]' },
  { label: 'CRM', icon: Network, position: 'right-[5%] top-[13%]' },
  { label: 'IA', icon: Bot, position: 'right-[1%] top-[49%]' },
  { label: 'AGENTES', icon: Bot, position: 'right-[11%] bottom-[4%]' },
  { label: 'ANALYTICS', icon: ChartNoAxesCombined, position: 'left-[38%] bottom-0' },
  { label: 'INTEGRAÇÕES', icon: Network, position: 'left-[2%] bottom-[6%]' },
  { label: 'FUTURAS SOLUÇÕES', icon: Network, position: 'left-[-2%] top-[48%]' },
]

export function EcosystemSection() {
  return (
    <section id="ecossistema" className="section-light relative overflow-hidden">
      <div className="section-shell">
        <div className="grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal">
            <p className="eyebrow-line">ECOSSISTEMA NAUOR</p>
            <h2 className="section-title mt-6 text-[#17211C]">
              Uma marca. Diferentes soluções. A mesma lógica de gestão.
            </h2>
            <p className="section-copy mt-6">
              A empresa não foi criada para ter apenas um software.
            </p>
          </div>

          <div
            className="reveal relative mx-auto aspect-square w-full max-w-[620px]"
            style={{ transitionDelay: '120ms' }}
          >
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 600 600"
              aria-hidden="true"
            >
              <circle cx="300" cy="300" r="207" fill="none" stroke="#2E9E6B" strokeOpacity=".12" />
              <circle
                cx="300"
                cy="300"
                r="140"
                fill="none"
                stroke="#2E9E6B"
                strokeOpacity=".15"
                strokeDasharray="5 8"
              />
              {[
                [80, 90],
                [300, 40],
                [520, 95],
                [550, 300],
                [485, 520],
                [300, 565],
                [85, 520],
                [50, 300],
              ].map(([x, y]) => (
                <line
                  key={`${x}-${y}`}
                  x1="300"
                  y1="300"
                  x2={x}
                  y2={y}
                  stroke="#2E9E6B"
                  strokeOpacity=".28"
                />
              ))}
            </svg>
            <div className="absolute left-1/2 top-1/2 z-10 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#2E9E6B]/35 bg-[#06281E] text-center text-sm font-bold tracking-[0.16em] text-white shadow-[0_0_60px_rgba(46,158,107,0.28)] sm:h-36 sm:w-36">
              NAUOR
            </div>
            {nodes.map(({ label, icon: Icon, position }, index) => (
              <div
                key={label}
                className={`ecosystem-node absolute ${position} z-10 flex min-h-16 max-w-28 flex-col items-center justify-center rounded-2xl border border-[#D9E2DD] bg-white px-3 py-2 text-center shadow-[0_10px_30px_rgba(6,40,30,0.09)]`}
                style={{ animationDelay: `${index * -0.55}s` }}
              >
                <Icon className="mb-1.5 h-4 w-4 text-[#2E9E6B]" />
                <span className="text-[8px] font-bold tracking-[0.1em] text-[#33443C] sm:text-[10px]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
