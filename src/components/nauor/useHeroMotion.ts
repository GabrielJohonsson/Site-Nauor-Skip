import { useEffect, useRef, useState } from 'react'

type ParallaxState = { x: number; y: number }

const MAX_PARALLAX = 12

/**
 * Parallax sutil baseado no mouse: só desktop (pointer fino), só com movimento habilitado.
 * Retorna offset (x, y) em px, suavizado com lerp para dar deriva orgânica.
 */
export function useParallax(ref: React.RefObject<HTMLElement | null>): ParallaxState {
  const [state, setState] = useState<ParallaxState>({ x: 0, y: 0 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduced.matches) return

    let raf = 0
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const onMove = (event: MouseEvent) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      // -1 .. 1 relativo ao centro do hero
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
      target.x = Math.max(-1, Math.min(1, nx)) * MAX_PARALLAX
      target.y = Math.max(-1, Math.min(1, ny)) * MAX_PARALLAX
    }

    const tick = () => {
      current.x += (target.x - current.x) * 0.06
      current.y += (target.y - current.y) * 0.06
      setState({ x: current.x, y: current.y })
      raf = requestAnimationFrame(tick)
    }

    const onLeave = () => {
      target.x = 0
      target.y = 0
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    ref.current?.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      ref.current?.removeEventListener('mouseleave', onLeave)
    }
  }, [ref])

  return state
}

export type CubeSeed = {
  /** posição inicial dispersa (%) no container */
  left: number
  top: number
  /** ângulo inicial (graus) */
  rotate: number
  size: number
  /** velocidade de deriva (multiplicador), única por elemento */
  speed: number
  /** profundidade para o parallax (0..1) */
  depth: number
  /** posição na grade perto do símbolo (alvo da convergência) */
  grid: { col: number; row: number }
}

/**
 * Sementes determinísticas: elementos partem dispersos à esquerda e convergem
 * para uma grade ordenada perto do símbolo. Deriva lenta com easing orgânico
 * (cada elemento tem velocidade própria, sem sobe-e-desce).
 */
export function useDriftCubes(count: number): CubeSeed[] {
  const seeds = useRef<CubeSeed[] | null>(null)
  if (!seeds.current) {
    // células do anel 3×3 sem o centro: índices 0..7 mapeados em volta do símbolo
    const ringCells = [
      { col: 0, row: 0 },
      { col: 1, row: 0 },
      { col: 2, row: 0 },
      { col: 2, row: 1 },
      { col: 2, row: 2 },
      { col: 1, row: 2 },
      { col: 0, row: 2 },
      { col: 0, row: 1 },
    ]
    const seedsArr: CubeSeed[] = []
    for (let i = 0; i < count; i++) {
      seedsArr.push({
        left: 2 + ((i * 37) % 46), // disperso: 2% .. 48%
        top: 8 + ((i * 53) % 76), // disperso: 8% .. 84%
        rotate: ((i * 41) % 60) + 12,
        size: 12 + ((i * 7) % 22),
        speed: 0.75 + ((i * 13) % 40) / 100, // 0.75 .. 1.15
        depth: 0.3 + ((i * 17) % 60) / 100, // 0.3 .. 0.9
        grid: ringCells[i % ringCells.length],
      })
    }
    seeds.current = seedsArr
  }
  return seeds.current
}

/** Preferência de movimento reduzida, reativa. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}
