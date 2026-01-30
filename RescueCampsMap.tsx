import { MapPin, Navigation, Building, Heart, Home, Shield, WifiOff } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { mockRescueCamps, formatDistance, getCampTypeLabel, type CampType } from '@/lib/rescueCampsData';

const campTypeConfig: Record<CampType, { icon: typeof MapPin; colorClass: string }> = {
  rescue: { icon: Shield, colorClass: 'text-primary bg-primary/20' },
  relief: { icon: Building, colorClass: 'text-zone-medium bg-zone-medium/20' },
  shelter: { icon: Home, colorClass: 'text-zone-low bg-zone-low/20' },
  medical: { icon: Heart, colorClass: 'text-zone-critical bg-zone-critical/20' },
};

export function RescueCampsMap() {
  const sortedCamps = [...mockRescueCamps].sort((a, b) => a.distance - b.distance);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Nearest Rescue Camps
          </div>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-normal">
            <WifiOff className="w-3 h-3" />
            Works Offline
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {/* Mini Map Preview */}
        <div className="relative bg-slate-900 rounded-lg h-32 overflow-hidden">
          {/* Grid Background */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(rgba(59, 130, 246, 0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px',
            }}
          />
          
          {/* User Location */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-4 h-4 bg-primary rounded-full animate-ping absolute" />
            <div className="w-4 h-4 bg-primary rounded-full relative z-10 flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
          </div>
          
          {/* Camp Markers */}
          {sortedCamps.slice(0, 4).map((camp, index) => {
            const config = campTypeConfig[camp.type];
            const Icon = config.icon;
            const positions = [
              { top: '20%', left: '70%' },
              { top: '60%', left: '25%' },
              { top: '30%', left: '35%' },
              { top: '70%', left: '75%' },
            ];
            return (
              <div
                key={camp.id}
                className="absolute"
                style={positions[index]}
              >
                <div className={cn('w-6 h-6 rounded-full flex items-center justify-center', config.colorClass)}>
                  <Icon className="w-3 h-3" />
                </div>
              </div>
            );
          })}
          
          {/* Legend */}
          <div className="absolute bottom-2 left-2 right-2 flex justify-center gap-3 text-[9px] text-white/70">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-primary" /> You
            </span>
            <span className="flex items-center gap-1">
              <Shield className="w-2.5 h-2.5" /> Rescue
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-2.5 h-2.5" /> Medical
            </span>
            <span className="flex items-center gap-1">
              <Home className="w-2.5 h-2.5" /> Shelter
            </span>
          </div>
        </div>

        {/* Camp List */}
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {sortedCamps.map((camp) => {
            const config = campTypeConfig[camp.type];
            const Icon = config.icon;
            const occupancyPercent = Math.round((camp.currentOccupancy / camp.capacity) * 100);
            
            return (
              <div 
                key={camp.id}
                className="p-2.5 bg-muted/50 rounded-lg border border-border/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 flex-1 min-w-0">
                    <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', config.colorClass)}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium truncate">{camp.name}</h4>
                      <p className="text-[10px] text-muted-foreground truncate">{camp.address}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary rounded font-medium">
                          {getCampTypeLabel(camp.type)}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {occupancyPercent}% full
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs font-semibold text-primary whitespace-nowrap">
                      {formatDistance(camp.distance)}
                    </span>
                    <Button size="sm" variant="outline" className="h-6 text-[10px] px-2">
                      <Navigation className="w-3 h-3 mr-1" />
                      Directions
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <p className="text-[10px] text-muted-foreground text-center pt-1">
          📍 Camp locations verified by authorities • Last synced: Just now
        </p>
      </CardContent>
    </Card>
  );
}
