import { ArrowRight, MapPin, Sparkles, Clock, ShieldCheck } from 'lucide-react'
import { COPY, type Lang } from '../data/content'

interface HeroSectionProps {
  lang: Lang
}

export function HeroSection({ lang }: HeroSectionProps) {
  const badgeIcons = [MapPin, Sparkles, Clock, ShieldCheck]

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#EEEDE8] lg:min-h-[650px] lg:h-[min(100svh,790px)] flex flex-col justify-center"
    >
      {/* Desktop True-Split Architectural Backdrop (guarantees zero alignment drift from 1024px to 2560px) */}
      <div className="hidden lg:grid lg:grid-cols-12 absolute inset-0 pointer-events-none select-none">
        {/* Left Warm Alabaster Plaster Half (5 cols = 41.7%) */}
        <div className="col-span-5 relative bg-[#EEEDE8] overflow-hidden">
          <img
            src="/images/brand/hero-plaster.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-left-top opacity-95"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(242,241,237,0.22) 0%, rgba(242,241,237,0.48) 100%)',
            }}
          />
        </div>

        {/* Right Matte Steel-Blue Knolling Half (7 cols = 58.3%) */}
        <div
          className="col-span-7 relative flex items-center justify-center overflow-hidden pt-16 pb-6 px-6 xl:px-10"
          style={{
            background: 'linear-gradient(135deg, #748B9B 0%, #657C8D 55%, #596E7F 100%)',
          }}
        >
          <img
            src="/images/brand/hero-tools.jpg"
            alt="Organized carpentry, deck, tile, flooring, and painting craftsmanship tools flat-lay"
            className="w-full h-full max-w-[740px] max-h-[660px] object-contain"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
              maskComposite: 'intersect',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
              WebkitMaskComposite: 'source-in',
            }}
          />
        </div>
      </div>

      {/* Mobile Subtle Plaster Texture on Top Content Zone */}
      <div className="lg:hidden absolute inset-x-0 top-0 h-[540px] pointer-events-none select-none overflow-hidden">
        <img
          src="/images/brand/hero-plaster.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-left-top opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(242,241,237,0.35) 0%, rgba(238,237,232,0.85) 85%, #EEEDE8 100%)',
          }}
        />
      </div>

      {/* Foreground Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-24 pb-8 lg:pt-20 lg:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Editorial Copy (Always anchored safely inside the plaster column) */}
          <div className="lg:col-span-5 lg:pr-8 xl:pr-10 animate-fade-up">
            <p className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-[#145B9E] mb-3 sm:mb-3.5">
              {COPY.hero.eyebrow[lang]}
            </p>

            <h1 className="font-editorial text-[36px] sm:text-[46px] lg:text-[44px] xl:text-[50px] leading-[1.07] tracking-[-0.015em] text-[#0B233B] font-medium">
              {COPY.hero.titleLine1[lang]}
              <br />
              <span>{COPY.hero.titleLine2[lang]}</span>
            </h1>

            {/* Signature Handwritten Script Accent */}
            <p
              className="mt-2.5 sm:mt-3 text-[23px] sm:text-[27px] text-[#1877D2] leading-snug"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {COPY.hero.script[lang]}
            </p>

            <p className="mt-3.5 text-[14.5px] sm:text-[15px] leading-relaxed text-[#364D63] max-w-[430px]">
              {COPY.hero.subtitle[lang]}
            </p>

            {/* Dual CTAs */}
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#1877D2] hover:bg-[#115DA6] text-white text-[14px] font-semibold px-6 py-3.5 shadow-[0_6px_18px_rgba(24,119,210,0.28)] hover:shadow-[0_8px_22px_rgba(17,93,166,0.34)] transition-all"
              >
                {COPY.hero.primaryCta[lang]}
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0B2D4D]/25 hover:border-[#0B2D4D]/55 bg-white/80 hover:bg-white text-[#0B2D4D] text-[14px] font-semibold px-6 py-3.5 backdrop-blur-xs transition-all"
              >
                {COPY.hero.secondaryCta[lang]}
              </a>
            </div>

            {/* Bottom 4 Trust Badges Row */}
            <div className="mt-7 sm:mt-9 pt-5 border-t border-[#0B2D4D]/12 grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-3 max-w-[420px]">
              {COPY.hero.badges.map((badge, idx) => {
                const Icon = badgeIcons[idx]
                return (
                  <div key={badge.en} className="flex items-center sm:flex-col sm:items-start gap-2 sm:gap-1.5">
                    <Icon className="w-[17px] h-[17px] text-[#1877D2] stroke-[1.8] shrink-0" />
                    <span className="text-[12px] font-medium text-[#2A4258] leading-tight">
                      {badge[lang]}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Desktop Right Spacer (keeps right column completely open for the crisp knolling flat-lay) */}
          <div className="hidden lg:block lg:col-span-7" aria-hidden="true" />
        </div>
      </div>

      {/* Dedicated Mobile / Tablet Unobstructed Tools Showcase Panel */}
      <div
        className="lg:hidden relative z-10 w-full px-4 pt-5 pb-4"
        style={{
          background: 'linear-gradient(135deg, #748B9B 0%, #647B8C 55%, #586D7E 100%)',
        }}
      >
        <div className="max-w-lg mx-auto">
          <img
            src="/images/brand/hero-tools.jpg"
            alt="Winners Handyman craftsmanship tools flat-lay"
            className="w-full h-auto rounded-lg object-contain"
          />
          <div className="mt-3 pt-2.5 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[10px] font-semibold tracking-[0.18em] text-white/85 uppercase">
            {COPY.hero.railTrades.map((trade, idx) => (
              <span key={trade} className="inline-flex items-center gap-2.5">
                {trade}
                {idx < COPY.hero.railTrades.length - 1 && (
                  <span className="w-1 h-1 rounded-full bg-white/40" aria-hidden="true" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
