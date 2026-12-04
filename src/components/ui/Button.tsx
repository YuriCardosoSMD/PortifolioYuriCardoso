import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'md' | 'sm';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonProps =
  | (SharedProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  | (SharedProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined });

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-ink hover:bg-accent-hover border border-transparent shadow-xs',
  secondary:
    'bg-ink text-canvas hover:opacity-90 border border-transparent',
  outline:
    'border border-line-strong bg-surface text-ink hover:bg-raised hover:border-ink/40',
  ghost:
    'border border-transparent bg-transparent text-muted hover:text-ink hover:bg-surface',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  sm: 'min-h-[44px] px-4 py-2 text-xs',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
