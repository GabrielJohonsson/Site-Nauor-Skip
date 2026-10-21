import symbol from '@/assets/nauorimagem3simbolohigienizadav1-43456.png'
import { cn } from '@/lib/utils'

export { symbol as nauorSymbol }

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

  return (
    <div
      className={cn(
        'inline-flex shrink-0',
        vertical ? 'flex-col items-center text-center' : 'items-center gap-3',
        className,
      )}
      aria-label="NAUOR"
    >
      <img
        src={symbol}
        alt="Símbolo NAUOR"
        className={cn(
          'object-contain drop-shadow-[0_5px_16px_rgba(126,224,184,0.16)]',
          vertical ? 'h-24 w-24' : compact ? 'h-9 w-9' : 'h-11 w-11',
        )}
      />
      <div className={cn(vertical && 'mt-3')}>
        <span
          className={cn(
            'block font-semibold leading-none tracking-[0.18em]',
            tone === 'light' ? 'text-white' : 'text-[#17211C]',
            vertical ? 'text-3xl' : compact ? 'text-xl' : 'text-2xl',
          )}
        >
          NAUOR
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-2 block whitespace-nowrap text-[10px] font-medium tracking-[0.1em]',
              tone === 'light' ? 'text-[#B9CFC5]' : 'text-[#5C6B63]',
            )}
          >
            Engenharia • Gestão • Tecnologia
          </span>
        )}
      </div>
    </div>
  )
}
