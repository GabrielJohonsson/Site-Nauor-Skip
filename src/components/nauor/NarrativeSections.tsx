import {
  ArrowDown,
  BrainCircuit,
  Check,
  CircuitBoard,
  Cog,
  DatabaseZap,
  GitBranch,
  Layers3,
  Route,
  Sparkles,
  UsersRound,
  Workflow,
} from 'lucide-react'
import { nauorSymbol } from './Brand'

const before = [
  'Informação dispersa',
  'Processos desconectados',
  'Decisões reativas',
  'Baixa visibilidade',
]

const after = [
  'Processos estruturados',
  'Informação organizada',
  'Indicadores claros',
  'Automação',
  'Inteligência',
  'Decisão',
]

const pillarCards = [
  {
    icon: Cog,
    title: 'ENGENHARIA',
    short: 'Método, Estrutura, Processo',
    description: 'Método e estrutura para transformar desafios em soluções.',
    items: ['Método', 'Estrutura', 'Processo'],
  },
  {
    icon: UsersRound,
    title: 'GESTÃO',
    short: 'Controle, Indicadores, Decisão',
    description: 'Processos, pessoas e informações em harmonia.',
    items: ['Controle', 'Indicadores', 'Decisão'],
  },
  {
    icon: CircuitBoard,
    title: 'TECNOLOGIA',
    short: 'Software, Automação, Inteligência',
    description: 'Inteligência aplicada para mais controle e melhores decisões.',
    items: ['Software', 'Automação', 'Inteligência'],
  },
]

const nameLayers = [
  { key: 'NA', title: 'NAVEGAR', text: 'navegar pela complexidade', icon: Route },
  {
    key: 'NAU',
    title: 'NOW/AGORA',
    text: 'compreender o que está acontecendo no presente',
    icon: Sparkles,
  },
  {
    key: 'U',
    title: 'YOU/VOCÊ',
    text: 'colocar quem administra e decide no centro',
    icon: UsersRound,
  },
  {
    key: 'OR',
    title: 'ORGANIZAÇÃO',
    text: 'estruturar informações, processos e prioridades',
    icon: Layers3,
  },
]

const method = [
  { title: 'ENTENDER', items: 'Processos, Pessoas, Informações, Restrições', icon: BrainCircuit },
  { title: 'ESTRUTURAR', items: 'Fluxos, Regras, Responsabilidades, Indicadores', icon: GitBranch },
  { title: 'DIGITALIZAR', items: 'Software, Integrações, Automação', icon: Workflow },
  { title: 'INTELIGÊNCIA', items: 'Dados, IA, Agentes, Decisão', icon: DatabaseZap },
]

