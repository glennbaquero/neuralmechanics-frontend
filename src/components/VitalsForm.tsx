import { useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '../api/client.ts';
import { emptyFormErrors, splitApiErrors, type FormErrors } from '../lib/fieldErrors.ts';
import { toNumber } from '../lib/vitals.ts';
import type { Visit } from '../types.ts';
import ErrorAlert from './ErrorAlert.tsx';
import { InputField, TextAreaField } from './FormField.tsx';

interface VitalsFormValues {
  heartRate: string;
  systolic: string;
  diastolic: string;
  temperature: string;
  notes: string;
}

type VitalsFormField = keyof VitalsFormValues | 'bloodPressure';

const EMPTY_VITALS: VitalsFormValues = {
  heartRate: '',
  systolic: '',
  diastolic: '',
  temperature: '',
  notes: '',
};

const SERVER_FIELD_TO_FORM_FIELD: Record<string, VitalsFormField> = {
  heartRate: 'heartRate',
  'bloodPressure.systolic': 'systolic',
  'bloodPressure.diastolic': 'diastolic',
  bloodPressure: 'bloodPressure',
  temperature: 'temperature',
  notes: 'notes',
};

interface VitalsFormProps {
  patientId: string;
  onAdded: (visit: Visit) => void;
}

export default function VitalsForm({ patientId, onAdded }: VitalsFormProps) {
  const [values, setValues] = useState<VitalsFormValues>(EMPTY_VITALS);
  const [errors, setErrors] = useState<FormErrors<VitalsFormField>>(emptyFormErrors);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as keyof VitalsFormValues;
    const { value } = event.target;
    setValues((previous) => ({ ...previous, [field]: value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrors(emptyFormErrors());
    try {
      const visit = await api.addVisit(patientId, {
        heartRate: toNumber(values.heartRate),
        bloodPressure: {
          systolic: toNumber(values.systolic),
          diastolic: toNumber(values.diastolic),
        },
        temperature: toNumber(values.temperature),
        notes: values.notes.trim() || undefined,
      });
      setValues(EMPTY_VITALS);
      onAdded(visit);
    } catch (error) {
      const serverErrors = splitApiErrors(error, Object.keys(SERVER_FIELD_TO_FORM_FIELD));
      const fields: FormErrors<VitalsFormField>['fields'] = {};
      for (const [serverField, message] of Object.entries(serverErrors.fields)) {
        fields[SERVER_FIELD_TO_FORM_FIELD[serverField]] = message;
      }
      setErrors({ fields, general: serverErrors.general });
    } finally {
      setSubmitting(false);
    }
  }

  const fieldErrors = errors.fields;

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Record visit vitals</h2>
      <ErrorAlert messages={errors.general} />
      <div className="grid-2">
        <InputField
          label="Heart rate (bpm)"
          name="heartRate"
          type="number"
          inputMode="numeric"
          min={20}
          max={250}
          step={1}
          required
          value={values.heartRate}
          onChange={handleChange}
          error={fieldErrors.heartRate}
        />
        <InputField
          label="Temperature (°C)"
          name="temperature"
          type="number"
          inputMode="decimal"
          min={30}
          max={45}
          step={0.1}
          required
          value={values.temperature}
          onChange={handleChange}
          error={fieldErrors.temperature}
        />
      </div>
      <fieldset className="pressure-group" aria-invalid={Boolean(fieldErrors.bloodPressure)}>
        <legend>Blood pressure (mmHg)</legend>
        <div className="grid-2">
          <InputField
            label="Systolic"
            name="systolic"
            type="number"
            inputMode="numeric"
            min={50}
            max={300}
            step={1}
            required
            value={values.systolic}
            onChange={handleChange}
            error={fieldErrors.systolic}
          />
          <InputField
            label="Diastolic"
            name="diastolic"
            type="number"
            inputMode="numeric"
            min={20}
            max={200}
            step={1}
            required
            value={values.diastolic}
            onChange={handleChange}
            error={fieldErrors.diastolic}
          />
        </div>
        {fieldErrors.bloodPressure && (
          <small className="field-error">{fieldErrors.bloodPressure}</small>
        )}
      </fieldset>
      <TextAreaField
        label="Notes (optional)"
        name="notes"
        rows={3}
        maxLength={1000}
        value={values.notes}
        onChange={handleChange}
        error={fieldErrors.notes}
      />
      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Saving...' : 'Add visit'}
      </button>
    </form>
  );
}
