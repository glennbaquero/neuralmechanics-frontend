import { api } from '../api/client.ts';
import ErrorAlert from '../components/ErrorAlert.tsx';
import PatientForm from '../components/PatientForm.tsx';
import PatientList from '../components/PatientList.tsx';
import { useApiResource } from '../hooks/useApiResource.ts';

export default function PatientsPage() {
  const {
    data: patients,
    error,
    loading,
    reload,
  } = useApiResource((signal) => api.listPatients({ signal }), []);

  return (
    <>
      <h1 className="page-title">Patients</h1>
      <div className="layout-2">
        <PatientForm onCreated={reload} />
        <section className="card">
          <h2>
            Registered patients {patients && <span className="count">{patients.length}</span>}
          </h2>
          {loading && !patients && <p className="muted">Loading...</p>}
          <ErrorAlert messages={error ? [error.message] : []} />
          {patients && <PatientList patients={patients} />}
        </section>
      </div>
    </>
  );
}
