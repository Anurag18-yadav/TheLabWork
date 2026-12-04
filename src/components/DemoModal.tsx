import React from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useDialogAccessibility(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      ref={dialogRef}
    >
      <div className="w-full max-w-lg rounded-[18px] bg-surface-container-low border border-outline-variant shadow-[0_20px_44px_-12px_rgba(27,59,43,0.24)] p-5 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close demo information"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-start gap-4 pr-10">
          <span className="font-label text-[12px] font-semibold tracking-[1.1px] uppercase text-brand-amber-ink">
            Live Demo
          </span>
          <h2
            id="demo-modal-title"
            className="font-headline text-[26px] leading-[32px] sm:text-[30px] sm:leading-[36px] text-on-surface"
          >
            Talk with us about a demo
          </h2>
          <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
            This preview does not have a booking service, so it will not collect or save your contact details. Email us to arrange a real demo.
          </p>
          <a
            href="mailto:thelabworkteam@gmail.com?subject=TheLabWork%20demo%20request"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-medium hover:bg-primary-hover transition-colors"
          >
            Email TheLabWork
            <ArrowUpRight className="w-4 h-4 text-brand-amber" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
