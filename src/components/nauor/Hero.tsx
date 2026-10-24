import { nauorSymbol } from './Brand'

const cubes = [
  { left: '8%', top: '22%', size: 26, delay: '0s', rotate: '32deg' },
  { left: '20%', top: '14%', size: 16, delay: '-1.4s', rotate: '48deg' },
  { left: '26%', top: '28%', size: 30, delay: '-2.8s', rotate: '20deg' },
  { left: '3%', top: '48%', size: 22, delay: '-4.2s', rotate: '55deg' },
  { left: '16%', top: '56%', size: 38, delay: '-0.9s', rotate: '15deg' },
  { left: '32%', top: '46%', size: 18, delay: '-3.3s', rotate: '40deg' },
  { left: '10%', top: '74%', size: 32, delay: '-5.1s', rotate: '60deg' },
  { left: '25%', top: '78%', size: 20, delay: '-2.1s', rotate: '28deg' },
  { left: '38%', top: '68%', size: 24, delay: '-4.6s', rotate: '45deg' },
  { left: '44%', top: '52%', size: 14, delay: '-1.9s', rotate: '30deg' },
  { left: '48%', top: '76%', size: 18, delay: '-3.7s', rotate: '50deg' },
]

const milestones = ['CLAREZA', 'ORGANIZAÇÃO', 'DIREÇÃO', 'RESULTADOS']

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Hero() {
  return (
    <section
      id="hero"
      className="hero-section relative isolate min-h-[900px] overflow-hidden bg-[#031d16]"
    >
      {/* Céu com iluminação profunda e nascer do sol à direita */}
      <div className="hero-sky absolute inset-0 -z-30" />
      <div className="technical-grid absolute inset-0 -z-20 opacity-20" />

      {/* Sol brilhante atrás das montanhas à direita */}
      <div className="hero-sun absolute -right-16 top-[38%] -z-10 h-[520px] w-[520px] rounded-full sm:right-[2%] sm:top-[34%] sm:h-[640px] sm:w-[640px]" />

      {/* Relevo de montanhas escuras com estrada luminosa serpenteando */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[56%] w-full sm:h-[60%]"
        viewBox="0 0 1600 580"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {/* Montanhas distantes com silhueta pontiaguda */}
          <linearGradient id="mountainsFar" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#1a3d31" />
            <stop offset="65%" stopColor="#0a261e" />
            <stop offset="100%" stopColor="#031610" />
          </linearGradient>

          {/* Montanhas médias iluminadas pela luz solar à direita */}
          <linearGradient id="mountainsMid" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#0d2920" />
            <stop offset="65%" stopColor="#13382c" />
            <stop offset="100%" stopColor="#304f40" />
          </linearGradient>

          {/* Terreno rochoso de primeiro plano */}
          <linearGradient id="groundFront" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#092019" />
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

        {/* Camada distante de montanhas pontiagudas */}
        <path
          d="M0 320L110 260L210 300L340 190L460 295L590 205L700 285L820 180L930 265L1060 160L1170 240L1290 145L1400 225L1490 120L1600 210V580H0Z"
          fill="url(#mountainsFar)"
          opacity="0.85"
        />

        {/* Camada intermediária de montanhas e colinas */}
        <path
          d="M0 380L130 295L250 365L390 265L520 370L670 270L810 385L970 260L1100 360L1230 250L1360 365L1480 235L1600 310V580H0Z"
          fill="url(#mountainsMid)"
          opacity="0.95"
        />

        {/* Cume rochoso frontal */}
        <path
          d="M0 450C220 420 380 470 560 440C720 410 890 490 1080 445C1240 405 1420 435 1600 390V580H0Z"
          fill="url(#groundFront)"
        />

        {/* Estrada iluminada serpenteando desde o nascer do sol à direita até o centro-esquerda */}
        <path
          d="M1600 330C1480 320 1420 400 1310 395C1180 390 1210 475 1070 470C940 465 890 530 750 530C620 530 520 550 400 555"
          fill="none"
          stroke="#42D392"
          strokeWidth="6"
          opacity="0.4"
          filter="url(#roadGlowSoft)"
        />
        <path
          d="M1600 330C1480 320 1420 400 1310 395C1180 390 1210 475 1070 470C940 465 890 530 750 530C620 530 520 550 400 555"
          fill="none"
          stroke="#C8F5E0"
          strokeWidth="2.5"
          opacity="0.85"
        />
        <path
          d="M1600 330C1480 320 1420 400 1310 395C1180 390 1210 475 1070 470C940 465 890 530 750 530C620 530 520 550 400 555"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity="0.95"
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

        {/* Coluna direita: Símbolo oficial NAUOR + Cubos de complexidade + Feixes de luz + Régua vertical */}
        <div className="hero-visual relative z-10 mt-6 h-[460px] min-w-0 sm:h-[540px] lg:mt-0 lg:h-[660px]">
          {/* Rótulo COMPLEXIDADE e cubos dispersos */}
          <div className="absolute left-0 top-[12%] h-[74%] w-[56%]">
            <span className="absolute left-[3%] top-[4%] text-[9.5px] font-semibold tracking-[0.28em] text-white/60">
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
                  transform: `rotate(${cube.rotate})`,
                }}
              />
            ))}
          </div>

          {/* Feixes de linhas luminosas convergindo dos cubos para o símbolo e partindo para os marcos */}
          <svg
            className="hero-trails absolute inset-0 h-full w-full"
            viewBox="0 0 760 660"
            aria-hidden="true"
          >
            <defs>
              <filter id="trailGlowCyan" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Feixes convergentes da esquerda para o centro */}
            {[
              'M50 190C160 160 260 310 430 330',
              'M20 270C180 230 270 340 430 335',
              'M75 330C210 280 290 355 432 342',
              'M30 400C200 320 310 380 434 350',
              'M110 460C240 370 330 395 436 358',
              'M170 520C270 420 360 400 438 366',
            ].map((path, index) => (
              <path
                key={path}
                d={path}
                className="trail-path"
                style={{ animationDelay: `${index * 130}ms` }}
                filter="url(#trailGlowCyan)"
              />
            ))}

            {/* Feixes divergentes do centro para os marcos à direita */}
            <path d="M470 330C560 300 580 95 675 95" className="milestone-curve" />
            <path d="M470 340C575 320 600 200 675 200" className="milestone-curve" />
            <path d="M470 352C580 350 620 305 675 305" className="milestone-curve" />
            <path d="M470 365C570 410 620 410 675 410" className="milestone-curve" />
          </svg>

          {/* Símbolo oficial NAUOR centralizado em tamanho generoso */}
          <div className="symbol-hero-glow absolute left-[48%] top-[50%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 sm:h-80 sm:w-80 lg:h-[350px] lg:w-[350px]">
            <img
              src={nauorSymbol}
              alt="Símbolo oficial NAUOR"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Régua vertical de marcos à direita: CLAREZA, ORGANIZAÇÃO, DIREÇÃO, RESULTADOS */}
          <div className="milestone-rail absolute right-2 top-[12%] hidden h-[68%] w-[26%] sm:block">
            {/* Linha vertical */}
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

          {/* Mobile badges para marcos */}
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
