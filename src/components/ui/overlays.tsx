import type { ReactNode } from "react";
import { X } from "lucide-react";
import { useOverlayBehaviour } from "@/components/ui/use-overlay";
import { cn } from "@/utils/cn";

export function Drawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  eyebrow,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  eyebrow?: string;
}) {
  useOverlayBehaviour(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <div
        className="animate-fade-in absolute inset-0 bg-[#06120e]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "animate-sheet-in absolute inset-x-0 bottom-0 flex max-h-[90dvh] flex-col overflow-hidden rounded-t-3xl border border-line bg-surface shadow-2xl",
          "sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-full sm:max-w-[400px] sm:rounded-none sm:rounded-l-3xl sm:border-y-0 sm:border-r-0"
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-6">
          <div>
            {eyebrow ? (
              <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">{eyebrow}</div>
            ) : null}
            <h2 className="font-serif text-xl font-semibold text-ink">{title}</h2>
            {description ? (
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-sunken hover:text-ink"
          >
            <X size={17} />
          </button>
        </div>
        <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
          {children}
        </div>
        {footer ? <div className="border-t border-line px-5 py-4 sm:px-6">{footer}</div> : null}
      </aside>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  useOverlayBehaviour(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[85] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div
        className="animate-fade-in absolute inset-0 bg-[#06120e]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "animate-sheet-in relative w-full rounded-t-3xl border border-line bg-surface p-6 shadow-2xl sm:max-w-md sm:rounded-2xl",
          className
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">{title}</h2>
            {description ? (
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-sunken hover:text-ink"
          >
            <X size={16} />
          </button>
        </div>
        {children ? <div className="mt-5">{children}</div> : null}
        {footer ? <div className="mt-6 flex justify-end gap-2">{footer}</div> : null}
      </div>
    </div>
  );
}
