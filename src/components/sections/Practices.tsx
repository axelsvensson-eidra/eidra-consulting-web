import Link from 'next/link'
import ArrowIcon from '@/components/ui/ArrowIcon'

interface Practice {
  name: string
  description: string
  href?: string
  id?: string
}

interface PracticesProps {
  eyebrow?: string
  headline?: string
  subline?: string
  practices: Practice[]
  theme?: 'dark' | 'light' | 'cream'
}

export default function Practices({
  eyebrow,
  headline,
  subline,
  practices,
  theme = 'light',
}: PracticesProps) {
  const isDark = theme === 'dark'
  const bgClass =
    theme === 'dark' ? 'bg-charcoal text-white' :
    theme === 'cream' ? 'bg-cream text-charcoal' :
    'bg-white text-charcoal'

  const borderColor = isDark ? 'border-white/10' : 'border-ec-border'
  const hoverBorder = isDark ? 'hover:border-white/30' : 'hover:border-charcoal'
  const bodyColor = isDark ? 'text-white/55' : 'text-mid'
  const headColor = isDark ? 'text-white' : 'text-charcoal'

  return (
    <section className={`${bgClass} section-pad`} aria-label="Our practices">
      <div className="container-wide">
        {(eyebrow || headline || subline) && (
          <div className="mb-14">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {headline && (
              <h2 className={`text-h2 font-bold mb-4 max-w-reading ${headColor}`}>{headline}</h2>
            )}
            {subline && <p className={`text-body-lg max-w-reading ${bodyColor}`}>{subline}</p>}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ec-border">
          {practices.map((p, i) => {
            const inner = (
              <div
                className={`group relative p-8 md:p-10 ${bgClass} border ${borderColor} ${hoverBorder} transition-all duration-200 h-full flex flex-col`}
              >
                <span className="text-eyebrow text-amber mb-4 block">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className={`text-h4 font-bold mb-3 ${headColor}`}>{p.name}</h3>
                <p className={`text-body ${bodyColor} flex-1`}>{p.description}</p>
                {p.href && (
                  <ArrowIcon
                    direction="up-right"
                    size={18}
                    className="mt-6 text-amber opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                )}
              </div>
            )

            if (p.href) {
              return (
                <Link key={p.name} href={p.href} className="block">
                  {inner}
                </Link>
              )
            }
            return <div key={p.name}>{inner}</div>
          })}
        </div>
      </div>
    </section>
  )
}
