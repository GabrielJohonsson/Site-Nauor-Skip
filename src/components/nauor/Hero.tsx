import { StructuralFlow } from './StructuralFlow'
import { MethodRibbon } from './MethodRibbon'

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

/** Hero "engenharia premium": fundo verde profundo com grid técnico e fluxo estrutural entradas → núcleo → resultados. */
export function Hero() {
  return (
    <section
      id="hero"
      className="hero-section relative isolate min-h-[820px] overflow-hidden bg-[#0B2F27]"
    >
      {/* Fundo: grid técnico discreto + variação radial em verde institucional */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px),
            radial-gradient(circle at 78% 47%, rgba(40,145,114,0.13), transparent 32%),
            linear-gradient(135deg, #08271F 0%, #0B2F27 58%, #0C382E 100%)`,
          backgroundSize: '64px 64px, 64px 64px, auto, auto',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1460px] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[52%_48%] lg:gap-9 lg:px-10 lg:pb-[45px] lg:pt-[70px]">
        {/* Coluna esquerda de texto */}
        <div className="relative z-20 max-w-[710px]">
          <p
            className="hero-enter text-[12px] font-extrabold uppercase tracking-[0.25em]"
            style={{ color: '#74D7B7' }}
          >
            ENGENHARIA • GESTÃO • TECNOLOGIA
          </p>

          <h1
            className="hero-enter mt-6 text-[clamp(2.6rem,4.4vw,4rem)] font-bold leading-[1.03] tracking-[-0.045em] text-white"
            style={{ animationDelay: '90ms' }}
          >
            Agora eu sei o que está acontecendo{' '}
            <span style={{ color: '#74D7B7' }}>e sei o que preciso fazer.</span>
          </h1>

          <p
            className="hero-enter mt-6 max-w-[680px] text-[18px] leading-[1.6]"
            style={{ color: '#D6E1DD', animationDelay: '180ms' }}
          >
            Organizamos processos, informações e tecnologia para que você tenha clareza do que está
            acontecendo, controle sobre sua operação e direção sobre o que fazer a seguir.
          </p>

          <div
            className="hero-enter mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            style={{ animationDelay: '270ms' }}
          >
            <button
              type="button"
              onClick={() => scrollTo('#solucoes')}
              className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[11px] px-[22px] py-4 text-sm font-extrabold text-white transition hover:brightness-110"
              style={{ background: 'linear-gradient(135deg, #289172, #08654E)' }}
            >
              Conheça nossas soluções{' '}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#metodo')}
              className="inline-flex min-h-[52px] items-center justify-center rounded-[11px] border border-white/35 px-[22px] py-4 text-sm font-extrabold text-white transition hover:border-white/70 hover:bg-white/10"
            >
              Como pensamos
            </button>
          </div>
        </div>

        {/* Coluna direita: fluxo estrutural */}
        <div className="hero-visual relative z-10 min-w-0 lg:mt-0">
          <StructuralFlow />
        </div>
      </div>

      {/* Faixa metodológica dentro do bloco verde-escuro: borda inferior alinhada ao limite da seção */}
      <MethodRibbon />
    </section>
  )
}
