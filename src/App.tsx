import {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Clock} from 'lucide-react';
import {CopyEmailButton} from './components/CopyEmailButton';
import {Header} from './components/Header';
import {ProjectDrawer} from './components/ProjectDrawer';
import {Toast, type ToastMessage} from './components/Toast';
import {
  LINKEDIN_URL,
  PORTFOLIO_CONTENT,
  type Language,
  type ProjectTeaser,
} from './data/content';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeProject, setActiveProject] = useState<ProjectTeaser | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const copy = PORTFOLIO_CONTENT[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((title: string, body: string) => {
    setToast({title, body});
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 4200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#111111] flex flex-col">
      {/* Skip to content link for keyboard & screen reader accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#111111] focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
      >
        {copy.skipToContent}
      </a>

      <Header
        language={language}
        onLanguageChange={setLanguage}
        copy={copy.header}
      />

      <main
        id="main-content"
        className="flex-1 max-w-[960px] w-full mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28"
      >
        {/* Hero Section */}
        <section aria-labelledby="hero-heading" className="pb-16 sm:pb-20 border-b border-[#EAEAEA]">
          <div className="flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.35rem,5vw,3.6rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#111111] text-balance"
              >
                {copy.hero.title}
              </h1>

              <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
                <CopyEmailButton
                  email={copy.hero.email}
                  copiedLabel={copy.hero.emailCopied}
                  ariaLabel={copy.hero.copyAriaLabel}
                  variant="pill"
                />
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] rounded-full border border-[#EAEAEA] bg-white hover:border-[#111111]/30 text-[13px] text-[#444444] hover:text-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  <span>{copy.hero.linkedinLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#777777]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="font-display text-[19px] sm:text-[22px] font-medium tracking-[-0.015em] leading-[1.35] text-[#2B2B2B] max-w-[44ch] text-balance">
              {copy.hero.companion}
            </p>

            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#666666] max-w-[64ch]">
              {copy.hero.bio}
            </p>
          </div>
        </section>

        {/* Expertise Section */}
        <section aria-labelledby="expertise-heading" className="py-12 sm:py-14 border-b border-[#EAEAEA]">
          <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-5 md:gap-8 items-start">
            <h2
              id="expertise-heading"
              className="text-[13px] font-medium text-[#666666] pt-1"
            >
              {copy.expertise.label}
            </h2>

            <ul className="flex flex-wrap gap-2.5">
              {copy.expertise.items.map((item) => (
                <li
                  key={item}
                  className="px-3.5 py-2 rounded-md border border-[#EAEAEA] bg-white text-[13.5px] text-[#222222] leading-snug"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Selected Work Section */}
        <section
          id="projects"
          aria-labelledby="selected-work-heading"
          className="py-14 sm:py-18 border-b border-[#EAEAEA]"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h2
              id="selected-work-heading"
              className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111111]"
            >
              {copy.selectedWork.heading}
            </h2>
            <p className="text-[13.5px] text-[#666666]">
              {copy.selectedWork.subtitle}
            </p>
          </div>

          <div className="divide-y divide-[#EAEAEA] border-t border-b border-[#EAEAEA]">
            {copy.selectedWork.items.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                className="group w-full text-left py-5 sm:py-6 px-2 -mx-2 rounded-md hover:bg-[#FFFFFF] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] cursor-pointer grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3 md:gap-8 items-start md:items-center"
              >
                <div className="space-y-1 min-w-0">
                  <h3 className="font-display text-[16px] sm:text-[17px] font-medium text-[#111111] group-hover:translate-x-0.5 transition-transform duration-150">
                    {project.title}
                  </h3>
                  <p className="text-[14px] sm:text-[14.5px] leading-relaxed text-[#666666] max-w-[60ch]">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 text-[13px] text-[#666666] shrink-0 whitespace-nowrap">
                  <span>{project.domain}</span>
                  <span aria-hidden="true" className="text-[#CFCFCF]">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#555555] group-hover:text-[#111111] transition-colors duration-150">
                    <Clock className="w-3.5 h-3.5 text-[#888888] group-hover:text-[#111111] transition-colors duration-150" aria-hidden="true" />
                    <span>{project.status}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Certifications & Stack Section */}
        <section
          id="credentials"
          aria-labelledby="credentials-heading"
          className="py-14 sm:py-18 border-b border-[#EAEAEA]"
        >
          <h2
            id="credentials-heading"
            className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111111] mb-8"
          >
            {copy.credentials.heading}
          </h2>

          <ol className="divide-y divide-[#EAEAEA] border-t border-b border-[#EAEAEA]">
            {copy.credentials.items.map((item) => (
              <li
                key={item.number}
                className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-[44px_1fr_auto] gap-2 md:gap-6 items-start md:items-baseline"
              >
                <span className="font-display text-[13px] font-medium text-[#888888] tabular-nums">
                  {item.number}
                </span>

                <div className="space-y-1 min-w-0">
                  <h3 className="font-display text-[16px] font-medium text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#666666]">
                    {item.description}
                  </p>
                </div>

                <span className="text-[13px] text-[#666666] md:text-right whitespace-nowrap shrink-0">
                  {item.badge}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* About / Background Section */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="pt-14 sm:pt-18"
        >
          <h2
            id="about-heading"
            className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111111] mb-8"
          >
            {copy.about.heading}
          </h2>

          <div className="space-y-10">
            {/* Experience */}
            <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8 items-start">
              <h3 className="text-[13px] font-medium text-[#666666]">
                {copy.about.experienceLabel}
              </h3>

              <div className="divide-y divide-[#EAEAEA] border-t border-b border-[#EAEAEA]">
                {copy.about.experience.map((exp) => (
                  <div
                    key={`${exp.period}-${exp.role}`}
                    className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1.5 sm:gap-6 items-baseline"
                  >
                    <span className="text-[13px] text-[#666666] tabular-nums whitespace-nowrap">
                      {exp.period}
                    </span>
                    <div className="space-y-1">
                      <p className="font-display text-[15.5px] font-medium text-[#111111]">
                        {exp.role}{' '}
                        <span className="font-normal text-[#666666]">
                          · {exp.company}
                        </span>
                      </p>
                      <p className="text-[14px] leading-relaxed text-[#666666]">
                        {exp.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Location */}
            <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8 items-start">
              <h3 className="text-[13px] font-medium text-[#666666]">
                {copy.about.educationLabel}
              </h3>
              <div className="space-y-1">
                <p className="font-display text-[15.5px] font-medium text-[#111111]">
                  {copy.about.education.degree}
                </p>
                <p className="text-[14px] text-[#666666]">
                  {copy.about.education.institution}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8 items-start">
              <h3 className="text-[13px] font-medium text-[#666666]">
                {copy.about.locationLabel}
              </h3>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14.5px] text-[#111111]">
                <span>{copy.about.location}</span>
                <span aria-hidden="true" className="text-[#CFCFCF]">
                  ·
                </span>
                <span className="text-[#666666]">{copy.about.languages}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#EAEAEA] bg-[#FAFAFA]">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-[#666666]">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-1.5 min-h-[40px] hover:text-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm whitespace-nowrap shrink-0"
            >
              <span className="underline decoration-[#EAEAEA] underline-offset-4 hover:decoration-[#111111] transition-colors duration-150">
                {copy.footer.linkedin}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => showToast(copy.footer.github, copy.footer.githubToast)}
              className="py-1.5 min-h-[40px] hover:text-[#111111] underline decoration-[#EAEAEA] underline-offset-4 hover:decoration-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              {copy.footer.github}
            </button>

            <button
              type="button"
              onClick={() => showToast(copy.footer.resume, copy.footer.resumeToast)}
              className="py-1.5 min-h-[40px] hover:text-[#111111] underline decoration-[#EAEAEA] underline-offset-4 hover:decoration-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              {copy.footer.resume}
            </button>

            <CopyEmailButton
              email={copy.hero.email}
              copiedLabel={copy.hero.emailCopied}
              ariaLabel={copy.hero.copyAriaLabel}
              variant="inline"
            />
          </div>

          <p className="text-[13px] text-[#777777] whitespace-nowrap shrink-0">
            {copy.footer.signature}
          </p>
        </div>
      </footer>

      <ProjectDrawer
        project={activeProject}
        copy={copy.selectedWork.drawer}
        onClose={() => setActiveProject(null)}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
