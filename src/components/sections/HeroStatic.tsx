interface HeroStaticProps {
  eyebrow?: string
  headline: string
  subline?: string
  theme?: 'dark' | 'light'
}

export default function HeroStatic({
  eyebrow,
  headline,
  subline,
  theme = 'dark',
}: HeroStaticProps) {
  const isDark = theme === 'dark'

  return (
    <section
      className={`pt-32 md:pt-40 pb-20 md:pb-28 ${isDark ? 'bg-charcoal text-white' : 'bg-cream text-charcoal'}`}
      aria-label="Page hero"
    >
      <div className="container-wide">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className={`eyebrow mb-5 ${isDark ? 'text-amber' : 'text-amber'}`}>
              {eyebrow}
            </p>
          )}
          <h1
            className="text-h1 md:text-display font-bold leading-none tracking-tight mb-6 whitespace-pre-line"
            style={{ textWrap: 'balance' } as React.CSSProperties}
          >
            {headline}
          </h1>
          {subline && (
            <p
              className={`text-body-lg md:text-h4 max-w-2xl ${isDark ? 'text-white/65' : 'text-mid'}`}
            >
              {subline}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
