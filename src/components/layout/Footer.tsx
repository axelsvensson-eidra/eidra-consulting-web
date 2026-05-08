import Link from 'next/link'
import Logo from '@/components/ui/Logo'
import globalContent from '@/content/global.json'

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white" role="contentinfo">
      <div className="container-wide section-pad">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 pb-16 border-b border-white/10">
          {/* Brand block */}
          <div className="md:col-span-1">
            <Logo variant="white" linkWrapper={false} />
            <p className="mt-6 text-body text-white/60 max-w-reading leading-relaxed">
              {globalContent.footer.tagline}
            </p>
          </div>

          {/* Nav */}
          <div className="md:col-span-1">
            <p className="eyebrow text-white/40 mb-6">Navigation</p>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {globalContent.footer.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body text-white/70 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-1">
            <p className="eyebrow text-white/40 mb-6">Get in touch</p>
            <div className="space-y-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-body text-white/70 hover:text-white transition-colors duration-200"
              >
                Say hello
              </Link>
              {globalContent.footer.social.map((s) => (
                <div key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-body text-white/70 hover:text-white transition-colors duration-200"
                    aria-label={`Eidra Consulting on ${s.label}`}
                  >
                    <LinkedInIcon />
                    {s.label}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-small text-white/40">{globalContent.footer.legal}</p>
          <p className="text-small text-white/30">
            Stockholm · Gothenburg
          </p>
        </div>
      </div>
    </footer>
  )
}
