export type ZonePriority = 'critical' | 'high' | 'medium' | 'low';
export type TeamStatus = 'available' | 'assigned' | 'engaged' | 'offline';
export type SOSStatus = 'pending' | 'assigned' | 'in-progress' | 'resolved';
export type TeamType = 'medical' | 'fire' | 'ndrf' | 'volunteer' | 'police';

export interface SOSAlert {
  id: string;
  name: string;
  phone: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    accuracy: 'exact' | 'approximate' | 'last-known';
  };
  timestamp: Date;
  message: string;
  status: SOSStatus;
  zonePriority: ZonePriority;
  assignedTeam?: string;
  peopleCount?: number;
}

export interface RescueTeam {
  id: string;
  name: string;
  type: TeamType;
  personnel: number;
  status: TeamStatus;
  equipment: string[];
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  currentAssignment?: string;
  completedRescues: number;
}

export interface Zone {
  id: string;
  name: string;
  priority: ZonePriority;
  sosCount: number;
  affectedPopulation: number;
  coordinates: { lat: number; lng: number };
}

export const mockSOSAlerts: SOSAlert[] = [
  {
    id: 'SOS-001',
    name: 'Ramesh Kumar',
    phone: '+91 98765 43210',
    location: {
      lat: 26.9124,
      lng: 75.7873,
      address: 'Sector 12, Jaipur, Rajasthan',
      accuracy: 'exact',
    },
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    message: 'Trapped on rooftop, water rising fast. 4 people including elderly.',
    status: 'pending',
    zonePriority: 'critical',
    peopleCount: 4,
  },
  {
    id: 'SOS-002',
    name: 'Priya Sharma',
    phone: '+91 87654 32109',
    location: {
      lat: 26.9200,
      lng: 75.7950,
      address: 'Gandhi Nagar, Jaipur, Rajasthan',
      accuracy: 'exact',
    },
    timestamp: new Date(Date.now() - 12 * 60 * 1000),
    message: 'House collapsed partially. Need medical help for injured child.',
    status: 'assigned',
    zonePriority: 'critical',
    assignedTeam: 'TEAM-001',
    peopleCount: 3,
  },
  {
    id: 'SOS-003',
    name: 'Mohammed Ali',
    phone: '+91 76543 21098',
    location: {
      lat: 26.9050,
      lng: 75.7800,
      address: 'Malviya Nagar, Jaipur, Rajasthan',
      accuracy: 'approximate',
    },
    timestamp: new Date(Date.now() - 25 * 60 * 1000),
    message: 'Stranded in vehicle. Road flooded. Low battery.',
    status: 'in-progress',
    zonePriority: 'high',
    assignedTeam: 'TEAM-003',
    peopleCount: 2,
  },
  {
    id: 'SOS-004',
    name: 'Sunita Devi',
    phone: '+91 65432 10987',
    location: {
      lat: 26.8980,
      lng: 75.7700,
      address: 'Sanganer, Jaipur, Rajasthan',
      accuracy: 'last-known',
    },
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    message: 'Need food and water. Stuck for 2 days.',
    status: 'pending',
    zonePriority: 'medium',
    peopleCount: 6,
  },
  {
    id: 'SOS-005',
    name: 'Vikram Singh',
    phone: '+91 54321 09876',
    location: {
      lat: 26.9300,
      lng: 75.8100,
      address: 'Vaishali Nagar, Jaipur, Rajasthan',
      accuracy: 'exact',
    },
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    message: 'Power lines down near house. Dangerous situation.',
    status: 'resolved',
    zonePriority: 'high',
    assignedTeam: 'TEAM-002',
    peopleCount: 1,
  },
];

export const mockRescueTeams: RescueTeam[] = [
  {
    id: 'TEAM-001',
    name: 'NDRF Alpha Unit',
    type: 'ndrf',
    personnel: 12,
    status: 'engaged',
    equipment: ['Rescue Boat', 'Medical Kit', 'Life Jackets', 'Stretchers'],
    location: {
      lat: 26.9180,
      lng: 75.7920,
      address: 'En route to Gandhi Nagar',
    },
    currentAssignment: 'SOS-002',
    completedRescues: 8,
  },
  {
    id: 'TEAM-002',
    name: 'Fire Brigade Unit 7',
    type: 'fire',
    personnel: 8,
    status: 'available',
    equipment: ['Fire Truck', 'Hydraulic Rescue Tools', 'First Aid'],
    location: {
      lat: 26.9050,
      lng: 75.7850,
      address: 'Fire Station, Malviya Nagar',
    },
    completedRescues: 5,
  },
  {
    id: 'TEAM-003',
    name: 'Medical Response Team',
    type: 'medical',
    personnel: 6,
    status: 'engaged',
    equipment: ['Ambulance', 'Emergency Medical Supplies', 'Defibrillator'],
    location: {
      lat: 26.9070,
      lng: 75.7780,
      address: 'Near Malviya Nagar crossing',
    },
    currentAssignment: 'SOS-003',
    completedRescues: 12,
  },
  {
    id: 'TEAM-004',
    name: 'Volunteer Squad Beta',
    type: 'volunteer',
    personnel: 15,
    status: 'available',
    equipment: ['Life Jackets', 'Ropes', 'Flashlights', 'Food Supplies'],
    location: {
      lat: 26.9000,
      lng: 75.7750,
      address: 'Community Center, Sanganer',
    },
    completedRescues: 3,
  },
  {
    id: 'TEAM-005',
    name: 'Police Rescue Unit',
    type: 'police',
    personnel: 10,
    status: 'assigned',
    equipment: ['Patrol Boats', 'Communication Equipment', 'First Aid'],
    location: {
      lat: 26.9250,
      lng: 75.8050,
      address: 'Police HQ, Vaishali Nagar',
    },
    currentAssignment: 'SOS-005',
    completedRescues: 6,
  },
];

export const mockZones: Zone[] = [
  {
    id: 'ZONE-001',
    name: 'Sector 12 - Downtown',
    priority: 'critical',
    sosCount: 24,
    affectedPopulation: 1250,
    coordinates: { lat: 26.9124, lng: 75.7873 },
  },
  {
    id: 'ZONE-002',
    name: 'Gandhi Nagar',
    priority: 'critical',
    sosCount: 18,
    affectedPopulation: 890,
    coordinates: { lat: 26.9200, lng: 75.7950 },
  },
  {
    id: 'ZONE-003',
    name: 'Malviya Nagar',
    priority: 'high',
    sosCount: 12,
    affectedPopulation: 560,
    coordinates: { lat: 26.9050, lng: 75.7800 },
  },
  {
    id: 'ZONE-004',
    name: 'Sanganer',
    priority: 'medium',
    sosCount: 6,
    affectedPopulation: 320,
    coordinates: { lat: 26.8980, lng: 75.7700 },
  },
  {
    id: 'ZONE-005',
    name: 'Vaishali Nagar',
    priority: 'low',
    sosCount: 2,
    affectedPopulation: 150,
    coordinates: { lat: 26.9300, lng: 75.8100 },
  },
];

export const disasterStats = {
  totalSOS: 62,
  pendingSOS: 28,
  resolvedSOS: 34,
  activeTeams: 5,
  availableTeams: 2,
  affectedPopulation: 3170,
  criticalZones: 2,
  lastUpdated: new Date(),
};
