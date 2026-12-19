export type Lang = 'pt' | 'en' | 'es' | 'ja'

/** `path` is the first URL segment for each language: /pt-br, /en, /es, /jp */
export const LANGS: { id: Lang; label: string; full: string; path: string; locale: string }[] = [
  { id: 'pt', label: 'PT', full: 'Português', path: 'pt-br', locale: 'pt-BR' },
  { id: 'en', label: 'EN', full: 'English', path: 'en', locale: 'en-US' },
  { id: 'es', label: 'ES', full: 'Español', path: 'es', locale: 'es-ES' },
  { id: 'ja', label: 'JP', full: '日本語', path: 'jp', locale: 'ja-JP' },
]

export const LINKS = {
  email: 'joaolucasabreunogueira@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jo%C3%A3o-lucas-abreu-nogueira-399539201/',
  // Fill in your GitHub profile URL to show the GitHub link.
  github: '',
  photo: `${import.meta.env.BASE_URL}image.png`,
}

/** Greetings that cycle in the hero. Each one stays in its own language. */
export const GREETINGS = [
  { text: 'Olá', lang: 'pt' },
  { text: 'Hello', lang: 'en' },
  { text: '¡Hola', lang: 'es' },
  { text: 'こんにちは', lang: 'ja' },
]

export type SpokenLanguage = {
  code: string
  native: string
  speech: string
  phrase: string
  pct: number
  /** [lat, lng] the globe turns to */
  focus: [number, number]
  places: { name: string; loc: [number, number] }[]
}

/** The languages João speaks: phrases stay in their own language. */
export const SPOKEN: SpokenLanguage[] = [
  {
    code: 'PT',
    native: 'Português',
    speech: 'pt-BR',
    phrase: 'Transformo arquiteturas complexas em soluções simples e escaláveis.',
    pct: 100,
    focus: [5, -28],
    places: [
      { name: 'São Paulo', loc: [-23.55, -46.63] },
      { name: 'Lisboa', loc: [38.72, -9.14] },
    ],
  },
  {
    code: 'EN',
    native: 'English',
    speech: 'en-US',
    phrase: 'I turn complex architectures into simple, scalable solutions.',
    pct: 88,
    focus: [30, -90],
    places: [
      { name: 'San Francisco', loc: [37.77, -122.42] },
      { name: 'New York', loc: [40.71, -74.0] },
    ],
  },
  {
    code: 'ES',
    native: 'Español',
    speech: 'es-MX',
    phrase: 'Convierto arquitecturas complejas en soluciones simples y escalables.',
    pct: 62,
    focus: [8, -80],
    places: [
      { name: 'Lima', loc: [-12.05, -77.04] },
      { name: 'Ciudad de México', loc: [19.43, -99.13] },
      { name: 'Santo Domingo', loc: [18.49, -69.93] },
      { name: 'Bogotá', loc: [4.71, -74.07] },
      { name: 'Madrid', loc: [40.42, -3.7] },
    ],
  },
  {
    code: '日本語',
    native: '日本語',
    speech: 'ja-JP',
    phrase: 'はじめまして。ジョアンです。よろしくおねがいします。',
    pct: 22,
    focus: [34, 136],
    places: [{ name: '大阪 Osaka', loc: [34.69, 135.5] }],
  },
]

export const HOME: [number, number] = [-23.55, -46.63]
/** Events and work trips */
export const TRIPS: { name: string; loc: [number, number] }[] = [
  { name: 'San Francisco', loc: [37.77, -122.42] },
  { name: 'New York', loc: [40.71, -74.0] },
  { name: 'Osaka', loc: [34.69, 135.5] },
]
/** Operations in Europe */
export const EUROPE_OPS: { name: string; loc: [number, number] }[] = [
  { name: 'Lisboa', loc: [38.72, -9.14] },
  { name: 'Madrid', loc: [40.42, -3.7] },
]

type Item = { title: string; text: string; tags: string[] }

export type Content = {
  nav: { about: string; languages: string; experience: string; projects: string; skills: string; contact: string }
  hero: {
    greetingSuffix: string
    name: string
    role: string
    intro: string
    ctaPrimary: string
    location: string
    availability: string
    globeHint: string
    legendLatam: string
    legendEvents: string
    legendEurope: string
  }
  about: {
    kicker: string
    title: string
    titleAccent: string
    paragraphs: string[]
    badges: string[]
    photoAlt: string
    photoHint: string
  }
  stats: { value: string; label: string }[]
  langs: {
    kicker: string
    title: string
    titleAccent: string
    subtitle: string
    levels: string[]
    names: string[]
    notes: string[]
    listen: string
    listening: string
    noSpeech: string
    places: string
  }
  exp: {
    kicker: string
    title: string
    titleAccent: string
    items: { company: string; role: string; period: string; summary: string; bullets: string[]; tags: string[] }[]
  }
  projects: { kicker: string; title: string; titleAccent: string; items: Item[] }
  stack: { kicker: string; title: string; titleAccent: string; root: string; hint: string; branches: string[] }
  edu: { title: string; items: { title: string; place: string; year: string }[] }
  contact: {
    kicker: string
    title: string
    titleAccent: string
    text: string
    email: string
    copied: string
    copy: string
    footer: string
  }
}

