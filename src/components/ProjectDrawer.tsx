import {useEffect} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {LINKEDIN_URL, type PortfolioDictionary, type ProjectTeaser} from '../data/content';

interface ProjectDrawerProps {
  project: ProjectTeaser | null;
  copy: PortfolioDictionary['selectedWork']['drawer'];
  onClose: () => void;
}

export function ProjectDrawer({project, copy, onClose}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={copy.closeLabel}
        onClick={onClose}
        className="fixed inset-0 bg-[#111111]/25 backdrop-blur-[2px] transition-opacity duration-200 cursor-pointer"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 w-full max-w-[460px] h-full bg-[#FFFFFF] border-l border-[#EAEAEA] px-6 sm:px-8 py-7 flex flex-col justify-between overflow-y-auto shadow-xl">
        <div>
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#EAEAEA]">
            <span className="text-[12.5px] text-[#666666]">{copy.eyebrow}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeLabel}
              className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-md text-[#666666] hover:text-[#111111] hover:bg-[#FAFAFA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="pt-8 space-y-5">
            <div className="flex items-center gap-2 text-[13px] text-[#666666]">
              <span>{project.domain}</span>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
            </div>

            <h2
              id="drawer-project-title"
              className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-[#111111] leading-tight text-balance"
            >
              {project.title}
            </h2>

            <p className="text-[15.5px] leading-relaxed text-[#444444]">
              {project.description}
            </p>

            <p className="text-[14px] leading-relaxed text-[#666666]">
              {project.scopeNote}
            </p>

            <div className="pt-4 border-t border-[#EAEAEA]">
              <p className="text-[14.5px] leading-relaxed text-[#111111]">
                {copy.notice}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-[#EAEAEA] flex items-center justify-between gap-4">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-md bg-[#111111] text-white text-[13.5px] font-medium hover:bg-[#2A2A2A] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            <span>{copy.cta}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 min-h-[42px] text-[13.5px] text-[#666666] hover:text-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-md cursor-pointer whitespace-nowrap shrink-0"
          >
            ESC
          </button>
        </div>
      </div>
    </div>
  );
}
