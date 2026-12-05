import { nauorSymbol } from './Brand'
import { useReducedMotion } from './useHeroMotion'

const entrances = ['Processos', 'Dados', 'Pessoas', 'Informações', 'Recursos']
const results = ['Clareza', 'Controle', 'Direção', 'Ação']

/**
 * Fluxo estrutural: ENTRADAS → NÚCLEO NAUOR → RESULTADOS.
 * Animação restrita: pontos percorrendo lentamente as conexões e cards
 * surgindo discretamente. Nada flutua; nada gira.
 */

/** Curvas de entrada (esquerda -> núcleo, convergindo) e de saída (núcleo -> direita), viewBox 620x530. */
const inPaths = [
  'M180 90 C250 90 255 230 305 245',
  'M180 180 C255 180 260 245 305 260',
  'M180 265 C255 265 260 265 305 265',
  'M180 350 C255 350 260 285 305 270',
  'M180 440 C250 440 255 300 305 285',
]
const outPaths = [
  'M315 250 C380 230 390 105 440 105',
  'M315 260 C390 255 395 220 440 220',
  'M315 275 C390 280 395 340 440 340',
  'M315 290 C380 310 390 450 440 450',
]

/** Pequenos pontos percorrendo lentamente as conexões (um ponto por trilha). */
function FlowDots({ paths }: { paths: string[] }) {
  const reducedMotion = useReducedMotion()
  if (reducedMotion) return null
  return (
    <>
      {paths.map((d, index) => (
        <circle key={d} r={2.2} fill="#74D7B7">
          <animateMotion
            dur={`${9 + index * 1.4}s`}
            begin={`${index * 1.1}s`}
            repeatCount="indefinite"
            path={d}
          />
          <animate
            attributeName="opacity"
            values="0;0.65;0.65;0"
            keyTimes="0;0.15;0.85;1"
            dur={`${9 + index * 1.4}s`}
            begin={`${index * 1.1}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </>
  )
}

/** Card de entrada (coluna esquerda) e de resultado (coluna direita). */
function FlowCard({
  label,
  variant,
  delay,
}: {
  label: string
  variant: 'in' | 'out'
  delay: number
}) {
  return (
    <div
      className="hero-flow-card hero-flow-enter rounded-[14px] px-4 py-3.5 text-[13px] font-bold"
      data-variant={variant}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="flex items-center gap-2.5">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ background: '#74D7B7' }}
          aria-hidden="true"
        />
        {label}
      </span>
    </div>
  )
}

export function StructuralFlow() {
  const reducedMotion = useReducedMotion()
  return (
    <div
      className="relative mx-auto h-[420px] w-full max-w-[620px] select-none sm:h-[480px] lg:h-[530px]"
      data-reduced={reducedMotion ? 'true' : undefined}
    >
      {/* Conexões */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 620 530"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {inPaths.map((d) => (
          <path key={d} d={d} stroke="rgba(116,215,183,0.28)" strokeWidth="1.5" />
        ))}
        {outPaths.map((d) => (
          <path key={d} d={d} stroke="rgba(116,215,183,0.24)" strokeWidth="1.5" />
        ))}
        {!reducedMotion && <FlowDots paths={[...inPaths, ...outPaths]} />}
      </svg>

      {/* Coluna de entradas */}
      <div
        className="absolute left-0 top-1/2 flex h-[78%] w-[30%] -translate-y-1/2 flex-col justify-between gap-3 sm:w-[29%]"
        aria-label="Entradas"
      >
        {entrances.map((label, index) => (
          <FlowCard key={label} label={label} variant="in" delay={120 + index * 110} />
        ))}
      </div>

      {/* Núcleo NAUOR — o wrapper só posiciona; a animação fica no card interno
          para não sobrescrever o translate de centralização do wrapper */}
      <div className="absolute left-1/2 top-1/2 w-[34%] min-w-[150px] -translate-x-1/2 -translate-y-1/2 sm:w-[32%]">
        <div
          className="hero-flow-card hero-flow-enter rounded-[30px] border px-3 py-4 text-center"
          style={{
            animationDelay: '680ms',
            background: 'rgba(8,101,78,0.14)',
            borderColor: 'rgba(116,215,183,0.35)',
          }}
        >
          <img
            src={nauorSymbol}
            alt="Símbolo oficial NAUOR"
            className="mx-auto w-[70%] max-w-[145px] object-contain"
          />
          <small
            className="mt-2.5 block text-[8.5px] font-extrabold tracking-[0.18em]"
            style={{ color: '#D6E1DD' }}
          >
            NÚCLEO DE DECISÃO
          </small>
        </div>
      </div>

      {/* Coluna de resultados */}
      <div
        className="absolute right-0 top-1/2 flex h-[78%] w-[30%] -translate-y-1/2 flex-col justify-between gap-3 sm:w-[29%]"
        aria-label="Resultados"
      >
        {results.map((label, index) => (
          <FlowCard key={label} label={label} variant="out" delay={840 + index * 110} />
        ))}
      </div>
    </div>
  )
}
