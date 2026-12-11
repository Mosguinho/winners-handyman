import { useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { COPY, SERVICES, type Lang, type ServiceItem } from '../data/content'

interface ServicesSectionProps {
  lang: Lang
  onSelectServiceForQuote: (serviceId: string) => void
}

export function ServicesSection({ lang, onSelectServiceForQuote }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null)

  const handleQuoteClick = (serviceId: string) => {
    setActiveService(null)
    onSelectServiceForQuote(serviceId)
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="editorial-surface py-14 sm:py-20 lg:py-24 border-b border-[#0B2D4D]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header (FlowPro Layout: Eyebrow + Serif Title Left, Link Right) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1877D2] mb-2">
              {COPY.servicesSection.eyebrow[lang]}
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[38px] lg:text-[40px] leading-[1.12] text-[#0B233B] font-medium">
              {COPY.servicesSection.title[lang]}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15px] text-[#4B6175] leading-relaxed">
              {COPY.servicesSection.subtitle[lang]}
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#0B2D4D] hover:text-[#1877D2] transition-colors shrink-0 self-start md:self-auto pb-1 border-b border-[#0B2D4D]/20 hover:border-[#1877D2]"
          >
            {COPY.servicesSection.viewAll[lang]}
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 2-col Mobile / 4x2 Desktop Editorial Grid of Isolated Studio Service Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 sm:gap-x-6 gap-y-7 sm:gap-y-10">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              onClick={() => setActiveService(service)}
              className="group cursor-pointer flex flex-col"
            >
              {/* Clean Isolated Studio Object Square Tile */}
              <div className="service-photo-tile relative aspect-square sm:aspect-[4/3.6] w-full rounded-lg overflow-hidden border border-[#0B2D4D]/6 mb-3 sm:mb-4 transition-all duration-300 group-hover:border-[#1877D2]/30 group-hover:shadow-[0_12px_28px_rgba(11,45,77,0.08)]">
                <img
                  src={service.image}
                  alt={service.title[lang]}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
              </div>

              {/* Editorial Serif Service Name + Crisp Description */}
              <h3 className="font-editorial text-[16px] sm:text-[19px] leading-snug text-[#0B233B] font-semibold group-hover:text-[#1877D2] transition-colors">
                {service.title[lang]}
              </h3>

              <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[13.5px] leading-relaxed text-[#52687C] flex-1">
                {service.shortDesc[lang]}
              </p>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  handleQuoteClick(service.id)
                }}
                className="mt-2.5 sm:mt-3.5 inline-flex items-center gap-1 text-[12px] sm:text-[12.5px] font-semibold text-[#1877D2] hover:text-[#0B2D4D] transition-colors self-start cursor-pointer"
              >
                {COPY.servicesSection.inquireService[lang]}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 bg-[#071F36]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveService(null)}
        >
          <div
            className="bg-[#F7F7F4] rounded-xl max-w-lg w-full overflow-hidden shadow-2xl border border-white/20 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 service-photo-tile">
              <img
                src={activeService.image}
                alt={activeService.title[lang]}
                className="w-full h-full object-contain p-4"
              />
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0B2D4D] flex items-center justify-center shadow-sm cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#1877D2]">
                Winners Handyman · Boston, MA
              </p>
              <h3 className="font-editorial text-[26px] text-[#0B233B] mt-1">
                {activeService.title[lang]}
              </h3>
              <p className="mt-2.5 text-[14.5px] text-[#455C70] leading-relaxed">
                {activeService.shortDesc[lang]}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#0B2D4D]/10 pt-4">
                {activeService.details[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#1A334A]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1877D2]/12 text-[#1877D2] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleQuoteClick(activeService.id)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#1877D2] hover:bg-[#115DA6] text-white text-sm font-semibold py-3 px-5 transition-colors cursor-pointer"
                >
                  {COPY.servicesSection.inquireService[lang]}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
