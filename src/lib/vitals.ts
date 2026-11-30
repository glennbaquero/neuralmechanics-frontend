import type { Visit } from '../types.ts';

export type VitalStatus = 'low' | 'high' | null;

export interface VitalStatuses {
  heartRate: VitalStatus;
  bloodPressure: VitalStatus;
  temperature: VitalStatus;
}

export const sortVisitsDesc = (visits: Visit[]) => [...visits].sort((first, second) => Date.parse(second.timestamp) - Date.parse(first.timestamp));

const statusFor = (value: number, low: number, high: number): VitalStatus => {
  if (value < low) return 'low';
  if (value > high) return 'high';
  return null;
};

export function vitalStatuses({ heartRate, bloodPressure, temperature }: Visit): VitalStatuses {
  const isHighPressure = bloodPressure.systolic >= 140 || bloodPressure.diastolic >= 90;
  const isLowPressure = bloodPressure.systolic < 90 || bloodPressure.diastolic < 60;
  return {
    heartRate: statusFor(heartRate, 60, 100),
    bloodPressure: isHighPressure ? 'high' : isLowPressure ? 'low' : null,
    temperature: statusFor(temperature, 36, 37.9),
  };
}

export const toNumber = (value: string) => (value.trim() === '' ? undefined : Number(value));
