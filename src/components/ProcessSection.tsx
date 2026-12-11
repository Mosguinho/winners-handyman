import { MessageCircle, CalendarCheck, Wrench, CheckCircle2 } from 'lucide-react'
import { COPY, PROCESS_STEPS, type Lang } from '../data/content'

interface ProcessSectionProps {
  lang: Lang
}

export function ProcessSection({ lang }: ProcessSectionProps) {
  const iconMap = {
    message: MessageCircle,
    calendar: CalendarCheck,
    wrench: Wrench,
    check: CheckCircle2,
  }

  return (
    <section id="process" className="editorial-surface py-16 sm:py-20 lg:py-24 border-b border-[#0B2D4D]/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-10 sm:mb-14">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1877D2] mb-2">
              {COPY.processSection.eyebrow[lang]}
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[38px] lg:text-[40px] leading-[1.12] text-[#0B233B] font-medium">
              {COPY.processSection.title[lang]}
            </h2>
          </div>

          <p className="text-[13.5px] text-[#5B7085] font-medium">
            {COPY.processSection.rightNote[lang]}
          </p>
        </div>

        {/* 4-Step Editorial Timeline (2x2 on tablet, horizontal 4-col on desktop, compact cards on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 relative">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = iconMap[step.icon]
            const isLast = index === PROCESS_STEPS.length - 1

            return (
              <div key={step.number} className="relative">
                {/* Number + Icon + Connector Line */}
                <div className="flex items-center gap-3.5 mb-4">
                  <span className="font-editorial text-[20px] font-semibold text-[#1877D2]">
                    {step.number}
                  </span>
                  <div className="w-11 h-11 rounded-lg bg-white border border-[#0B2D4D]/10 shadow-xs flex items-center justify-center text-[#0B2D4D]">
                    <Icon className="w-5 h-5 stroke-[1.6]" />
                  </div>
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block flex-1 border-t border-dashed border-[#0B2D4D]/20 ml-2"
                    />
                  )}
                </div>

                <h3 className="font-editorial text-[20px] text-[#0B233B] font-semibold">
                  {step.title[lang]}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#52687C] max-w-[260px]">
                  {step.desc[lang]}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
