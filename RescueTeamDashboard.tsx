import { useState } from 'react';
import { 
  Shield, AlertTriangle, MapPin, Clock, Users, CheckCircle, 
  Navigation, Phone, MessageSquare, Camera
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ZoneBadge } from '@/components/ZoneBadge';
import { StatusIndicator } from '@/components/StatusIndicator';
import { TeamTypeBadge } from '@/components/TeamTypeBadge';
import { mockSOSAlerts, mockRescueTeams } from '@/lib/mockData';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function RescueTeamDashboard() {
  const navigate = useNavigate();
  const [currentStatus, setCurrentStatus] = useState<'available' | 'assigned' | 'engaged'>('engaged');
  const [activeTab, setActiveTab] = useState('current');
  
  // Simulate current team and assignment
  const currentTeam = mockRescueTeams[0]; // NDRF Alpha Unit
  const currentAssignment = mockSOSAlerts.find(a => a.id === 'SOS-002');

  const handleStatusUpdate = (status: 'available' | 'engaged') => {
    setCurrentStatus(status);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <div>
              <span className="font-bold text-sm">ResQLink</span>
              <p className="text-[10px] text-primary-foreground/70">Rescue Team Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusIndicator status={currentStatus} size="sm" />
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-primary-foreground hover:bg-white/10"
              onClick={() => navigate('/')}
            >
              Exit
            </Button>
          </div>
        </div>
      </header>

      {/* Team Info Bar */}
      <div className="bg-card border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <TeamTypeBadge type={currentTeam.type} />
            <div>
              <h2 className="font-semibold text-sm">{currentTeam.name}</h2>
              <p className="text-xs text-muted-foreground">{currentTeam.personnel} personnel • {currentTeam.completedRescues} rescues</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              size="sm" 
              variant={currentStatus === 'available' ? 'default' : 'outline'}
              onClick={() => handleStatusUpdate('available')}
              className="text-xs"
            >
              Available
            </Button>
            <Button 
              size="sm" 
              variant={currentStatus === 'engaged' ? 'default' : 'outline'}
              onClick={() => handleStatusUpdate('engaged')}
              className="text-xs"
            >
              Engaged
            </Button>
          </div>
        </div>
      </div>

      <main className="container max-w-3xl mx-auto px-4 py-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full mb-4">
            <TabsTrigger value="current" className="flex-1">Current Mission</TabsTrigger>
            <TabsTrigger value="queue" className="flex-1">Queue (2)</TabsTrigger>
            <TabsTrigger value="completed" className="flex-1">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-4">
            {currentAssignment ? (
              <>
                {/* Mission Header */}
                <Card className="border-zone-critical/50">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs text-muted-foreground">{currentAssignment.id}</span>
                          <ZoneBadge priority={currentAssignment.zonePriority} size="sm" />
                        </div>
                        <h3 className="font-semibold">{currentAssignment.name}</h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                          <Phone className="w-3 h-3" />
                          {currentAssignment.phone}
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        <Phone className="w-3.5 h-3.5 mr-1" />
                        Call
                      </Button>
                    </div>

                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm">{currentAssignment.message}</p>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {currentAssignment.peopleCount} people
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        12 min ago
                      </span>
                      <Badge variant="outline" className="text-[10px]">
                        {currentAssignment.location.accuracy.toUpperCase()}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Location */}
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Location
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-2">{currentAssignment.location.address}</p>
                    <div className="aspect-video bg-slate-800 rounded-lg flex items-center justify-center mb-3">
                      <p className="text-slate-400 text-sm">Map View</p>
                    </div>
                    <Button className="w-full" variant="secondary">
                      <Navigation className="w-4 h-4 mr-2" />
                      Open in Google Maps
                    </Button>
                  </CardContent>
                </Card>

                {/* Mission Progress */}
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Mission Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { label: 'En Route', completed: true },
                        { label: 'On Site', completed: true },
                        { label: 'Rescue in Progress', completed: false, current: true },
                        { label: 'Evacuation Complete', completed: false },
                        { label: 'Mission Report', completed: false },
                      ].map((step, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className={cn(
                            'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                            step.completed && 'bg-zone-low text-white',
                            step.current && 'bg-zone-high text-white animate-pulse',
                            !step.completed && !step.current && 'bg-muted text-muted-foreground'
                          )}>
                            {step.completed ? <CheckCircle className="w-4 h-4" /> : index + 1}
                          </div>
                          <span className={cn(
                            'text-sm',
                            step.completed && 'text-muted-foreground line-through',
                            step.current && 'font-semibold'
                          )}>
                            {step.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t">
                      <Progress value={60} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">60% Complete</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-auto py-3 flex flex-col gap-1">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-xs">Send Update</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-3 flex flex-col gap-1">
                    <Camera className="w-5 h-5" />
                    <span className="text-xs">Add Photo</span>
                  </Button>
                </div>

                {/* Complete Mission Button */}
                <Button className="w-full" size="lg">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark Rescue Complete
                </Button>
              </>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <CheckCircle className="w-12 h-12 text-zone-low mx-auto mb-3" />
                  <h3 className="font-semibold mb-1">No Active Mission</h3>
                  <p className="text-sm text-muted-foreground">
                    You'll be notified when a new mission is assigned
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="queue" className="space-y-3">
            {mockSOSAlerts
              .filter(a => a.status === 'pending')
              .slice(0, 2)
              .map((alert) => (
                <Card key={alert.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs text-muted-foreground">{alert.id}</span>
                          <ZoneBadge priority={alert.zonePriority} size="sm" />
                        </div>
                        <h4 className="font-medium text-sm">{alert.name}</h4>
                        <p className="text-xs text-muted-foreground truncate mt-0.5 max-w-[200px]">
                          {alert.location.address}
                        </p>
                      </div>
                      <Button size="sm" variant="outline">View</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-3">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs text-muted-foreground">SOS-005</span>
                      <Badge variant="outline" className="text-[10px] text-zone-low border-zone-low">
                        RESOLVED
                      </Badge>
                    </div>
                    <h4 className="font-medium text-sm">Vikram Singh</h4>
                    <p className="text-xs text-muted-foreground">Completed 1 hour ago</p>
                  </div>
                  <Button size="sm" variant="ghost">Report</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
