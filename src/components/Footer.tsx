import { Instagram, Mail, Phone, MessageCircle, MapPin } from 'lucide-react'
import { BRAND, COPY, SERVICES, type Lang } from '../data/content'

interface FooterProps {
  lang: Lang
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="bg-[#071F36] text-[#C5D8EA] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <img
              src="/images/brand/logo-horizontal-light.png"
              alt="Winner's Handyman"
              className="h-12 w-auto object-contain"
            />
            <p className="mt-4 text-[13.5px] leading-relaxed text-[#9DB7D0] max-w-sm">
              {COPY.footer.tagline[lang]}
            </p>
            <p className="mt-3 text-[12.5px] font-medium text-[#79A3C9]">
              {lang === 'en' ? 'By Elcio Tiede · Boston, Massachusetts' : 'Por Elcio Tiede · Boston, Massachusetts'}
            </p>
          </div>

          {/* Core Services Column */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-4">
              {lang === 'en' ? 'Core Services' : 'Principais Serviços'}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13.5px]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#AEC6DD] hover:text-white transition-colors"
                  >
                    {service.title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-4">
              {lang === 'en' ? 'Get in Touch' : 'Contato'}
            </h3>
            <ul className="space-y-3 text-[13.5px]">
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#DCEBF9] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp: {BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[#AEC6DD] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#5AB8F5]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2.5 text-[#AEC6DD] hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#5AB8F5]" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#AEC6DD] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#5AB8F5]" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#8EAAC4]">
                <MapPin className="w-4 h-4 text-[#5AB8F5]" />
                <span>{lang === 'en' ? BRAND.serviceArea : 'Greater Boston e Região'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 pt-6 pb-8 sm:pb-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#7D9BB7]">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. {COPY.footer.rights[lang]}
          </p>
          <div className="flex items-center gap-5">
            <a href="#services" className="hover:text-white transition-colors">
              {COPY.nav.services[lang]}
            </a>
            <a href="#portfolio" className="hover:text-white transition-colors">
              {COPY.nav.portfolio[lang]}
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              {COPY.nav.about[lang]}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {COPY.nav.contact[lang]}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
