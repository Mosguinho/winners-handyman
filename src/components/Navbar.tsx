import { useState, useEffect } from 'react'
import { ArrowRight, Menu, X, Phone, MessageCircle } from 'lucide-react'
import { BRAND, COPY, type Lang } from '../data/content'

interface NavbarProps {
  lang: Lang
  onToggleLang: (lang: Lang) => void
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { href: '#home', label: COPY.nav.home[lang] },
    { href: '#services', label: COPY.nav.services[lang] },
    { href: '#portfolio', label: COPY.nav.portfolio[lang] },
    { href: '#process', label: COPY.nav.process[lang] },
    { href: '#about', label: COPY.nav.about[lang] },
    { href: '#contact', label: COPY.nav.contact[lang] },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F7F7F4]/96 backdrop-blur-md shadow-[0_1px_0_rgba(11,45,77,0.08)] py-2.5 lg:py-3'
          : 'bg-[#F7F7F4]/80 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none py-3 lg:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-3">
        {/* Authentic Client Logo */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2 shrink-0 focus:outline-none group"
          aria-label="Winners Handyman Home"
        >
          <img
            src="/images/brand/logo-horizontal.png"
            alt="Winner's Handyman"
            className="h-9 sm:h-10 lg:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </a>

        {/* Center Minimal Navigation (FlowPro Editorial Style with crisp legibility over both hero surfaces) */}
        <nav
          className={`hidden lg:flex items-center gap-6 xl:gap-7 transition-all ${
            scrolled
              ? ''
              : 'bg-[#F7F7F4]/88 backdrop-blur-md px-5 py-2 rounded-full border border-[#0B2D4D]/10 shadow-xs'
          }`}
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium tracking-wide text-[#14304A] hover:text-[#1877D2] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions (Desktop): EN/PT Switcher + Primary Quote CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div
            className="inline-flex items-center rounded-full bg-white/90 border border-[#0B2D4D]/12 p-0.5 text-[11px] font-semibold shadow-xs backdrop-blur-sm"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0B2D4D] text-white'
                  : 'text-[#35526E] hover:text-[#0B2D4D]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('pt')}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                lang === 'pt'
                  ? 'bg-[#0B2D4D] text-white'
                  : 'text-[#35526E] hover:text-[#0B2D4D]'
              }`}
            >
              PT
            </button>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#1877D2] hover:bg-[#115DA6] text-white text-[13.5px] font-semibold px-4.5 py-2.5 shadow-sm hover:shadow transition-all whitespace-nowrap"
          >
            {COPY.nav.cta[lang]}
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div
            className="inline-flex items-center rounded-full bg-white border border-[#0B2D4D]/14 p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2 py-1 rounded-full transition-colors ${
                lang === 'en' ? 'bg-[#0B2D4D] text-white' : 'text-[#35526E]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('pt')}
              className={`px-2 py-1 rounded-full transition-colors ${
                lang === 'pt' ? 'bg-[#0B2D4D] text-white' : 'text-[#35526E]'
              }`}
            >
              PT
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="w-10 h-10 rounded-lg bg-white border border-[#0B2D4D]/14 text-[#0B2D4D] flex items-center justify-center shadow-xs"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F7F4] border-t border-[#0B2D4D]/10 shadow-xl px-5 pt-3 pb-6 animate-fade-up">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-[15.5px] font-medium text-[#112B44] hover:text-[#1877D2] py-3 border-b border-[#0B2D4D]/8 flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#1877D2]/60" />
              </a>
            ))}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1877D2] text-white text-sm font-semibold py-3.5"
              >
                {COPY.nav.cta[lang]}
                <ArrowRight className="w-4 h-4" />
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] text-white text-sm font-semibold py-3"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#0B2D4D]/20 text-[#0B2D4D] text-sm font-semibold py-3 bg-white"
                >
                  <Phone className="w-4 h-4 text-[#1877D2]" />
                  {lang === 'en' ? 'Call' : 'Ligar'}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
