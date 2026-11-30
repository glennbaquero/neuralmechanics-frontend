export interface BloodPressure {
  systolic: number;
  diastolic: number;
}

export interface Visit {
  visitId: string;
  timestamp: string;
  heartRate: number;
  bloodPressure: BloodPressure;
  temperature: number;
  notes: string | null;
}

export interface Patient {
  patientId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  createdAt: string;
  age: number;
  visits: Visit[];
}

export interface PatientSummary extends Omit<Patient, 'visits'> {
  visitCount: number;
  lastVisitAt: string | null;
}

export interface NewPatient {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
}

export interface NewVisit {
  heartRate?: number;
  bloodPressure: Partial<BloodPressure>;
  temperature?: number;
  notes?: string;
}

export interface RiskInput {
  age?: number;
  systolicBloodPressure?: number;
}

export type RiskLevel = 'Low Risk' | 'High Risk';

export interface RiskAssessment {
  riskScore: number;
  riskLevel: RiskLevel;
  input: Required<RiskInput>;
}

export interface FieldError {
  field: string;
  message: string;
}
