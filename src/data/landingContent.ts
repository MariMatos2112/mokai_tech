import giovanaSouzaPhoto from '../assets/Team/Giovana-Souza.jpg'
import gustavoNobrePhoto from '../assets/Team/Gustavo-Nobre.png'
import jessicaSilvaPhoto from '../assets/Team/Jessica-Silva.jpg'
import lucasMagalhaesPhoto from '../assets/Team/Lucas Magalhães.jpg'
import marianneMatosPhoto from '../assets/Team/Marianne-Matos.jpg'
import vitoryaGuimaraesPhoto from '../assets/Team/Vitorya-Guimarães.jpg'
import unimontesLogo from '../assets/companies/unimontes.png'
import workstoryLogo from '../assets/companies/workstory.png'
import meijunLogo from '../assets/companies/meijun.png'
import qibitLogo from '../assets/companies/qibit.png'
import ethicsNetLogo from '../assets/companies/ethicsnet.png'
import dhemaxLogo from '../assets/companies/dhemax.png'
import novoNordiskLogo from '../assets/companies/novo-nordisk.png'
import avantiLogo from '../assets/companies/avanti.png'

export type Locale = 'en' | 'pt-BR' | 'es'

export const supportedLocales: Locale[] = ['en', 'pt-BR', 'es']
export const defaultLocale: Locale = 'en'

export type NavItem = {
  label: string
  href: string
}

export type HeroMetric = {
  value: string
  label: string
}

export type CompanyPillar = {
  title: string
  description: string
}

export type DifferentialsItem = {
  title: string
  description: string
}

export type TechCategory = {
  name: string
  description: string
  technologies: string[]
}

export type TechGroup = {
  label: string
  technologies: string[]
}

export type MemberProject = {
  name: string
  summary: string
  impact: string
  stack: string[]
}

export type TeamMember = {
  name: string
  role: string
  avatar: string
  photoUrl?: string
  githubUrl?: string
  experience: string
  bio: string
  specialties: string[]
  primaryStack: string[]
  projects: MemberProject[]
}

export type CaseStudy = {
  title: string
  category: string
  context: string
  problem: string
  solution: string
  impact: string
  stack: string[]
}

export type CompanyLogo = {
  name: string
  logo: string
}

export type CultureValue = {
  title: string
  description: string
}

export type ProcessStep = {
  phase: string
  title: string
  description: string
}

export type Testimonial = {
  quote: string
  author: string
  role: string
  company: string
  placeholder: boolean
}

export type LandingCopy = {
  brandName: string
  brandSubline: string
  nav: NavItem[]
  headerAria: string
  headerCta: string
  languagesLabel: string
  languageOptions: Record<Locale, string>
  hero: {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    description: string
    primaryCta: string
    secondaryCta: string
    trustbar: string[]
    orbitTags: string[]
    cockpitTitle: string
    cockpitLabel: string
    cockpitValue: string
    metrics: HeroMetric[]
  }
  about: {
    eyebrow: string
    title: string
    description: string
    pillars: CompanyPillar[]
  }
  differentials: {
    eyebrow: string
    title: string
    description: string
    items: DifferentialsItem[]
  }
  stack: {
    eyebrow: string
    title: string
    description: string
    badge: string
    categories: TechCategory[]
    groups: TechGroup[]
  }
  team: {
    eyebrow: string
    title: string
    description: string
    specialtiesLabel: string
    primaryStackLabel: string
    members: TeamMember[]
  }
  projects: {
    eyebrow: string
    title: string
    description: string
    companiesLabel: string
    companies: CompanyLogo[]
    filters: string[]
    labels: {
      context: string
      problem: string
      solution: string
      impact: string
    }
    cases: CaseStudy[]
  }
  culture: {
    eyebrow: string
    title: string
    description: string
    values: CultureValue[]
  }
  process: {
    eyebrow: string
    title: string
    description: string
    steps: ProcessStep[]
  }
  testimonials: {
    eyebrow: string
    title: string
    description: string
    placeholderBadge: string
    items: Testimonial[]
  }
  cta: {
    eyebrow: string
    title: string
    description: string
    form: {
      name: string
      email: string
      context: string
      namePlaceholder: string
      emailPlaceholder: string
      contextPlaceholder: string
      button: string
    }
  }
  footer: {
    copy: string
    navTitle: string
    contactTitle: string
    email: string
    phone: string
    socials: NavItem[]
  }
}

