import type { NewPatient } from '../types.ts';

export const fullName = (patient: Pick<NewPatient, 'firstName' | 'lastName'>) =>
  `${patient.firstName} ${patient.lastName}`;

const dateTimeFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' });

export const formatDateTime = (isoTimestamp: string) =>
  dateTimeFormat.format(new Date(isoTimestamp));

export const formatDate = (isoDate: string) => dateFormat.format(new Date(`${isoDate}T00:00:00Z`));

export function todayIsoDate(now = new Date()) {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
