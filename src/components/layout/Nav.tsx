'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '@/components/ui/Logo'
import Button from '@/components/ui/Button'
import globalContent from '@/content/global.json'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const navBg = isHome && !scrolled
    ? 'bg-transparent'
    : 'bg-white/95 backdrop-blur-md border-b border-ec-border'

  const logoVariant = isHome && !scrolled ? 'white' : 'black'
  const linkColor = isHome && !scrolled ? 'text-white/80 hover:text-white' : 'text-mid hover:text-charcoal'
  const hamburgerColor = isHome && !scrolled ? 'bg-white' : 'bg-charcoal'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out-expo ${navBg}`}
        role="banner"
      >
        <div className="container-wide h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Logo */}
          <Logo variant={logoVariant} />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {globalContent.nav.links.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-small font-bold uppercase tracking-widest transition-colors duration-200 relative group ${
                    isActive
                      ? isHome && !scrolled ? 'text-white' : 'text-charcoal'
                      : linkColor
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-amber transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <Button
              href={globalContent.nav.cta.href}
              variant={isHome && !scrolled ? 'ghost-light' : 'primary'}
              size="sm"
              className="hidden md:inline-flex"
            >
              {globalContent.nav.cta.label}
            </Button>

            {/* Hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${hamburgerColor} ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${hamburgerColor} ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${hamburgerColor} ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-charcoal flex flex-col transition-all duration-300 ease-out-expo md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="container-wide h-16 flex items-center">
          <Logo variant="white" />
        </div>
        <nav className="flex flex-col gap-2 container-wide pt-8 pb-12" aria-label="Mobile navigation">
          {globalContent.nav.links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-h3 font-bold text-white/90 hover:text-white py-3 border-b border-white/10 transition-colors duration-200 ${
                menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: menuOpen ? `${i * 60}ms` : '0ms' }}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-6">
            <Button href={globalContent.nav.cta.href} variant="primary" size="lg" showArrow>
              {globalContent.nav.cta.label}
            </Button>
          </div>
        </nav>
      </div>
    </>
  )
}
