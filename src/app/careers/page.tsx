import type { Metadata } from 'next'
import HeroStatic from '@/components/sections/HeroStatic'
import TextBlock from '@/components/sections/TextBlock'
import ValueProps from '@/components/sections/ValueProps'
import CtaStrip from '@/components/sections/CtaStrip'
import Button from '@/components/ui/Button'
import ArrowIcon from '@/components/ui/ArrowIcon'
import content from '@/content/careers.json'

export const metadata: Metadata = {
  title: 'Careers',
  description: content.meta.description,
  openGraph: {
    title: `${content.meta.title}`,
    description: content.meta.description,
  },
}

function ProfilesSection() {
  return (
    <section className="bg-cream section-pad" aria-label="Who thrives here">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
          <div>
            <p className="eyebrow mb-5">{content.profiles.eyebrow}</p>
            <h2 className="text-h2 font-bold">{content.profiles.headline}</h2>
          </div>
          <ul className="space-y-0 divide-y divide-ec-border">
            {content.profiles.items.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-4 py-5 group"
              >
                <ArrowIcon
                  direction="right"
                  size={18}
                  className="text-amber mt-0.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
                <p className="text-body-lg text-charcoal font-bold">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function LifeSection() {
  return (
    <section className="bg-charcoal text-white section-pad" aria-label="Life at Eidra Consulting">
      <div className="container-wide">
        <p className="eyebrow mb-5">{content.life.eyebrow}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start mb-14">
          <h2 className="text-h2 font-bold">{content.life.headline}</h2>
          <p className="text-body-lg text-white/65">{content.life.body}</p>
        </div>

        {/* Clubs */}
        <div className="flex flex-wrap gap-3 mb-12">
          {content.life.clubs.map((club) => (
            <span
              key={club}
              className="px-4 py-2 border border-white/20 text-small font-bold text-white/80 hover:border-amber hover:text-amber transition-colors duration-200"
            >
              {club}
            </span>
          ))}
        </div>

        {/* Photo placeholder */}
        <div className="border border-white/10 rounded-none p-12 text-center">
          <p className="text-mid text-small">{content.life.photoNote}</p>
        </div>
      </div>
    </section>
  )
}

function CareersCtaSection() {
  return (
    <section className="bg-white section-pad" aria-label="Join us">
      <div className="container-wide">
        <div className="border border-ec-border p-12 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="eyebrow mb-4">Ready?</p>
            <h2 className="text-h2 font-bold max-w-md">Come build the future of consulting with us.</h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button href={content.ctas.primary.href} variant="primary" size="lg" showArrow>
              {content.ctas.primary.label}
            </Button>
            <Button href={content.ctas.secondary.href} variant="ghost-dark" size="lg">
              {content.ctas.secondary.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function CareersPage() {
  return (
    <>
      <HeroStatic
        eyebrow={content.hero.eyebrow}
        headline={content.hero.headline}
        subline={content.hero.subline}
        theme="dark"
      />

      <TextBlock
        eyebrow={content.pitch.eyebrow}
        headline={content.pitch.headline}
        body={content.pitch.body}
        theme="light"
        layout="split"
      />

      <ValueProps
        values={content.pitch.pillars}
        theme="dark"
        columns={3}
      />

      <ProfilesSection />

      <LifeSection />

      <CareersCtaSection />
    </>
  )
}
