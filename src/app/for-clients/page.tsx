import type { Metadata } from 'next'
import HeroStatic from '@/components/sections/HeroStatic'
import ValueProps from '@/components/sections/ValueProps'
import ProofBar from '@/components/sections/ProofBar'
import CtaStrip from '@/components/sections/CtaStrip'
import content from '@/content/clients.json'
import ArrowIcon from '@/components/ui/ArrowIcon'

export const metadata: Metadata = {
  title: 'For Clients',
  description: content.meta.description,
  openGraph: {
    title: `${content.meta.title}`,
    description: content.meta.description,
  },
}

function PracticesDetail() {
  return (
    <section className="bg-white section-pad" aria-label="Our practices in detail">
      <div className="container-wide">
        <div className="mb-14">
          <p className="eyebrow mb-4">{content.practices.eyebrow}</p>
          <h2 className="text-h2 font-bold mb-4 max-w-reading">{content.practices.headline}</h2>
          <p className="text-body-lg text-mid max-w-reading">{content.practices.subline}</p>
        </div>
        <div className="space-y-px bg-ec-border">
          {content.practices.items.map((p, i) => (
            <div
              key={p.id}
              id={p.id}
              className="group bg-white p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-ec-border hover:bg-cream transition-colors duration-200 scroll-mt-24"
            >
              {/* Left: number + name */}
              <div className="md:col-span-1">
                <span className="text-eyebrow text-amber block mb-3">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-h3 font-bold text-charcoal">{p.name}</h3>
                <p className="text-small text-mid mt-2 italic">{p.tagline}</p>
              </div>

              {/* Middle: description */}
              <div className="md:col-span-1">
                <p className="text-body text-mid">{p.description}</p>
              </div>

              {/* Right: capabilities */}
              <div className="md:col-span-1">
                <p className="text-eyebrow text-mid mb-3">Capabilities</p>
                <ul className="space-y-1.5">
                  {p.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2 text-small text-charcoal">
                      <ArrowIcon direction="right" size={12} className="text-amber shrink-0" />
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProofSection() {
  return (
    <section className="bg-cream section-pad" aria-label="Track record">
      <div className="container-wide">
        <p className="eyebrow mb-8">{content.proof.eyebrow}</p>
        <h2 className="text-h2 font-bold mb-14 max-w-reading">{content.proof.headline}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ec-border">
          {content.proof.stats.map((s, i) => (
            <div key={i} className="bg-cream p-10">
              <p className="text-display font-bold text-charcoal leading-none">{s.value}</p>
              <p className="text-body-lg text-charcoal mt-4 max-w-sm">{s.label}</p>
              {s.footnote && (
                <p className="text-small text-mid mt-3">{s.footnote}</p>
              )}
            </div>
          ))}
        </div>
        {content.proof.clientNote && (
          <p className="text-small text-mid mt-10 border-t border-ec-border pt-6">
            {content.proof.clientNote}
          </p>
        )}
      </div>
    </section>
  )
}

export default function ForClientsPage() {
  return (
    <>
      <HeroStatic
        eyebrow={content.hero.eyebrow}
        headline={content.hero.headline}
        subline={content.hero.subline}
        theme="dark"
      />

      <ValueProps
        eyebrow={content.why.eyebrow}
        headline={content.why.headline}
        values={content.why.items}
        theme="light"
        columns={2}
        numbered
      />

      <PracticesDetail />

      <ProofSection />

      <CtaStrip
        headline={content.cta.headline}
        subline={content.cta.subline}
        button={content.cta.button}
        theme="dark"
      />
    </>
  )
}
