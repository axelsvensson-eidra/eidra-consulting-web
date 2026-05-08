import Button from '@/components/ui/Button'

interface Cta {
  label: string
  href: string
}

interface Stat {
  value: string
  label: string
}

interface TextBlockProps {
  id?: string
  eyebrow?: string
  headline: string
  body: string | string[]
  cta?: Cta
  theme?: 'light' | 'dark' | 'cream'
  layout?: 'centered' | 'split'
  stats?: Stat[]
}

export default function TextBlock({
  id,
  eyebrow,
  headline,
  body,
  cta,
  theme = 'light',
  layout = 'split',
  stats,
}: TextBlockProps) {
  const isDark = theme === 'dark'
  const bgClass =
    theme === 'dark' ? 'bg-charcoal text-white' :
    theme === 'cream' ? 'bg-cream text-charcoal' :
    'bg-white text-charcoal'
  const bodyColor = isDark ? 'text-white/65' : 'text-mid'
  const dividerColor = isDark ? 'border-white/10' : 'border-ec-border'

  const paragraphs = Array.isArray(body) ? body : [body]

  if (layout === 'centered') {
    return (
      <section id={id} className={`${bgClass} section-pad`}>
        <div className="container-narrow text-center">
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h2 className="text-h2 font-bold mb-6 max-w-reading mx-auto">{headline}</h2>
          <div className="space-y-4 max-w-prose mx-auto">
            {paragraphs.map((p, i) => (
              <p key={i} className={`text-body-lg ${bodyColor}`}>{p}</p>
            ))}
          </div>
          {cta && (
            <div className="mt-10">
              <Button
                href={cta.href}
                variant={isDark ? 'ghost-light' : 'ghost-dark'}
                showArrow
              >
                {cta.label}
              </Button>
            </div>
          )}
        </div>
      </section>
    )
  }

  return (
    <section id={id} className={`${bgClass} section-pad`}>
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Left: Headline */}
          <div className="md:sticky md:top-28">
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
            <h2 className="text-h2 font-bold leading-tight">{headline}</h2>
            {cta && (
              <div className="mt-8">
                <Button
                  href={cta.href}
                  variant={isDark ? 'ghost-light' : 'ghost-dark'}
                  showArrow
                >
                  {cta.label}
                </Button>
              </div>
            )}
          </div>

          {/* Right: Body + stats */}
          <div>
            <div className="space-y-5">
              {paragraphs.map((p, i) => (
                <p key={i} className={`text-body-lg ${bodyColor}`}>{p}</p>
              ))}
            </div>
            {stats && stats.length > 0 && (
              <div className={`mt-10 pt-10 border-t ${dividerColor} grid grid-cols-2 gap-8`}>
                {stats.map((s, i) => (
                  <div key={i}>
                    <p className="text-h2 font-bold leading-none">{s.value}</p>
                    <p className={`text-small mt-1 ${bodyColor}`}>{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
