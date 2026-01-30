import { cn } from '@/lib/utils';
import type { ZonePriority } from '@/lib/mockData';

interface ZoneBadgeProps {
  priority: ZonePriority;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const priorityConfig: Record<ZonePriority, { label: string; class: string }> = {
  critical: { label: 'Critical', class: 'zone-critical' },
  high: { label: 'High', class: 'zone-high' },
  medium: { label: 'Medium', class: 'zone-medium' },
  low: { label: 'Low', class: 'zone-low' },
};

const sizeConfig = {
  sm: 'px-1.5 py-0.5 text-xs',
  md: 'px-2 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm',
};

export function ZoneBadge({ priority, size = 'md', showLabel = true, className }: ZoneBadgeProps) {
  const config = priorityConfig[priority];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-semibold rounded-md uppercase tracking-wide',
        config.class,
        sizeConfig[size],
        priority === 'critical' && 'animate-critical-pulse',
        className
      )}
    >
      {showLabel && config.label}
    </span>
  );
}
