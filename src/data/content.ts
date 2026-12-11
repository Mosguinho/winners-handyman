export type Lang = 'en' | 'pt'

export interface ServiceItem {
  id: string
  image: string
  title: Record<Lang, string>
  shortDesc: Record<Lang, string>
  details: Record<Lang, string[]>
}

export interface ProjectItem {
  id: string
  image: string
  category: string
  categoryLabel: Record<Lang, string>
  title: Record<Lang, string>
  location: string
  summary: Record<Lang, string>
  highlights: Record<Lang, string[]>
  isBeforeAfter?: boolean
}

export interface ProcessStep {
  number: string
  icon: 'message' | 'calendar' | 'wrench' | 'check'
  title: Record<Lang, string>
  desc: Record<Lang, string>
}

export interface TestimonialItem {
  name: string
  location: string
  service: Record<Lang, string>
  quote: Record<Lang, string>
}

export const BRAND = {
  name: 'Winners Handyman',
  founder: 'Elcio Tiede',
  location: 'Boston, Massachusetts',
  serviceArea: 'Greater Boston & Surrounding Areas',
  phoneDisplay: '(781) 299-6160',
  phoneHref: 'tel:+17812996160',
  whatsappNumber: '17812996160',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=17812996160',
  email: 'elcio_tieede@hotmail.com',
  instagramHandle: '@winners_services',
  instagramUrl: 'https://www.instagram.com/winners_services/',
  linktreeUrl: 'https://linktr.ee/elciotiede',
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'decks',
    image: '/images/services/service-decks.jpg',
    title: {
      en: 'Deck Construction',
      pt: 'Construção de Decks',
    },
    shortDesc: {
      en: 'Custom cedar, mahogany & composite decks built for New England weather.',
      pt: 'Decks em madeira ou composto feitos sob medida para o clima da Nova Inglaterra.',
    },
    details: {
      en: ['New deck framing & decking', 'Railings, stairs & structural repair', 'Resurfacing, staining & sealing'],
      pt: ['Estrutura completa e tábuas novas', 'Guarda-corpos, escadas e reforço estrutural', 'Restauração, lixamento e impermeabilização'],
    },
  },
  {
    id: 'bathrooms',
    image: '/images/services/service-bathrooms.jpg',
    title: {
      en: 'Bathroom Renovations',
      pt: 'Reforma de Banheiros',
    },
    shortDesc: {
      en: 'Full gut-to-finish remodels, waterproofing, vanities & glass showers.',
      pt: 'Reformas completas do zero, impermeabilização, gabinetes e boxes.',
    },
    details: {
      en: ['Complete shower & tub builds', 'Waterproofing & rough-in prep', 'Vanities, fixtures & glass enclosures'],
      pt: ['Construção completa de boxes e duchas', 'Impermeabilização profissional e nivelamento', 'Instalação de pias, metais e vidros'],
    },
  },
  {
    id: 'painting',
    image: '/images/services/service-painting.jpg',
    title: {
      en: 'Interior & Exterior Painting',
      pt: 'Pintura Interna e Externa',
    },
    shortDesc: {
      en: 'Crisp lines, smooth wall prep, trim work & durable weatherproof finishes.',
      pt: 'Acabamento impecável, preparação de paredes, rodapés e fachadas.',
    },
    details: {
      en: ['Interior rooms, ceilings & trim', 'Drywall patching & sanding prep', 'Exterior siding, doors & porches'],
      pt: ['Ambientes internos, tetos e guarnições', 'Reparo de drywall, massa e lixamento fino', 'Fachadas, portas e varandas externas'],
    },
  },
  {
    id: 'floors',
    image: '/images/services/service-floors.jpg',
    title: {
      en: 'Flooring Installation',
      pt: 'Instalação de Pisos',
    },
    shortDesc: {
      en: 'Hardwood, engineered wood, LVP & laminate installed tight and level.',
      pt: 'Pisos de madeira, vinílico (LVP) e laminado com encaixe e nivelamento perfeitos.',
    },
    details: {
      en: ['Hardwood & LVP/laminate floors', 'Subfloor leveling & underlayment', 'Baseboards, quarter-round & transitions'],
      pt: ['Madeira maciça, engenheirada, LVP e laminado', 'Nivelamento de contrapiso e manta acústica', 'Rodapés, soleiras e acabamentos de canto'],
    },
  },
  {
    id: 'tiles',
    image: '/images/services/service-tiles.jpg',
    title: {
      en: 'Tile & Backsplash',
      pt: 'Azulejos e Porcelanatos',
    },
    shortDesc: {
      en: 'Laser-leveled subway showers, mosaic niches, kitchen backsplashes & floors.',
      pt: 'Nivelamento a laser em boxes, nichos, backsplashes de cozinha e pisos cerâmicos.',
    },
    details: {
      en: ['Shower walls & recessed niches', 'Kitchen mosaic backsplashes', 'Large-format ceramic & porcelain floors'],
      pt: ['Revestimento de boxes e nichos embutidos', 'Pastilhas e backsplashes para cozinhas', 'Porcelanatos grandes e pisos cerâmicos'],
    },
  },
  {
    id: 'siding',
    image: '/images/services/service-siding.jpg',
    title: {
      en: 'Siding & Exterior Trim',
      pt: 'Siding e Fachadas',
    },
    shortDesc: {
      en: 'Clapboard siding replacement, weather barriers, windows & exterior doors.',
      pt: 'Troca de siding externo, guarnições de janelas, portas e proteção climática.',
    },
    details: {
      en: ['Vinyl, fiber-cement & wood siding', 'Window & sliding door replacements', 'Exterior fascia, soffit & trim boards'],
      pt: ['Siding vinílico, fibrocimento e madeira', 'Instalação de janelas e portas de correr', 'Acabamentos externos e vedação contra clima'],
    },
  },
  {
    id: 'carpentry',
    image: '/images/services/service-carpentry.jpg',
    title: {
      en: 'Custom Carpentry',
      pt: 'Carpintaria Sob Medida',
    },
    shortDesc: {
      en: 'Framing, interior doors, crown molding, baseboards & built-in woodwork.',
      pt: 'Estruturas em madeira, portas internas, sancas, rodapés e marcenaria fina.',
    },
    details: {
      en: ['Interior & exterior door hanging', 'Crown molding, casings & baseboards', 'Framing, closets & studio conversions'],
      pt: ['Instalação e ajuste de portas internas/externas', 'Molduras, guarnições e rodapés sob medida', 'Framing, closets e adaptações de ambientes'],
    },
  },
  {
    id: 'handyman',
    image: '/images/services/service-handyman.jpg',
    title: {
      en: 'Handyman & Home Repairs',
      pt: 'Handyman e Reparos Gerais',
    },
    shortDesc: {
      en: 'Everything you need in one place — from quick punch-lists to full updates.',
      pt: 'Tudo o que sua casa precisa em um só lugar — de pequenos reparos a renovações.',
    },
    details: {
      en: ['Drywall repair, fixtures & hardware', 'Garage & basement conversions', 'Preventive maintenance & punch-lists'],
      pt: ['Reparos de drywall, luminárias e ferragens', 'Conversão de garagens e porões em estúdios', 'Manutenção preventiva e lista de ajustes'],
    },
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'custom-deck',
    image: '/images/projects/boston-deck.jpg',
    category: 'decks',
    categoryLabel: { en: 'Decks & Carpentry', pt: 'Decks & Carpintaria' },
    title: { en: 'Cedar Backyard Deck & Railings', pt: 'Deck de Cedro com Guarda-Corpo' },
    location: 'Greater Boston, MA',
    summary: {
      en: 'Full outdoor deck construction featuring warm stained cedar decking, mitered picture-frame borders, white structural railings with black balusters, and wide garden steps.',
      pt: 'Construção completa de deck externo em madeira nobre, bordas com corte em 45°, guarda-corpo branco com balaústres pretos e escada ampla para o jardim.',
    },
    highlights: {
      en: ['Stained cedar planking', 'White railings & black balusters', 'Weather-sealed framing'],
      pt: ['Tábuas de cedro tratadas', 'Guarda-corpo branco e preto', 'Estrutura selada para inverno'],
    },
  },
  {
    id: 'bathroom-remodel',
    image: '/images/projects/bathroom-shower.jpg',
    category: 'bathrooms',
    categoryLabel: { en: 'Bathrooms & Tile', pt: 'Banheiros & Azulejos' },
    title: { en: 'Modern Subway-Tile Bathroom', pt: 'Banheiro Moderno com Nicho' },
    location: 'Boston, MA',
    summary: {
      en: 'Complete bathroom remodel built with waterproofed shower walls, crisp white subway tile with a recessed niche, decorative mosaic accent stripe, floating white vanity, and glass enclosure.',
      pt: 'Reforma completa de banheiro com impermeabilização total, revestimento subway branco, nicho embutido com faixa de pastilhas, gabinete suspenso e box de vidro.',
    },
    highlights: {
      en: ['Recessed tiled shower niche', 'Floating modern vanity', 'Frameless-style glass door'],
      pt: ['Nicho embutido sob medida', 'Gabinete suspenso moderno', 'Box de vidro com vedação total'],
    },
  },
  {
    id: 'garage-studio',
    image: '/images/projects/kitchenette-studio.jpg',
    category: 'carpentry',
    categoryLabel: { en: 'Carpentry, Tile & Floors', pt: 'Carpintaria, Piso & Pintura' },
    title: { en: 'Garage-to-Studio Kitchenette', pt: 'Estúdio com Cozinha Planejada' },
    location: 'Stoneham, MA',
    summary: {
      en: 'Full interior conversion featuring shaker white cabinetry, marble mosaic backsplash tile, crisp crown molding and trim, fresh neutral painting, and warm oak flooring.',
      pt: 'Transformação completa de garagem em estúdio residencial com armários brancos, backsplash em pastilha de mármore, molduras de teto, pintura nova e piso em carvalho claro.',
    },
    highlights: {
      en: ['Shaker cabinets & mosaic tile', 'Crown molding & door casings', 'Warm light-oak LVP flooring'],
      pt: ['Armários e backsplash em pastilha', 'Molduras e guarnições novas', 'Piso vinílico em carvalho claro'],
    },
  },
  {
    id: 'siding-window',
    image: '/images/projects/siding-window.jpg',
    category: 'siding',
    categoryLabel: { en: 'Siding & Exterior', pt: 'Siding & Fachada' },
    title: { en: 'Exterior Siding & Window Upgrade', pt: 'Siding Externo e Troca de Janela' },
    location: 'Greater Boston, MA',
    summary: {
      en: 'Replacement of aging exterior wall cladding with crisp sage-gray horizontal siding, weather-tight flashing, white exterior window casing, and clean foundation trim.',
      pt: 'Renovação completa de fachada com siding horizontal cinza-sálvia, vedação contra infiltrações, guarnição branca de janela e acabamento inferior alinhado.',
    },
    highlights: {
      en: ['Weather-tight clapboard siding', 'New insulated window trim', 'Clean architectural lines'],
      pt: ['Siding externo resistente ao clima', 'Nova janela com guarnição branca', 'Linhas arquitetônicas limpas'],
    },
  },
  {
    id: 'bathroom-before-after',
    image: '/images/projects/bathroom-before-after.jpg',
    category: 'bathrooms',
    categoryLabel: { en: 'Before & After', pt: 'Antes e Depois' },
    title: { en: 'Ground-Up Bathroom Build', pt: 'Construção Completa de Banheiro' },
    location: 'Boston Area, MA',
    summary: {
      en: 'From bare foundation and rough-in plumbing straight to a bright, spotless finished bathroom with custom tile shower, sleek vanity, LED ceiling fixture, and precision trim.',
      pt: 'Da fundação e tubulação bruta até um banheiro completo e impecável com box revestido, gabinete planejado, iluminação embutida e acabamento de alto padrão.',
    },
    highlights: {
      en: ['Full ground-up execution', 'Plumbing rough-in & slab prep', 'Turnkey tile & fixture finish'],
      pt: ['Execução do zero à entrega', 'Preparação de contrapiso e hidráulica', 'Acabamento completo chave na mão'],
    },
    isBeforeAfter: true,
  },
  {
    id: 'hardwood-bedroom',
    image: '/images/projects/bedroom-renovation.jpg',
    category: 'floors',
    categoryLabel: { en: 'Floors & Painting', pt: 'Pisos & Pintura' },
    title: { en: 'Bedroom Flooring & Interior Paint', pt: 'Piso Novo e Pintura de Quarto' },
    location: 'Medford, MA',
    summary: {
      en: 'Complete interior refresh including recessed ceiling lighting, smooth matte wall painting, bright white baseboards, and warm natural wood-grain flooring.',
      pt: 'Renovação interna completa com iluminação embutida no teto, pintura acetinada nas paredes, rodapés brancos novos e instalação de piso amadeirado acolhedor.',
    },
    highlights: {
      en: ['Seamless oak flooring', 'Crisp white baseboards', 'Smooth interior paint finish'],
      pt: ['Piso amadeirado perfeitamente alinhado', 'Rodapés brancos bem acabados', 'Pintura lisa sem marcas'],
    },
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    icon: 'message',
    title: { en: 'Get in Touch', pt: 'Entre em Contato' },
    desc: {
      en: 'Send photos or details on WhatsApp, phone, or our quote form.',
      pt: 'Envie fotos ou detalhes pelo WhatsApp, telefone ou formulário.',
    },
  },
  {
    number: '02',
    icon: 'calendar',
    title: { en: 'Visit & Clear Quote', pt: 'Visita e Orçamento' },
    desc: {
      en: 'Honest walk-through, clear scope, and a schedule that fits your home.',
      pt: 'Avaliação presencial transparente e cronograma que cabe na sua rotina.',
    },
  },
  {
    number: '03',
    icon: 'wrench',
    title: { en: 'Clean Craftsmanship', pt: 'Execução Impecável' },
    desc: {
      en: 'Detail-focused carpentry, tile, paint, and construction — kept spotless daily.',
      pt: 'Obra limpa, organizada e executada com precisão em cada acabamento.',
    },
  },
  {
    number: '04',
    icon: 'check',
    title: { en: 'Job Done Right', pt: 'Entrega Garantida' },
    desc: {
      en: 'Final walkthrough together so every edge, board, and finish brings peace of mind.',
      pt: 'Vistoria final lado a lado para garantir tranquilidade e qualidade duradoura.',
    },
  },
]

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Michael & Sarah R.',
    location: 'Stoneham, MA',
    service: { en: 'Full Bathroom Remodel', pt: 'Reforma de Banheiro' },
    quote: {
      en: 'Elcio took our bathroom from bare studs to a magazine-worthy shower and vanity. Laser-straight tile lines, spotless cleanup every evening, and right on schedule.',
      pt: 'O Elcio transformou nosso banheiro do zero em um espaço incrível. Azulejos perfeitamente nivelados, limpeza impecável todo dia e entrega no prazo.',
    },
  },
  {
    name: 'David K.',
    location: 'Somerville, MA',
    service: { en: 'Deck & Siding Repair', pt: 'Deck e Siding Externo' },
    quote: {
      en: 'We hired Winners Handyman for a backyard deck refresh and exterior siding trim. The carpentry precision is rare to find — he treats your house like his own.',
      pt: 'Contratamos a Winners Handyman para o deck e acabamento de siding. É raro encontrar esse capricho na carpintaria — ele cuida da casa como se fosse dele.',
    },
  },
  {
    name: 'Camila M.',
    location: 'Everett, MA',
    service: { en: 'Flooring, Painting & Doors', pt: 'Pisos, Pintura e Portas' },
    quote: {
      en: 'Everything we needed in one trustworthy professional. New hardwood floors, interior painting, and sliding door installation done with zero stress.',
      pt: 'Tudo o que precisávamos em um único profissional de confiança. Pisos novos, pintura interna e instalação de porta de correr sem nenhuma dor de cabeça.',
    },
  },
]

