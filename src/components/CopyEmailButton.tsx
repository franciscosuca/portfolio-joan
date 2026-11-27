import {useEffect, useRef, useState} from 'react';
import {Check, Copy} from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  copiedLabel: string;
  ariaLabel: string;
  variant?: 'pill' | 'inline';
}

export function CopyEmailButton({
  email,
  copiedLabel,
  ariaLabel,
  variant = 'pill',
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  if (variant === 'inline') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={ariaLabel}
        className="group inline-grid items-center text-left text-sm text-[#666666] hover:text-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 rounded-sm cursor-pointer whitespace-nowrap shrink-0 py-1.5 min-h-[40px]"
      >
        <span
          className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-opacity duration-150 ${
            copied ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-hidden={copied}
        >
          <span className="underline decoration-[#EAEAEA] underline-offset-4 group-hover:decoration-[#111111] transition-colors duration-150">
            {email}
          </span>
        </span>
        <span
          className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 text-[#111111] font-medium transition-opacity duration-150 ${
            copied ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-live="polite"
        >
          {copiedLabel}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel}
      className="group relative inline-grid items-center px-3.5 py-2 min-h-[40px] rounded-full border border-[#EAEAEA] bg-white hover:border-[#111111]/30 hover:bg-[#FFFFFF] text-[13px] text-[#444444] hover:text-[#111111] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap shrink-0"
    >
      <span
        className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-opacity duration-150 ${
          copied ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        aria-hidden={copied}
      >
        <Copy className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#111111] transition-colors duration-150" aria-hidden="true" />
        <span>{email}</span>
      </span>
      <span
        className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 text-[#111111] font-medium transition-opacity duration-150 ${
          copied ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-live="polite"
      >
        <Check className="w-3.5 h-3.5 text-[#111111]" aria-hidden="true" />
        <span>{copiedLabel}</span>
      </span>
    </button>
  );
}
