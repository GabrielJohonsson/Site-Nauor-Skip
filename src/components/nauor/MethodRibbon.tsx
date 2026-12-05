const steps = [
  { number: '01', title: 'Complexidade', description: 'Informações dispersas' },
  { number: '02', title: 'Estrutura', description: 'Processos organizados' },
  { number: '03', title: 'Organização', description: 'Dados conectados' },
  { number: '04', title: 'Inteligência', description: 'Análise e entendimento' },
  { number: '05', title: 'Decisão', description: 'Clareza para agir' },
  { number: '06', title: 'Ação', description: 'Resultado' },
]

/**
 * Faixa metodológica: 6 etapas em grid com separadores verticais discretos,
 * integrada ao universo visual do hero (verde profundo, sem bloco branco).
 */
export function MethodRibbon() {
  return (
    <div className="relative z-10 mx-auto -mt-2 max-w-[1460px] px-5 pb-[42px] sm:px-8 lg:px-10">
      <div
        className="grid grid-cols-2 rounded-[20px] border sm:grid-cols-3 lg:grid-cols-6"
        style={{
          background: 'rgba(8,101,78,0.18)',
          borderColor: 'rgba(116,215,183,0.4)',
        }}
      >
        {steps.map((step, index) => (
          <div
            key={step.number}
            className="hero-flow-enter rounded-[14px] p-5"
            style={{
              animationDelay: `${1000 + index * 90}ms`,
              borderRight:
                index < steps.length - 1 ? '1px solid rgba(116,215,183,0.14)' : undefined,
              borderBottom:
                index < steps.length - 2 ? '1px solid rgba(116,215,183,0.14)' : undefined,
            }}
          >
            <span className="text-[13px] font-extrabold" style={{ color: '#74D7B7' }}>
              {step.number}
            </span>
            <b className="mt-1.5 block text-[14.5px] font-bold text-white">{step.title}</b>
            <small className="mt-0.5 block text-[12px]" style={{ color: '#AAB9B4' }}>
              {step.description}
            </small>
          </div>
        ))}
      </div>
    </div>
  )
}
