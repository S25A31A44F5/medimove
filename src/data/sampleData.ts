import type {
  DemoRequest,
  EmergencyType,
  FirstAidGuide,
  HospitalService,
  RequestStatus,
  SampleAmbulance,
  SampleHospital,
} from '../types/medimove';

export const EMERGENCY_TYPES: {
  value: EmergencyType;
  label: string;
  description: string;
}[] = [
  {
    value: 'Accident',
    label: 'Accident',
    description: 'Falls, road incidents, or visible injuries',
  },
  {
    value: 'Breathing difficulty',
    label: 'Breathing difficulty',
    description: 'Shortness of breath or airway distress',
  },
  {
    value: 'Chest pain',
    label: 'Chest pain',
    description: 'Sudden chest discomfort, pressure, or tightness',
  },
  {
    value: 'Other',
    label: 'Other',
    description: 'Other urgent medical support needed',
  },
];

export const REQUEST_STATUS_STEPS: Exclude<RequestStatus, 'Cancelled'>[] = [
  'Request received',
  'Ambulance assigned',
  'On the way',
  'Arrived',
];

export const ALL_REQUEST_STATUSES: RequestStatus[] = [
  'Request received',
  'Ambulance assigned',
  'On the way',
  'Arrived',
  'Cancelled',
];

export const HOSPITAL_SERVICE_FILTERS: HospitalService[] = [
  'Emergency Care',
  'Trauma',
  "Children's Care",
  'Cardiac Care',
  'Stroke Unit',
  '24/7 Pharmacy',
];

export const SAMPLE_DEMO_LOCATIONS: string[] = [
  'Sample Location: North Campus Gate 2, Maple Avenue (Demo GPS)',
  'Sample Location: 410 Oakridge Plaza, Sector B (Demo GPS)',
  'Sample Location: Riverside Community Library Entrance (Demo GPS)',
];

export const SAMPLE_HOSPITALS: SampleHospital[] = [
  {
    id: 'hosp-sample-1',
    name: 'Harborview Community Hospital (Sample)',
    address: '120 Harbor Blvd, Central District (Sample Address)',
    phone: '(555) 010-2400 (Sample)',
    services: ['Emergency Care', 'Trauma', 'Cardiac Care', '24/7 Pharmacy'],
    sampleDistance: '2.4 km (Sample distance)',
    availabilityNote: '24/7 Sample Emergency Desk',
  },
  {
    id: 'hosp-sample-2',
    name: "St. Jude's Family & Children's Clinic (Sample)",
    address: '85 Willow Street, Eastside (Sample Address)',
    phone: '(555) 010-3180 (Sample)',
    services: ['Emergency Care', "Children's Care", '24/7 Pharmacy'],
    sampleDistance: '3.1 km (Sample distance)',
    availabilityNote: "Sample Pediatric & Family Care",
  },
  {
    id: 'hosp-sample-3',
    name: 'Metro Regional Trauma Center (Sample)',
    address: '500 University Parkway, North Wing (Sample Address)',
    phone: '(555) 010-4900 (Sample)',
    services: ['Emergency Care', 'Trauma', 'Stroke Unit', 'Cardiac Care'],
    sampleDistance: '4.6 km (Sample distance)',
    availabilityNote: 'Sample Level-1 Trauma Prototype Listing',
  },
  {
    id: 'hosp-sample-4',
    name: 'Lakeside Heart & Urgent Care (Sample)',
    address: '214 Lakefront Drive, West Bay (Sample Address)',
    phone: '(555) 010-5520 (Sample)',
    services: ['Emergency Care', 'Cardiac Care', 'Stroke Unit'],
    sampleDistance: '5.2 km (Sample distance)',
    availabilityNote: 'Sample Cardiac & Urgent Response',
  },
  {
    id: 'hosp-sample-5',
    name: "Sunrise Children's & Trauma Hospital (Sample)",
    address: '19 Meadow Lane, South Park (Sample Address)',
    phone: '(555) 010-6710 (Sample)',
    services: ['Emergency Care', "Children's Care", 'Trauma', '24/7 Pharmacy'],
    sampleDistance: '6.0 km (Sample distance)',
    availabilityNote: 'Sample Youth & Emergency Prototype Center',
  },
  {
    id: 'hosp-sample-6',
    name: 'Pinecrest General Care Hospital (Sample)',
    address: '740 Pinecrest Road, Uptown (Sample Address)',
    phone: '(555) 010-7830 (Sample)',
    services: ['Emergency Care', '24/7 Pharmacy', 'Stroke Unit'],
    sampleDistance: '6.8 km (Sample distance)',
    availabilityNote: 'Sample General Emergency Unit',
  },
];

