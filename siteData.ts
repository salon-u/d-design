import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon,
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-semibold tracking-[0.06em] uppercase transition-all duration-400 rounded-md relative overflow-hidden btn-shimmer';

  const variantClasses = {
    primary:
      'bg-charcoal text-white hover:bg-charcoal-light shadow-[0_2px_12px_rgba(0,0,0,0.12)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.18)]',
    secondary:
      'bg-gold text-white hover:bg-gold-dark shadow-[0_2px_16px_rgba(198,169,98,0.3)] hover:shadow-[0_6px_28px_rgba(198,169,98,0.4)]',
    outline:
      'border border-charcoal/20 text-charcoal hover:bg-charcoal hover:text-white hover:border-charcoal',
    ghost: 'text-charcoal hover:bg-charcoal/5',
    white:
      'bg-white text-charcoal hover:bg-cream shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.12)]',
  };

  const sizeClasses = {
    sm: 'px-5 py-2.5 text-[11px]',
    md: 'px-7 py-3 text-[12px]',
    lg: 'px-9 py-3.5 text-[13px]',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
    disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
  } ${className}`;

  const content = (
    <>
      {icon && <span className="w-5 h-5">{icon}</span>}
      {children}
    </>
  );

  if (to)
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}
