import Link from 'next/link'
import ArrowIcon from './ArrowIcon'

type Variant = 'primary' | 'ghost-light' | 'ghost-dark' | 'text-link'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: Variant
  size?: Size
  href?: string
  onClick?: () => void
  children: React.ReactNode
  className?: string
  showArrow?: boolean
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-amber text-charcoal font-bold hover:bg-charcoal hover:text-white border border-amber hover:border-charcoal',
  'ghost-light':
    'border border-white text-white font-bold hover:bg-white hover:text-charcoal',
  'ghost-dark':
    'border border-charcoal text-charcoal font-bold hover:bg-charcoal hover:text-white',
  'text-link':
    'text-charcoal font-bold underline-offset-4 hover:underline p-0',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-small',
  md: 'px-6 py-3 text-body',
  lg: 'px-8 py-4 text-body-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  children,
  className = '',
  showArrow = false,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const base =
    'inline-flex items-center gap-2 transition-all duration-200 ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

  const cls = [
    base,
    variant !== 'text-link' ? sizes[size] : '',
    variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {children}
      {showArrow && <ArrowIcon direction="right" size={16} strokeWidth={2.5} />}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {content}
    </button>
  )
}
