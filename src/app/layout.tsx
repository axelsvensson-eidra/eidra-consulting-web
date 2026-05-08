import type { Metadata } from 'next'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import '@/styles/globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://eidraconsulting.com'), // [PLACEHOLDER: update with actual domain]
  title: {
    default: 'Eidra Consulting',
    template: '%s — Eidra Consulting',
  },
  description:
    'Nordic management consultancy specializing in strategy and execution. Where sharp intellect meets a humble, entrepreneurial drive.',
  openGraph: {
    siteName: 'Eidra Consulting',
    type: 'website',
    locale: 'en_SE',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Eidra Consulting',
  url: 'https://eidraconsulting.com', // [PLACEHOLDER: update with actual domain]
  logo: 'https://eidraconsulting.com/images/logo-black.svg',
  description:
    'Nordic management consultancy specializing in strategy and execution — formed from the merger of Cupole and Curamando Business Consulting.',
  foundingDate: '2025',
  areaServed: 'SE',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'SE',
    addressLocality: 'Stockholm',
  },
  sameAs: ['[PLACEHOLDER: LinkedIn URL]'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* [PLACEHOLDER: Insert analytics script here] */}
      </head>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-amber text-charcoal px-4 py-2 font-bold text-sm"
        >
          Skip to main content
        </a>
        <Nav />
        <main className="flex-1" id="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
