import symbol from '@/assets/nauorimagem3simbolohigienizadav1-ef6b1.png'
import verticalLogo from '@/assets/nauorimagem1verticalhigienizadav1-46c05.png'
import { cn } from '@/lib/utils'

export { symbol as nauorSymbol, verticalLogo as nauorVerticalLogo }

type BrandLogoProps = {
  orientation?: 'horizontal' | 'vertical'
  tone?: 'light' | 'dark'
  compact?: boolean
  className?: string
  showTagline?: boolean
}

export function BrandLogo({
  orientation = 'horizontal',
  tone = 'light',
  compact = false,
  className,
  showTagline = false,
}: BrandLogoProps) {
  const vertical = orientation === 'vertical'

  if (vertical) {
    return (
      <div
        className={cn('inline-flex shrink-0 flex-col items-center text-center', className)}
        aria-label="NAUOR"
      >
        <img
          src={verticalLogo}
          alt="NAUOR - Engenharia • Gestão • Tecnologia"
          className="h-36 w-auto max-w-[220px] object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
        />
      </div>
    )
  }

  return (
    <div
      className={cn('inline-flex shrink-0 items-center gap-3 select-none', className)}
      aria-label="NAUOR"
    >
      <img
        src={symbol}
        alt="Símbolo NAUOR"
        className={cn(
          'object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.3)]',
          compact ? 'h-8 w-8' : 'h-10 w-10',
        )}
      />
      <div>
        <span
          className={cn(
            'block font-bold leading-none tracking-[0.22em]',
            tone === 'light' ? 'text-white' : 'text-[#141C18]',
            compact ? 'text-lg' : 'text-xl',
          )}
        >
          NAUOR
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-1.5 block whitespace-nowrap text-[9px] font-medium tracking-[0.16em] uppercase',
              tone === 'light' ? 'text-[#A8C7B8]' : 'text-[#556960]',
            )}
          >
            Engenharia • Gestão • Tecnologia
          </span>
        )}
      </div>
    </div>
  )
}
