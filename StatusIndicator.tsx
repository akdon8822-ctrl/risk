import { cn } from '@/lib/utils';
import type { TeamStatus, SOSStatus } from '@/lib/mockData';

interface StatusIndicatorProps {
  status: TeamStatus | SOSStatus;
  showLabel?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

const statusConfig: Record<string, { label: string; dotClass: string; textClass: string }> = {
  available: { label: 'Available', dotClass: 'status-active', textClass: 'text-status-active' },
  assigned: { label: 'Assigned', dotClass: 'status-pending', textClass: 'text-status-pending' },
  engaged: { label: 'Engaged', dotClass: 'status-engaged', textClass: 'text-status-engaged' },
  offline: { label: 'Offline', dotClass: 'status-offline', textClass: 'text-status-offline' },
  pending: { label: 'Pending', dotClass: 'status-pending', textClass: 'text-status-pending' },
  'in-progress': { label: 'In Progress', dotClass: 'status-engaged', textClass: 'text-status-engaged' },
  resolved: { label: 'Resolved', dotClass: 'status-active', textClass: 'text-status-active' },
};

export function StatusIndicator({ status, showLabel = true, size = 'md', className }: StatusIndicatorProps) {
  const config = statusConfig[status] || statusConfig.offline;
  
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span 
        className={cn(
          'status-dot',
          config.dotClass,
          size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'
        )} 
      />
      {showLabel && (
        <span className={cn('font-medium', config.textClass, size === 'sm' ? 'text-xs' : 'text-sm')}>
          {config.label}
        </span>
      )}
    </span>
  );
}
