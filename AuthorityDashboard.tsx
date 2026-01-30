import { useState } from 'react';
import { 
  Shield, AlertTriangle, Users, Radio, Bell, Settings, LogOut,
  Map, ListFilter, Clock, RefreshCw, ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { StatsCard } from '@/components/StatsCard';
import { SOSCard } from '@/components/SOSCard';
import { RescueTeamCard } from '@/components/RescueTeamCard';
import { DisasterMap } from '@/components/DisasterMap';
import { ZoneBadge } from '@/components/ZoneBadge';
import { mockSOSAlerts, mockRescueTeams, mockZones, disasterStats } from '@/lib/mockData';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function AuthorityDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'critical' | 'high' | 'pending'>('all');

  const filteredAlerts = mockSOSAlerts.filter(alert => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'critical') return alert.zonePriority === 'critical';
    if (selectedFilter === 'high') return alert.zonePriority === 'high';
    if (selectedFilter === 'pending') return alert.status === 'pending';
    return true;
  });

  const pendingCriticalCount = mockSOSAlerts.filter(
    a => a.status === 'pending' && a.zonePriority === 'critical'
  ).length;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-56 flex-col bg-sidebar border-r border-sidebar-border">
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-sidebar-primary" />
            <span className="font-bold text-lg text-sidebar-foreground">ResQLink</span>
          </div>
          <p className="text-xs text-sidebar-foreground/60 mt-1">Command Center</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {[
            { id: 'overview', label: 'Overview', icon: Map },
            { id: 'alerts', label: 'SOS Alerts', icon: AlertTriangle, badge: pendingCriticalCount },
            { id: 'teams', label: 'Rescue Teams', icon: Users },
            { id: 'zones', label: 'Zone Control', icon: Radio },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                'w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                activeTab === item.id 
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground' 
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )}
            >
              <item.icon className="w-4 h-4" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold bg-zone-critical text-white rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-sidebar-border space-y-1">
          <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
          <button 
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50"
          >
            <LogOut className="w-4 h-4" />
            <span>Exit Dashboard</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-card border-b px-4 lg:px-6 py-3 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="lg:hidden flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <span className="font-bold">ResQLink</span>
              </div>
              <div className="hidden md:block">
                <h1 className="font-semibold">Disaster Response Dashboard</h1>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Last updated: {disasterStats.lastUpdated.toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="hidden sm:flex">
                <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                Refresh
              </Button>
              <Button variant="outline" size="icon" className="relative">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-zone-critical text-[10px] text-white rounded-full flex items-center justify-center font-bold">
                  3
                </span>
              </Button>
            </div>
          </div>
        </header>

        {/* Mobile Tab Navigation */}
        <div className="lg:hidden border-b bg-card px-4 py-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full">
              <TabsTrigger value="overview" className="flex-1">Overview</TabsTrigger>
              <TabsTrigger value="alerts" className="flex-1 relative">
                Alerts
                {pendingCriticalCount > 0 && (
                  <span className="ml-1 px-1 py-0.5 text-[10px] bg-zone-critical text-white rounded-full">
                    {pendingCriticalCount}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="teams" className="flex-1">Teams</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
                <StatsCard
                  title="Pending SOS"
                  value={disasterStats.pendingSOS}
                  subtitle="Awaiting response"
                  icon={AlertTriangle}
                  variant="critical"
                  trend="up"
                  trendValue="+12 in last hour"
                />
                <StatsCard
                  title="Active Teams"
                  value={disasterStats.activeTeams}
                  subtitle={`${disasterStats.availableTeams} available`}
                  icon={Users}
                  variant="default"
                />
                <StatsCard
                  title="Critical Zones"
                  value={disasterStats.criticalZones}
                  subtitle="Immediate attention"
                  icon={Radio}
                  variant="warning"
                />
                <StatsCard
                  title="Rescued"
                  value={disasterStats.resolvedSOS}
                  subtitle="People saved"
                  icon={Shield}
                  variant="success"
                />
              </div>

              {/* Map and Alerts Grid */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Map className="w-4 h-4" />
                        Live Disaster Map
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <DisasterMap className="h-[400px]" />
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-zone-critical" />
                          Priority Alerts
                        </span>
                        <Button variant="ghost" size="sm" onClick={() => setActiveTab('alerts')}>
                          View All
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {mockSOSAlerts
                        .filter(a => a.status === 'pending')
                        .slice(0, 3)
                        .map((alert) => (
                          <SOSCard key={alert.id} alert={alert} compact />
                        ))}
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Zone Overview */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Zone Status Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full compact-table">
                      <thead>
                        <tr className="border-b text-left text-xs text-muted-foreground uppercase">
                          <th className="pb-2 font-medium">Zone</th>
                          <th className="pb-2 font-medium">Priority</th>
                          <th className="pb-2 font-medium">SOS Count</th>
                          <th className="pb-2 font-medium">Affected Population</th>
                          <th className="pb-2 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {mockZones.map((zone) => (
                          <tr key={zone.id} className="border-b last:border-0">
                            <td className="py-2 font-medium">{zone.name}</td>
                            <td className="py-2">
                              <ZoneBadge priority={zone.priority} size="sm" />
                            </td>
                            <td className="py-2 font-mono">{zone.sosCount}</td>
                            <td className="py-2">{zone.affectedPopulation.toLocaleString()}</td>
                            <td className="py-2">
                              <Button variant="ghost" size="sm">Details</Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">SOS Alerts</h2>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      <ListFilter className="w-3.5 h-3.5 mr-1.5" />
                      Filter
                      <ChevronDown className="w-3.5 h-3.5 ml-1.5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setSelectedFilter('all')}>All Alerts</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSelectedFilter('critical')}>Critical Only</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSelectedFilter('high')}>High Priority</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSelectedFilter('pending')}>Pending Only</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredAlerts.map((alert) => (
                  <SOSCard 
                    key={alert.id} 
                    alert={alert}
                    onAssign={(id) => console.log('Assign team to:', id)}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'teams' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Rescue Teams</h2>
                <Button size="sm">
                  <Users className="w-3.5 h-3.5 mr-1.5" />
                  Add Team
                </Button>
              </div>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {mockRescueTeams.map((team) => (
                  <RescueTeamCard key={team.id} team={team} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'zones' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Zone Control</h2>
              <Card>
                <CardContent className="p-6">
                  <DisasterMap className="h-[500px]" />
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
