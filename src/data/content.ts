export type Language = 'en' | 'es';

export interface ProjectTeaser {
  id: string;
  title: string;
  description: string;
  domain: string;
  status: string;
  scopeNote: string;
}

export interface CredentialItem {
  number: string;
  title: string;
  description: string;
  badge: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
}

export interface PortfolioDictionary {
  skipToContent: string;
  header: {
    brand: string;
    nav: {
      projects: string;
      about: string;
      credentials: string;
      soonBadge: string;
    };
    status: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    title: string;
    email: string;
    emailCopied: string;
    copyAriaLabel: string;
    linkedinLabel: string;
    companion: string;
    bio: string;
  };
  expertise: {
    label: string;
    items: string[];
  };
  selectedWork: {
    heading: string;
    subtitle: string;
    items: ProjectTeaser[];
    drawer: {
      eyebrow: string;
      notice: string;
      cta: string;
      closeLabel: string;
    };
  };
  credentials: {
    heading: string;
    items: CredentialItem[];
  };
  about: {
    heading: string;
    experienceLabel: string;
    educationLabel: string;
    locationLabel: string;
    languagesLabel: string;
    experience: ExperienceItem[];
    education: {
      degree: string;
      institution: string;
    };
    location: string;
    languages: string;
  };
  footer: {
    linkedin: string;
    github: string;
    githubToast: string;
    resume: string;
    resumeToast: string;
    signature: string;
  };
}

export const LINKEDIN_URL = 'https://www.linkedin.com/in/joansusana/';
export const CONTACT_EMAIL = 'susana_project@outlook.com';

