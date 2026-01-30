import { useState } from 'react';
import { AlertTriangle, Shield, Phone, MapPin, CheckCircle, Radio } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { RescueCampsMap } from '@/components/RescueCampsMap';
import { DisasterSurvivalGuide } from '@/components/DisasterSurvivalGuide';

export default function CivilianDashboard() {
  const [sosTriggered, setSosTriggered] = useState(false);
  const [sosStatus, setSosStatus] = useState<'idle' | 'sending' | 'sent' | 'received'>('idle');
  const navigate = useNavigate();

  const handleSOS = () => {
    setSosTriggered(true);
    setSosStatus('sending');
    
    // Simulate SOS process
    setTimeout(() => setSosStatus('sent'), 1500);
    setTimeout(() => setSosStatus('received'), 3000);
  };

  const resetSOS = () => {
    setSosTriggered(false);
    setSosStatus('idle');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="font-bold text-lg">ResQLink</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-primary-foreground hover:bg-white/10"
            onClick={() => navigate('/')}
          >
            Exit
          </Button>
        </div>
      </header>

      <main className="container max-w-md mx-auto px-4 py-6 space-y-6">
        {/* SOS Section */}
        <section className="text-center">
          {!sosTriggered ? (
            <>
              <p className="text-sm text-muted-foreground mb-6">
                Press and hold the button below to send an emergency SOS
              </p>
              
              <button
                onClick={handleSOS}
                className="sos-button w-40 h-40 mx-auto flex items-center justify-center relative"
              >
                <span className="relative z-10 text-2xl font-bold">SOS</span>
              </button>
              
              <p className="mt-4 text-xs text-muted-foreground">
                Your location will be shared with rescue authorities
              </p>
            </>
          ) : (
            <Card className={cn(
              'border-2 transition-all',
              sosStatus === 'received' && 'border-zone-low bg-zone-low/5'
            )}>
              <CardContent className="p-6 text-center">
                {sosStatus === 'sending' && (
                  <>
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zone-high/20 flex items-center justify-center animate-pulse">
                      <Radio className="w-8 h-8 text-zone-high" />
                    </div>
                    <h3 className="font-semibold text-lg">Sending SOS...</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Transmitting your location to rescue center
                    </p>
                  </>
                )}
                
                {sosStatus === 'sent' && (
                  <>
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zone-medium/20 flex items-center justify-center">
                      <AlertTriangle className="w-8 h-8 text-zone-medium" />
                    </div>
                    <h3 className="font-semibold text-lg">SOS Sent</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Waiting for acknowledgment from authorities...
                    </p>
                  </>
                )}
                
                {sosStatus === 'received' && (
                  <>
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zone-low/20 flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-zone-low" />
                    </div>
                    <h3 className="font-semibold text-lg text-zone-low">Help is on the way!</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Rescue team has been notified of your location
                    </p>
                    <div className="mt-4 p-3 bg-muted rounded-lg text-left text-sm">
                      <p className="font-medium">Assigned Team: NDRF Alpha Unit</p>
                      <p className="text-muted-foreground">ETA: ~15 minutes</p>
                    </div>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={resetSOS}
                    >
                      Send Another SOS
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          )}
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-2 gap-3">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <Phone className="w-6 h-6 text-primary mb-2" />
              <span className="text-sm font-medium">Emergency Call</span>
              <span className="text-xs text-muted-foreground">112 / 100</span>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <MapPin className="w-6 h-6 text-primary mb-2" />
              <span className="text-sm font-medium">Share Location</span>
              <span className="text-xs text-muted-foreground">Via SMS</span>
            </CardContent>
          </Card>
        </section>

        {/* Current Alerts */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-zone-high" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 bg-zone-critical/10 border border-zone-critical/30 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <span className="zone-critical px-1.5 py-0.5 text-[10px] rounded font-semibold">CRITICAL</span>
                <span className="text-xs text-muted-foreground">2 hours ago</span>
              </div>
              <p className="text-sm font-medium">Flash Flood Warning</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Heavy flooding expected in Sector 12. Move to higher ground immediately.
              </p>
            </div>
            
            <div className="p-3 bg-zone-medium/10 border border-zone-medium/30 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <span className="zone-medium px-1.5 py-0.5 text-[10px] rounded font-semibold">WARNING</span>
                <span className="text-xs text-muted-foreground">5 hours ago</span>
              </div>
              <p className="text-sm font-medium">Power Outage Notice</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Grid failure in Malviya Nagar area. Restoration in progress.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Nearest Rescue Camps Map */}
        <RescueCampsMap />

        {/* Disaster Survival Instructions */}
        <DisasterSurvivalGuide activeDisasterType="flood" />
      </main>
    </div>
  );
}
