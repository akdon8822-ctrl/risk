import { MapPin, Users, Wrench, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusIndicator } from '@/components/StatusIndicator';
import { TeamTypeBadge } from '@/components/TeamTypeBadge';
import type { RescueTeam } from '@/lib/mockData';
import { cn } from '@/lib/utils';

interface RescueTeamCardProps {
  team: RescueTeam;
  onSelect?: (id: string) => void;
  selected?: boolean;
  compact?: boolean;
  className?: string;
}

export function RescueTeamCard({ team, onSelect, selected, compact = false, className }: RescueTeamCardProps) {
  return (
    <Card 
      className={cn(
        'overflow-hidden transition-all cursor-pointer hover:shadow-md',
        selected && 'ring-2 ring-primary',
        team.status === 'available' && 'border-status-active/30',
        className
      )}
      onClick={() => onSelect?.(team.id)}
    >
      <CardContent className={compact ? 'p-3' : 'p-4'}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <TeamTypeBadge type={team.type} size="sm" />
              <StatusIndicator status={team.status} size="sm" />
            </div>
            
            <h4 className="font-semibold text-sm">{team.name}</h4>
            
            <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                {team.personnel} personnel
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                {team.completedRescues} rescues
              </span>
            </div>
          </div>
        </div>
        
        {!compact && (
          <>
            <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{team.location.address}</span>
            </div>
            
            <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
              <Wrench className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{team.equipment.slice(0, 3).join(', ')}</span>
            </div>
            
            {onSelect && team.status === 'available' && (
              <Button 
                size="sm" 
                variant="secondary"
                className="w-full mt-3"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(team.id);
                }}
              >
                Select Team
              </Button>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