export const landingContent: LandingCopy = {
    brandName: 'MokaiTech',
    brandSubline: 'Your vision, engineered with care',
    nav: [
      // { label: 'About', href: '#about' },
      { label: 'Culture', href: '#culture' },
      { label: 'Technology', href: '#stack' },
      { label: 'Team', href: '#team' },
      { label: 'Projects', href: '#cases' },
    ],
    headerAria: 'Main navigation',
    headerCta: 'Talk to MokaiTech',
    languagesLabel: 'Languages',
    languageOptions: {
      en: 'English',
      'pt-BR': 'Portuguese',
      es: 'Spanish',
    },
    hero: {
      eyebrow: 'Custom software for teams ready to scale with confidence',
      titleLine1: 'Your vision,',
      titleLine2: 'engineered with care',
      description:
        'We design and build tailored systems with a focused team, clear process, and quality you can trust.',
      primaryCta: 'Talk to MokaiTech',
      secondaryCta: 'Explore our work',
      trustbar: ['Tailor-made software', 'Scalable architecture', 'Dedicated delivery team'],
      orbitTags: ['Product engineering', 'Integrations & APIs', 'Cloud infrastructure', 'Process automation', 'Growth marketing', 'Performance campaigns'],
      cockpitTitle: 'How we work',
      cockpitLabel: 'Delivery flow',
      cockpitValue: 'Discovery, architecture, build, test, launch.',
      metrics: [
        { value: '6', label: 'specialists' },
        { value: '4+', label: 'companies served' },
        { value: '100%', label: 'custom builds' },
      ],
    },
    about: {
      eyebrow: 'About MokaiTech',
      title: 'Technology built with care, clarity, and accountability.',
      description:
        'We work as an extension of your team, aligning quickly and delivering with confidence.',
      pillars: [
        {
          title: 'Company summary',
          description:
            'A custom software studio delivering tailored systems through close, hands-on collaboration.',
        },
        {
          title: 'Mission',
          description: 'Solve real business problems with reliable software.',
        },
        {
          title: 'Vision',
          description: 'Be the long-term technology partner you can trust.',
        },
        {
          title: 'Value proposition',
          description: 'A full delivery team dedicated to your product.',
        },
      ],
    },
    differentials: {
      eyebrow: 'Differentials',
      title: 'A partner built for long-term delivery.',
      description:
        'Collaboration, craft, and consistency that clients feel in every release.',
      items: [
        {
          title: 'Full delivery team',
          description: 'A committed team covering discovery, build, and QA.',
        },
        {
          title: 'Truly custom software',
          description:
            'Built around your workflows, data, and outcomes.',
        },
        {
          title: 'Scalable architecture',
          description:
            'Designed to grow without costly rewrites.',
        },
        {
          title: 'System integrations',
          description:
            'APIs and platforms connected reliably.',
        },
        {
          title: 'Engineering quality',
          description: 'Fast delivery with standards that protect quality.',
        },
        {
          title: 'Long-term partnership',
          description: 'We stay close and protect the client experience.',
        },
      ],
    },
    stack: {
      eyebrow: 'Technology stack',
      title: 'Core technology for modern products',
      description:
        'We select tools that keep delivery fast, reliable, and easy to evolve',
      badge: 'Focus',
      categories: [
        {
          name: 'Frontend',
          description: 'Clean, fast interfaces designed to scale.',
          technologies: ['React', 'Next.js'],
        },
        {
          name: 'Backend',
          description: 'Secure services and APIs for business logic.',
          technologies: ['Node.js', 'Go', 'Python'],
        },
        {
          name: 'Mobile',
          description: 'Cross-platform apps connected to core systems.',
          technologies: ['Flutter'],
        },
        {
          name: 'Cloud',
          description: 'Reliable infrastructure for growth and uptime.',
          technologies: ['AWS'],
        },
        {
          name: 'Data',
          description: 'Modern data layers with strong consistency.',
          technologies: ['PostgreSQL', 'Prisma', 'Knex'],
        },
        {
          name: 'Marketing',
          description: 'Digital growth ops that support product adoption.',
          technologies: [
            'Social media',
            'Paid traffic',
            'SEO',
            'Content marketing',
            'Email marketing',
            'Brand strategy',
          ],
        },
      ],
      groups: [
        {
          label: 'Frameworks',
          technologies: ['Node.js', 'React', 'Angular', 'Nest.js', 'NestJS', 'Flutter', 'WordPress'],
        },
        {
          label: 'Programming languages',
          technologies: ['TypeScript', 'JavaScript', 'Dart', 'Python', 'Go'],
        },
        {
          label: 'Platforms & Databases',
          technologies: ['AWS', 'PostgreSQL', 'Prisma', 'MongoDB', 'Dynamo'],
        },
        {
          label: 'Libraries & UI',
          technologies: ['Express.js', 'Knex', 'Material UI', 'Ant Design', 'Tailwind CSS', 'Bootstrap'],
        },
      ],
    },
    team: {
      eyebrow: 'Team',
      title: 'A focused team with senior ownership',
      description:
        'Engineering, architecture, and delivery handled by one tight, accountable group',
      specialtiesLabel: 'Specialties',
      primaryStackLabel: 'Primary stack',
      members: [
        {
          name: 'Marianne Matos',
          avatar: 'MM',
          primaryStack: [
            'React',
            'Next.js',
            'TypeScript',
            'Tailwind CSS',
            'Node.js',
            'Go',
            'Python',
            'Flutter',
            'AWS',
            'PostgreSQL',
          ],
          photoUrl: marianneMatosPhoto,
          githubUrl: '',
          role: 'Founder and Senior Software Engineer',
          experience: 'Leads delivery with a hands-on, human approach',
          bio: 'Guides strategy and stays close to the work to keep every detail aligned',
          specialties: ['Clear communication', 'Reliable delivery', 'Long-term partnership'],
          projects: [
            {
              name: 'Internal corporate system',
              summary: 'Led the planning and build of a custom internal system designed around real workflows',
              impact: 'Brought clarity and consistency from first idea to launch',
              stack: ['React', 'Go'],
            },
            {
              name: 'Dhemax electromobility platform',
              summary: 'Helped build the service layer that connects devices to the business platform',
              impact: 'Enabled more reliable operations as the platform grew',
              stack: ['Nest.js', 'Go', 'IoT Services'],
            },
          ],
        },
        {
          name: 'Gustavo Nobre',
          avatar: 'GN',
          primaryStack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Nest.js', 'Python', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'Knex'],
          photoUrl: gustavoNobrePhoto,
          githubUrl: '',
          role: 'Software Engineer',
          experience: 'Builds dependable systems that are easy to grow',
          bio: 'Keeps the product stable, fast, and simple to evolve',
          specialties: ['System reliability', 'Clean foundations', 'Data clarity'],
          projects: [
            {
              name: 'Internal corporate system',
              summary: 'Helped shape a tailored internal system that reflects real operations',
              impact: 'Made daily processes easier to manage and scale',
              stack: ['React', 'Go'],
            },
          ],
        },
        {
          name: 'Jessica Silva',
          avatar: 'JS',
          primaryStack: ['AWS', 'QA', 'Infrastructure', 'Cloud Operations'],
          photoUrl: jessicaSilvaPhoto,
          githubUrl: '',
          role: 'Infrastructure and QA',
          experience: 'Keeps releases stable and predictable',
          bio: 'Protects quality and makes sure launches go smoothly',
          specialties: ['Release confidence', 'Quality checks', 'Operational stability'],
          projects: [
            {
              name: 'Infrastructure and QA operations',
              summary: 'Sets up release flows and quality checkpoints for each delivery',
              impact: 'Reduced risk and kept launches consistent',
              stack: ['AWS', 'QA', 'Infrastructure'],
            },
          ],
        },
        {
          name: 'Giovana Souza',
          avatar: 'GS',
          primaryStack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'WordPress'],
          photoUrl: giovanaSouzaPhoto,
          githubUrl: '',
          role: 'Developer',
          experience: 'Creates interfaces that feel clear and easy to use',
          bio: 'Turns complex workflows into simple, friendly screens',
          specialties: ['User-friendly UI', 'Interface clarity', 'Product collaboration'],
          projects: [
          ],
        },
        {
          name: 'Lucas Magalhaes',
          avatar: 'LM',
          primaryStack: ['Nest.js', 'Go', 'React', 'WordPress'],
          photoUrl: lucasMagalhaesPhoto,
          githubUrl: '',
          role: 'Developer',
          experience: 'Connects the pieces behind the scenes and on screen',
          bio: 'Delivers features that are reliable and easy to maintain',
          specialties: ['Practical solutions', 'Solid integrations', 'Clear delivery'],
          projects: [
            {
              name: 'Service implementation',
              summary: 'Built service connections that keep business flows running smoothly',
              impact: 'Improved day-to-day reliability for teams',
              stack: ['Go', 'Node.js'],
            },
          ],
        },
        {
          name: 'Vitorya Guimaraes',
          avatar: 'VG',
          primaryStack: ['Traffic Management', 'Paid Media', 'Campaign Strategy'],
          photoUrl: vitoryaGuimaraesPhoto,
          githubUrl: '',
          role: 'Marketing and Traffic',
          experience: 'Turns attention into real leads',
          bio: 'Runs campaigns that are simple to track and easy to trust',
          specialties: ['Lead generation', 'Campaign focus', 'Clear reporting'],
          projects: [
            {
              name: 'Marketing and traffic operations',
              summary: 'Planned and ran campaigns for visibility and steady lead flow',
              impact: 'Improved reach while keeping costs under control',
              stack: ['Paid Media', 'Traffic Management'],
            },
          ],
        },
      ],
    },
  projects: {
    eyebrow: 'Projects',
    title: 'Proven experience across these companies',
    description:
      'A quick look at the companies where our team has already delivered',
    companiesLabel: 'Company',
    companies: [
      { name: 'Unimontes', logo: unimontesLogo },
      { name: 'QiBit', logo: qibitLogo },
      { name: 'Meijun', logo: meijunLogo },
      { name: 'Novo Nordisk', logo: novoNordiskLogo },
      { name: 'Dhemax', logo: dhemaxLogo },
      { name: 'Ethics Net', logo: ethicsNetLogo },
      { name: 'Workstory', logo: workstoryLogo },
      { name: 'Aviacao Avanti', logo: avantiLogo },
    ],
    filters: ['All', 'Internal systems', 'IoT services', 'Business systems'],
    labels: {
      context: 'Context',
      problem: 'Problem',
      solution: 'Solution',
        impact: 'Impact',
      },
      cases: [
        {
          title: 'Internal corporate system',
          category: 'Internal systems',
          context: 'A company needed a single internal platform for daily operations.',
          problem: 'Manual workflows slowed teams and limited scale.',
          solution: 'We built a custom system aligned to their real processes.',
          impact: 'Operations became more organized and easier to scale.',
          stack: ['React', 'Go'],
        },
        {
          title: 'Dhemax electromobility platform',
          category: 'IoT services',
          context: 'Backend services for an IoT electromobility platform.',
          problem: 'Needed reliable layers for device communication and business rules.',
          solution: 'Built IoT-ready services in Nest.js and Go.',
          impact: 'A stronger backend foundation for connected operations.',
          stack: ['Nest.js', 'Go', 'IoT Services'],
        },
        {
          title: 'Meijun business platform',
          category: 'Business systems',
          context: '',
          problem: '',
          solution: '',
          impact: '',
          stack: [],
        },
        {
          title: 'Enali operational system',
          category: 'Business systems',
          context: '',
          problem: '',
          solution: '',
          impact: '',
          stack: [],
        },
        {
          title: 'Adunimontes management platform',
          category: 'Business systems',
          context: '',
          problem: '',
          solution: '',
          impact: '',
          stack: [],
        },
      ],
    },
    culture: {
      eyebrow: 'Culture',
      title: 'People-first delivery, built into every project.',
      description:
        'We bring a human approach to every partnership and stay close to support whatever you need!',
      values: [
        {
          title: 'Collaboration',
          description:
            'We work as one team with you, not a distant vendor. You will have clear communication, fast alignment, and decisions made together.',
        },
        {
          title: 'Technical quality',
          description:
            'We care about the details so you can trust the delivery. Clean architecture and thoughtful reviews keep your software reliable and easy to grow.',
        },
        {
          title: 'Continuous learning',
          description:
            'We learn quickly and apply it right away. Each delivery brings new insights that make the next one smoother and faster for you.',
        },
        {
          title: 'Responsibility',
          description:
            'We take ownership of outcomes and stay available for whatever you need. We protect timelines, quality, and the experience your users rely on.',
        },
      ],
    },
    process: {
      eyebrow: 'Process',
      title: 'A clear delivery flow.',
      description:
        'A structured path that keeps speed and quality aligned.',
      steps: [
        {
          phase: '01',
          title: 'Discovery',
          description: 'Align on goals, context, and success.',
        },
        {
          phase: '02',
          title: 'Architecture',
          description:
            'Define structure, integrations, and scalability.',
        },
        {
          phase: '03',
          title: 'Development',
          description: 'Build fast with quality guardrails.',
        },
        {
          phase: '04',
          title: 'QA',
          description:
            'Validate behavior and quality before release.',
        },
        {
          phase: '05',
          title: 'Deployment',
          description: 'Launch with stability and confidence.',
        },
        {
          phase: '06',
          title: 'Evolution',
          description:
            'Iterate as needs evolve.',
        },
      ],
    },
    testimonials: {
      eyebrow: '',
      title: '',
      description: '',
      placeholderBadge: '',
      items: [],
    },
    cta: {
      eyebrow: 'Contact',
      title: 'Want to start working with us?',
      description:
        'Share your context and we’ll outline the best path forward.',
      form: {
        name: 'Name',
        email: 'Email',
        context: 'Context',
        namePlaceholder: 'Your name',
        emailPlaceholder: 'you@company.com',
        contextPlaceholder: 'Briefly describe your project.',
        button: 'Send request',
      },
    },
    footer: {
      copy: 'MokaiTech - Your vision, engineered with care',
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      email: 'contato@mocaitech.com',
      phone: '(to be defined)',
      socials: [
        { label: 'LinkedIn', href: '#top' },
        { label: 'Instagram', href: '#top' },
        { label: 'GitHub', href: '#top' },
      ],
    },
}

