import { useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '../api/client.ts';
import { emptyFormErrors, splitApiErrors, type FormErrors } from '../lib/fieldErrors.ts';
import { todayIsoDate } from '../lib/format.ts';
import type { NewPatient, Patient } from '../types.ts';
import ErrorAlert from './ErrorAlert.tsx';
import { InputField } from './FormField.tsx';

type PatientField = keyof NewPatient;

const EMPTY_PATIENT: NewPatient = { firstName: '', lastName: '', dateOfBirth: '' };
const PATIENT_FIELDS: PatientField[] = ['firstName', 'lastName', 'dateOfBirth'];

interface PatientFormProps {
  onCreated: (patient: Patient) => void;
}

export default function PatientForm({ onCreated }: PatientFormProps) {
  const [values, setValues] = useState<NewPatient>(EMPTY_PATIENT);
  const [errors, setErrors] = useState<FormErrors<PatientField>>(emptyFormErrors);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const field = event.target.name as PatientField;
    const { value } = event.target;
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, fields: { ...previous.fields, [field]: undefined } }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrors(emptyFormErrors());
    try {
      const patient = await api.createPatient(values);
      setValues(EMPTY_PATIENT);
      onCreated(patient);
    } catch (error) {
      setErrors(splitApiErrors(error, PATIENT_FIELDS));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Register a new patient</h2>
      <ErrorAlert messages={errors.general} />
      <div className="grid-2">
        <InputField
          label="First name"
          name="firstName"
          value={values.firstName}
          onChange={handleChange}
          error={errors.fields.firstName}
          required
          maxLength={100}
          autoComplete="off"
        />
        <InputField
          label="Last name"
          name="lastName"
          value={values.lastName}
          onChange={handleChange}
          error={errors.fields.lastName}
          required
          maxLength={100}
          autoComplete="off"
        />
      </div>
      <InputField
        label="Date of birth"
        name="dateOfBirth"
        type="date"
        value={values.dateOfBirth}
        onChange={handleChange}
        error={errors.fields.dateOfBirth}
        required
        max={todayIsoDate()}
      />
      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Saving...' : 'Create patient'}
      </button>
    </form>
  );
}
