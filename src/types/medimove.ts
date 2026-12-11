export type ScreenId =
  | 'home'
  | 'request'
  | 'tracking'
  | 'hospitals'
  | 'first-aid'
  | 'admin'
  | 'about';

export type EmergencyType =
  | 'Accident'
  | 'Breathing difficulty'
  | 'Chest pain'
  | 'Other';

export type RequestStatus =
  | 'Request received'
  | 'Ambulance assigned'
  | 'On the way'
  | 'Arrived'
  | 'Cancelled';

export type AmbulanceStatus = 'Available' | 'Busy' | 'Returning';

export type HospitalService =
  | 'Emergency Care'
  | 'Trauma'
  | "Children's Care"
  | 'Cardiac Care'
  | 'Stroke Unit'
  | '24/7 Pharmacy';

export interface DemoRequest {
  id: string;
  patientName: string;
  phone: string;
  emergencyType: EmergencyType;
  location: string;
  medicalNote: string;
  emergencyContact: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
  assignedUnit: string;
  demoEtaLabel: string;
  isDemoLocationUsed: boolean;
}

export interface RequestFormValues {
  patientName: string;
  phone: string;
  emergencyType: EmergencyType | '';
  location: string;
  medicalNote: string;
  emergencyContact: string;
  isDemoLocationUsed: boolean;
}

export interface SampleHospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  services: HospitalService[];
  sampleDistance: string;
  availabilityNote: string;
}

export interface SampleAmbulance {
  id: string;
  callSign: string;
  vehicleType: string;
  status: AmbulanceStatus;
  baseStation: string;
  note: string;
}

export interface FirstAidGuide {
  id: string;
  title: string;
  category: string;
  summary: string;
  steps: string[];
  whenToSeekImmediateHelp: string;
}
