import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type BadgeVariant = 'published' | 'coming-soon' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  published: 'border border-line bg-surface text-muted',
  'coming-soon':
    'border border-dashed border-signal-ink/45 bg-signal-soft text-signal-ink',
  neutral: 'border border-line bg-surface text-muted',
};

export function Badge({ variant = 'neutral', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium leading-none',
        variantClasses[variant],
        className,
      )}
    >
      {variant === 'published' && (
        <span
          className="h-1.5 w-1.5 rounded-full bg-[#22c55e] dark:bg-[#4ade80]"
          aria-hidden="true"
        />
      )}
      {variant === 'coming-soon' && (
        <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
      )}
      {children}
    </span>
  );
}