export const PORTFOLIO_CONTENT: Record<Language, PortfolioDictionary> = {
  en: {
    skipToContent: 'Skip to content',
    header: {
      brand: 'Joan Susana',
      nav: {
        projects: 'Projects',
        about: 'About',
        credentials: 'Credentials',
        soonBadge: 'Soon',
      },
      status: 'Beta · Releasing soon',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      title: 'Data Analyst II',
      email: CONTACT_EMAIL,
      emailCopied: 'Copied ✓',
      copyAriaLabel: 'Copy email address susana_project@outlook.com',
      linkedinLabel: 'LinkedIn',
      companion: 'And civil engineer by training, turning financial data into decisions',
      bio: 'Joan Susana is a Dominican data analyst and civil engineer with a soft spot for complex financial and asset-level data, and a focus on turning raw numbers into decision-ready stories.',
    },
    expertise: {
      label: 'Expertise',
      items: [
        'Financial & asset-level data',
        'Dashboard design & storytelling',
        'KPI definition & analytics design',
        'ETL workflows',
        'SQL & Python (Pandas, NumPy)',
        'Power BI & Tableau',
      ],
    },
    selectedWork: {
      heading: 'Projects',
      subtitle: 'Case studies are currently being documented and sanitized for release.',
      items: [
        {
          id: 'asset-level-reporting',
          title: 'Asset-Level Data Reporting',
          description: 'Transforming complex financial datasets into decision-ready executive views.',
          domain: 'Finance',
          status: 'Releasing soon',
          scopeNote: 'Focused on granular asset-level normalization, auditability, and stakeholder-ready executive summaries.',
        },
      ],
      drawer: {
        eyebrow: 'Upcoming case study · Beta v0.1',
        notice: "This case study is part of Joan's upcoming portfolio release. Reach out on LinkedIn for a walkthrough in the meantime.",
        cta: 'LinkedIn',
        closeLabel: 'Close preview drawer',
      },
    },
    credentials: {
      heading: 'Certifications & Stack',
      items: [
        {
          number: '01',
          title: 'Microsoft Power BI Data Analyst',
          description: 'Data modeling, DAX, and decision-ready BI visualization.',
          badge: 'Verified',
        },
        {
          number: '02',
          title: 'Applied Data Science with Python',
          description: 'Specialization in Pandas, NumPy, and analytical workflows.',
          badge: 'Specialization',
        },
        {
          number: '03',
          title: 'Python for Everybody',
          description: 'Foundations of programmatic data extraction and automation.',
          badge: 'Specialization',
        },
      ],
    },
    about: {
      heading: 'About',
      experienceLabel: 'Experience',
      educationLabel: 'Education',
      locationLabel: 'Based in',
      languagesLabel: 'Languages',
      experience: [
        {
          period: '03.2024 – Present',
          role: 'Data Analyst II',
          company: 'SOLVE',
          summary: 'Asset-level financial analytics, automated ETL checks, and executive BI reporting.',
        },
        {
          period: '03.2022 – 03.2024',
          role: 'Data Analyst',
          company: 'SOLVE',
          summary: 'Data preparation, SQL & Python workflows, and structured market dataset validation.',
        },
      ],
      education: {
        degree: 'B.S. in Civil Engineering',
        institution: 'Instituto Tecnológico de Santo Domingo (INTEC)',
      },
      location: 'Santo Domingo, Dominican Republic',
      languages: 'Bilingual (English / Spanish)',
    },
    footer: {
      linkedin: 'LinkedIn',
      github: 'GitHub',
      githubToast: 'Public repositories are being curated for portfolio v1.0.',
      resume: 'Resume (Coming Soon)',
      resumeToast: 'Updated CV PDF will be available with the v1.0 release. Connect on LinkedIn in the meantime.',
      signature: 'Joan Susana · Beta v0.1',
    },
  },
  es: {
    skipToContent: 'Ir al contenido',
    header: {
      brand: 'Joan Susana',
      nav: {
        projects: 'Proyectos',
        about: 'Sobre mí',
        credentials: 'Credenciales',
        soonBadge: 'Pronto',
      },
      status: 'Beta · Próximamente',
      menuOpenLabel: 'Abrir menú de navegación',
      menuCloseLabel: 'Cerrar menú de navegación',
    },
    hero: {
      title: 'Data Analyst II',
      email: CONTACT_EMAIL,
      emailCopied: 'Copiado ✓',
      copyAriaLabel: 'Copiar correo electrónico susana_project@outlook.com',
      linkedinLabel: 'LinkedIn',
      companion: 'E ingeniero civil de formación, convirtiendo datos financieros en decisiones',
      bio: 'Joan Susana es un analista de datos e ingeniero civil dominicano con afinidad por los datos financieros y a nivel de activos, enfocado en transformar cifras crudas en historias listas para decidir.',
    },
    expertise: {
      label: 'Especialidades',
      items: [
        'Datos financieros y a nivel de activos',
        'Diseño de dashboards y storytelling',
        'Definición de KPIs y analítica',
        'Flujos de trabajo ETL',
        'SQL y Python (Pandas, NumPy)',
        'Power BI y Tableau',
      ],
    },
    selectedWork: {
      heading: 'Proyectos',
      subtitle: 'Los casos de estudio están siendo documentados y depurados para su lanzamiento.',
      items: [
        {
          id: 'asset-level-reporting',
          title: 'Reportes de Datos a Nivel de Activos',
          description: 'Transformación de conjuntos financieros complejos en vistas ejecutivas claras.',
          domain: 'Finanzas',
          status: 'Próximamente',
          scopeNote: 'Enfocado en normalización granular a nivel de activos, trazabilidad y resúmenes ejecutivos accionables.',
        },
      ],
      drawer: {
        eyebrow: 'Próximo caso de estudio · Beta v0.1',
        notice: 'Este caso de estudio forma parte del próximo lanzamiento del portafolio de Joan. Escríbele por LinkedIn si deseas revisar el detalle mientras tanto.',
        cta: 'LinkedIn',
        closeLabel: 'Cerrar panel de vista previa',
      },
    },
    credentials: {
      heading: 'Certificaciones y Stack',
      items: [
        {
          number: '01',
          title: 'Microsoft Power BI Data Analyst',
          description: 'Modelado de datos, DAX y visualización BI orientada a decisiones.',
          badge: 'Verificado',
        },
        {
          number: '02',
          title: 'Applied Data Science with Python',
          description: 'Especialización en Pandas, NumPy y flujos de trabajo analíticos.',
          badge: 'Especialización',
        },
        {
          number: '03',
          title: 'Python for Everybody',
          description: 'Fundamentos de extracción programática de datos y automatización.',
          badge: 'Especialización',
        },
      ],
    },
    about: {
      heading: 'Sobre mí',
      experienceLabel: 'Experiencia',
      educationLabel: 'Educación',
      locationLabel: 'Ubicación',
      languagesLabel: 'Idiomas',
      experience: [
        {
          period: '03.2024 – Presente',
          role: 'Data Analyst II',
          company: 'SOLVE',
          summary: 'Analítica financiera a nivel de activos, validaciones ETL automatizadas y reportes ejecutivos de BI.',
        },
        {
          period: '03.2022 – 03.2024',
          role: 'Data Analyst',
          company: 'SOLVE',
          summary: 'Preparación de datos, flujos en SQL y Python, y validación estructurada de datos de mercado.',
        },
      ],
      education: {
        degree: 'Ingeniería Civil (B.S.)',
        institution: 'Instituto Tecnológico de Santo Domingo (INTEC)',
      },
      location: 'Santo Domingo, República Dominicana',
      languages: 'Bilingüe (Inglés / Español)',
    },
    footer: {
      linkedin: 'LinkedIn',
      github: 'GitHub',
      githubToast: 'Los repositorios públicos se están organizando para la versión v1.0.',
      resume: 'CV (Próximamente)',
      resumeToast: 'El PDF actualizado del CV estará disponible en la versión v1.0. Mientras tanto, conecta por LinkedIn.',
      signature: 'Joan Susana · Beta v0.1',
    },
  },
};
