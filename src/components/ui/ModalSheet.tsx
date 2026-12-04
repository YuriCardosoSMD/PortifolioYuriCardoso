import { useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { cn } from '../../lib/cn';

interface ModalSheetProps {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  variant?: 'drawer' | 'dialog' | 'bottom-sheet';
  className?: string;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ModalSheet({
  open,
  onClose,
  ariaLabel,
  variant = 'drawer',
  className,
  children,
}: ModalSheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFirst = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        panel.focus();
      }
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFirst);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  const panelClasses =
    variant === 'drawer'
      ? 'fixed inset-x-0 bottom-0 top-8 z-50 flex flex-col overflow-y-auto rounded-t-3xl border-t border-line bg-raised shadow-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:top-0 sm:w-full sm:max-w-2xl sm:rounded-none sm:rounded-l-2xl sm:border-l sm:border-t-0'
      : variant === 'bottom-sheet'
        ? 'fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-line bg-raised p-6 shadow-2xl'
        : 'fixed left-1/2 top-[12vh] z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-line bg-raised shadow-2xl';

  return (
    <AnimatePresence>
      {open && (
        <>
          <m.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]"
          />
          <m.div
            key="modal-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            tabIndex={-1}
            initial={
              variant === 'drawer'
                ? { opacity: 0, x: 24 }
                : variant === 'bottom-sheet'
                  ? { opacity: 0, y: 24 }
                  : { opacity: 0, scale: 0.97, y: -8 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={
              variant === 'drawer'
                ? { opacity: 0, x: 24 }
                : variant === 'bottom-sheet'
                  ? { opacity: 0, y: 24 }
                  : { opacity: 0, scale: 0.97, y: -8 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(panelClasses, className)}
          >
            {children}
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
