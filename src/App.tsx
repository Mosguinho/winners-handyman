import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { BRAND, type Lang } from './data/content'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ServicesSection } from './components/ServicesSection'
import { PortfolioSection } from './components/PortfolioSection'
import { ProcessSection } from './components/ProcessSection'
import { AboutSection } from './components/AboutSection'
import { TestimonialsAndQuoteSection } from './components/TestimonialsAndQuoteSection'
import { Footer } from './components/Footer'

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [selectedServices, setSelectedServices] = useState<string[]>(['decks', 'bathrooms'])

  const handleToggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    )
  }

  const handleSelectServiceForQuote = (serviceId: string) => {
    setSelectedServices((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]))
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar lang={lang} onToggleLang={setLang} />

      <main className="flex-1">
        <HeroSection lang={lang} />
        <ServicesSection lang={lang} onSelectServiceForQuote={handleSelectServiceForQuote} />
        <PortfolioSection lang={lang} />
        <ProcessSection lang={lang} />
        <AboutSection lang={lang} />
        <TestimonialsAndQuoteSection
          lang={lang}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
        />
      </main>

      <Footer lang={lang} />

      {/* Subtle Floating WhatsApp Quick Action */}
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Winners Handyman on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-[13px] w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 shadow-[0_8px_24px_rgba(37,211,102,0.38)] hover:scale-[1.03] transition-all"
      >
        <MessageCircle className="w-5 h-5 fill-white/15" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  )
}
