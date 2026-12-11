import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, MapPin, X, Check, Sparkles } from 'lucide-react'
import { BRAND, COPY, PROJECTS, type Lang, type ProjectItem } from '../data/content'

interface PortfolioSectionProps {
  lang: Lang
}

export function PortfolioSection({ lang }: PortfolioSectionProps) {
  const [startIndex, setStartIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const categories = [
    { id: 'all', label: COPY.portfolioSection.allFilter[lang] },
    { id: 'decks', label: lang === 'en' ? 'Decks' : 'Decks' },
    { id: 'bathrooms', label: lang === 'en' ? 'Bathrooms' : 'Banheiros' },
    { id: 'carpentry', label: lang === 'en' ? 'Carpentry' : 'Carpintaria' },
    { id: 'siding', label: lang === 'en' ? 'Siding' : 'Siding' },
    { id: 'floors', label: lang === 'en' ? 'Floors & Paint' : 'Pisos & Pintura' },
  ]

  const filtered =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const visibleCount = Math.min(3, filtered.length)
  const safeStart = startIndex % Math.max(1, filtered.length)

  const visibleProjects: ProjectItem[] = []
  for (let i = 0; i < visibleCount; i++) {
    visibleProjects.push(filtered[(safeStart + i) % filtered.length])
  }

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % filtered.length)
  }

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId)
    setStartIndex(0)
  }

  return (
    <section id="portfolio" className="portfolio-band relative overflow-hidden py-16 sm:py-20 lg:py-24 text-white">
      {/* Subtle architectural watermark typography in background (just like FlowPro's dark band) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-6 right-6 font-editorial text-[110px] lg:text-[155px] font-bold tracking-wider text-white/[0.035] leading-none"
      >
        QUALITY
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left 3-Col Intro Panel (FlowPro Signature Dark Band Split) */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5AB8F5] mb-2.5">
                {COPY.portfolioSection.eyebrow[lang]}
              </p>

              <h2 className="font-editorial text-[34px] sm:text-[38px] leading-[1.12] text-white font-medium">
                {COPY.portfolioSection.title[lang]}
              </h2>

              <p className="mt-4 text-[14px] leading-relaxed text-[#B9CFE3]">
                {COPY.portfolioSection.subtitle[lang]}
              </p>

              {/* Category Filter Pills (single clean horizontal scroll row on narrow mobile, wrapped on desktop) */}
              <div className="mt-5 flex flex-nowrap lg:flex-wrap gap-1.5 overflow-x-auto pb-1.5 lg:pb-0 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`shrink-0 text-[12px] font-medium px-3 py-1.5 lg:px-2.5 lg:py-1 rounded-full border transition-all cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-[#1877D2] border-[#1877D2] text-white'
                        : 'bg-white/5 border-white/15 text-[#C5D8EA] hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#E6A817]/55 hover:border-[#E6A817] bg-[#E6A817]/10 hover:bg-[#E6A817]/20 text-[#F7D782] text-[13px] font-semibold px-4.5 py-2.5 transition-all"
              >
                {COPY.portfolioSection.cta[lang]}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right 9-Col Project Showcase Cards */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#071D32] border border-white/10 shadow-lg">
                    <img
                      src={project.image}
                      alt={project.title[lang]}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        project.isBeforeAfter ? 'object-[50%_78%]' : 'object-center'
                      } transition-transform duration-500 ease-out group-hover:scale-105`}
                    />

                    {/* Category Pill */}
                    <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#071F36]/82 backdrop-blur-xs border border-white/15 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-[#DCEBF9]">
                      {project.isBeforeAfter && <Sparkles className="w-3 h-3 text-[#E6A817]" />}
                      {project.categoryLabel[lang]}
                    </span>

                    {/* Hover Overlay Prompt */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071F36]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-[12px] font-semibold text-white inline-flex items-center gap-1.5">
                        {COPY.portfolioSection.clickToExpand[lang]}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-3.5">
                    <h3 className="font-editorial text-[18px] text-white font-medium group-hover:text-[#66C0F7] transition-colors">
                      {project.title[lang]}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#9CB7D1]">
                      <MapPin className="w-3 h-3 text-[#5AB8F5]" />
                      {project.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Carousel Controls (Exact FlowPro Bottom-Right Round Arrows) */}
            {filtered.length > 1 && (
              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <p className="text-[12px] text-[#9CB7D1]">
                  {lang === 'en'
                    ? `Showing ${visibleProjects.length} of ${filtered.length} real projects · Click any project for details`
                    : `Exibindo ${visibleProjects.length} de ${filtered.length} projetos reais · Clique para ver detalhes`}
                </p>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-9 h-9 rounded-full border border-white/25 hover:border-white hover:bg-white/10 text-white flex items-center justify-center transition-all cursor-pointer"
                    aria-label="Previous projects"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-9 h-9 rounded-full border border-white/25 hover:border-white hover:bg-white/10 text-white flex items-center justify-center transition-all cursor-pointer"
                    aria-label="Next projects"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Project Inspection */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title[lang]}
          className="fixed inset-0 z-50 bg-[#051525]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#0B2A47] border border-white/15 rounded-xl max-w-3xl w-full max-h-[90svh] overflow-y-auto shadow-2xl animate-fade-up grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`md:col-span-7 flex items-center justify-center max-h-[480px] overflow-hidden ${selectedProject.isBeforeAfter ? 'bg-white' : 'bg-[#061829]'}`}>
              <img
                src={selectedProject.image}
                alt={selectedProject.title[lang]}
                className={`w-full h-full ${selectedProject.isBeforeAfter ? 'object-contain' : 'object-cover'}`}
              />
            </div>

            <div className="md:col-span-5 p-6 flex flex-col justify-between text-white relative">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <span className="inline-block text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#5AB8F5]">
                  {selectedProject.categoryLabel[lang]}
                </span>
                <h3 className="font-editorial text-[24px] leading-snug mt-1.5 pr-7">
                  {selectedProject.title[lang]}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#9CB7D1]">
                  <MapPin className="w-3.5 h-3.5 text-[#5AB8F5]" />
                  {selectedProject.location}
                </p>

                <p className="mt-4 text-[13.5px] leading-relaxed text-[#C9DCEF]">
                  {selectedProject.summary[lang]}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {selectedProject.highlights[lang].map((hl) => (
                    <li key={hl} className="flex items-center gap-2 text-[13px] text-[#E6F1FB]">
                      <Check className="w-3.5 h-3.5 text-[#5AB8F5] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-[#1877D2] hover:bg-[#1E88EB] text-white text-[13.5px] font-semibold py-2.5 px-4 transition-colors"
              >
                {lang === 'en' ? 'Request a Similar Project' : 'Solicitar Projeto Semelhante'}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
