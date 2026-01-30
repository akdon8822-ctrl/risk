import { useState } from 'react';
import { ChevronDown, ChevronUp, WifiOff, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { survivalInstructions, type DisasterType } from '@/lib/survivalInstructions';

interface DisasterSurvivalGuideProps {
  activeDisasterType?: DisasterType;
}

export function DisasterSurvivalGuide({ activeDisasterType = 'flood' }: DisasterSurvivalGuideProps) {
  const [expandedId, setExpandedId] = useState<DisasterType | null>(activeDisasterType);

  const toggleExpand = (id: DisasterType) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Put active disaster type first
  const sortedInstructions = [...survivalInstructions].sort((a, b) => {
    if (a.id === activeDisasterType) return -1;
    if (b.id === activeDisasterType) return 1;
    return 0;
  });

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-zone-low" />
            Survival Instructions
          </div>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-normal">
            <WifiOff className="w-3 h-3" />
            Works Offline
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {sortedInstructions.map((instruction) => {
          const isExpanded = expandedId === instruction.id;
          const isActive = instruction.id === activeDisasterType;
          
          return (
            <div 
              key={instruction.id}
              className={cn(
                'rounded-lg border transition-all',
                isActive && 'border-zone-high bg-zone-high/5',
                !isActive && 'border-border/50 bg-muted/30'
              )}
            >
              <button
                onClick={() => toggleExpand(instruction.id)}
                className="w-full p-3 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{instruction.icon}</span>
                  <div>
                    <h4 className="text-sm font-medium flex items-center gap-2">
                      {instruction.title}
                      {isActive && (
                        <span className="text-[9px] px-1.5 py-0.5 bg-zone-high text-white rounded font-semibold">
                          ACTIVE ALERT
                        </span>
                      )}
                    </h4>
                    {!isExpanded && (
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {instruction.criticalAction}
                      </p>
                    )}
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
              
              {isExpanded && (
                <div className="px-3 pb-3 pt-0">
                  {/* Critical Action Highlight */}
                  <div className="p-2 bg-zone-critical/10 border border-zone-critical/30 rounded-lg mb-2">
                    <p className="text-xs font-semibold text-zone-critical flex items-center gap-1">
                      ⚠️ Critical Action: {instruction.criticalAction}
                    </p>
                  </div>
                  
                  {/* Instructions List */}
                  <ul className="space-y-1.5">
                    {instruction.instructions.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs">
                        <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 text-[10px] font-semibold mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
        
        <p className="text-[10px] text-muted-foreground text-center pt-1">
          ✓ Authority-approved instructions • Available in all conditions
        </p>
      </CardContent>
    </Card>
  );
}
