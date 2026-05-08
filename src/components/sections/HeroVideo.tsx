'use client'

import { useEffect, useRef } from 'react'
import Button from '@/components/ui/Button'
import ArrowIcon from '@/components/ui/ArrowIcon'

interface Cta {
  label: string
  href: string
  variant: 'primary' | 'ghost-light' | 'ghost-dark'
}

interface HeroVideoProps {
  headline: string
  subline: string
  ctas: Cta[]
}

export default function HeroVideo({ headline, subline, ctas }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    // Respect reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      video.pause()
    } else {
      video.play().catch(() => {/* autoplay blocked — poster is shown */})
    }
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal"
      aria-label="Hero"
    >
      {/* Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        src="/video/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        poster="/images/hero-poster.jpg"
      />

      {/* Overlay gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/80"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 container-wide text-center text-white pt-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-h1 md:text-display font-bold leading-none tracking-tight mb-6 text-balance">
            {headline}
          </h1>
          <p className="text-body-lg md:text-h4 text-white/70 mb-10 max-w-2xl mx-auto">
            {subline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {ctas.map((cta) => (
              <Button
                key={cta.href}
                href={cta.href}
                variant={cta.variant}
                size="lg"
                showArrow={cta.variant === 'primary'}
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2 animate-bounce">
        <ArrowIcon direction="down" size={20} />
      </div>
    </section>
  )
}