export const CONTENT: Record<Lang, Content> = {
  en: {
    nav: { about: 'About', languages: 'Languages', experience: 'Experience', projects: 'Projects', skills: 'Stack', contact: 'Contact' },
    hero: {
      greetingSuffix: ", I'm",
      name: 'João Lucas',
      role: 'Solutions Engineer · Edge Computing & Pre-Sales',
      intro:
        'I lead technical discovery, RFPs, PoCs and executive workshops for enterprise accounts across Latin America, and I have migrated large-scale CDN, WAF and security setups to production. I do it in Portuguese, English and Spanish.',
      ctaPrimary: "Let's talk",
      location: 'São Paulo, Brazil',
      availability: 'Working across LATAM, in four languages',
      globeHint: 'Drag to spin',
      legendLatam: 'On-site in LATAM',
      legendEvents: 'Events & work trips',
      legendEurope: 'Operations in Europe',
    },
    stats: [
      { value: '4.5', label: 'years across dev, architecture and pre-sales' },
      { value: '100+', label: 'companies helped with modern security and high availability' },
      { value: '4', label: 'LATAM countries on-site' },
      { value: '4', label: 'languages spoken' },
    ],
    about: {
      kicker: '01 — About',
      title: 'Between code',
      titleAccent: 'and customers.',
      paragraphs: [
        'I am a Solutions Engineer based in São Paulo, with 4.5 years across full-stack development, solutions architecture and technical pre-sales. Today I am the LATAM pre-sales focal point for enterprise accounts at Azion, an edge computing platform.',
        'I started out building APIs, frontends and data pipelines end to end. That is why, in front of a customer, I can talk architecture and also roll up my sleeves: from a Python script that creates 1,000 applications to an overnight production cutover.',
        'Lately I have been applying AI to engineering work: LLM agents, MCP servers, LangGraph and RAG pipelines that take repetitive work off the team.',
      ],
      badges: ['Edge · Security', '4.5 years', 'PT · EN · ES · 日本語'],
      photoAlt: 'Photo of João Lucas',
      photoHint: 'Add your photo at public/photo.jpg',
    },
    langs: {
      kicker: '02 — Languages',
      title: 'One engineer,',
      titleAccent: 'four languages.',
      subtitle: 'I run discovery calls, workshops and executive sessions in the customer’s own language. Pick one to hear it and see where I have used it.',
      levels: ['Native', 'Advanced · C1', 'Intermediate', 'Basic · N5'],
      names: ['Portuguese', 'English', 'Spanish', 'Japanese'],
      notes: [
        'My mother tongue. Brazil’s largest accounts, migrations and overnight cutovers.',
        'Global work language. Documentation, RFPs and calls with teams around the world.',
        'On-site engagements in Peru, Mexico, Dominican Republic and Colombia.',
        'Studying for fun and discipline. Still at hajimemashite.',
      ],
      listen: 'Listen',
      listening: 'Speaking…',
      noSpeech: 'Your browser cannot speak this one',
      places: 'Where',
    },
    exp: {
      kicker: '03 — Experience',
      title: 'From code',
      titleAccent: 'to the deal table.',
      items: [
        {
          company: 'Azion Technologies',
          role: 'Solutions Engineer',
          period: 'Apr 2026 — Present',
          summary: 'LATAM pre-sales focal point for enterprise accounts on an edge platform that competes with Cloudflare and Akamai.',
          bullets: [
            'Technical owner in enterprise sales cycles: discovery, architecture proposals, RFPs, PoCs and workshops, from qualification to close.',
            'Focal point for strategic LATAM accounts, supporting renewals, expansions and upsell.',
            'Designs migration strategies from on-premises, cloud and CDN incumbents to edge architectures.',
            'Training and executive sessions on-site in Peru, Mexico, Dominican Republic and Colombia.',
          ],
          tags: ['Pre-Sales', 'RFPs', 'PoCs', 'Edge', 'WAF', 'Zero Trust'],
        },
        {
          company: 'Azion Technologies',
          role: 'Solutions Architect',
          period: 'Aug 2025 — Apr 2026',
          summary: 'Hands-on delivery: design, configuration and production migration of edge, security and observability.',
          bullets: [
            'Led CDN, Firewall, WAF, Rate Limiting, Bot Manager and Geoblocking for one of Brazil’s largest retailers, migrating from Cloudflare.',
            'Scaled the setup to ~1,000 applications and built a Python automation to create them in bulk.',
            'Supported production cutovers, including overnight migration windows.',
            'Led the task force that built an internal AI agent (TypeScript, LangGraph, LangSmith, MCP server on Azion’s API).',
          ],
          tags: ['CDN', 'WAF', 'Python', 'MCP', 'LangGraph'],
        },
        {
          company: 'Khipo Consulting',
          role: 'Full Stack Developer & Solutions Architect',
          period: 'Jun 2022 — Aug 2025',
          summary: 'End-to-end products for clients in Brazil and Europe, from requirements to infrastructure.',
          bullets: [
            'SaaS ERP: 8 NestJS APIs + gateway, 2 Next.js frontends, Prisma, Azure Functions and CI/CD across three environments.',
            'PySpark + Qdrant recommendation engine matching candidates to job openings.',
            'Billing module with payment-provider integration, deployed on Azure across Europe.',
            'Immersive room for an amusement park: 7 .NET microservices, React frontends and 10 C# games running offline.',
          ],
          tags: ['NestJS', 'Next.js', '.NET', 'Azure', 'Docker', 'CI/CD'],
        },
      ],
    },
    projects: {
      kicker: '04 — Projects',
      title: 'Things I have',
      titleAccent: 'built and shipped.',
      items: [
        { title: 'Retail migration at scale', text: 'Full delivery and security stack for a top Brazilian retailer leaving Cloudflare, replicated across ~1,000 applications with Python automation.', tags: ['Edge', 'WAF', 'Python'] },
        { title: 'Internal AI agent', text: 'TypeScript agent orchestrated with LangGraph, traced with LangSmith and connected to Azion’s API through a custom MCP server.', tags: ['MCP', 'LangGraph', 'LLM'] },
        { title: 'Video translation, 100+ languages', text: 'Final-year project: 4 .NET APIs, Next.js, RAG with the OpenAI API and Kafka events on Azure Kubernetes Service.', tags: ['.NET', 'RAG', 'Kafka', 'AKS'] },
        { title: 'SaaS ERP, end to end', text: 'Architecture, 8 NestJS APIs, gateway, two Next.js frontends and a PySpark/Qdrant matching engine, running in Europe and South America.', tags: ['NestJS', 'Qdrant', 'Azure'] },
        { title: 'Immersive game room', text: '7 .NET microservices, React portals and 10 C# games on on-premises servers that keep working without internet.', tags: ['.NET', 'React', 'C#'] },
        { title: 'AI flight-search agent', text: 'MCP integration with airline APIs, scheduled price monitoring and email alerts for the best fares.', tags: ['MCP', 'Agents', 'Cron'] },
      ],
    },
    stack: {
      kicker: '05 — Stack',
      title: 'Technologies I have',
      titleAccent: 'worked with.',
      root: 'João\'s stack',
      hint: 'Hover a branch to light it up.',
      branches: ['Cloud', 'Edge & Security', 'Backend', 'Frontend & Mobile', 'Data & DevOps', 'AI'],
    },
    edu: {
      title: 'Education',
      items: [
        { title: "Bachelor's in Information Systems", place: 'ESPM', year: '2024' },
        { title: 'Technical Degree in Industrial Automation', place: 'ETEC Martin Luther King', year: '2020' },
      ],
    },
    contact: {
      kicker: '06 — Contact',
      title: 'Let\'s talk',
      titleAccent: 'about your project.',
      text: 'Pre-sales, solutions architecture or an edge migration on the table? Happy to talk in Portuguese, English or Spanish, in any time zone.',
      email: 'Email me',
      copied: 'Copied!',
      copy: 'Copy email',
      footer: 'Designed and built by João Lucas',
    },
  },
  pt: {
    nav: { about: 'Sobre', languages: 'Idiomas', experience: 'Experiência', projects: 'Projetos', skills: 'Stack', contact: 'Contato' },
    hero: {
      greetingSuffix: ', eu sou',
      name: 'João Lucas',
      role: 'Engenheiro de Soluções · Edge Computing & Pré-vendas',
      intro:
        'Conduzo discovery técnico, RFPs, PoCs e workshops executivos para contas enterprise na América Latina, e já migrei para produção configurações de CDN, WAF e segurança em larga escala. Em português, inglês e espanhol.',
      ctaPrimary: 'Vamos conversar',
      location: 'São Paulo, Brasil',
      availability: 'Atuando em toda a LATAM, em quatro idiomas',
      globeHint: 'Arraste para girar',
      legendLatam: 'Presencial na LATAM',
      legendEvents: 'Eventos e viagens a trabalho',
      legendEurope: 'Operações na Europa',
    },
    stats: [
      { value: '4,5', label: 'anos entre desenvolvimento, arquitetura e pré-vendas' },
      { value: '100+', label: 'empresas apoiadas com segurança moderna e alta disponibilidade' },
      { value: '4', label: 'países da LATAM presencialmente' },
      { value: '4', label: 'idiomas' },
    ],
    about: {
      kicker: '01 — Sobre',
      title: 'Entre o código',
      titleAccent: 'e o cliente.',
      paragraphs: [
        'Sou Engenheiro de Soluções em São Paulo, com 4,5 anos entre desenvolvimento full stack, arquitetura de soluções e pré-vendas técnicas. Hoje sou o ponto focal de pré-vendas na LATAM para contas enterprise na Azion, uma plataforma de edge computing.',
        'Comecei construindo APIs, frontends e pipelines de dados de ponta a ponta. Por isso, na frente do cliente, consigo falar de arquitetura e também colocar a mão na massa: de um script em Python que cria 1.000 aplicações a uma virada para produção de madrugada.',
        'Ultimamente tenho aplicado IA no trabalho de engenharia: agentes com LLM, servidores MCP, LangGraph e pipelines de RAG que tiram tarefas repetitivas do time.',
      ],
      badges: ['Edge · Segurança', '4,5 anos', 'PT · EN · ES · 日本語'],
      photoAlt: 'Foto de João Lucas',
      photoHint: 'Coloque sua foto em public/photo.jpg',
    },
    langs: {
      kicker: '02 — Idiomas',
      title: 'Um engenheiro,',
      titleAccent: 'quatro idiomas.',
      subtitle: 'Faço discovery, workshops e reuniões executivas no idioma do cliente. Escolha um para ouvir e ver onde já o usei.',
      levels: ['Nativo', 'Avançado · C1', 'Intermediário', 'Básico · N5'],
      names: ['Português', 'Inglês', 'Espanhol', 'Japonês'],
      notes: [
        'Língua materna. As maiores contas do Brasil, migrações e viradas de madrugada.',
        'Idioma de trabalho global. Documentação, RFPs e reuniões com times do mundo todo.',
        'Agendas presenciais no Peru, México, República Dominicana e Colômbia.',
        'Estudo por diversão e disciplina. Ainda no hajimemashite.',
      ],
      listen: 'Ouvir',
      listening: 'Falando…',
      noSpeech: 'Seu navegador não fala este idioma',
      places: 'Onde',
    },
    exp: {
      kicker: '03 — Experiência',
      title: 'Do código',
      titleAccent: 'à mesa de negociação.',
      items: [
        {
          company: 'Azion Technologies',
          role: 'Engenheiro de Soluções',
          period: 'Abr 2026 — Atual',
          summary: 'Ponto focal de pré-vendas na LATAM para contas enterprise, numa plataforma de edge que concorre com Cloudflare e Akamai.',
          bullets: [
            'Responsável técnico no ciclo de vendas: discovery, propostas de arquitetura, RFPs, PoCs e workshops, da qualificação ao fechamento.',
            'Ponto focal de contas estratégicas na LATAM, apoiando renovações, expansões e upsell.',
            'Desenho de estratégias de migração de ambientes on-premises, cloud e CDNs concorrentes para o edge.',
            'Treinamentos e reuniões executivas presenciais no Peru, México, República Dominicana e Colômbia.',
          ],
          tags: ['Pré-vendas', 'RFPs', 'PoCs', 'Edge', 'WAF', 'Zero Trust'],
        },
        {
          company: 'Azion Technologies',
          role: 'Arquiteto de Soluções',
          period: 'Ago 2025 — Abr 2026',
          summary: 'Implementação na prática: desenho, configuração e migração para produção de edge, segurança e observabilidade.',
          bullets: [
            'Liderei CDN, Firewall, WAF, Rate Limiting, Bot Manager e Geoblocking para um dos maiores varejistas do Brasil, vindo da Cloudflare.',
            'Escalei a configuração para ~1.000 aplicações e criei uma automação em Python para gerá-las em massa.',
            'Acompanhei as viradas para produção, incluindo janelas de madrugada.',
            'Liderei a força-tarefa que criou um agente de IA interno (TypeScript, LangGraph, LangSmith e servidor MCP na API da Azion).',
          ],
          tags: ['CDN', 'WAF', 'Python', 'MCP', 'LangGraph'],
        },
        {
          company: 'Khipo Consulting',
          role: 'Desenvolvedor Full Stack & Arquiteto de Soluções',
          period: 'Jun 2022 — Ago 2025',
          summary: 'Produtos de ponta a ponta para clientes no Brasil e na Europa, dos requisitos à infraestrutura.',
          bullets: [
            'SaaS ERP: 8 APIs NestJS + gateway, 2 frontends Next.js, Prisma, Azure Functions e CI/CD em três ambientes.',
            'Motor de recomendação com PySpark + Qdrant ligando candidatos a vagas.',
            'Módulo de faturamento integrado a provedor de pagamentos, rodando na Azure em toda a Europa.',
            'Sala imersiva para um parque de diversões: 7 microsserviços .NET, frontends React e 10 jogos em C# funcionando offline.',
          ],
          tags: ['NestJS', 'Next.js', '.NET', 'Azure', 'Docker', 'CI/CD'],
        },
      ],
    },
    projects: {
      kicker: '04 — Projetos',
      title: 'Coisas que',
      titleAccent: 'construí e entreguei.',
      items: [
        { title: 'Migração de varejo em escala', text: 'Camada completa de entrega e segurança para um grande varejista saindo da Cloudflare, replicada em ~1.000 aplicações com automação em Python.', tags: ['Edge', 'WAF', 'Python'] },
        { title: 'Agente de IA interno', text: 'Agente em TypeScript orquestrado com LangGraph, rastreado com LangSmith e conectado à API da Azion por um servidor MCP próprio.', tags: ['MCP', 'LangGraph', 'LLM'] },
        { title: 'Tradução de vídeos em 100+ idiomas', text: 'TCC: 4 APIs .NET, Next.js, RAG com a API da OpenAI e eventos Kafka no Azure Kubernetes Service.', tags: ['.NET', 'RAG', 'Kafka', 'AKS'] },
        { title: 'SaaS ERP de ponta a ponta', text: 'Arquitetura, 8 APIs NestJS, gateway, dois frontends Next.js e motor de matching com PySpark/Qdrant, na Europa e na América do Sul.', tags: ['NestJS', 'Qdrant', 'Azure'] },
        { title: 'Sala de jogos imersiva', text: '7 microsserviços .NET, portais em React e 10 jogos em C# em servidores on-premises que funcionam sem internet.', tags: ['.NET', 'React', 'C#'] },
        { title: 'Agente de IA de passagens', text: 'MCP integrado a APIs de companhias aéreas, monitoramento agendado de preços e alertas por e-mail.', tags: ['MCP', 'Agents', 'Cron'] },
      ],
    },
    stack: {
      kicker: '05 — Stack',
      title: 'Tecnologias com que',
      titleAccent: 'já trabalhei.',
      root: 'Stack do João',
      hint: 'Passe o mouse num galho para acendê-lo.',
      branches: ['Cloud', 'Edge & Segurança', 'Backend', 'Frontend & Mobile', 'Dados & DevOps', 'IA'],
    },
    edu: {
      title: 'Formação',
      items: [
        { title: 'Bacharelado em Sistemas de Informação', place: 'ESPM', year: '2024' },
        { title: 'Técnico em Automação Industrial', place: 'ETEC Martin Luther King', year: '2020' },
      ],
    },
    contact: {
      kicker: '06 — Contato',
      title: 'Vamos conversar',
      titleAccent: 'sobre o seu projeto.',
      text: 'Pré-vendas, arquitetura de soluções ou uma migração para o edge em pauta? Converso em português, inglês ou espanhol, em qualquer fuso horário.',
      email: 'Mande um e-mail',
      copied: 'Copiado!',
      copy: 'Copiar e-mail',
      footer: 'Desenhado e construído por João Lucas',
    },
  },
  es: {
    nav: { about: 'Sobre mí', languages: 'Idiomas', experience: 'Experiencia', projects: 'Proyectos', skills: 'Stack', contact: 'Contacto' },
    hero: {
      greetingSuffix: ', soy',
      name: 'João Lucas',
      role: 'Ingeniero de Soluciones · Edge Computing & Preventa',
      intro:
        'Lidero discovery técnico, RFPs, PoCs y workshops ejecutivos para cuentas enterprise en América Latina, y he migrado a producción configuraciones de CDN, WAF y seguridad a gran escala. En portugués, inglés y español.',
      ctaPrimary: 'Hablemos',
      location: 'São Paulo, Brasil',
      availability: 'Trabajando en toda LATAM, en cuatro idiomas',
      globeHint: 'Arrastra para girar',
      legendLatam: 'En persona en LATAM',
      legendEvents: 'Eventos y viajes de trabajo',
      legendEurope: 'Operaciones en Europa',
    },
    stats: [
      { value: '4,5', label: 'años entre desarrollo, arquitectura y preventa' },
      { value: '100+', label: 'empresas apoyadas con seguridad moderna y alta disponibilidad' },
      { value: '4', label: 'países de LATAM en persona' },
      { value: '4', label: 'idiomas' },
    ],
    about: {
      kicker: '01 — Sobre mí',
      title: 'Entre el código',
      titleAccent: 'y el cliente.',
      paragraphs: [
        'Soy Ingeniero de Soluciones en São Paulo, con 4,5 años entre desarrollo full stack, arquitectura de soluciones y preventa técnica. Hoy soy el punto focal de preventa en LATAM para cuentas enterprise en Azion, una plataforma de edge computing.',
        'Empecé construyendo APIs, frontends y pipelines de datos de punta a punta. Por eso, frente al cliente, puedo hablar de arquitectura y también poner manos a la obra: desde un script en Python que crea 1.000 aplicaciones hasta un cambio a producción de madrugada.',
        'Últimamente aplico IA al trabajo de ingeniería: agentes con LLM, servidores MCP, LangGraph y pipelines de RAG que le quitan tareas repetitivas al equipo.',
      ],
      badges: ['Edge · Seguridad', '4,5 años', 'PT · EN · ES · 日本語'],
      photoAlt: 'Foto de João Lucas',
      photoHint: 'Agrega tu foto en public/photo.jpg',
    },
    langs: {
      kicker: '02 — Idiomas',
      title: 'Un ingeniero,',
      titleAccent: 'cuatro idiomas.',
      subtitle: 'Hago discovery, workshops y reuniones ejecutivas en el idioma del cliente. Elige uno para escucharlo y ver dónde lo he usado.',
      levels: ['Nativo', 'Avanzado · C1', 'Intermedio', 'Básico · N5'],
      names: ['Portugués', 'Inglés', 'Español', 'Japonés'],
      notes: [
        'Lengua materna. Las mayores cuentas de Brasil, migraciones y cambios de madrugada.',
        'Idioma de trabajo global. Documentación, RFPs y reuniones con equipos de todo el mundo.',
        'Visitas presenciales en Perú, México, República Dominicana y Colombia.',
        'Lo estudio por gusto y disciplina. Todavía en hajimemashite.',
      ],
      listen: 'Escuchar',
      listening: 'Hablando…',
      noSpeech: 'Tu navegador no habla este idioma',
      places: 'Dónde',
    },
    exp: {
      kicker: '03 — Experiencia',
      title: 'Del código',
      titleAccent: 'a la mesa de negocios.',
      items: [
        {
          company: 'Azion Technologies',
          role: 'Ingeniero de Soluciones',
          period: 'Abr 2026 — Actual',
          summary: 'Punto focal de preventa en LATAM para cuentas enterprise, en una plataforma edge que compite con Cloudflare y Akamai.',
          bullets: [
            'Responsable técnico en el ciclo de ventas: discovery, propuestas de arquitectura, RFPs, PoCs y workshops, de la calificación al cierre.',
            'Punto focal de cuentas estratégicas en LATAM, apoyando renovaciones, expansiones y upsell.',
            'Diseño de estrategias de migración desde on-premises, cloud y CDNs competidoras hacia el edge.',
            'Capacitaciones y reuniones ejecutivas presenciales en Perú, México, República Dominicana y Colombia.',
          ],
          tags: ['Preventa', 'RFPs', 'PoCs', 'Edge', 'WAF', 'Zero Trust'],
        },
        {
          company: 'Azion Technologies',
          role: 'Arquitecto de Soluciones',
          period: 'Ago 2025 — Abr 2026',
          summary: 'Implementación práctica: diseño, configuración y migración a producción de edge, seguridad y observabilidad.',
          bullets: [
            'Lideré CDN, Firewall, WAF, Rate Limiting, Bot Manager y Geoblocking para uno de los mayores minoristas de Brasil, que venía de Cloudflare.',
            'Escalé la configuración a ~1.000 aplicaciones y creé una automatización en Python para generarlas en masa.',
            'Acompañé los cambios a producción, incluidas ventanas de madrugada.',
            'Lideré el equipo que creó un agente de IA interno (TypeScript, LangGraph, LangSmith y servidor MCP sobre la API de Azion).',
          ],
          tags: ['CDN', 'WAF', 'Python', 'MCP', 'LangGraph'],
        },
        {
          company: 'Khipo Consulting',
          role: 'Desarrollador Full Stack & Arquitecto de Soluciones',
          period: 'Jun 2022 — Ago 2025',
          summary: 'Productos de punta a punta para clientes en Brasil y Europa, de los requisitos a la infraestructura.',
          bullets: [
            'SaaS ERP: 8 APIs NestJS + gateway, 2 frontends Next.js, Prisma, Azure Functions y CI/CD en tres entornos.',
            'Motor de recomendación con PySpark + Qdrant que conecta candidatos con vacantes.',
            'Módulo de facturación integrado a un proveedor de pagos, desplegado en Azure en toda Europa.',
            'Sala inmersiva para un parque de diversiones: 7 microservicios .NET, frontends React y 10 juegos en C# que funcionan offline.',
          ],
          tags: ['NestJS', 'Next.js', '.NET', 'Azure', 'Docker', 'CI/CD'],
        },
      ],
    },
    projects: {
      kicker: '04 — Proyectos',
      title: 'Cosas que',
      titleAccent: 'construí y entregué.',
      items: [
        { title: 'Migración retail a escala', text: 'Capa completa de entrega y seguridad para un gran minorista que dejaba Cloudflare, replicada en ~1.000 aplicaciones con automatización en Python.', tags: ['Edge', 'WAF', 'Python'] },
        { title: 'Agente de IA interno', text: 'Agente en TypeScript orquestado con LangGraph, trazado con LangSmith y conectado a la API de Azion mediante un servidor MCP propio.', tags: ['MCP', 'LangGraph', 'LLM'] },
        { title: 'Traducción de videos a 100+ idiomas', text: 'Proyecto final: 4 APIs .NET, Next.js, RAG con la API de OpenAI y eventos Kafka en Azure Kubernetes Service.', tags: ['.NET', 'RAG', 'Kafka', 'AKS'] },
        { title: 'SaaS ERP de punta a punta', text: 'Arquitectura, 8 APIs NestJS, gateway, dos frontends Next.js y un motor de matching con PySpark/Qdrant, en Europa y Sudamérica.', tags: ['NestJS', 'Qdrant', 'Azure'] },
        { title: 'Sala de juegos inmersiva', text: '7 microservicios .NET, portales en React y 10 juegos en C# sobre servidores on-premises que funcionan sin internet.', tags: ['.NET', 'React', 'C#'] },
        { title: 'Agente de IA de vuelos', text: 'MCP integrado con APIs de aerolíneas, monitoreo programado de precios y alertas por e-mail.', tags: ['MCP', 'Agents', 'Cron'] },
      ],
    },
    stack: {
      kicker: '05 — Stack',
      title: 'Tecnologías con las que',
      titleAccent: 'he trabajado.',
      root: 'Stack de João',
      hint: 'Pasa el mouse por una rama para iluminarla.',
      branches: ['Cloud', 'Edge & Seguridad', 'Backend', 'Frontend & Mobile', 'Datos & DevOps', 'IA'],
    },
    edu: {
      title: 'Formación',
      items: [
        { title: 'Licenciatura en Sistemas de Información', place: 'ESPM', year: '2024' },
        { title: 'Técnico en Automatización Industrial', place: 'ETEC Martin Luther King', year: '2020' },
      ],
    },
    contact: {
      kicker: '06 — Contacto',
      title: 'Hablemos',
      titleAccent: 'de tu proyecto.',
      text: '¿Preventa, arquitectura de soluciones o una migración al edge en agenda? Converso en portugués, inglés o español, en cualquier zona horaria.',
      email: 'Escríbeme',
      copied: '¡Copiado!',
      copy: 'Copiar e-mail',
      footer: 'Diseñado y construido por João Lucas',
    },
  },
  ja: {
    nav: { about: 'プロフィール', languages: '言語', experience: '経歴', projects: 'プロジェクト', skills: 'Stack', contact: '連絡先' },
    hero: {
      greetingSuffix: '、',
      name: 'ジョアン・\u200bルーカスです',
      role: 'ソリューションエンジニア · エッジコンピューティング & プリセールス',
      intro:
        'ラテンアメリカのエンタープライズ顧客に向けて、技術ディスカバリー、RFP、PoC、エグゼクティブワークショップを担当しています。大規模な CDN・WAF・セキュリティ構成の本番移行も経験しています。ポルトガル語、英語、スペイン語で対応します。',
      ctaPrimary: 'お問い合わせ',
      location: 'ブラジル・サンパウロ',
      availability: 'ラテンアメリカ全域で、4つの言語で活動中',
      globeHint: 'ドラッグで回転',
      legendLatam: 'ラテンアメリカ現地訪問',
      legendEvents: 'イベント・出張',
      legendEurope: 'ヨーロッパでの業務',
    },
    stats: [
      { value: '4.5', label: '年の開発・アーキテクチャ・プリセールス経験' },
      { value: '100+', label: '社以上をモダンなセキュリティと高可用性で支援' },
      { value: '4', label: 'か国のラテンアメリカ現地訪問' },
      { value: '4', label: 'つの言語' },
    ],
    about: {
      kicker: '01 — プロフィール',
      title: 'コードと',
      titleAccent: 'お客様のあいだに。',
      paragraphs: [
        'サンパウロを拠点とするソリューションエンジニアです。フルスタック開発、ソリューションアーキテクチャ、技術プリセールスで4.5年の経験があります。現在はエッジコンピューティングプラットフォーム Azion で、ラテンアメリカのエンタープライズ顧客のプリセールス窓口を担当しています。',
        'API、フロントエンド、データパイプラインを一貫して開発するところからキャリアを始めました。だからこそ、お客様の前でアーキテクチャを語るだけでなく、手を動かすこともできます。1,000個のアプリケーションを作る Python スクリプトから、深夜の本番切り替えまで。',
        '最近はエンジニアリングに AI を活用しています。LLM エージェント、MCP サーバー、LangGraph、RAG パイプラインで、チームの繰り返し作業を減らしています。',
      ],
      badges: ['Edge · セキュリティ', '4.5年', 'PT · EN · ES · 日本語'],
      photoAlt: 'ジョアン・ルーカスの写真',
      photoHint: 'public/photo.jpg に写真を追加してください',
    },
    langs: {
      kicker: '02 — 言語',
      title: 'ひとりのエンジニア、',
      titleAccent: '四つの言語。',
      subtitle: 'ディスカバリー、ワークショップ、役員向けミーティングを顧客の言語で行います。言語を選ぶと、音声とその言語を使った場所が表示されます。',
      levels: ['ネイティブ', '上級 · C1', '中級', '初級 · N5'],
      names: ['ポルトガル語', '英語', 'スペイン語', '日本語'],
      notes: [
        '母語。ブラジル最大級の顧客、移行プロジェクト、深夜の切り替え作業。',
        'グローバルな仕事の言語。ドキュメント、RFP、世界中のチームとのミーティング。',
        'ペルー、メキシコ、ドミニカ共和国、コロンビアでの現地対応。',
        '趣味と自己鍛錬のために勉強中。まだ「はじめまして」の段階です。',
      ],
      listen: '聞く',
      listening: '再生中…',
      noSpeech: 'このブラウザはこの言語を読み上げられません',
      places: '場所',
    },
    exp: {
      kicker: '03 — 経歴',
      title: 'コードから',
      titleAccent: '商談の場まで。',
      items: [
        {
          company: 'Azion Technologies',
          role: 'ソリューションエンジニア',
          period: '2026年4月 — 現在',
          summary: 'Cloudflare や Akamai と競合するエッジプラットフォームで、ラテンアメリカのエンタープライズ顧客のプリセールス窓口を担当。',
          bullets: [
            '商談の技術責任者として、ディスカバリー、アーキテクチャ提案、RFP、PoC、ワークショップを案件化からクロージングまで担当。',
            'ラテンアメリカの戦略顧客の技術窓口として、更新・拡大・アップセルを支援。',
            'オンプレミス、クラウド、競合 CDN からエッジへの移行戦略を設計。',
            'ペルー、メキシコ、ドミニカ共和国、コロンビアで研修と役員向けセッションを実施。',
          ],
          tags: ['プリセールス', 'RFP', 'PoC', 'Edge', 'WAF', 'Zero Trust'],
        },
        {
          company: 'Azion Technologies',
          role: 'ソリューションアーキテクト',
          period: '2025年8月 — 2026年4月',
          summary: 'エッジ、セキュリティ、オブザーバビリティの設計・構成・本番移行を現場で担当。',
          bullets: [
            'Cloudflare から移行したブラジル最大級の小売企業向けに、CDN、Firewall、WAF、Rate Limiting、Bot Manager、Geoblocking を主導。',
            '構成を約1,000アプリケーションに展開し、一括作成のための Python 自動化を開発。',
            '深夜の移行ウィンドウを含む本番切り替えを支援。',
            '社内 AI エージェント（TypeScript、LangGraph、LangSmith、Azion API と連携する MCP サーバー）の開発チームを主導。',
          ],
          tags: ['CDN', 'WAF', 'Python', 'MCP', 'LangGraph'],
        },
        {
          company: 'Khipo Consulting',
          role: 'フルスタック開発者 & ソリューションアーキテクト',
          period: '2022年6月 — 2025年8月',
          summary: 'ブラジルとヨーロッパの顧客向けに、要件定義からインフラまで一貫して製品を開発。',
          bullets: [
            'SaaS ERP：NestJS API 8本 + ゲートウェイ、Next.js フロントエンド2つ、Prisma、Azure Functions、3環境の CI/CD。',
            'PySpark + Qdrant による求職者と求人のレコメンドエンジン。',
            '決済プロバイダーと連携した請求モジュールを、ヨーロッパ全域の Azure に展開。',
            'テーマパークの没入型ルーム：.NET マイクロサービス7本、React フロントエンド、オフラインで動く C# ゲーム10本。',
          ],
          tags: ['NestJS', 'Next.js', '.NET', 'Azure', 'Docker', 'CI/CD'],
        },
      ],
    },
    projects: {
      kicker: '04 — プロジェクト',
      title: '作って',
      titleAccent: '届けたもの。',
      items: [
        { title: '大規模な小売移行', text: 'Cloudflare から移行する大手小売企業向けの配信・セキュリティ基盤を、Python 自動化で約1,000アプリケーションに展開。', tags: ['Edge', 'WAF', 'Python'] },
        { title: '社内 AI エージェント', text: 'LangGraph でオーケストレーションし、LangSmith でトレースする TypeScript エージェント。独自の MCP サーバーで Azion API と連携。', tags: ['MCP', 'LangGraph', 'LLM'] },
        { title: '100以上の言語への動画翻訳', text: '卒業プロジェクト：.NET API 4本、Next.js、OpenAI API による RAG、Azure Kubernetes Service 上の Kafka イベント。', tags: ['.NET', 'RAG', 'Kafka', 'AKS'] },
        { title: 'SaaS ERP の一貫開発', text: 'アーキテクチャ、NestJS API 8本、ゲートウェイ、Next.js フロントエンド2つ、PySpark/Qdrant のマッチングエンジン。ヨーロッパと南米で稼働。', tags: ['NestJS', 'Qdrant', 'Azure'] },
        { title: '没入型ゲームルーム', text: '.NET マイクロサービス7本、React ポータル、インターネットなしでも動くオンプレミスサーバー上の C# ゲーム10本。', tags: ['.NET', 'React', 'C#'] },
        { title: 'AI 航空券検索エージェント', text: '航空会社 API と連携する MCP、定期的な価格監視、最安値のメール通知。', tags: ['MCP', 'Agents', 'Cron'] },
      ],
    },
    stack: {
      kicker: '05 — スタック',
      title: 'これまで使ってきた',
      titleAccent: '技術。',
      root: 'João のスタック',
      hint: '枝にカーソルを合わせると光ります。',
      branches: ['クラウド', 'エッジ & セキュリティ', 'バックエンド', 'フロントエンド & モバイル', 'データ & DevOps', 'AI'],
    },
    edu: {
      title: '学歴',
      items: [
        { title: '情報システム学士', place: 'ESPM', year: '2024' },
        { title: '産業オートメーション技術課程', place: 'ETEC Martin Luther King', year: '2020' },
      ],
    },
    contact: {
      kicker: '06 — 連絡先',
      title: 'お気軽に',
      titleAccent: 'ご相談ください。',
      text: 'プリセールス、ソリューションアーキテクチャ、エッジへの移行のご相談はありますか？ポルトガル語、英語、スペイン語で、どのタイムゾーンでも対応します。',
      email: 'メールを送る',
      copied: 'コピーしました！',
      copy: 'メールをコピー',
      footer: 'デザイン・開発：ジョアン・ルーカス',
    },
  },
}
