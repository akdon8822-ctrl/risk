import { Shield, Users, Radio, AlertTriangle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

export default function Index() {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'civilian',
      title: 'Civilian',
      description: 'Send SOS alerts, receive safety updates, and access emergency information',
      icon: Users,
      color: 'bg-zone-low',
      route: '/civilian',
    },
    {
      id: 'authority',
      title: 'Authority / Admin',
      description: 'Command center dashboard for managing zones, teams, and disaster response',
      icon: Radio,
      color: 'bg-command-accent',
      route: '/authority',
    },
    {
      id: 'rescue',
      title: 'Rescue Team',
      description: 'Receive assignments, update mission status, and coordinate rescues',
      icon: AlertTriangle,
      color: 'bg-zone-high',
      route: '/rescue',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-command-accent/5">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-primary">ResQLink</h1>
            <p className="text-xs text-muted-foreground -mt-0.5">Disaster Response System</p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-8 lg:py-16">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zone-critical/10 text-zone-critical text-sm font-medium mb-4">
            <span className="status-dot status-engaged" />
            Active Disaster Response Mode
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Multi-Channel Emergency
            <span className="block gradient-text">Communication Platform</span>
          </h2>
          
          <p className="text-muted-foreground lg:text-lg max-w-xl mx-auto">
            Reliable SOS delivery, zone-based prioritization, and intelligent rescue coordination — even during network failures.
          </p>
        </div>

        {/* Role Selection */}
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-sm text-muted-foreground mb-6">
            Select your role to access the appropriate dashboard
          </p>
          
          <div className="grid md:grid-cols-3 gap-4">
            {roles.map((role) => (
              <Card 
                key={role.id}
                className="group cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 overflow-hidden"
                onClick={() => navigate(role.route)}
              >
                <CardContent className="p-0">
                  <div className={`h-2 ${role.color}`} />
                  <div className="p-5">
                    <div className={`w-12 h-12 rounded-xl ${role.color}/10 flex items-center justify-center mb-4`}>
                      <role.icon className={`w-6 h-6 ${role.color.replace('bg-', 'text-')}`} />
                    </div>
                    
                    <h3 className="font-semibold text-lg mb-2">{role.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{role.description}</p>
                    
                    <Button 
                      variant="ghost" 
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    >
                      Enter Dashboard
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="max-w-4xl mx-auto mt-16">
          <h3 className="text-center text-lg font-semibold mb-8">Key Capabilities</h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Offline-First', desc: 'Works without internet' },
              { label: 'Multi-Channel', desc: 'SMS, Voice, Push' },
              { label: 'Zone Priority', desc: 'Intelligent classification' },
              { label: 'Real-Time', desc: 'Live coordination' },
            ].map((feature, i) => (
              <div 
                key={i}
                className="text-center p-4 rounded-lg bg-card border"
              >
                <p className="font-semibold text-sm">{feature.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-6 mt-auto">
        <p className="text-center text-xs text-muted-foreground">
          ResQLink • Disaster Communication & Resource Rescue Allocator System • Demo Prototype
        </p>
      </footer>
    </div>
  );
}
