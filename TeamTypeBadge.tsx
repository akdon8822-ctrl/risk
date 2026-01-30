import { cn } from '@/lib/utils';
import { Flame, Cross, Shield, Users, BadgeCheck } from 'lucide-react';
import type { TeamType } from '@/lib/mockData';

interface TeamTypeBadgeProps {
  type: TeamType;
  size?: 'sm' | 'md';
  className?: string;
}

const typeConfig: Record<TeamType, { label: string; icon: React.ElementType; className: string }> = {
  medical: { 
    label: 'Medical', 
    icon: Cross, 
    className: 'bg-red-100 text-red-700 border-red-200' 
  },
  fire: { 
    label: 'Fire', 
    icon: Flame, 
    className: 'bg-orange-100 text-orange-700 border-orange-200' 
  },
  ndrf: { 
    label: 'NDRF', 
    icon: Shield, 
    className: 'bg-blue-100 text-blue-700 border-blue-200' 
  },
  volunteer: { 
    label: 'Volunteer', 
    icon: Users, 
    className: 'bg-green-100 text-green-700 border-green-200' 
  },
  police: { 
    label: 'Police', 
    icon: BadgeCheck, 
    className: 'bg-slate-100 text-slate-700 border-slate-200' 
  },
};

export function TeamTypeBadge({ type, size = 'md', className }: TeamTypeBadgeProps) {
  const config = typeConfig[type];
  const Icon = config.icon;
  
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium rounded border',
        config.className,
        size === 'sm' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-xs',
        className
      )}
    >
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      {config.label}
    </span>
  );
}
