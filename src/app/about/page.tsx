import type { Metadata } from 'next'
import HeroStatic from '@/components/sections/HeroStatic'
import TextBlock from '@/components/sections/TextBlock'
import CtaStrip from '@/components/sections/CtaStrip'
import content from '@/content/about.json'

export const metadata: Metadata = {
  title: 'About',
  description: content.meta.description,
  openGraph: {
    title: `${content.meta.title}`,
    description: content.meta.description,
  },
}

function EidraGroupSection() {
  return (
    <section className="bg-charcoal text-white section-pad" aria-label="The Eidra collective">
      <div className="container-wide">
        <p className="eyebrow mb-5">{content.eidraGroup.eyebrow}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start mb-16">
          <h2 className="text-h2 font-bold whitespace-pre-line">{content.eidraGroup.headline}</h2>
          <div>
            <p className="text-body-lg text-white/65">{content.eidraGroup.body}</p>
            <p className="text-small text-amber mt-6 font-bold">{content.eidraGroup.note}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10">
          {content.eidraGroup.stats.map((s, i) => (
            <div key={i} className="bg-charcoal p-8">
              <p className="text-h1 font-bold text-white leading-none">{s.value}</p>
              <p className="text-small text-white/50 mt-2 uppercase tracking-widest font-bold">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function VisionSection() {
  return (
    <section className="bg-cream section-pad" aria-label="Our vision">
      <div className="container-narrow text-center">
        <p className="eyebrow mb-8">{content.vision.eyebrow}</p>
        <blockquote className="text-h2 md:text-display font-bold text-charcoal leading-tight tracking-tight mb-8 text-balance">
          &ldquo;{content.vision.quote}&rdquo;
        </blockquote>
        <p className="text-body-lg text-mid max-w-prose mx-auto">{content.vision.body}</p>
      </div>
    </section>
  )
}

function LeadershipSection() {
  return (
    <section className="bg-white section-pad" aria-label="Leadership team">
      <div className="container-wide">
        <p className="eyebrow mb-5">{content.leadership.eyebrow}</p>
        <h2 className="text-h2 font-bold mb-14">{content.leadership.headline}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {content.leadership.members.map((m, i) => (
            <div key={i} className="border border-ec-border">
              {/* Photo placeholder */}
              <div className="aspect-[3/4] bg-cream flex items-center justify-center">
                <p className="text-small text-mid text-center px-4">{m.photo}</p>
              </div>
              <div className="p-6">
                <p className="text-h4 font-bold text-charcoal">{m.name}</p>
                <p className="text-small text-mid mt-1">{m.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <>
      <HeroStatic
        eyebrow={content.hero.eyebrow}
        headline={content.hero.headline}
        subline={content.hero.subline}
        theme="light"
      />

      <TextBlock
        eyebrow={content.story.eyebrow}
        headline={content.story.headline}
        body={content.story.body}
        theme="dark"
        layout="split"
        stats={content.story.facts}
      />

      <EidraGroupSection />

      <VisionSection />

      <LeadershipSection />

      <CtaStrip
        headline={content.cta.headline}
        subline={content.cta.subline}
        button={content.cta.button}
        theme="dark"
      />
    </>
  )
}