export const SAMPLE_AMBULANCES: SampleAmbulance[] = [
  {
    id: 'amb-1',
    callSign: 'DEMO-UNIT-01',
    vehicleType: 'Basic Life Support (Sample)',
    status: 'Available',
    baseStation: 'Central Sample Hub',
    note: 'Ready for prototype assignment',
  },
  {
    id: 'amb-2',
    callSign: 'DEMO-UNIT-02',
    vehicleType: 'Advanced Care Prototype (Sample)',
    status: 'Busy',
    baseStation: 'North Sample Station',
    note: 'Assigned to sample request DEMO-MM-1042',
  },
  {
    id: 'amb-3',
    callSign: 'DEMO-UNIT-03',
    vehicleType: 'Rapid Response Van (Sample)',
    status: 'Returning',
    baseStation: 'Eastside Sample Post',
    note: 'Returning to sample hub after demo run',
  },
  {
    id: 'amb-4',
    callSign: 'DEMO-UNIT-04',
    vehicleType: 'Pediatric Support Unit (Sample)',
    status: 'Available',
    baseStation: 'Willow Street Sample Bay',
    note: 'Standby in sample fleet pool',
  },
  {
    id: 'amb-5',
    callSign: 'DEMO-UNIT-05',
    vehicleType: 'Basic Life Support (Sample)',
    status: 'Busy',
    baseStation: 'Lakeside Sample Post',
    note: 'Assigned to sample request DEMO-MM-1039',
  },
];

export const INITIAL_DEMO_REQUESTS: DemoRequest[] = [
  {
    id: 'DEMO-MM-1042',
    patientName: 'Aarav Patel (Sample)',
    phone: '(555) 014-2201',
    emergencyType: 'Chest pain',
    location: 'Sample Location: 410 Oakridge Plaza, Sector B',
    medicalNote: 'Sample note: Mild history of high blood pressure.',
    emergencyContact: 'Meera Patel — (555) 014-2299',
    status: 'On the way',
    createdAt: '2026-12-11T18:52:00.000Z',
    updatedAt: '2026-12-11T18:57:00.000Z',
    assignedUnit: 'DEMO-UNIT-02',
    demoEtaLabel: '~6 mins (Demo estimate)',
    isDemoLocationUsed: true,
  },
  {
    id: 'DEMO-MM-1039',
    patientName: 'Maya Lin (Sample)',
    phone: '(555) 018-4412',
    emergencyType: 'Accident',
    location: 'Sample Location: Elm & 4th Crosswalk, Central District',
    medicalNote: 'Sample note: Minor ankle sprain after bicycle slip.',
    emergencyContact: 'David Lin — (555) 018-4400',
    status: 'Ambulance assigned',
    createdAt: '2026-12-11T18:45:00.000Z',
    updatedAt: '2026-12-11T18:48:00.000Z',
    assignedUnit: 'DEMO-UNIT-05',
    demoEtaLabel: '~10 mins (Demo estimate)',
    isDemoLocationUsed: false,
  },
  {
    id: 'DEMO-MM-1035',
    patientName: 'Jordan Brooks (Sample)',
    phone: '(555) 019-7731',
    emergencyType: 'Breathing difficulty',
    location: 'Sample Location: North Campus Dormitory Block C',
    medicalNote: '',
    emergencyContact: 'Sam Brooks — (555) 019-7700',
    status: 'Arrived',
    createdAt: '2026-12-11T18:10:00.000Z',
    updatedAt: '2026-12-11T18:24:00.000Z',
    assignedUnit: 'DEMO-UNIT-01',
    demoEtaLabel: 'Arrived (Demo)',
    isDemoLocationUsed: true,
  },
];

