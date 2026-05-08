import type { Metadata } from 'next'
import HeroVideo from '@/components/sections/HeroVideo'
import TextBlock from '@/components/sections/TextBlock'
import ValueProps from '@/components/sections/ValueProps'
import ProofBar from '@/components/sections/ProofBar'
import Practices from '@/components/sections/Practices'
import CtaStrip from '@/components/sections/CtaStrip'
import content from '@/content/home.json'

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
  },
}

export default function HomePage() {
  return (
    <>
      {/* 1 — Hero (video, dark) */}
      <HeroVideo
        headline={content.hero.headline}
        subline={content.hero.subline}
        ctas={content.hero.ctas as Parameters<typeof HeroVideo>[0]['ctas']}
      />

      {/* 2 — What we are (light, split layout) */}
      <TextBlock
        id={content.intro.id}
        eyebrow={content.intro.eyebrow}
        headline={content.intro.headline}
        body={content.intro.body}
        theme="light"
        layout="split"
        stats={content.intro.stats}
      />

      {/* 3 — Three commitments (dark, card grid) */}
      <ValueProps
        eyebrow={content.commitments.eyebrow}
        headline={content.commitments.headline}
        values={content.commitments.items}
        theme="dark"
        columns={3}
        numbered
      />

      {/* 4 — Proof bar (cream, stats strip) */}
      <ProofBar
        stats={content.proofBar.stats}
        theme="cream"
        footnote={content.proofBar.stats.find((s) => s.footnote)?.footnote}
      />

      {/* 5 — Practices teaser (light, card grid) */}
      <Practices
        eyebrow={content.practices.eyebrow}
        headline={content.practices.headline}
        subline={content.practices.subline}
        practices={content.practices.items}
        theme="light"
      />

      {/* 6 — CTA strip (dark) */}
      <CtaStrip
        headline={content.cta.headline}
        subline={content.cta.subline}
        button={content.cta.button}
        theme="dark"
      />
    </>
  )
}
