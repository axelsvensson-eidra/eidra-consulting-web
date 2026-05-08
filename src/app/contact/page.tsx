import type { Metadata } from 'next'
import HeroStatic from '@/components/sections/HeroStatic'
import ContactForm from '@/components/sections/ContactForm'
import content from '@/content/contact.json'

export const metadata: Metadata = {
  title: 'Contact',
  description: content.meta.description,
  openGraph: {
    title: `${content.meta.title}`,
    description: content.meta.description,
  },
}

function InfoBlock() {
  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-charcoal/40 mb-3">Email</p>
        <a
          href={`mailto:${content.info.email}`}
          className="text-h4 font-bold text-charcoal hover:text-amber transition-colors duration-200"
        >
          {content.info.email}
        </a>
      </div>
      <div>
        <p className="eyebrow text-charcoal/40 mb-3">Office</p>
        <p className="text-body text-mid">{content.info.address}</p>
      </div>
      <div>
        <p className="eyebrow text-charcoal/40 mb-3">Follow us</p>
        <a
          href={content.info.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-body font-bold text-charcoal hover:text-amber transition-colors duration-200"
        >
          LinkedIn
        </a>
      </div>
    </div>
  )
}

export default function ContactPage() {
  return (
    <>
      <HeroStatic
        eyebrow={content.hero.eyebrow}
        headline={content.hero.headline}
        subline={content.hero.subline}
        theme="light"
      />

      <section className="bg-white section-pad" aria-label="Contact form">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-16 md:gap-24">
            {/* Form */}
            <div className="md:col-span-3">
              <ContactForm
                fields={content.form.fields as Parameters<typeof ContactForm>[0]['fields']}
                submitLabel={content.form.submit}
                successMessage={content.form.successMessage}
              />
            </div>

            {/* Info */}
            <div className="md:col-span-2 md:pt-2">
              <div className="border-t border-ec-border pt-8 md:border-t-0 md:pt-0 md:border-l md:border-ec-border md:pl-12">
                <InfoBlock />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
