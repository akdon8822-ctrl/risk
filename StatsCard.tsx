import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  variant?: 'default' | 'critical' | 'warning' | 'success';
  className?: string;
}

const variantStyles = {
  default: 'bg-card border-border',
  critical: 'bg-zone-critical/10 border-zone-critical/30',
  warning: 'bg-zone-high/10 border-zone-high/30',
  success: 'bg-zone-low/10 border-zone-low/30',
};

const iconVariantStyles = {
  default: 'bg-primary/10 text-primary',
  critical: 'bg-zone-critical/20 text-zone-critical',
  warning: 'bg-zone-high/20 text-zone-high',
  success: 'bg-zone-low/20 text-zone-low',
};

export function StatsCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend, 
  trendValue,
  variant = 'default',
  className 
}: StatsCardProps) {
  return (
    <div 
      className={cn(
        'rounded-lg border p-4 transition-all',
        variantStyles[variant],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{title}</p>
          <p className="mt-1 text-2xl font-bold">{value}</p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
          )}
          {trend && trendValue && (
            <p className={cn(
              'mt-1 text-xs font-medium',
              trend === 'up' && 'text-zone-critical',
              trend === 'down' && 'text-zone-low',
              trend === 'neutral' && 'text-muted-foreground'
            )}>
              {trend === 'up' && '↑'} 
              {trend === 'down' && '↓'} 
              {trendValue}
            </p>
          )}
        </div>
        <div className={cn('p-2 rounded-lg', iconVariantStyles[variant])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