export const FIRST_AID_GUIDES: FirstAidGuide[] = [
  {
    id: 'guide-breathing',
    title: 'Breathing Difficulty or Choking',
    category: 'Airway & Breathing',
    summary:
      'General calm steps while waiting for trained emergency responders.',
    steps: [
      'Help the person sit upright in a comfortable, slightly forward-leaning position unless injured.',
      'Loosen tight collars, scarves, or belts around the neck and chest.',
      'Keep the area calm and well-ventilated; avoid crowding around the person.',
      'If the person has prescribed rescue medication (such as an inhaler), help them reach it.',
    ],
    whenToSeekImmediateHelp:
      'Call local emergency services right away if lips turn bluish, speech is impossible, or breathing suddenly worsens.',
  },
  {
    id: 'guide-chest',
    title: 'Sudden Chest Discomfort',
    category: 'Comfort & Rest',
    summary:
      'General supportive actions to keep someone safe and still until professional help arrives.',
    steps: [
      'Have the person stop any physical activity immediately and sit or rest comfortably.',
      'Loosen tight clothing and keep them calm and warm.',
      'Do not leave the person alone while waiting for emergency responders.',
      'Be ready to share the time discomfort started with the emergency dispatcher.',
    ],
    whenToSeekImmediateHelp:
      'Always contact local emergency services immediately for unexplained chest pressure, dizziness, or pain spreading to the arm, jaw, or back.',
  },
  {
    id: 'guide-bleeding',
    title: 'Minor Cuts & Surface Bleeding',
    category: 'Wound Care',
    summary:
      'Basic clean-pressure steps for everyday minor bleeding before clinical evaluation.',
    steps: [
      'Wash or sanitize your hands if possible, or use clean disposable gloves.',
      'Apply gentle, steady direct pressure using a clean cloth or sterile gauze pad.',
      'If clean cloth soaks through, place another pad on top rather than removing the first.',
      'Once bleeding slows, rinse minor scrapes with clean running water and cover cleanly.',
    ],
    whenToSeekImmediateHelp:
      'Seek urgent emergency care if bleeding does not slow after 10 minutes of firm pressure, is spurting, or involves a deep wound.',
  },
  {
    id: 'guide-burns',
    title: 'Minor Thermal Burns',
    category: 'Burns & Scalds',
    summary:
      'Simple cooling first-aid guidance for minor heat burns from household incidents.',
    steps: [
      'Move away from the heat source safely.',
      'Cool the area under cool (not ice-cold) running water for about 10–20 minutes.',
      'Gently remove rings, watches, or tight items near the area before swelling starts, unless stuck.',
      'Cover loosely with a clean, non-fluffy cloth or sterile non-stick dressing; do not apply butter or ice.',
    ],
    whenToSeekImmediateHelp:
      'Contact emergency services for large burns, burns on the face/hands/joints, electrical or chemical burns, or blistered deep skin.',
  },
  {
    id: 'guide-fainting',
    title: 'Fainting or Sudden Weakness',
    category: 'Consciousness',
    summary:
      'General support steps if someone feels lightheaded or briefly faints.',
    steps: [
      'Help the person lie flat on their back in a safe spot away from hazards.',
      'Check if they are awake and breathing normally; speak calmly and clearly.',
      'Loosen tight clothing and offer fresh air; avoid giving food or drink until fully alert.',
      'Allow them to rest for several minutes before slowly sitting up.',
    ],
    whenToSeekImmediateHelp:
      'Call emergency services immediately if the person does not wake up quickly, is not breathing normally, fell and hit their head, or seems confused.',
  },
  {
    id: 'guide-sprain',
    title: 'Suspected Sprains & Immobilization',
    category: 'Mobility & Falls',
    summary:
      'General comfort measures after a minor fall or limb injury while awaiting assessment.',
    steps: [
      'Encourage the person to keep the injured limb still and avoid putting weight on it.',
      'Support the area gently with a pillow or folded jacket in the position found.',
      'Apply a cloth-wrapped cool pack for short intervals if comfortable for minor swelling.',
      'Do not try to forcefully straighten or push back a visibly deformed joint or bone.',
    ],
    whenToSeekImmediateHelp:
      'Call emergency help for severe pain, numbness, pale/cold skin below the injury, or suspected neck, back, or head injury.',
  },
];

export function getDemoEtaForStatus(status: RequestStatus): string {
  switch (status) {
    case 'Request received':
      return '~14 mins (Demo estimate)';
    case 'Ambulance assigned':
      return '~10 mins (Demo estimate)';
    case 'On the way':
      return '~6 mins (Demo estimate)';
    case 'Arrived':
      return 'Arrived (Demo)';
    case 'Cancelled':
      return 'Cancelled (Demo)';
  }
}
