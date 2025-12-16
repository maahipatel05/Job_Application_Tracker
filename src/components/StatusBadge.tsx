import { ApplicationStatus, Priority, STATUS_CONFIG, PRIORITY_CONFIG } from '@/types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: ApplicationStatus;
  size?: 'sm' | 'md' | 'lg';
  showDot?: boolean;
}

export function StatusBadge({ status, size = 'md', showDot = true }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        config.bgClass,
        sizeClasses[size]
      )}
    >
      {showDot && (
        <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse-subtle" />
      )}
      {config.title}
    </span>
  );
}

interface PriorityTagProps {
  priority: Priority;
  showLabel?: boolean;
}

export function PriorityTag({ priority, showLabel = false }: PriorityTagProps) {
  const config = PRIORITY_CONFIG[priority];
  
  return (
    <div className="flex items-center gap-1.5">
      <span
        className={cn(
          'h-2 w-2 rounded-full',
          config.colorClass
        )}
        title={config.label}
      />
      {showLabel && (
        <span className="text-xs text-muted-foreground capitalize">{config.label}</span>
      )}
    </div>
  );
}
