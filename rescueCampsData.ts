export type CampType = 'rescue' | 'relief' | 'shelter' | 'medical';

export interface RescueCamp {
  id: string;
  name: string;
  type: CampType;
  distance: number; // in meters
  address: string;
  capacity: number;
  currentOccupancy: number;
  facilities: string[];
  coordinates: { lat: number; lng: number };
  isOpen: boolean;
  lastSynced: Date;
}

export const mockRescueCamps: RescueCamp[] = [
  {
    id: 'CAMP-001',
    name: 'Government School Relief Center',
    type: 'relief',
    distance: 500,
    address: 'Sector 12, Main Road, Jaipur',
    capacity: 500,
    currentOccupancy: 234,
    facilities: ['Food', 'Water', 'Blankets', 'First Aid'],
    coordinates: { lat: 26.9134, lng: 75.7883 },
    isOpen: true,
    lastSynced: new Date(),
  },
  {
    id: 'CAMP-002',
    name: 'Community Hall Shelter',
    type: 'shelter',
    distance: 850,
    address: 'Gandhi Nagar, Block B, Jaipur',
    capacity: 200,
    currentOccupancy: 156,
    facilities: ['Shelter', 'Water', 'Sanitation'],
    coordinates: { lat: 26.9180, lng: 75.7920 },
    isOpen: true,
    lastSynced: new Date(),
  },
  {
    id: 'CAMP-003',
    name: 'District Hospital Medical Point',
    type: 'medical',
    distance: 1200,
    address: 'Malviya Nagar, Medical Complex',
    capacity: 100,
    currentOccupancy: 78,
    facilities: ['Emergency Care', 'Ambulance', 'Medicines', 'Doctors'],
    coordinates: { lat: 26.9050, lng: 75.7800 },
    isOpen: true,
    lastSynced: new Date(),
  },
  {
    id: 'CAMP-004',
    name: 'NDRF Rescue Base Camp',
    type: 'rescue',
    distance: 2300,
    address: 'Sanganer Road, Near Airport',
    capacity: 300,
    currentOccupancy: 89,
    facilities: ['Rescue Teams', 'Boats', 'Equipment', 'First Aid'],
    coordinates: { lat: 26.8980, lng: 75.7700 },
    isOpen: true,
    lastSynced: new Date(),
  },
  {
    id: 'CAMP-005',
    name: 'Temple Complex Shelter',
    type: 'shelter',
    distance: 3100,
    address: 'Vaishali Nagar, Temple Road',
    capacity: 150,
    currentOccupancy: 45,
    facilities: ['Shelter', 'Food', 'Water'],
    coordinates: { lat: 26.9300, lng: 75.8100 },
    isOpen: true,
    lastSynced: new Date(),
  },
];

export const formatDistance = (meters: number): string => {
  if (meters < 1000) {
    return `${meters}m away`;
  }
  return `${(meters / 1000).toFixed(1)} km away`;
};

export const getCampTypeLabel = (type: CampType): string => {
  const labels: Record<CampType, string> = {
    rescue: 'Rescue Camp',
    relief: 'Relief Center',
    shelter: 'Shelter',
    medical: 'Medical Aid',
  };
  return labels[type];
};
