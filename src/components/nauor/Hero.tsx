import { useEffect, useMemo, useRef, useState } from 'react'
import { nauorSymbol } from './Brand'
import { useParallax, useReducedMotion, useDriftCubes, type CubeSeed } from './useHeroMotion'

const milestones = ['CLAREZA', 'ORGANIZAÇÃO', 'DIREÇÃO', 'RESULTADOS']

/** Trilhas convergentes (esquerda -> símbolo) e divergentes (símbolo -> marcos), em coordenadas do viewBox 760x660. */
const inTrails = [
  'M50 190C160 160 260 310 430 330',
  'M20 270C180 230 270 340 430 335',
  'M75 330C210 280 290 355 432 342',
  'M30 400C200 320 310 380 434 350',
  'M110 460C240 370 330 395 436 358',
  'M170 520C270 420 360 400 438 366',
]
const outTrails = [
  'M470 330C560 300 580 95 675 95',
  'M470 340C575 320 600 200 675 200',
  'M470 352C580 350 620 305 675 305',
  'M470 365C570 410 620 410 675 410',
]

/** Ponto na curva de Bézier cúbica em t ∈ [0,1]. */
function cubicPoint(p: number[], t: number) {
  const [x0, y0, cx1, cy1, cx2, cy2, x1, y1] = p
  const mt = 1 - t
  const a = mt * mt * mt
  const b = 3 * mt * mt * t
  const c = 3 * mt * t * t
  const d = t * t * t
  return { x: a * x0 + b * cx1 + c * cx2 + d * x1, y: a * y0 + b * cy1 + c * cy2 + d * y1 }
}

function parseTrail(d: string) {
  return d.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? []
}

