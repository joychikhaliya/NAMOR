import type {ReactNode} from 'react';

interface GlassCardProps {
  children: ReactNode;
  variant?: 'default' | 'red' | 'blue';
  className?: string;
}

export default function GlassCard({
  children,
  variant = 'default',
  className = '',
}: GlassCardProps) {
  const variantClass =
    variant === 'red'
      ? 'glass-panel-red'
      : variant === 'blue'
        ? 'glass-panel-blue'
        : 'glass-panel';

  return (
    <div className={`rounded-2xl transition-all duration-300 ${variantClass} ${className}`}>
      {children}
    </div>
  );
}
