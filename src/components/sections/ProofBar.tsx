interface Stat {
  value: string
  label: string
  sub?: string
  footnote?: string
}

interface ProofBarProps {
  stats: Stat[]
  theme?: 'cream' | 'dark' | 'white'
  footnote?: string
}

export default function ProofBar({ stats, theme = 'cream', footnote }: ProofBarProps) {
  const isDark = theme === 'dark'
  const bgClass = theme === 'dark' ? 'bg-charcoal' : theme === 'cream' ? 'bg-cream' : 'bg-white'
  const valueColor = isDark ? 'text-white' : 'text-charcoal'
  const labelColor = isDark ? 'text-white/50' : 'text-mid'
  const dividerColor = isDark ? 'border-white/10' : 'border-ec-border'

  const allFootnotes = stats.filter((s) => s.footnote).map((s) => s.footnote)

  return (
    <section className={`${bgClass} section-pad`} aria-label="Key metrics">
      <div className="container-wide">
        <div
          className={`grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 ${dividerColor}`}
        >
          {stats.map((stat, i) => (
            <div key={i} className="px-8 py-8 md:py-4 first:pl-0 last:pr-0">
              <p className={`text-display font-bold leading-none tracking-tight ${valueColor}`}>
                {stat.value}
              </p>
              <p className={`text-small font-bold uppercase tracking-widest mt-2 ${isDark ? 'text-white/70' : 'text-charcoal'}`}>
                {stat.label}
              </p>
              {stat.sub && (
                <p className={`text-small mt-1 ${labelColor}`}>{stat.sub}</p>
              )}
            </div>
          ))}
        </div>
        {(allFootnotes.length > 0 || footnote) && (
          <p className={`text-small mt-6 ${labelColor}`}>
            {footnote || allFootnotes.join(' ')}
          </p>
        )}
      </div>
    </section>
  )
}