/** Partículas em fluxo contínuo ao longo das trilhas — rAF, sem sobe-e-desce. */
function TrailParticles({ trails }: { trails: string[] }) {
  const parsed = useMemo(() => trails.map(parseTrail), [trails])
  const particles = useMemo(() => {
    const list: { trail: number; offset: number; speed: number; size: number; opacity: number }[] =
      []
    parsed.forEach((_, trailIndex) => {
      for (let j = 0; j < 3; j++) {
        list.push({
          trail: trailIndex,
          offset: (j / 3 + trailIndex * 0.17) % 1,
          speed: 0.03 + ((trailIndex * 7 + j * 11) % 14) / 1000,
          size: 1.6 + ((trailIndex + j) % 3) * 0.5,
          opacity: 0.35 + ((trailIndex * 3 + j * 5) % 5) / 14,
        })
      }
    })
    return list
  }, [parsed])

  const [t, setT] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    let raf = 0
    const start = performance.now()
    const loop = (now: number) => {
      setT((now - start) / 1000)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  return (
    <>
      {particles.map((particle, index) => {
        const curve = parsed[particle.trail]
        const tt = (particle.offset + t * particle.speed) % 1
        const { x, y } = cubicPoint(curve, tt)
        return (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={particle.size}
            fill="#9FF3CC"
            opacity={particle.opacity}
          />
        )
      })}
    </>
  )
}

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

/** Constelação de cubos: partem dispersos à esquerda e convergem para uma grade ordenada perto do símbolo. */
function DriftCube({
  seed,
  parallax,
  reducedMotion,
}: {
  seed: CubeSeed
  parallax: { x: number; y: number }
  reducedMotion: boolean
}) {
  // Alvo da convergência: grade ordenada ao redor do símbolo (anel 3×3 sem o centro)
  const gridLeft = 36 + seed.grid.col * 8 // 36% .. 52%
  const gridTop = 40 + seed.grid.row * 10 // 40% .. 60%

  const [t, setT] = useState(0)
  useEffect(() => {
    if (reducedMotion) {
      setT(0)
      return
    }
    let raf = 0
    const start = performance.now() + seed.speed * 977 // defasagem única por elemento
    const loop = (now: number) => {
      setT(Math.max(0, (now - start) / 1000))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [reducedMotion, seed.speed])

  // Deriva com física: aproximação assintótica disperso -> grade (chega e assenta),
  // com easing orgânico e micro-deriva residual — sem sobe-e-desce.
  const tau = 13 / seed.speed // tempo característico único por elemento
  const approach = 1 - Math.exp(-t / tau)
  const eased = approach * approach * (3 - 2 * approach) // smoothstep sobre a aproximação
  const micro = 0.035 * Math.sin(t * 0.35 + seed.grid.col * 2.1 + seed.grid.row) * approach
  const progress = Math.min(1, eased + micro)
  const left = seed.left + (gridLeft - seed.left) * progress
  const top = seed.top + (gridTop - seed.top) * progress
  const rotate = seed.rotate + (0 - seed.rotate) * progress

  const px = reducedMotion ? 0 : parallax.x * seed.depth
  const py = reducedMotion ? 0 : parallax.y * seed.depth

  return (
    <span
      className="complexity-cube"
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: seed.size,
        height: seed.size,
        transform: `translate3d(${px}px, ${py}px, 0) rotate(${rotate}deg)`,
        animation: 'none',
      }}
    />
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const parallax = useParallax(sectionRef)
  const reducedMotion = useReducedMotion()
  const cubes = useDriftCubes(8)

  // Símbolo: camada distante do parallax, com halo suave (via CSS)
  const symbolPx = reducedMotion ? 0 : parallax.x * 0.35
  const symbolPy = reducedMotion ? 0 : parallax.y * 0.35

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-section relative isolate min-h-[900px] overflow-hidden bg-[#031d16]"
    >
      {/* Céu com gradiente profundo e controlado */}
      <div className="hero-sky absolute inset-0 -z-30" />
      <div className="technical-grid absolute inset-0 -z-20 opacity-10" />

      {/* Luz suave atrás das montanhas à direita */}
      <div className="hero-sun absolute -right-16 top-[38%] -z-10 h-[520px] w-[520px] rounded-full sm:right-[2%] sm:top-[34%] sm:h-[640px] sm:w-[640px]" />

      {/* Relevo de montanhas discretas com estrada luminosa serpenteando */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[52%] w-full sm:h-[56%]"
        viewBox="0 0 1600 580"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mountainsFar" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0c2b21" />
            <stop offset="65%" stopColor="#06211a" />
            <stop offset="100%" stopColor="#02150f" />
          </linearGradient>
          <linearGradient id="mountainsMid" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#08221a" />
            <stop offset="65%" stopColor="#0d2f25" />
            <stop offset="100%" stopColor="#1c3f31" />
          </linearGradient>
          <linearGradient id="groundFront" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#061b14" />
            <stop offset="100%" stopColor="#020f0a" />
          </linearGradient>
          <filter id="roadGlowSoft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M0 320L110 260L210 300L340 190L460 295L590 205L700 285L820 180L930 265L1060 160L1170 240L1290 145L1400 225L1490 120L1600 210V580H0Z"
          fill="url(#mountainsFar)"
          opacity="0.65"
        />
        <path
          d="M0 380L130 295L250 365L390 265L520 370L670 270L810 385L970 260L1100 360L1230 250L1360 365L1480 235L1600 310V580H0Z"
          fill="url(#mountainsMid)"
          opacity="0.8"
        />
        <path
          d="M0 450C220 420 380 470 560 440C720 410 890 490 1080 445C1240 405 1420 435 1600 390V580H0Z"
          fill="url(#groundFront)"
        />

        {/* Estrada luminosa — discreta, fio único com brilho suave */}
        <path
          d="M1600 330C1480 320 1420 400 1310 395C1180 390 1210 475 1070 470C940 465 890 530 750 530C620 530 520 550 400 555"
          fill="none"
          stroke="#3AA97C"
          strokeWidth="5"
          opacity="0.22"
          filter="url(#roadGlowSoft)"
        />
        <path
          d="M1600 330C1480 320 1420 400 1310 395C1180 390 1210 475 1070 470C940 465 890 530 750 530C620 530 520 550 400 555"
          fill="none"
          stroke="#BFEEDB"
          strokeWidth="1.5"
          opacity="0.45"
        />
      </svg>

      <div className="relative mx-auto grid min-h-[900px] max-w-[1440px] items-center px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[0.95fr_1.05fr] lg:px-12 lg:pb-24 lg:pt-36">
        {/* Coluna esquerda de texto */}
        <div className="relative z-20 max-w-[620px] lg:pb-8">
          <div
            className="hero-enter mb-5 flex items-center gap-3.5"
            style={{ animationDelay: '80ms' }}
          >
            <span className="h-px w-9 bg-[#42D392]" />
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#42D392]">
              ENGENHARIA • GESTÃO • TECNOLOGIA
            </p>
          </div>

          <h1 className="text-balance text-[clamp(2.45rem,4.2vw,4.35rem)] font-bold leading-[1.1] tracking-[-0.04em] text-white">
            <span className="hero-enter block" style={{ animationDelay: '140ms' }}>
              Agora eu sei o que
            </span>
            <span className="hero-enter block" style={{ animationDelay: '220ms' }}>
              está acontecendo
            </span>
            <span className="hero-enter block text-[#42D392]" style={{ animationDelay: '300ms' }}>
              e sei o que preciso fazer.
            </span>
          </h1>

          <p
            className="hero-enter mt-6 max-w-xl text-[15.5px] leading-relaxed text-white/90"
            style={{ animationDelay: '380ms' }}
          >
            A NAUOR transforma complexidade em clareza, organização e direção por meio de
            engenharia, gestão e tecnologia.
          </p>
          <p
            className="hero-enter mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-[#A4C2B4]"
            style={{ animationDelay: '440ms' }}
          >
            Criamos soluções para estruturar processos, conectar informações e apoiar decisões com
            mais controle e inteligência.
          </p>

          <div
            className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '520ms' }}
          >
            <button
              type="button"
              onClick={() => scrollTo('#sobre')}
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0E8A58] px-6 py-3 text-xs font-semibold tracking-wide text-white shadow-[0_10px_28px_rgba(14,138,88,0.38)] transition hover:bg-[#12A066]"
            >
              Conheça a NAUOR{' '}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#contato')}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/65 bg-transparent px-6 py-3 text-xs font-semibold tracking-wide text-white transition hover:border-white hover:bg-white/10"
            >
              Falar com a NAUOR
            </button>
          </div>
        </div>

        {/* Coluna direita: símbolo oficial NAUOR + constelação de cubos + fluxo de partículas + régua vertical */}
        <div className="hero-visual relative z-10 mt-6 h-[460px] min-w-0 sm:h-[540px] lg:mt-0 lg:h-[660px]">
          <span className="absolute left-[3%] top-[4%] text-[9.5px] font-semibold tracking-[0.28em] text-white/60">
            COMPLEXIDADE
          </span>

          {/* Constelação de cubos: dispersos -> grade ordenada perto do símbolo */}
          <div className="absolute inset-0">
            {cubes.map((seed, index) => (
              <DriftCube
                key={index}
                seed={seed}
                parallax={parallax}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>

          {/* Trilhas com fluxo contínuo de partículas */}
          <svg
            className="hero-trails absolute inset-0 h-full w-full"
            viewBox="0 0 760 660"
            aria-hidden="true"
          >
            {inTrails.map((d) => (
              <path key={d} d={d} fill="none" stroke="rgba(127,230,186,0.18)" strokeWidth="1" />
            ))}
            {outTrails.map((d) => (
              <path key={d} d={d} fill="none" stroke="rgba(127,230,186,0.14)" strokeWidth="1" />
            ))}
            <TrailParticles trails={[...inTrails, ...outTrails]} />
          </svg>

          {/* Símbolo oficial NAUOR: halo suave + rotação quase imperceptível */}
          <div
            className="symbol-hero-glow absolute left-[48%] top-[50%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 sm:h-80 sm:w-80 lg:h-[350px] lg:w-[350px]"
            style={{
              transform: `translate3d(calc(-50% + ${symbolPx}px), calc(-50% + ${symbolPy}px), 0)`,
            }}
          >
            <img
              src={nauorSymbol}
              alt="Símbolo oficial NAUOR"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Régua vertical de marcos: CLAREZA → ORGANIZAÇÃO → DIREÇÃO → RESULTADOS */}
          <div className="milestone-rail absolute right-2 top-[12%] hidden h-[68%] w-[26%] sm:block">
            <span className="absolute bottom-4 left-0 top-3 w-px bg-gradient-to-b from-[#42D392]/20 via-[#42D392]/60 to-[#42D392]/20" />
            {milestones.map((milestone, index) => {
              const topPositions = ['2%', '27%', '52%', '76%']
              return (
                <div
                  key={milestone}
                  className="milestone absolute left-0 flex items-center gap-3.5"
                  style={{ top: topPositions[index], animationDelay: `${750 + index * 250}ms` }}
                >
                  <span
                    className="milestone-dot -translate-x-1/2"
                    style={{ animationDelay: `${index * 350}ms` }}
                  />
                  <span className="text-[9.5px] font-semibold tracking-[0.26em] text-white/95">
                    {milestone}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Badges de marcos no mobile */}
          <div className="absolute inset-x-0 bottom-1 flex justify-center gap-1.5 sm:hidden">
            {milestones.map((milestone, index) => (
              <span
                key={milestone}
                className="rounded-full border border-[#42D392]/30 bg-[#031d16]/80 px-2.5 py-1.5 text-[7px] font-semibold tracking-[0.14em] text-white backdrop-blur"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                {milestone}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