export function ProblemSection() {
  return (
    <section id="problema" className="section-light relative overflow-hidden">
      <div className="mountain-watermark absolute inset-x-0 bottom-0 h-2/3 opacity-40" />
      <div className="section-shell relative">
        <div className="grid gap-14 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
          <div className="reveal">
            <p className="eyebrow-line">O PROBLEMA</p>
            <h2 className="section-title mt-6 text-[#17211C]">
              Mais informação não significa mais controle.
            </h2>
            <p className="section-copy mt-6">
              As empresas convivem com: sistemas, planilhas, mensagens, indicadores, processos,
              informações desconectadas.
            </p>
            <p className="mt-5 text-lg font-semibold leading-relaxed text-[#17211C]">
              O problema não é falta de informação; o problema é transformar informação em
              entendimento, controle, prioridade, decisão e ação.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <article
              className="reveal rounded-3xl border border-[#D9E1DD] bg-white/85 p-7 shadow-[0_18px_55px_rgba(6,40,30,0.08)] backdrop-blur"
              style={{ transitionDelay: '100ms' }}
            >
              <p className="mb-6 text-xs font-bold tracking-[0.2em] text-[#8A4B43]">ANTES</p>
              <ul className="space-y-4">
                {before.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[#5C6B63]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A86A5F]" /> {item}
                  </li>
                ))}
              </ul>
            </article>
            <article
              className="reveal rounded-3xl border border-[#2E9E6B]/30 bg-[#EAF7F1] p-7 shadow-[0_18px_55px_rgba(6,40,30,0.1)]"
              style={{ transitionDelay: '180ms' }}
            >
              <p className="mb-6 text-xs font-bold tracking-[0.2em] text-[#176B48]">DEPOIS</p>
              <ul className="space-y-3">
                {after.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm font-medium text-[#214D3A]"
                  >
                    <Check className="h-4 w-4 text-[#2E9E6B]" /> {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PillarsDeepSection() {
  return (
    <section id="pilares" className="scroll-mt-20 relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="technical-grid-light absolute inset-0 opacity-40" />
      <div className="section-shell relative">
        <div className="reveal max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#0E8A58]" />
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#0E8A58]">
              NOSSOS PILARES
            </p>
          </div>
          <h2 className="section-title mt-5 text-[#141C18]">
            Os três fundamentos que guiam cada solução.
          </h2>
          <p className="section-copy mt-5">
            Estrutura metodológica, controle de governança e inovação tecnológica combinadas para
            entregar resultados mensuráveis.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pillarCards.map(({ icon: Icon, title, short, description, items }, index) => (
            <article
              key={title}
              className="pillar-card reveal group relative overflow-hidden rounded-3xl border border-[#DDE5E0] bg-[#F8FAF8] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#0E8A58]/60 hover:bg-white hover:shadow-[0_24px_60px_rgba(6,40,30,0.09)]"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#0E8A58] transition-transform duration-300 group-hover:scale-x-100" />
              <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[#0E8A58]/25 bg-white text-[#0E8A58] shadow-sm">
                <Icon className="h-8 w-8 stroke-[1.4]" />
              </div>
              <h3 className="mt-7 text-xs font-bold tracking-[0.2em] text-[#141C18]">{title}</h3>
              <p className="mt-2.5 font-semibold text-[#0E8A58]">{short}</p>
              <p className="mt-3.5 text-sm leading-relaxed text-[#556960]">{description}</p>
              <ul className="mt-6 space-y-3 border-t border-[#DFE6E2] pt-5">
                {items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-xs font-medium text-[#384a41]"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-[#E5F5ED]">
                      <Check className="h-3 w-3 text-[#0E8A58]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="reveal mt-20 border-y border-[#DDE5E0] py-12 text-center">
          <p className="mx-auto max-w-5xl text-balance text-[clamp(1.9rem,3.8vw,3.6rem)] font-bold leading-[1.14] tracking-[-0.035em] text-[#141C18]">
            A NAUOR parte do <span className="text-[#0E8A58]">processo real</span> antes de partir
            da tela.
          </p>
        </div>
      </div>
    </section>
  )
}

export { PillarsDeepSection as AboutPillarsSection }

export function BrandMeaningSection() {
  return (
    <section id="marca" className="section-light relative overflow-hidden">
      <div className="section-shell relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center text-[#2E9E6B]">SIGNIFICADO DA MARCA</p>
          <h2 className="section-title mt-5 text-[#17211C]">Um nome construído em camadas.</h2>
          <p className="section-copy mx-auto mt-5 max-w-2xl">
            NAUOR carrega a ideia de navegar, organizar e orientar. Mais do que um nome, é o nosso
            jeito de pensar e construir soluções.
          </p>
        </div>

        <div className="relative mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <div className="meaning-connector absolute left-[12%] right-[12%] top-16 hidden h-px bg-[#2E9E6B]/25 xl:block" />
          {nameLayers.map(({ key, title, text, icon: Icon }, index) => (
            <article
              key={key}
              className="reveal relative rounded-3xl border border-[#DCE4DF] bg-white p-7 shadow-[0_12px_38px_rgba(6,40,30,0.06)]"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-3xl font-bold tracking-[-0.04em] text-[#2E9E6B]">{key}</span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#E7F5EE] text-[#176B48]">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-7 text-xs font-bold tracking-[0.18em] text-[#17211C]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C6B63]">{text}</p>
            </article>
          ))}
        </div>

        <div className="reveal mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 text-xs font-semibold tracking-[0.12em] text-[#2E9E6B]">
            <span>NAVEGAR</span>
            <span>→</span>
            <span>AGORA</span>
            <span>→</span>
            <span>VOCÊ</span>
            <span>→</span>
            <span>ORGANIZAÇÃO</span>
          </div>
          <p className="mx-auto mt-8 max-w-4xl text-balance text-3xl font-bold leading-tight tracking-[-0.03em] text-[#17211C] md:text-4xl">
            “Agora eu sei o que está acontecendo e sei o que preciso fazer.”
          </p>
        </div>
      </div>
    </section>
  )
}

export function SymbolSection() {
  const steps = ['ESTRUTURA', 'ORGANIZAÇÃO', 'INTELIGÊNCIA', 'DECISÃO', 'AÇÃO']

  return (
    <section id="simbolo" className="section-dark relative overflow-hidden bg-[#031d16]">
      <div className="hero-sky absolute inset-0 opacity-80" />
      <div className="technical-grid absolute inset-0 opacity-20" />
      <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0E8A58]/15 blur-[120px]" />
      <div className="section-shell relative">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="reveal order-2 lg:order-1">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#42D392]" />
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#42D392]">
                O SÍMBOLO
              </p>
            </div>
            <h2 className="mt-5 text-[clamp(2.6rem,5.5vw,5.5rem)] font-bold leading-none tracking-[-0.05em] text-white">
              04 — CONTROLE
            </h2>
            <p className="mt-7 max-w-xl text-[16px] leading-relaxed text-[#A4C2B4]">
              Os quatro elementos externos representam estrutura, organização e controle; o losango
              central representa inteligência, precisão e direção.
            </p>
            <p className="mt-6 max-w-xl text-xl font-semibold leading-snug text-white">
              O símbolo materializa a forma como a NAUOR pensa.
            </p>
          </div>

          <div className="reveal relative order-1 mx-auto grid aspect-square w-full max-w-[500px] place-items-center lg:order-2">
            <span className="absolute inset-[10%] rounded-full border border-[#42D392]/15" />
            <span className="absolute inset-[20%] rounded-full border border-[#42D392]/20" />
            <img
              src={nauorSymbol}
              alt="Símbolo oficial NAUOR"
              className="symbol-sequence relative z-10 h-[78%] w-[78%] object-contain"
            />
          </div>
        </div>

        <div className="reveal mt-16 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-10">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center gap-3">
              <span className="rounded-full border border-[#42D392]/30 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-white">
                {step}
              </span>
              {index < steps.length - 1 && <span className="text-[#42D392]">→</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MethodSection() {
  return (
    <section id="metodo" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="section-shell">
        <div className="reveal max-w-4xl">
          <p className="eyebrow-line">COMO A NAUOR PENSA</p>
          <h2 className="section-title mt-6 text-[#17211C]">
            Nós não começamos pela tela. Começamos pelo processo.
          </h2>
          <p className="section-copy mt-6">A tecnologia vem depois da compreensão do processo.</p>
        </div>

        <div className="relative mx-auto mt-16 max-w-4xl">
          <span className="absolute bottom-12 left-6 top-12 w-px bg-gradient-to-b from-[#2E9E6B]/20 via-[#2E9E6B] to-[#2E9E6B]/20 sm:left-1/2" />
          {method.map(({ title, items, icon: Icon }, index) => (
            <div key={title} className="relative mb-5 last:mb-0">
              <article
                className={`reveal relative ml-14 rounded-3xl border border-[#DDE5E0] bg-[#F7F9F7] p-6 shadow-[0_10px_30px_rgba(6,40,30,0.05)] sm:ml-0 sm:w-[45%] ${index % 2 ? 'sm:ml-auto' : ''}`}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <span
                  className={`absolute top-1/2 hidden h-px w-[11.2%] bg-[#2E9E6B]/50 sm:block ${index % 2 ? 'right-full' : 'left-full'}`}
                />
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#E4F4EC] text-[#176B48]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <span className="text-xs font-semibold text-[#2E9E6B]">0{index + 1}</span>
                    <h3 className="mt-1 text-sm font-bold tracking-[0.17em] text-[#17211C]">
                      {title}
                    </h3>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#5C6B63]">{items}</p>
              </article>
              <span className="absolute left-6 top-1/2 z-10 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-[#2E9E6B] text-white shadow sm:left-1/2">
                {index < method.length - 1 ? (
                  <ArrowDown className="h-3.5 w-3.5" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
