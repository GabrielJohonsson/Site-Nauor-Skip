import { BarChart3, BrainCircuit, Crosshair, Eye, Layers3 } from 'lucide-react'
import { nauorSymbol } from './Brand'

const cubes = [
  { left: '5%', top: '19%', size: 18, delay: '0s' },
  { left: '13%', top: '10%', size: 25, delay: '-1.2s' },
  { left: '18%', top: '28%', size: 13, delay: '-2.6s' },
  { left: '25%', top: '16%', size: 21, delay: '-3.1s' },
  { left: '3%', top: '42%', size: 24, delay: '-4.8s' },
  { left: '15%', top: '51%', size: 15, delay: '-0.8s' },
  { left: '27%', top: '43%', size: 28, delay: '-2.1s' },
  { left: '36%', top: '33%', size: 13, delay: '-3.8s' },
  { left: '8%', top: '64%', size: 17, delay: '-5.3s' },
  { left: '21%', top: '72%', size: 24, delay: '-1.8s' },
  { left: '35%', top: '62%', size: 19, delay: '-4.1s' },
  { left: '44%', top: '48%', size: 10, delay: '-2.9s' },
  { left: '31%', top: '81%', size: 12, delay: '-0.4s' },
  { left: '47%', top: '72%', size: 18, delay: '-5.8s' },
]

const milestones = ['CLAREZA', 'ORGANIZAÇÃO', 'DIREÇÃO', 'RESULTADOS']

