import ArrowIcon from '@/components/ui/ArrowIcon'

interface ValueProp {
  title: string
  body: string
}

interface ValuePropsProps {
  eyebrow?: string
  headline?: string
  values: ValueProp[]
  theme?: 'dark' | 'light'
  columns?: 2 | 3 | 4
  numbered?: boolean
}

const colMap: Record<number, string> = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
}

export default function ValueProps({
  eyebrow,
  headline,
  values,
  theme = 'dark',
  columns = 3,
  numbered = false,
}: ValuePropsProps) {
  const isDark = theme === 'dark'
  const bgClass = isDark ? 'bg-charcoal text-white' : 'bg-white text-charcoal'
  const borderClass = isDark ? 'border-white/10' : 'border-ec-border'
  const bodyColor = isDark ? 'text-white/60' : 'text-mid'
  const headingColor = isDark ? 'text-white' : 'text-charcoal'

  return (
    <section className={`${bgClass} section-pad`}>
      <div className="container-wide">
        {(eyebrow || headline) && (
          <div className="mb-14 md:mb-18">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            {headline && (
              <h2 className={`text-h2 font-bold max-w-reading ${headingColor}`}>{headline}</h2>
            )}
          </div>
        )}
        <div className={`grid grid-cols-1 ${colMap[columns]} gap-px ${isDark ? 'bg-white/10' : 'bg-ec-border'}`}>
          {values.map((v, i) => (
            <div
              key={i}
              className={`group relative p-8 md:p-10 ${isDark ? 'bg-charcoal' : 'bg-white'} transition-colors duration-200`}
            >
              {numbered && (
                <span className="text-eyebrow text-amber mb-4 block">
                  {String(i + 1).padStart(2, '0')}
                </span>
              )}
              <h3 className={`text-h4 font-bold mb-3 ${headingColor}`}>{v.title}</h3>
              <p className={`text-body ${bodyColor} leading-relaxed`}>{v.body}</p>
              <ArrowIcon
                direction="down-right"
                size={18}
                className={`absolute bottom-8 right-8 transition-opacity duration-200 opacity-0 group-hover:opacity-100 ${isDark ? 'text-amber' : 'text-amber'}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
