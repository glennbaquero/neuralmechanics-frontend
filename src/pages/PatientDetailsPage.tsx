import { Link, useParams } from 'react-router-dom';
import { api, ApiError } from '../api/client.ts';
import ErrorAlert from '../components/ErrorAlert.tsx';
import RiskAssessmentForm from '../components/RiskAssessmentForm.tsx';
import VitalsForm from '../components/VitalsForm.tsx';
import VitalsList from '../components/VitalsList.tsx';
import { useApiResource } from '../hooks/useApiResource.ts';
import { formatDate, fullName } from '../lib/format.ts';
import { sortVisitsDesc } from '../lib/vitals.ts';
import type { Visit } from '../types.ts';

export default function PatientDetailsPage() {
  const { patientId = '' } = useParams();
  const {
    data: patient,
    error,
    loading,
    setData,
  } = useApiResource((signal) => api.getPatient(patientId, { signal }), [patientId]);

  if (loading && !patient) return <p className="muted">Loading patient...</p>;

  if (error || !patient) {
    const isNotFound = error instanceof ApiError && error.status === 404;
    return (
      <div className="card narrow">
        <h1>{isNotFound ? 'Patient not found' : 'Something went wrong'}</h1>
        <ErrorAlert messages={error ? [error.message] : []} />
        <Link to="/">Back to patients</Link>
      </div>
    );
  }

  const handleVisitAdded = (visit: Visit) => setData((current) => current && { ...current, visits: [visit, ...current.visits] });

  const [latestVisit] = sortVisitsDesc(patient.visits);

  return (
    <>
      <Link to="/" className="back-link">
        All patients
      </Link>
      <header className="patient-header card">
        <div>
          <h1>{fullName(patient)}</h1>
          <p className="muted">
            Born {formatDate(patient.dateOfBirth)} ({patient.age} years)
          </p>
        </div>
        <code className="patient-id" title="Patient ID">
          {patient.patientId}
        </code>
      </header>
      <div className="layout-2">
        <div className="stack">
          <VitalsForm patientId={patient.patientId} onAdded={handleVisitAdded} />
          <RiskAssessmentForm
            title="Risk assessment (latest visit)"
            initialValues={{
              age: patient.age,
              systolicBloodPressure: latestVisit?.bloodPressure.systolic,
            }}
          />
        </div>
        <VitalsList visits={patient.visits} />
      </div>
    </>
  );
}
