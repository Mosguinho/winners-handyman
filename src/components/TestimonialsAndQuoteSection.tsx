import { useState, type FormEvent } from 'react'
import { Star, MessageCircle, Mail, Phone, MapPin, Instagram, Check, ArrowRight } from 'lucide-react'
import { BRAND, COPY, SERVICES, TESTIMONIALS, type Lang } from '../data/content'

interface TestimonialsAndQuoteProps {
  lang: Lang
  selectedServices: string[]
  onToggleService: (serviceId: string) => void
}

export function TestimonialsAndQuoteSection({
  lang,
  selectedServices,
  onToggleService,
}: TestimonialsAndQuoteProps) {
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null)

  const selectedLabels = SERVICES.filter((s) => selectedServices.includes(s.id)).map(
    (s) => s.title[lang],
  )

  const buildMessage = () => {
    const servicesText =
      selectedLabels.length > 0
        ? selectedLabels.join(', ')
        : lang === 'en'
          ? 'General Renovation / Handyman'
          : 'Reforma / Handyman Geral'

    if (lang === 'pt') {
      return [
        `Olá Elcio! Gostaria de solicitar um orçamento com a Winners Handyman.`,
        `• Nome: ${name || 'Não informado'}`,
        `• Cidade/Bairro: ${city || 'Greater Boston'}`,
        phone ? `• Telefone: ${phone}` : null,
        `• Serviços: ${servicesText}`,
        notes ? `• Detalhes: ${notes}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    }

    return [
      `Hi Elcio! I would like to request a quote from Winners Handyman.`,
      `• Name: ${name || 'Not provided'}`,
      `• Location: ${city || 'Greater Boston'}`,
      phone ? `• Phone: ${phone}` : null,
      `• Services: ${servicesText}`,
      notes ? `• Project Details: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const handleWhatsappSubmit = (e: FormEvent) => {
    e.preventDefault()
    const msg = encodeURIComponent(buildMessage())
    window.open(`https://api.whatsapp.com/send?phone=${BRAND.whatsappNumber}&text=${msg}`, '_blank', 'noopener,noreferrer')
    setSubmittedNotice(
      lang === 'en'
        ? 'Opening WhatsApp with your project summary ready to send to Elcio.'
        : 'Abrindo o WhatsApp com o resumo do seu orçamento pronto para enviar ao Elcio.',
    )
  }

  const handleEmailClick = () => {
    const subject = encodeURIComponent(
      lang === 'en'
        ? `Quote Request — Winners Handyman (${selectedLabels[0] || 'Home Project'})`
        : `Solicitação de Orçamento — Winners Handyman (${selectedLabels[0] || 'Projeto'})`,
    )
    const body = encodeURIComponent(buildMessage())
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`
    setSubmittedNotice(
      lang === 'en'
        ? 'Opening your email app with your quote request pre-filled.'
        : 'Abrindo seu aplicativo de e-mail com a solicitação preenchida.',
    )
  }

  return (
    <>
      {/* Section 6: Testimonials ("WHAT OUR CLIENTS SAY — Trusted Across Greater Boston") */}
      <section className="editorial-surface py-16 sm:py-20 lg:py-24 border-b border-[#0B2D4D]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-9 sm:mb-12">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1877D2] mb-2">
                {COPY.testimonialsSection.eyebrow[lang]}
              </p>
              <h2 className="font-editorial text-[28px] sm:text-[38px] lg:text-[40px] leading-[1.12] text-[#0B233B] font-medium">
                {COPY.testimonialsSection.title[lang]}
              </h2>
            </div>
            <p className="text-[13.5px] text-[#5B7085] max-w-sm">
              {COPY.testimonialsSection.subtitle[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="bg-white rounded-xl p-6 sm:p-7 border border-[#0B2D4D]/8 shadow-[0_2px_14px_rgba(11,45,77,0.04)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-[#E6A817]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-[#1877D2] bg-[#1877D2]/8 px-2.5 py-0.5 rounded-full">
                      {item.service[lang]}
                    </span>
                  </div>

                  <p className="text-[14.5px] leading-relaxed text-[#334B61]">
                    “{item.quote[lang]}”
                  </p>
                </div>

                <footer className="mt-6 pt-4 border-t border-[#0B2D4D]/8 flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-bold text-[#0B233B]">{item.name}</p>
                    <p className="text-[12px] text-[#647A8F]">{item.location}</p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Interactive Quote Request & Direct Contact */}
      <section id="contact" className="bg-[#EEF2F6] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Contact Info Card */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1877D2] mb-2">
                {COPY.contactSection.eyebrow[lang]}
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.1] text-[#0B233B] font-medium">
                {COPY.contactSection.title[lang]}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#455C70]">
                {COPY.contactSection.subtitle[lang]}
              </p>

              {/* Contact Details Card */}
              <div className="mt-8 bg-white rounded-xl p-6 border border-[#0B2D4D]/10 shadow-xs space-y-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5B7085]">
                  {COPY.contactSection.directTitle[lang]}
                </p>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#25D366]/12 text-[#1DA851] flex items-center justify-center shrink-0 group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[12px] text-[#647A8F]">
                      {lang === 'en' ? 'WhatsApp & Phone' : 'WhatsApp e Telefone'}
                    </p>
                    <p className="text-[15.5px] font-bold text-[#0B233B] group-hover:text-[#1877D2] transition-colors">
                      {BRAND.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1877D2]/10 text-[#1877D2] flex items-center justify-center shrink-0 group-hover:bg-[#1877D2] group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[12px] text-[#647A8F]">Email</p>
                    <p className="text-[14.5px] font-semibold text-[#0B233B] group-hover:text-[#1877D2] transition-colors break-all">
                      {BRAND.email}
                    </p>
                  </div>
                </a>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0B2D4D]/8 text-[#0B2D4D] flex items-center justify-center shrink-0 group-hover:bg-[#0B2D4D] group-hover:text-white transition-colors">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[12px] text-[#647A8F]">Instagram</p>
                    <p className="text-[14.5px] font-semibold text-[#0B233B] group-hover:text-[#1877D2] transition-colors">
                      {BRAND.instagramHandle}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 pt-2 border-t border-[#0B2D4D]/8">
                  <div className="w-10 h-10 rounded-lg bg-[#1877D2]/10 text-[#1877D2] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[12px] text-[#647A8F]">
                      {lang === 'en' ? 'Service Area' : 'Área de Atendimento'}
                    </p>
                    <p className="text-[14.5px] font-semibold text-[#0B233B]">
                      {lang === 'en' ? BRAND.serviceArea : 'Greater Boston e Região'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Project Quote Builder */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleWhatsappSubmit}
                className="bg-white rounded-xl p-6 sm:p-8 border border-[#0B2D4D]/10 shadow-[0_8px_30px_rgba(11,45,77,0.06)]"
              >
                {/* Interactive Trade Multi-Select Chips */}
                <div>
                  <p className="block text-[13px] font-bold text-[#0B233B] mb-3">
                    {COPY.contactSection.selectLabel[lang]}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = selectedServices.includes(service.id)
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => onToggleService(service.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#1877D2] border-[#1877D2] text-white shadow-xs'
                              : 'bg-[#F7F8FA] border-[#0B2D4D]/14 text-[#2C465E] hover:border-[#1877D2]/50 hover:text-[#1877D2]'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                          {service.title[lang]}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Form Inputs */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-name" className="block text-[12px] font-semibold text-[#3C546A] mb-1.5">
                      {lang === 'en' ? 'Name' : 'Nome'}
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={COPY.contactSection.namePlaceholder[lang]}
                      className="w-full rounded-lg border border-[#0B2D4D]/16 bg-[#FAFBFD] px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#0B233B] placeholder:text-[#899BAE] focus:outline-none focus:border-[#1877D2] focus:ring-2 focus:ring-[#1877D2]/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-phone" className="block text-[12px] font-semibold text-[#3C546A] mb-1.5">
                      {lang === 'en' ? 'Phone / WhatsApp' : 'Telefone / WhatsApp'}
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={COPY.contactSection.phonePlaceholder[lang]}
                      className="w-full rounded-lg border border-[#0B2D4D]/16 bg-[#FAFBFD] px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#0B233B] placeholder:text-[#899BAE] focus:outline-none focus:border-[#1877D2] focus:ring-2 focus:ring-[#1877D2]/15"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="quote-city" className="block text-[12px] font-semibold text-[#3C546A] mb-1.5">
                    {lang === 'en' ? 'City / Neighborhood' : 'Cidade / Bairro'}
                  </label>
                  <input
                    id="quote-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={COPY.contactSection.cityPlaceholder[lang]}
                    className="w-full rounded-lg border border-[#0B2D4D]/16 bg-[#FAFBFD] px-3.5 py-2.5 text-[14px] text-[#0B233B] placeholder:text-[#899BAE] focus:outline-none focus:border-[#1877D2] focus:ring-2 focus:ring-[#1877D2]/15"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="quote-notes" className="block text-[12px] font-semibold text-[#3C546A] mb-1.5">
                    {lang === 'en' ? 'Project Details' : 'Detalhes do Projeto'}
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={COPY.contactSection.notesPlaceholder[lang]}
                    className="w-full rounded-lg border border-[#0B2D4D]/16 bg-[#FAFBFD] px-3.5 py-2.5 text-[16px] sm:text-[14px] text-[#0B233B] placeholder:text-[#899BAE] focus:outline-none focus:border-[#1877D2] focus:ring-2 focus:ring-[#1877D2]/15 resize-none"
                  />
                </div>

                {/* Submit Actions */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1877D2] hover:bg-[#115DA6] text-white text-[14px] font-semibold py-3.5 px-5 shadow-[0_6px_18px_rgba(24,119,210,0.25)] transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {COPY.contactSection.submitWhatsapp[lang]}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleEmailClick}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0B2D4D]/20 hover:border-[#0B2D4D]/45 bg-white hover:bg-[#F7F8FA] text-[#0B2D4D] text-[14px] font-semibold py-3.5 px-5 transition-all cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#1877D2]" />
                    {COPY.contactSection.submitEmail[lang]}
                  </button>
                </div>

                {submittedNotice && (
                  <p className="mt-4 text-[13px] font-medium text-[#115DA6] bg-[#1877D2]/8 border border-[#1877D2]/20 rounded-lg px-4 py-2.5">
                    {submittedNotice}
                  </p>
                )}

                <div className="mt-5 pt-4 border-t border-[#0B2D4D]/8 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#647A8F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#1877D2]" />
                    {lang === 'en' ? 'Prefer to call directly?' : 'Prefere ligar direto?'}{' '}
                    <a href={BRAND.phoneHref} className="font-bold text-[#0B233B] hover:text-[#1877D2]">
                      {BRAND.phoneDisplay}
                    </a>
                  </span>
                  <span>
                    {lang === 'en' ? 'English & Português spoken' : 'Atendimento em Português e Inglês'}
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
