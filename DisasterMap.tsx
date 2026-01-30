import { cn } from '@/lib/utils';
import { mockZones } from '@/lib/mockData';
import { ZoneBadge } from './ZoneBadge';

interface DisasterMapProps {
  className?: string;
}

export function DisasterMap({ className }: DisasterMapProps) {
  return (
    <div className={cn('relative bg-slate-900 rounded-lg overflow-hidden', className)}>
      {/* Map Background with Grid */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px',
        }}
      />
      
      {/* Simulated Map Content */}
      <div className="relative h-full p-4">
        <div className="absolute top-4 left-4 bg-command-bg/90 backdrop-blur-sm rounded-lg p-3 border border-command-border">
          <h4 className="text-xs font-semibold text-command-foreground uppercase tracking-wide mb-2">
            Active Zones
          </h4>
          <div className="space-y-1.5">
            {mockZones.slice(0, 4).map((zone) => (
              <div key={zone.id} className="flex items-center gap-2 text-xs">
                <ZoneBadge priority={zone.priority} size="sm" />
                <span className="text-command-foreground/80 truncate max-w-[120px]">
                  {zone.name}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Zone Markers */}
        {mockZones.map((zone, index) => (
          <div
            key={zone.id}
            className={cn(
              'absolute w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all cursor-pointer hover:scale-110',
              zone.priority === 'critical' && 'bg-zone-critical text-white animate-pulse',
              zone.priority === 'high' && 'bg-zone-high text-white',
              zone.priority === 'medium' && 'bg-zone-medium text-black',
              zone.priority === 'low' && 'bg-zone-low text-white'
            )}
            style={{
              top: `${20 + index * 15}%`,
              left: `${30 + index * 12}%`,
            }}
          >
            {zone.sosCount}
          </div>
        ))}
        
        {/* Map Legend */}
        <div className="absolute bottom-4 right-4 bg-command-bg/90 backdrop-blur-sm rounded-lg p-3 border border-command-border">
          <h4 className="text-xs font-semibold text-command-foreground uppercase tracking-wide mb-2">
            Legend
          </h4>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-zone-critical" />
              <span className="text-command-foreground/80">Critical</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-zone-high" />
              <span className="text-command-foreground/80">High</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-zone-medium" />
              <span className="text-command-foreground/80">Medium</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-zone-low" />
              <span className="text-command-foreground/80">Low</span>
            </div>
          </div>
        </div>
        
        {/* Connection Lines (Simulated) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <line x1="38%" y1="27%" x2="50%" y2="42%" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="2" strokeDasharray="4,4" />
          <line x1="50%" y1="42%" x2="62%" y2="57%" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="2" strokeDasharray="4,4" />
        </svg>
      </div>
    </div>
  );
}
