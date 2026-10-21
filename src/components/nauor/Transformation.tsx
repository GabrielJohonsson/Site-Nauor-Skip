const stages = [
  { name: 'COMPLEXIDADE', description: 'Informações dispersas' },
  { name: 'ESTRUTURA', description: 'Processos organizados' },
  { name: 'ORGANIZAÇÃO', description: 'Dados conectados' },
  { name: 'INTELIGÊNCIA', description: 'Análise e entendimento' },
  { name: 'DECISÃO', description: 'Clareza para agir' },
  { name: 'AÇÃO', description: 'Resultado' },
]

export function Transformation() {
  return (
    <section id="transformacao" className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="technical-grid-light absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="reveal mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#2E9E6B]" />
            <p className="eyebrow text-[#2E9E6B]">A JORNADA DA CLAREZA</p>
            <span className="h-px w-10 bg-[#2E9E6B]" />
          </div>
          <h2 className="section-title text-[#17211C]">Transformar começa por dar forma.</h2>
        </div>

        <div className="relative mt-16">
          <svg
            className="signature-line absolute left-[7%] top-7 hidden h-12 w-[86%] lg:block"
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 30C100 3 140 54 220 30S360 4 420 30S560 54 620 30S760 5 820 30S925 52 1000 30" />
          </svg>
          <div className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-[#2E9E6B]/10 via-[#2E9E6B]/50 to-[#2E9E6B]/10 lg:hidden" />

          <div className="grid gap-0 lg:grid-cols-6">
            {stages.map((stage, index) => (
              <article
                key={stage.name}
                className="reveal group relative flex min-h-32 gap-5 pl-1 lg:block lg:px-3 lg:text-center"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#2E9E6B]/40 bg-white text-xs font-bold text-[#2E9E6B] shadow-[0_0_0_7px_rgba(46,158,107,0.06)] transition group-hover:border-[#2E9E6B] group-hover:bg-[#2E9E6B] group-hover:text-white lg:mx-auto lg:h-14 lg:w-14">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="pb-8 lg:pt-7">
                  <h3 className="text-[11px] font-bold tracking-[0.17em] text-[#17211C]">
                    {stage.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C6B63]">{stage.description}</p>
                </div>
                {index < stages.length - 1 && (
                  <span className="absolute right-[-5px] top-[18px] hidden text-[#2E9E6B] lg:block">
                    →
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