const trustItems = [
  { icon: Eye, title: 'Clareza operacional', subtitle: 'Visão real do que importa' },
  { icon: Crosshair, title: 'Controle', subtitle: 'Processos sob governança' },
  { icon: Layers3, title: 'Organização', subtitle: 'Informações conectadas' },
  { icon: BrainCircuit, title: 'Decisão', subtitle: 'Mais segurança para agir' },
  { icon: BarChart3, title: 'Resultado', subtitle: 'Eficiência e crescimento' },
]

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Hero() {
  return (
    <>
      <section
        id="hero"
        className="hero-section relative isolate min-h-[940px] overflow-hidden bg-[#06281E]"
      >
        <div className="hero-sky absolute inset-0 -z-30" />
        <div className="technical-grid absolute inset-0 -z-20 opacity-25" />
        <div className="hero-sun absolute right-[-4%] top-[30%] -z-10 h-[560px] w-[560px] rounded-full" />

        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[53%] w-full"
          viewBox="0 0 1600 520"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mountainBack" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#174C3B" />
              <stop offset="1" stopColor="#08271F" />
            </linearGradient>
            <linearGradient id="mountainFront" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#103C2F" />
              <stop offset="1" stopColor="#031A14" />
            </linearGradient>
            <filter id="roadGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M0 250L120 180L205 223L330 130L430 220L545 148L660 235L780 145L900 240L1035 126L1118 210L1245 118L1350 205L1470 92L1600 186V520H0Z"
            fill="url(#mountainBack)"
            opacity=".72"
          />
          <path
            d="M0 322L132 236L238 304L355 198L485 312L620 215L748 332L905 205L1022 306L1145 210L1264 328L1395 188L1512 276L1600 230V520H0Z"
            fill="url(#mountainFront)"
          />
          <path
            d="M1600 288C1430 282 1404 370 1263 362C1090 352 1135 442 970 432C817 423 756 492 616 491"
            fill="none"
            stroke="#CFFFE8"
            strokeWidth="3"
            opacity=".72"
            filter="url(#roadGlow)"
          />
          <path
            d="M1600 288C1430 282 1404 370 1263 362C1090 352 1135 442 970 432C817 423 756 492 616 491"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1"
            opacity=".92"
          />
          <path
            d="M0 420C240 370 440 445 680 405S1120 370 1600 425"
            fill="none"
            stroke="#7EE0B8"
            opacity=".12"
          />
        </svg>

        <div className="relative mx-auto grid min-h-[940px] max-w-[1440px] items-center px-5 pb-24 pt-32 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:px-12 lg:pb-28 lg:pt-36">
          <div className="relative z-20 max-w-[650px] lg:pb-12">
            <div
              className="hero-enter mb-6 flex items-center gap-4"
              style={{ animationDelay: '80ms' }}
            >
              <span className="h-px w-11 bg-[#7EE0B8]" />
              <p className="eyebrow text-[#7EE0B8]">ENGENHARIA • GESTÃO • TECNOLOGIA</p>
            </div>
            <h1 className="text-balance text-[clamp(2.55rem,4.4vw,4.45rem)] font-bold leading-[1.08] tracking-[-0.045em] text-white">
              <span className="hero-enter block" style={{ animationDelay: '150ms' }}>
                Agora eu sei o que
              </span>
              <span className="hero-enter block" style={{ animationDelay: '230ms' }}>
                está acontecendo
              </span>
              <span
                className="hero-enter mt-1 block text-[#7EE0B8]"
                style={{ animationDelay: '310ms' }}
              >
                e sei o que preciso fazer.
              </span>
            </h1>
            <p
              className="hero-enter mt-7 max-w-xl text-[17px] leading-relaxed text-white/90"
              style={{ animationDelay: '400ms' }}
            >
              A NAUOR transforma complexidade em clareza, organização e direção por meio de
              engenharia, gestão e tecnologia.
            </p>
            <p
              className="hero-enter mt-3 max-w-xl text-[15px] leading-relaxed text-[#B9CFC5]"
              style={{ animationDelay: '470ms' }}
            >
              Criamos soluções para estruturar processos, conectar informações e apoiar decisões com
              mais controle e inteligência.
            </p>
            <div
              className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '540ms' }}
            >
              <button
                type="button"
                onClick={() => scrollTo('#sobre')}
                className="primary-cta group"
              >
                Conheça a NAUOR{' '}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
              <button type="button" onClick={() => scrollTo('#contato')} className="secondary-cta">
                Falar com a NAUOR
              </button>
            </div>
            <p
              className="hero-enter mt-8 text-sm font-medium tracking-[0.08em] text-[#B9CFC5]"
              style={{ animationDelay: '620ms' }}
            >
              Engenharia para navegar pela complexidade.
            </p>
          </div>

          <div className="hero-visual relative z-10 mt-10 h-[510px] min-w-0 lg:mt-4 lg:h-[660px]">
            <div className="absolute left-0 top-[11%] h-[72%] w-[58%]">
              <span className="absolute left-[5%] top-[6%] text-[10px] font-semibold tracking-[0.3em] text-white/65">
                COMPLEXIDADE
              </span>
              {cubes.map((cube, index) => (
                <span
                  key={index}
                  className="complexity-cube"
                  style={{
                    left: cube.left,
                    top: cube.top,
                    width: cube.size,
                    height: cube.size,
                    animationDelay: cube.delay,
                  }}
                />
              ))}
            </div>

            <svg
              className="hero-trails absolute inset-0 h-full w-full"
              viewBox="0 0 760 660"
              aria-hidden="true"
            >
              <defs>
                <filter id="trailGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {[
                'M35 180C180 150 245 305 445 315',
                'M12 242C174 210 262 334 445 326',
                'M70 310C208 260 278 350 446 338',
                'M25 376C190 298 300 375 448 348',
                'M105 438C238 344 326 382 450 356',
                'M170 500C265 403 352 391 452 364',
              ].map((path, index) => (
                <path
                  key={path}
                  d={path}
                  className="trail-path"
                  style={{ animationDelay: `${index * 120}ms` }}
                  filter="url(#trailGlow)"
                />
              ))}
              <path d="M470 352C565 332 572 82 720 82" className="milestone-curve" />
              <path d="M470 352C585 350 600 194 720 194" className="milestone-curve" />
              <path d="M470 352C595 368 632 307 720 307" className="milestone-curve" />
              <path d="M470 352C580 414 645 438 720 438" className="milestone-curve" />
            </svg>

            <div className="symbol-glow absolute left-[48%] top-[50%] h-60 w-60 -translate-x-1/2 -translate-y-1/2 sm:h-72 sm:w-72 lg:h-[330px] lg:w-[330px]">
              <img src={nauorSymbol} alt="Símbolo NAUOR" className="h-full w-full object-contain" />
            </div>

            <div className="milestone-rail absolute right-0 top-[13%] hidden h-[70%] w-[26%] sm:block">
              <span className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-transparent via-[#7EE0B8]/55 to-transparent" />
              {milestones.map((milestone, index) => (
                <div
                  key={milestone}
                  className="milestone absolute left-0 flex items-center gap-3"
                  style={{ top: `${index * 29 + 3}%`, animationDelay: `${900 + index * 350}ms` }}
                >
                  <span
                    className="milestone-dot -translate-x-1/2"
                    style={{ animationDelay: `${index * 400}ms` }}
                  />
                  <span className="text-[9px] font-semibold tracking-[0.27em] text-white">
                    {milestone}
                  </span>
                </div>
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-1 flex justify-center gap-2 sm:hidden">
              {milestones.map((milestone, index) => (
                <span
                  key={milestone}
                  className="rounded-full border border-[#7EE0B8]/25 bg-[#06281E]/70 px-2.5 py-2 text-[7px] font-semibold tracking-[0.14em] text-white backdrop-blur"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {milestone}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Benefícios" className="border-b border-[#DDE5E0] bg-[#F4F6F4]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-5 lg:px-12">
          {trustItems.map(({ icon: Icon, title, subtitle }, index) => (
            <div
              key={title}
              className="reveal flex items-center gap-4 border-b border-[#D7E0DB] py-6 sm:px-5 lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <Icon className="h-9 w-9 shrink-0 stroke-[1.5] text-[#166441]" />
              <div>
                <h2 className="text-sm font-semibold text-[#17211C]">{title}</h2>
                <p className="mt-1 text-xs text-[#5C6B63]">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
