import { Link } from 'react-router-dom';
import { formatDate, formatDateTime, fullName } from '../lib/format.ts';
import type { PatientSummary } from '../types.ts';

interface PatientListProps {
  patients: PatientSummary[];
}

function describeVisits(patient: PatientSummary) {
  const visitLabel = patient.visitCount === 1 ? 'visit' : 'visits';
  const lastVisit = patient.lastVisitAt ? `, last ${formatDateTime(patient.lastVisitAt)}` : '';
  return `${patient.visitCount} ${visitLabel}${lastVisit}`;
}

export default function PatientList({ patients }: PatientListProps) {
  if (patients.length === 0) {
    return <p className="muted">No patients yet. Register one to get started.</p>;
  }

  return (
    <ul className="patient-list">
      {patients.map((patient) => (
        <li key={patient.patientId}>
          <Link to={`/patients/${patient.patientId}`}>
            <strong>{fullName(patient)}</strong>
            <span className="muted">
              Born {formatDate(patient.dateOfBirth)} ({patient.age} years) | {describeVisits(patient)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