export const COPY = {
  nav: {
    home: { en: 'Home', pt: 'Início' },
    services: { en: 'Services', pt: 'Serviços' },
    portfolio: { en: 'Portfolio', pt: 'Projetos' },
    process: { en: 'How We Work', pt: 'Processo' },
    about: { en: 'About', pt: 'Sobre' },
    contact: { en: 'Contact', pt: 'Contato' },
    cta: { en: 'Get a Quote', pt: 'Pedir Orçamento' },
  },
  hero: {
    eyebrow: {
      en: 'BOSTON, MASSACHUSETTS · BY ELCIO TIEDE',
      pt: 'BOSTON, MASSACHUSETTS · POR ELCIO TIEDE',
    },
    titleLine1: {
      en: 'Expert Home Craft',
      pt: 'Construção & Reforma',
    },
    titleLine2: {
      en: 'Done Right',
      pt: 'Feitas com Maestria',
    },
    script: {
      en: 'Decks. Bathrooms. Carpentry. Peace of mind.',
      pt: 'Decks. Banheiros. Carpintaria. Tranquilidade.',
    },
    subtitle: {
      en: 'Reliable construction, renovation, and handyman craftsmanship across Greater Boston. From custom decks and bathrooms to painting, floors, tiles, siding, and finish carpentry.',
      pt: 'Construção, reformas e serviços de handyman de alto padrão em Greater Boston. De decks e banheiros completos a pintura, pisos, azulejos, siding e carpintaria.',
    },
    primaryCta: {
      en: 'Request Free Quote',
      pt: 'Solicitar Orçamento',
    },
    secondaryCta: {
      en: 'Our Services',
      pt: 'Ver Serviços',
    },
    badges: [
      { en: 'Greater Boston', pt: 'Greater Boston' },
      { en: 'Clean & Tidy', pt: 'Obra Limpa' },
      { en: 'On Schedule', pt: 'No Prazo' },
      { en: 'Trusted Locally', pt: 'Confiança Local' },
    ],
    railTrades: ['DECKS', 'BATHROOMS', 'PAINTING', 'FLOORS', 'TILES', 'SIDING', 'CARPENTRY'],
    railFootnote: {
      en: 'IT ALL FITS TOGETHER',
      pt: 'TUDO SE ENCAIXA',
    },
  },
  servicesSection: {
    eyebrow: { en: 'WHAT WE DO', pt: 'O QUE FAZEMOS' },
    title: {
      en: 'Our Construction & Handyman Services',
      pt: 'Nossos Serviços de Construção e Handyman',
    },
    subtitle: {
      en: 'Focused expertise across seven core trades — plus the versatility of a trusted local handyman for every detail of your home.',
      pt: 'Especialização real nas sete frentes principais de reforma — somada à versatilidade de um handyman de confiança para cada detalhe da casa.',
    },
    viewAll: { en: 'Request Estimate', pt: 'Pedir Orçamento' },
    inquireService: { en: 'Quote this service', pt: 'Orçar este serviço' },
  },
  portfolioSection: {
    eyebrow: { en: 'OUR WORK', pt: 'NOSSO TRABALHO' },
    title: { en: 'Recent Projects', pt: 'Projetos Recentes' },
    subtitle: {
      en: 'Real Greater Boston homes. Real craftsmanship. Explore how Elcio Tiede brings decks, bathrooms, interiors, and exteriors to life.',
      pt: 'Casas reais na região de Boston. Acabamento real. Veja como transformamos decks, banheiros, interiores e fachadas.',
    },
    cta: { en: 'See More on Instagram', pt: 'Ver Mais no Instagram' },
    allFilter: { en: 'All Projects', pt: 'Todos' },
    clickToExpand: { en: 'Inspect project', pt: 'Ver detalhes' },
  },
  processSection: {
    eyebrow: { en: 'SIMPLE PROCESS', pt: 'PROCESSO SIMPLES' },
    title: { en: 'How We Work', pt: 'Como Trabalhamos' },
    rightNote: {
      en: 'Straightforward from first call to final walkthrough.',
      pt: 'Direto ao ponto, do primeiro contato à entrega final.',
    },
  },
  aboutSection: {
    eyebrow: { en: 'ABOUT US', pt: 'SOBRE NÓS' },
    title: {
      en: 'More Than Just a Handyman',
      pt: 'Muito Mais Que Um Handyman',
    },
    p1: {
      en: 'Led by Elcio Tiede in Boston, Massachusetts, Winners Handyman was built on a straightforward promise: combine the convenience of an all-in-one residential specialist with the precision of dedicated finish carpentry and renovation trades.',
      pt: 'Liderada por Elcio Tiede em Boston, Massachusetts, a Winners Handyman nasceu com uma proposta clara: unir a praticidade de resolver tudo em um só lugar com o capricho técnico de especialistas em reforma e carpintaria.',
    },
    p2: {
      en: 'Whether we are framing a new backyard deck, waterproofing a tile shower from the ground up, installing hardwood floors, or updating exterior siding — we protect your space, communicate clearly, and treat every home like our own.',
      pt: 'Seja construindo um deck novo, impermeabilizando e revestindo um banheiro do zero, instalando pisos de madeira ou renovando o siding externo — cuidamos da sua casa com respeito, limpeza e acabamento impecável.',
    },
    cta: { en: 'Chat with Elcio on WhatsApp', pt: 'Falar com Elcio no WhatsApp' },
    scriptNoteLine1: { en: 'Small details.', pt: 'Pequenos detalhes.' },
    scriptNoteLine2: { en: 'Big difference.', pt: 'Grande diferença.' },
    stats: [
      { value: '100+', label: { en: 'Projects Completed', pt: 'Projetos Entregues' } },
      { value: '5 ★', label: { en: 'Client Satisfaction', pt: 'Avaliação dos Clientes' } },
      { value: '7+', label: { en: 'Core Renovation Trades', pt: 'Especialidades de Obra' } },
    ],
  },
  testimonialsSection: {
    eyebrow: { en: 'WHAT OUR CLIENTS SAY', pt: 'O QUE DIZEM OS CLIENTES' },
    title: { en: 'Trusted Across Greater Boston', pt: 'Confiança em Toda Greater Boston' },
    subtitle: {
      en: 'Real feedback from homeowners we work with across Massachusetts.',
      pt: 'Depoimentos de proprietários atendidos na região de Boston.',
    },
  },
  contactSection: {
    eyebrow: { en: 'START YOUR PROJECT', pt: 'COMECE SEU PROJETO' },
    title: { en: 'Ready to Upgrade Your Home?', pt: 'Pronto Para Renovar Sua Casa?' },
    subtitle: {
      en: 'Select the services you need and send your project details directly to Elcio via WhatsApp or email for a fast, honest estimate.',
      pt: 'Escolha os serviços desejados e envie os detalhes diretamente para o Elcio via WhatsApp ou e-mail para um orçamento rápido e transparente.',
    },
    selectLabel: { en: 'What can we help you with?', pt: 'Em quais serviços podemos ajudar?' },
    namePlaceholder: { en: 'Your full name', pt: 'Seu nome completo' },
    cityPlaceholder: { en: 'City / Neighborhood (e.g. Stoneham, Boston)', pt: 'Cidade / Bairro (ex: Stoneham, Boston)' },
    phonePlaceholder: { en: 'Phone or WhatsApp', pt: 'Telefone ou WhatsApp' },
    notesPlaceholder: {
      en: 'Briefly describe your project, timeline, or room dimensions...',
      pt: 'Descreva brevemente seu projeto, prazo ou detalhes do ambiente...',
    },
    submitWhatsapp: { en: 'Send Quote via WhatsApp', pt: 'Enviar Orçamento no WhatsApp' },
    submitEmail: { en: 'Send via Email', pt: 'Enviar por E-mail' },
    directTitle: { en: 'Direct Contact', pt: 'Contato Direto' },
  },
  footer: {
    tagline: {
      en: 'Construction & renovation of decks, bathrooms, painting, floors, tiles, siding, and carpentry in Boston, Massachusetts.',
      pt: 'Construção e reforma de decks, banheiros, pintura, pisos, azulejos, siding e carpintaria em Boston, Massachusetts.',
    },
    rights: {
      en: 'All rights reserved.',
      pt: 'Todos os direitos reservados.',
    },
  },
}
