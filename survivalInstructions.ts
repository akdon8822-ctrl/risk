export type DisasterType = 'tsunami' | 'flood' | 'cyclone' | 'landslide' | 'wildfire' | 'earthquake';

export interface SurvivalInstruction {
  id: DisasterType;
  title: string;
  icon: string;
  instructions: string[];
  criticalAction: string;
}

export const survivalInstructions: SurvivalInstruction[] = [
  {
    id: 'earthquake',
    title: 'Earthquake',
    icon: '⚡',
    criticalAction: 'Drop, Cover, and Hold On',
    instructions: [
      'Drop to your hands and knees immediately',
      'Take cover under a sturdy desk or table',
      'Hold on until the shaking stops',
      'Stay away from glass and heavy objects',
      'Move to open areas after shaking stops',
      'Avoid damaged structures and fallen power lines',
      'Be prepared for aftershocks',
    ],
  },
  {
    id: 'flood',
    title: 'Flood',
    icon: '🌊',
    criticalAction: 'Move to higher ground immediately',
    instructions: [
      'Move to higher floors or elevated areas',
      'Never walk or drive through flowing water',
      '6 inches of water can knock you down',
      'Switch off electricity if instructed',
      'Use SMS or missed-call SOS if trapped',
      'Avoid bridges over fast-moving water',
      'Do not return home until officially cleared',
    ],
  },
  {
    id: 'cyclone',
    title: 'Cyclone',
    icon: '🌪️',
    criticalAction: 'Stay indoors away from windows',
    instructions: [
      'Stay indoors and away from windows',
      'Move to an interior room or basement',
      'Secure loose objects beforehand',
      'Keep emergency kit ready',
      'Fill bathtubs and containers with water',
      'Follow authority alerts and evacuation orders',
      'Wait for official all-clear before going out',
    ],
  },
  {
    id: 'tsunami',
    title: 'Tsunami',
    icon: '🌊',
    criticalAction: 'Move immediately to higher ground',
    instructions: [
      'Move immediately to higher ground or inland',
      'Avoid coastal roads and bridges',
      'Get to at least 100 feet above sea level',
      'Do not wait for an official warning if you feel shaking',
      'Stay away from the coast until officially cleared',
      'Do not return to low-lying areas',
      'Follow evacuation routes shown in app',
    ],
  },
  {
    id: 'landslide',
    title: 'Landslide',
    icon: '⛰️',
    criticalAction: 'Move away from slopes immediately',
    instructions: [
      'Move away from steep slopes and hill faces',
      'Avoid riverbanks and narrow valleys',
      'Watch for warning signs: cracks, unusual sounds',
      'If indoors, take cover under sturdy furniture',
      'Evacuate immediately if instructed',
      'Do not enter damaged buildings',
      'Report any cracks or shifting to authorities',
    ],
  },
  {
    id: 'wildfire',
    title: 'Wildfire',
    icon: '🔥',
    criticalAction: 'Evacuate in the opposite direction of fire',
    instructions: [
      'Move away from the direction of fire',
      'Cover nose and mouth with wet cloth',
      'Avoid dense smoke zones',
      'Follow evacuation alerts promptly',
      'If trapped, find a body of water or cleared area',
      'Close all windows and doors if sheltering',
      'Turn off gas and propane',
    ],
  },
];
