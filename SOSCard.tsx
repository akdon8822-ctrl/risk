import { MapPin, Phone, Clock, Users, Navigation } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ZoneBadge } from '@/components/ZoneBadge';
import { StatusIndicator } from '@/components/StatusIndicator';
import type { SOSAlert } from '@/lib/mockData';
import { cn } from '@/lib/utils';

interface SOSCardProps {
  alert: SOSAlert;
  onAssign?: (id: string) => void;
  compact?: boolean;
  className?: string;
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

export function SOSCard({ alert, onAssign, compact = false, className }: SOSCardProps) {
  return (
    <Card 
      className={cn(
        'overflow-hidden transition-all hover:shadow-md',
        alert.zonePriority === 'critical' && alert.status === 'pending' && 'ring-2 ring-zone-critical/50',
        className
      )}
    >
      <CardContent className={compact ? 'p-3' : 'p-4'}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-xs text-muted-foreground">{alert.id}</span>
              <ZoneBadge priority={alert.zonePriority} size="sm" />
              <StatusIndicator status={alert.status} size="sm" />
            </div>
            
            <h4 className="font-semibold text-sm truncate">{alert.name}</h4>
            
            <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3" />
                {alert.phone}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatTimeAgo(alert.timestamp)}
              </span>
              {alert.peopleCount && (
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {alert.peopleCount}
                </span>
              )}
            </div>
          </div>
        </div>
        
        {!compact && (
          <>
            <p className="mt-3 text-sm text-foreground/80 line-clamp-2">{alert.message}</p>
            
            <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{alert.location.address}</span>
              <span className={cn(
                'px-1.5 py-0.5 rounded text-[10px] uppercase font-medium',
                alert.location.accuracy === 'exact' && 'bg-green-100 text-green-700',
                alert.location.accuracy === 'approximate' && 'bg-yellow-100 text-yellow-700',
                alert.location.accuracy === 'last-known' && 'bg-gray-100 text-gray-600'
              )}>
                {alert.location.accuracy}
              </span>
            </div>
            
            {alert.status === 'pending' && onAssign && (
              <div className="mt-3 flex gap-2">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => onAssign(alert.id)}
                >
                  <Navigation className="w-3.5 h-3.5 mr-1.5" />
                  Assign Team
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
