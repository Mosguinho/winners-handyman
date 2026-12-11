import { ArrowRight } from 'lucide-react'
import { BRAND, COPY, type Lang } from '../data/content'

interface AboutSectionProps {
  lang: Lang
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section id="about" className="about-surface py-16 sm:py-20 lg:py-24 border-b border-[#0B2D4D]/8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Story Copy (Matches FlowPro's "More Than Just Plumbers") */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1877D2] mb-2.5">
              {COPY.aboutSection.eyebrow[lang]}
            </p>
            <h2 className="font-editorial text-[34px] sm:text-[40px] leading-[1.1] text-[#0B233B] font-medium">
              {COPY.aboutSection.title[lang]}
            </h2>

            <p className="mt-5 text-[14.5px] leading-relaxed text-[#435A6E]">
              {COPY.aboutSection.p1[lang]}
            </p>
            <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#435A6E]">
              {COPY.aboutSection.p2[lang]}
            </p>

            {/* Founder Badge */}
            <div className="mt-6 flex items-center gap-3">
              <img
                src="/images/brand/mascot-badge.png"
                alt="Winners Handyman Mascot"
                className="w-11 h-11 object-contain"
              />
              <div>
                <p className="text-[14px] font-bold text-[#0B233B] leading-tight">
                  {BRAND.founder}
                </p>
                <p className="text-[12px] text-[#5B7085]">
                  {lang === 'en' ? 'Founder · Greater Boston, MA' : 'Fundador · Greater Boston, MA'}
                </p>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#1877D2] hover:bg-[#115DA6] text-white text-[13.5px] font-semibold px-5.5 py-3 shadow-sm transition-all"
              >
                {COPY.aboutSection.cta[lang]}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Center Column: Bespoke Embroidered Cap + Blueprints + Carpentry Still-Life */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[520px]">
              <img
                src="/images/brand/about-flatlay.jpg"
                alt="Winner's Handyman navy embroidered cap over blueprints with square and wood chisel"
                width={1200}
                height={900}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover select-none brightness-[1.02]"
                style={{
                  maskImage: 'radial-gradient(ellipse 74% 72% at 50% 50%, black 52%, transparent 94%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 74% 72% at 50% 50%, black 52%, transparent 94%)',
                }}
              />

              {/* Signature Handwritten Script Callout (FlowPro's "Small details. Big difference.") */}
              <div
                className="absolute top-0 right-1 sm:-top-2 sm:right-2 lg:-right-2 text-right -rotate-6 select-none pointer-events-none"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                <p className="text-[21px] sm:text-[26px] leading-[1.05] text-[#1877D2]">
                  {COPY.aboutSection.scriptNoteLine1[lang]}
                </p>
                <p className="text-[21px] sm:text-[26px] leading-[1.05] text-[#0B2D4D]">
                  {COPY.aboutSection.scriptNoteLine2[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Vertical Stats Stack (FlowPro's 100+ / 5★ / 100% Column) */}
          <div className="lg:col-span-3 lg:pl-4">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-0 border-t border-[#0B2D4D]/12 pt-6 lg:border-t-0 lg:pt-0 lg:divide-y lg:divide-[#0B2D4D]/12">
              {COPY.aboutSection.stats.map((stat) => (
                <div key={stat.value} className="text-center lg:text-left lg:py-6 first:lg:pt-0 last:lg:pb-0">
                  <p className="font-editorial text-[28px] sm:text-[38px] lg:text-[42px] leading-none text-[#0B233B] font-semibold">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 sm:mt-2 text-[11.5px] sm:text-[13px] font-medium text-[#52687C] leading-snug">
                    {stat.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
