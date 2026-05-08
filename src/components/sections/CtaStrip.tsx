import Button from '@/components/ui/Button'

interface CtaStripProps {
  headline: string
  subline?: string
  button: { label: string; href: string }
  theme?: 'dark' | 'amber'
}

export default function CtaStrip({ headline, subline, button, theme = 'dark' }: CtaStripProps) {
  const isDark = theme === 'dark'
  const bg = isDark ? 'bg-charcoal' : 'bg-amber'
  const headColor = isDark ? 'text-white' : 'text-charcoal'
  const subColor = isDark ? 'text-white/60' : 'text-charcoal/70'

  return (
    <section className={`${bg} py-20 md:py-24`} aria-label="Call to action">
      <div className="container-wide flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className={`text-h2 font-bold ${headColor}`}>{headline}</h2>
          {subline && <p className={`text-body-lg mt-3 ${subColor}`}>{subline}</p>}
        </div>
        <Button
          href={button.href}
          variant={isDark ? 'primary' : 'ghost-dark'}
          size="lg"
          showArrow
          className="shrink-0"
        >
          {button.label}
        </Button>
      </div>
    </section>
  )
}
