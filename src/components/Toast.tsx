import {X} from 'lucide-react';

export interface ToastMessage {
  title: string;
  body: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({toast, onDismiss}: ToastProps) {
  if (!toast) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 left-5 sm:left-auto sm:w-[360px] z-40 bg-[#FFFFFF] border border-[#EAEAEA] rounded-lg px-4 py-3.5 shadow-lg flex items-start justify-between gap-3"
    >
      <div className="space-y-0.5 min-w-0">
        <p className="text-[13.5px] font-medium text-[#111111]">{toast.title}</p>
        <p className="text-[13px] leading-snug text-[#666666]">{toast.body}</p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="inline-flex items-center justify-center w-8 h-8 -mr-1 -mt-1 text-[#777777] hover:text-[#111111] rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] shrink-0 cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