export const baseLandingContent: LandingCopy = landingContent
const landingContentPtBr: LandingCopy = {
  ...landingContent,
  brandSubline: 'Tecnologia inteligente, feita com cuidado',
  nav: [
    { label: 'Sobre', href: '#about' },
    { label: 'Cultura', href: '#culture' },
    { label: 'Tecnologia', href: '#stack' },
    { label: 'Time', href: '#team' },
    { label: 'Projetos', href: '#cases' },
  ],
  headerAria: 'Navegação principal',
  headerCta: 'Fale com a MokaiTech',
  languagesLabel: 'Idiomas',
  languageOptions: {
    en: 'English',
    'pt-BR': 'Português',
    es: 'Español',
  },
  hero: {
    ...landingContent.hero,
    eyebrow: 'Software sob medida para times que querem crescer com tecnologia',
    titleLine1: 'Tecnologia inteligente,',
    titleLine2: 'feita com cuidado.',
    description:
      'Um time apaixonado entregando sistemas sob medida com cuidado, velocidade e qualidade.',
    primaryCta: 'Fale com a MokaiTech',
    secondaryCta: 'Ver nossos projetos',
    trustbar: ['Software sob medida', 'Arquitetura escalável', 'Time completo'],
    orbitTags: ['Engenharia de produto', 'Integrações e APIs', 'Infraestrutura cloud', 'Automação de processos'],
    cockpitTitle: 'Como trabalhamos',
    cockpitLabel: 'Fluxo de entrega',
    cockpitValue: 'Descoberta, arquitetura, build, QA, lançamento.',
    metrics: [
      { value: '6', label: 'especialistas' },
      { value: '4+', label: 'empresas atendidas' },
      { value: '100%', label: 'projetos sob medida' },
    ],
  },
  about: {
    eyebrow: 'Sobre a MokaiTech',
    title: 'Tecnologia feita com cuidado, clareza e responsabilidade.',
    description:
      'Trabalhamos como um só time com nossos clientes, garantindo a melhor experiência.',
    pillars: [
      {
        title: 'Resumo da empresa',
        description:
          'Estúdio de software sob medida com colaboração próxima.',
      },
      { title: 'Missão', description: 'Resolver problemas reais com software.' },
      { title: 'Visão', description: 'Ser um parceiro de tecnologia confiável no longo prazo.' },
      { title: 'Proposta de valor', description: 'Time completo dedicado ao seu produto.' },
    ],
  },
  differentials: {
    eyebrow: 'Diferenciais',
    title: 'Um parceiro preparado para longo prazo.',
    description:
      'Paixão, colaboração e qualidade presentes em cada entrega.',
    items: [
      {
        title: 'Time completo de entrega',
        description:
          'Um time comprometido do início ao QA.',
      },
      {
        title: 'Software realmente sob medida',
        description:
          'Construído em torno dos seus fluxos, dados e objetivos.',
      },
      {
        title: 'Arquitetura escalável',
        description:
          'Pensada para crescer sem retrabalho.',
      },
      {
        title: 'Integrações de sistemas',
        description:
          'APIs e sistemas conectados com confiabilidade.',
      },
      {
        title: 'Qualidade de engenharia',
        description:
          'Velocidade com padrões que garantem qualidade.',
      },
      {
        title: 'Parceria de longo prazo',
        description:
          'Seguimos próximos para proteger a experiência.',
      },
    ],
  },
  stack: {
    eyebrow: 'Stack de tecnologia',
    title: 'Tecnologia essencial para produtos modernos.',
    description:
      'Ferramentas escolhidas para entregas rápidas e sustentáveis.',
    badge: 'Foco',
    categories: [
      { name: 'Frontend', description: 'Interfaces claras e rápidas.', technologies: ['React', 'Next.js'] },
      { name: 'Backend', description: 'Serviços seguros e escaláveis.', technologies: ['Node.js', 'Go', 'Python'] },
      { name: 'Mobile', description: 'Apps multiplataforma conectados.', technologies: ['Flutter'] },
      { name: 'Cloud', description: 'Infraestrutura confiável para crescimento.', technologies: ['AWS'] },
      { name: 'Dados', description: 'Camadas de dados modernas e consistentes.', technologies: ['PostgreSQL', 'Prisma', 'Knex'] },
      {
        name: 'Marketing',
        description: 'Operações digitais que apoiam a adoção do produto.',
        technologies: ['Social media', 'Paid traffic', 'SEO', 'Content marketing', 'Email marketing', 'Brand strategy'],
      },
    ],
    groups: [
      {
        label: 'Frameworks',
        technologies: ['Node.js', 'React', 'Angular', 'Nest.js', 'NestJS', 'Flutter', 'WordPress'],
      },
      {
        label: 'Linguagens de programação',
        technologies: ['TypeScript', 'JavaScript', 'Dart', 'Python', 'Go'],
      },
      {
        label: 'Plataformas e bancos',
        technologies: ['AWS', 'PostgreSQL', 'Prisma', 'MongoDB', 'Dynamo'],
      },
      {
        label: 'Bibliotecas e UI',
        technologies: ['Express.js', 'Knex', 'Material UI', 'Ant Design', 'Tailwind CSS', 'Bootstrap'],
      },
    ],
  },
  team: {
    eyebrow: 'Time',
    title: 'Um time focado com senioridade e responsabilidade',
    description:
      'Engenharia, arquitetura e entrega no mesmo time',
    specialtiesLabel: 'Especialidades',
    primaryStackLabel: 'Stack principal',
    members: [
      {
        ...landingContent.team.members[0],
        role: 'Fundadora e Engenheira de Software Sênior',
        experience: 'Lidera a entrega com proximidade e cuidado',
        bio: 'Define a estratégia e acompanha o trabalho de ponta a ponta',
        specialties: ['Comunicação clara', 'Entrega confiável', 'Parceria de longo prazo'],
        projects: [
          {
            name: 'Sistema corporativo interno',
            summary: 'Liderou o planejamento e a entrega de um sistema interno alinhado às rotinas reais',
            impact: 'Garantiu consistência do início ao lançamento',
            stack: ['React', 'Go'],
          },
          {
            name: 'Plataforma de eletromobilidade Dhemax',
            summary: 'Apoiou a construção dos serviços que conectam dispositivos à plataforma',
            impact: 'Melhorou a confiabilidade conforme a operação cresceu',
            stack: ['Nest.js', 'Go', 'IoT Services'],
          },
        ],
      },
      {
        ...landingContent.team.members[1],
        role: 'Engenheiro de Software',
        experience: 'Constrói sistemas estáveis e fáceis de evoluir',
        bio: 'Mantém a base sólida e simples de manter',
        specialties: ['Confiabilidade', 'Base limpa', 'Dados claros'],
        projects: [
          {
            name: 'Sistema corporativo interno',
            summary: 'Ajudou a criar um sistema interno alinhado ao dia a dia do time',
            impact: 'Deixou os processos mais organizados e fáceis de escalar',
            stack: ['React', 'Go'],
          },
        ],
      },
      {
        ...landingContent.team.members[2],
        role: 'Infraestrutura e QA',
        experience: 'Garante entregas estáveis e seguras',
        bio: 'Cuida da qualidade para cada lançamento sair sem surpresas',
        specialties: ['Qualidade', 'Estabilidade', 'Confiança no lançamento'],
        projects: [
          {
            name: 'Operações de infraestrutura e QA',
            summary: 'Montou fluxos de entrega e validação para cada projeto',
            impact: 'Reduziu riscos e manteve padrões consistentes',
            stack: ['AWS', 'QA', 'Infrastructure'],
          },
        ],
      },
      {
        ...landingContent.team.members[3],
        role: 'Desenvolvedora',
        experience: 'Cria interfaces simples e agradáveis de usar',
        bio: 'Transforma processos complexos em telas claras',
        specialties: ['Interface amigável', 'Clareza visual', 'Colaboração com produto'],
      },
      {
        ...landingContent.team.members[4],
        role: 'Desenvolvedor',
        experience: 'Conecta o que acontece por trás com a experiência na tela',
        bio: 'Entrega soluções confiáveis e fáceis de manter',
        specialties: ['Soluções práticas', 'Integrações sólidas', 'Entrega clara'],
        projects: [
          {
            name: 'Implementação de serviços',
            summary: 'Criou integrações que mantêm os fluxos críticos funcionando',
            impact: 'Melhorou a confiabilidade no dia a dia',
            stack: ['Go', 'Node.js'],
          },
        ],
      },
      {
        ...landingContent.team.members[5],
        role: 'Marketing e Tráfego',
        experience: 'Transforma visibilidade em resultados',
        bio: 'Coordena campanhas com metas claras e acompanhamento simples',
        specialties: ['Geração de leads', 'Foco em resultados', 'Relatórios claros'],
        projects: [
          {
            name: 'Operações de marketing e tráfego',
            summary: 'Planejou e executou campanhas para visibilidade e aquisição',
            impact: 'Melhorou o alcance e manteve custos controlados',
            stack: ['Paid Media', 'Traffic Management'],
          },
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Projetos',
    title: 'Experiência comprovada nestas empresas',
    description:
      'Uma visão rápida das empresas onde nosso time já entregou',
    companiesLabel: 'Empresa',
    companies: [
      { name: 'Unimontes', logo: unimontesLogo },
      { name: 'QiBit', logo: qibitLogo },
      { name: 'Meijun', logo: meijunLogo },
      { name: 'Novo Nordisk', logo: novoNordiskLogo },
      { name: 'Dhemax', logo: dhemaxLogo },
      { name: 'Ethics Net', logo: ethicsNetLogo },
      { name: 'Workstory', logo: workstoryLogo },
      { name: 'Aviacao Avanti', logo: avantiLogo },
    ],
    filters: ['Todos', 'Sistemas internos', 'Serviços IoT', 'Sistemas de negócio'],
    labels: { context: 'Contexto', problem: 'Problema', solution: 'Solução', impact: 'Impacto' },
    cases: [
      {
        title: 'Sistema corporativo interno',
        category: 'Sistemas internos',
        context: 'Uma empresa precisava de uma plataforma interna única para operações diárias.',
        problem: 'Fluxos manuais desaceleravam equipes e limitavam escala.',
        solution: 'Construímos um sistema sob medida alinhado aos processos reais.',
        impact: 'Operações mais organizadas e fáceis de escalar.',
        stack: ['React', 'Go'],
      },
      {
        title: 'Plataforma de eletromobilidade Dhemax',
        category: 'Serviços IoT',
        context: 'Serviços backend para uma plataforma IoT de eletromobilidade.',
        problem: 'Era necessário garantir camadas confiáveis para comunicação e regras.',
        solution: 'Criamos serviços IoT em Nest.js e Go.',
        impact: 'Base backend mais forte para operações conectadas.',
        stack: ['Nest.js', 'Go', 'IoT Services'],
      },
      { title: 'Plataforma de negócios Meijun', category: 'Sistemas de negócio', context: '', problem: '', solution: '', impact: '', stack: [] },
      { title: 'Sistema operacional Enali', category: 'Sistemas de negócio', context: '', problem: '', solution: '', impact: '', stack: [] },
      { title: 'Plataforma de gestão Adunimontes', category: 'Sistemas de negócio', context: '', problem: '', solution: '', impact: '', stack: [] },
    ],
  },
  culture: {
    eyebrow: 'Cultura',
    title: 'Como trabalhamos faz parte do produto.',
    description:
      'Paixão, ownership e trabalho em equipe guiam cada entrega.',
    values: [
      { title: 'Colaboração', description: 'Atuamos como um só time com o cliente.' },
      { title: 'Qualidade técnica', description: 'Qualidade é prioridade em cada entrega.' },
      { title: 'Aprendizado contínuo', description: 'Aprendemos rápido para entregar melhor.' },
      { title: 'Responsabilidade', description: 'Assumimos resultados e experiência.' },
    ],
  },
  process: {
    eyebrow: 'Processo',
    title: 'Um fluxo claro de entrega.',
    description:
      'Caminho estruturado alinhado à velocidade e qualidade.',
    steps: [
      { phase: '01', title: 'Descoberta', description: 'Alineamos objetivos, contexto e sucesso.' },
      { phase: '02', title: 'Arquitetura', description: 'Definimos estrutura, integrações e escala.' },
      { phase: '03', title: 'Desenvolvimento', description: 'Construímos rápido com qualidade.' },
      { phase: '04', title: 'QA', description: 'Validamos antes do release.' },
      { phase: '05', title: 'Deploy', description: 'Lançamos com estabilidade e confiança.' },
      { phase: '06', title: 'Evolução', description: 'Evoluímos conforme as necessidades mudam.' },
    ],
  },
  cta: {
    eyebrow: 'Contato',
    title: 'Quer começar a trabalhar com a gente?',
    description:
      'Compartilhe seu contexto e definimos o melhor caminho.',
    form: {
      name: 'Nome',
      email: 'Email',
      context: 'Contexto',
      namePlaceholder: 'Seu nome',
      emailPlaceholder: 'voce@empresa.com',
      contextPlaceholder: 'Descreva brevemente seu projeto.',
      button: 'Enviar pedido',
    },
  },
  footer: {
    ...landingContent.footer,
    copy: 'MokaiTech - Tecnologia inteligente, feita com cuidado',
    navTitle: 'Navegação',
    contactTitle: 'Contato',
    phone: '(a definir)',
  },
}

const landingContentEs: LandingCopy = {
  ...landingContent,
  brandSubline: 'Tecnología inteligente, hecha con cuidado',
  nav: [
    { label: 'Sobre nosotros', href: '#about' },
    { label: 'Cultura', href: '#culture' },
    { label: 'Tecnología', href: '#stack' },
    { label: 'Equipo', href: '#team' },
    { label: 'Proyectos', href: '#cases' },
  ],
  headerAria: 'Navegación principal',
  headerCta: 'Habla con MokaiTech',
  languagesLabel: 'Idiomas',
  languageOptions: {
    en: 'English',
    'pt-BR': 'Português',
    es: 'Español',
  },
  hero: {
    ...landingContent.hero,
    eyebrow: 'Software a medida para equipos que quieren crecer con tecnología',
    titleLine1: 'Tecnología inteligente,',
    titleLine2: 'hecha con cuidado.',
    description:
      'Un equipo apasionado entregando sistemas a medida con cuidado, velocidad y calidad.',
    primaryCta: 'Habla con MokaiTech',
    secondaryCta: 'Ver nuestros proyectos',
    trustbar: ['Software a medida', 'Arquitectura escalable', 'Equipo completo'],
    orbitTags: ['Ingeniería de producto', 'Integraciones y APIs', 'Infraestructura cloud', 'Automatización de procesos'],
    cockpitTitle: 'Como trabajamos',
    cockpitLabel: 'Flujo de entrega',
    cockpitValue: 'Descubrimiento, arquitectura, build, QA, lanzamiento.',
    metrics: [
      { value: '6', label: 'especialistas' },
      { value: '4+', label: 'empresas atendidas' },
      { value: '100%', label: 'proyectos a medida' },
    ],
  },
  about: {
    eyebrow: 'Sobre MokaiTech',
    title: 'Tecnología hecha con cuidado, claridad y responsabilidad.',
    description:
      'Trabajamos como un solo equipo con nuestros clientes para asegurar la mejor experiencia.',
    pillars: [
      {
        title: 'Resumen de la empresa',
        description:
          'Estudio de software a medida con colaboración cercana.',
      },
      { title: 'Misión', description: 'Resolver problemas reales con software.' },
      { title: 'Visión', description: 'Ser un socio tecnológico confiable a largo plazo.' },
      { title: 'Propuesta de valor', description: 'Equipo completo dedicado a tu producto.' },
    ],
  },
  differentials: {
    eyebrow: 'Diferenciales',
    title: 'Un socio preparado para el largo plazo.',
    description:
      'Pasión, colaboración y calidad presentes en cada entrega.',
    items: [
      { title: 'Equipo completo de entrega', description: 'Un equipo comprometido de inicio a QA.' },
      { title: 'Software realmente a medida', description: 'Construido alrededor de tus flujos, datos y objetivos.' },
      { title: 'Arquitectura escalable', description: 'Pensada para crecer sin retrabajo.' },
      { title: 'Integraciones de sistemas', description: 'APIs y sistemas conectados con confiabilidad.' },
      { title: 'Calidad de ingeniería', description: 'Velocidad con estándares que garantizan calidad.' },
      { title: 'Asociación a largo plazo', description: 'Seguimos cerca para cuidar la experiencia.' },
    ],
  },
  stack: {
    eyebrow: 'Stack tecnológico',
    title: 'Tecnología esencial para productos modernos.',
    description:
      'Herramientas elegidas para entregas rápidas y sostenibles.',
    badge: 'Foco',
    categories: [
      { name: 'Frontend', description: 'Interfaces claras y rápidas.', technologies: ['React', 'Next.js'] },
      { name: 'Backend', description: 'Servicios seguros y escalables.', technologies: ['Node.js', 'Go', 'Python'] },
      { name: 'Mobile', description: 'Apps multiplataforma conectadas.', technologies: ['Flutter'] },
      { name: 'Cloud', description: 'Infraestructura confiable para crecer.', technologies: ['AWS'] },
      { name: 'Datos', description: 'Capas de datos modernas y consistentes.', technologies: ['PostgreSQL', 'Prisma', 'Knex'] },
      {
        name: 'Marketing',
        description: 'Operaciones digitales que apoyan la adopción del producto.',
        technologies: ['Social media', 'Paid traffic', 'SEO', 'Content marketing', 'Email marketing', 'Brand strategy'],
      },
    ],
    groups: [
      {
        label: 'Frameworks',
        technologies: ['Node.js', 'React', 'Angular', 'Nest.js', 'NestJS', 'Flutter', 'WordPress'],
      },
      {
        label: 'Lenguajes de programación',
        technologies: ['TypeScript', 'JavaScript', 'Dart', 'Python', 'Go'],
      },
      {
        label: 'Plataformas y bases de datos',
        technologies: ['AWS', 'PostgreSQL', 'Prisma', 'MongoDB', 'Dynamo'],
      },
      {
        label: 'Bibliotecas y UI',
        technologies: ['Express.js', 'Knex', 'Material UI', 'Ant Design', 'Tailwind CSS', 'Bootstrap'],
      },
    ],
  },
  team: {
    eyebrow: 'Equipo',
    title: 'Un equipo enfocado con senioridad y responsabilidad',
    description:
      'Ingeniería, arquitectura y entrega en un solo equipo',
    specialtiesLabel: 'Especialidades',
    primaryStackLabel: 'Stack principal',
    members: [
      {
        ...landingContent.team.members[0],
        role: 'Fundadora e Ingeniera de Software Senior',
        experience: 'Lidera la entrega con cercanía y cuidado',
        bio: 'Define la estrategia y acompaña el trabajo de principio a fin',
        specialties: ['Comunicación clara', 'Entrega confiable', 'Relación a largo plazo'],
        projects: [
          {
            name: 'Sistema corporativo interno',
            summary: 'Lideró la planificación y entrega de un sistema interno alineado a los procesos reales',
            impact: 'Aseguró consistencia desde la idea hasta el lanzamiento',
            stack: ['React', 'Go'],
          },
          {
            name: 'Plataforma de electromovilidad Dhemax',
            summary: 'Apoyó la construcción de servicios que conectan dispositivos con la plataforma',
            impact: 'Mejoró la confiabilidad a medida que la operación creció',
            stack: ['Nest.js', 'Go', 'IoT Services'],
          },
        ],
      },
      {
        ...landingContent.team.members[1],
        role: 'Ingeniero de Software',
        experience: 'Construye sistemas estables y fáciles de evolucionar',
        bio: 'Mantiene la base sólida y simple de mantener',
        specialties: ['Confiabilidad', 'Base clara', 'Datos ordenados'],
        projects: [
          {
            name: 'Sistema corporativo interno',
            summary: 'Ayudó a crear un sistema interno alineado al día a día del equipo',
            impact: 'Hizo los procesos más organizados y escalables',
            stack: ['React', 'Go'],
          },
        ],
      },
      {
        ...landingContent.team.members[2],
        role: 'Infraestructura y QA',
        experience: 'Asegura entregas estables y seguras',
        bio: 'Cuida la calidad para que cada lanzamiento salga bien',
        specialties: ['Calidad', 'Estabilidad', 'Confianza en el lanzamiento'],
        projects: [
          {
            name: 'Operaciones de infraestructura y QA',
            summary: 'Configuró flujos de entrega y validación para cada proyecto',
            impact: 'Redujo riesgos y mantuvo estándares consistentes',
            stack: ['AWS', 'QA', 'Infrastructure'],
          },
        ],
      },
      {
        ...landingContent.team.members[3],
        role: 'Desarrolladora',
        experience: 'Crea interfaces claras y fáciles de usar',
        bio: 'Convierte procesos complejos en pantallas simples',
        specialties: ['Interfaz amigable', 'Claridad visual', 'Colaboración con producto'],
      },
      {
        ...landingContent.team.members[4],
        role: 'Desarrollador',
        experience: 'Conecta lo que pasa detrás con la experiencia en pantalla',
        bio: 'Entrega soluciones confiables y fáciles de mantener',
        specialties: ['Soluciones prácticas', 'Integraciones sólidas', 'Entrega clara'],
        projects: [
          {
            name: 'Implementación de servicios',
            summary: 'Creó integraciones que mantienen los flujos críticos funcionando',
            impact: 'Mejoró la confiabilidad en el día a día',
            stack: ['Go', 'Node.js'],
          },
        ],
      },
      {
        ...landingContent.team.members[5],
        role: 'Marketing y Tráfico',
        experience: 'Convierte visibilidad en resultados',
        bio: 'Coordina campañas con metas claras y seguimiento simple',
        specialties: ['Generación de leads', 'Foco en resultados', 'Reportes claros'],
        projects: [
          {
            name: 'Operaciones de marketing y tráfico',
            summary: 'Planificó y ejecutó campañas para visibilidad y adquisición',
            impact: 'Mejoró el alcance y mantuvo costos controlados',
            stack: ['Paid Media', 'Traffic Management'],
          },
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Proyectos',
    title: 'Experiencia comprobada en estas empresas',
    description:
      'Una vista rápida de las empresas donde nuestro equipo ya entregó',
    companiesLabel: 'Empresa',
    companies: [
      { name: 'Unimontes', logo: unimontesLogo },
      { name: 'QiBit', logo: qibitLogo },
      { name: 'Meijun', logo: meijunLogo },
      { name: 'Novo Nordisk', logo: novoNordiskLogo },
      { name: 'Dhemax', logo: dhemaxLogo },
      { name: 'Ethics Net', logo: ethicsNetLogo },
      { name: 'Workstory', logo: workstoryLogo },
      { name: 'Aviacao Avanti', logo: avantiLogo },
    ],
    filters: ['Todos', 'Sistemas internos', 'Servicios IoT', 'Sistemas de negocio'],
    labels: { context: 'Contexto', problem: 'Problema', solution: 'Solución', impact: 'Impacto' },
    cases: [
      {
        title: 'Sistema corporativo interno',
        category: 'Sistemas internos',
        context: 'Una empresa necesitaba una plataforma interna única para operaciones diarias.',
        problem: 'Flujos manuales ralentizaban equipos y limitaban escala.',
        solution: 'Construimos un sistema a medida alineado a procesos reales.',
        impact: 'Operaciones más organizadas y fáciles de escalar.',
        stack: ['React', 'Go'],
      },
      {
        title: 'Plataforma de electromovilidad Dhemax',
        category: 'Servicios IoT',
        context: 'Servicios backend para una plataforma IoT de electromovilidad.',
        problem: 'Se necesitaban capas confiables para comunicación y reglas.',
        solution: 'Creamos servicios IoT en Nest.js y Go.',
        impact: 'Base backend más fuerte para operaciones conectadas.',
        stack: ['Nest.js', 'Go', 'IoT Services'],
      },
      { title: 'Plataforma empresarial Meijun', category: 'Sistemas de negocio', context: '', problem: '', solution: '', impact: '', stack: [] },
      { title: 'Sistema operativo Enali', category: 'Sistemas de negocio', context: '', problem: '', solution: '', impact: '', stack: [] },
      { title: 'Plataforma de gestión Adunimontes', category: 'Sistemas de negocio', context: '', problem: '', solution: '', impact: '', stack: [] },
    ],
  },
  culture: {
    eyebrow: 'Cultura',
    title: 'Cómo trabajamos es parte del producto.',
    description:
      'Pasión, ownership y trabajo en equipo guían cada entrega.',
    values: [
      { title: 'Colaboración', description: 'Actuamos como un solo equipo con el cliente.' },
      { title: 'Calidad técnica', description: 'La calidad es prioridad en cada entrega.' },
      { title: 'Aprendizaje continuo', description: 'Aprendemos rápido para entregar mejor.' },
      { title: 'Responsabilidad', description: 'Asumimos resultados y experiencia.' },
    ],
  },
  process: {
    eyebrow: 'Proceso',
    title: 'Un flujo claro de entrega.',
    description:
      'Camino estructurado alineado a velocidad y calidad.',
    steps: [
      { phase: '01', title: 'Descubrimiento', description: 'Alineamos objetivos, contexto y éxito.' },
      { phase: '02', title: 'Arquitectura', description: 'Definimos estructura, integraciones y escala.' },
      { phase: '03', title: 'Desarrollo', description: 'Construimos rápido con calidad.' },
      { phase: '04', title: 'QA', description: 'Validamos antes del lanzamiento.' },
      { phase: '05', title: 'Despliegue', description: 'Lanzamos con estabilidad y confianza.' },
      { phase: '06', title: 'Evolución', description: 'Evolucionamos según cambian las necesidades.' },
    ],
  },
  cta: {
    eyebrow: 'Contacto',
    title: '¿Quieres empezar a trabajar con nosotros?',
    description:
      'Comparte tu contexto y definimos el mejor camino.',
    form: {
      name: 'Nombre',
      email: 'Email',
      context: 'Contexto',
      namePlaceholder: 'Tu nombre',
      emailPlaceholder: 'tu@empresa.com',
      contextPlaceholder: 'Describe brevemente tu proyecto.',
      button: 'Enviar solicitud',
    },
  },
  footer: {
    ...landingContent.footer,
    copy: 'MokaiTech - Tecnología inteligente, hecha con cuidado',
    navTitle: 'Navegación',
    contactTitle: 'Contacto',
    phone: '(por definir)',
  },
}

export const localizedLandingContent: Record<Locale, LandingCopy> = {
  en: landingContent,
  'pt-BR': landingContentPtBr,
  es: landingContentEs,
}
