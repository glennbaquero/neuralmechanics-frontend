import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '../api/client.ts';
import { emptyFormErrors, splitApiErrors, type FormErrors } from '../lib/fieldErrors.ts';
import { toNumber } from '../lib/vitals.ts';
import type { RiskAssessment, RiskInput, RiskLevel } from '../types.ts';
import ErrorAlert from './ErrorAlert.tsx';
import { InputField } from './FormField.tsx';

type RiskField = keyof RiskInput;

interface RiskFormValues {
  age: string;
  systolicBloodPressure: string;
}

const RISK_FIELDS: RiskField[] = ['age', 'systolicBloodPressure'];

const RISK_LEVEL_CLASS: Record<RiskLevel, string> = {
  'Low Risk': 'risk-low',
  'High Risk': 'risk-high',
};

const toFormValues = ({ age, systolicBloodPressure }: RiskInput = {}): RiskFormValues => ({ age: age?.toString() ?? '', systolicBloodPressure: systolicBloodPressure?.toString() ?? '' });

interface RiskAssessmentFormProps {
  title: string;
  initialValues?: RiskInput;
}

export default function RiskAssessmentForm({ title, initialValues }: RiskAssessmentFormProps) {
  const [values, setValues] = useState<RiskFormValues>(() => toFormValues(initialValues));
  const [result, setResult] = useState<RiskAssessment | null>(null);
  const [errors, setErrors] = useState<FormErrors<RiskField>>(emptyFormErrors);
  const [submitting, setSubmitting] = useState(false);

  const initialAge = initialValues?.age;
  const initialSystolic = initialValues?.systolicBloodPressure;

  useEffect(() => {
    setValues(toFormValues({ age: initialAge, systolicBloodPressure: initialSystolic }));
    setResult(null);
  }, [initialAge, initialSystolic]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const field = event.target.name as RiskField;
    const { value } = event.target;
    setValues((previous) => ({ ...previous, [field]: value }));
    setResult(null);
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrors(emptyFormErrors());
    try {
      const assessment = await api.assessRisk({
        age: toNumber(values.age),
        systolicBloodPressure: toNumber(values.systolicBloodPressure),
      });
      setResult(assessment);
    } catch (error) {
      setErrors(splitApiErrors(error, RISK_FIELDS));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{title}</h2>
      <ErrorAlert messages={errors.general} />
      <div className="grid-2">
        <InputField
          label="Age (years)"
          name="age"
          type="number"
          min={0}
          max={130}
          step="any"
          required
          value={values.age}
          onChange={handleChange}
          error={errors.fields.age}
        />
        <InputField
          label="Systolic BP (mmHg)"
          name="systolicBloodPressure"
          type="number"
          min={50}
          max={300}
          step="any"
          required
          value={values.systolicBloodPressure}
          onChange={handleChange}
          error={errors.fields.systolicBloodPressure}
        />
      </div>
      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Calculating...' : 'Calculate risk'}
      </button>

      {result && (
        <div className={`risk-result ${RISK_LEVEL_CLASS[result.riskLevel]}`} role="status">
          <div>
            <div className="risk-label">Risk score</div>
            <div className="risk-score">{result.riskScore}</div>
          </div>
          <div className="risk-level">{result.riskLevel}</div>
        </div>
      )}
      <p className="disclaimer">
        Demo model, not for clinical use. Score = (age x 0.5) + (systolic BP x 0.3) - 30. A score
        of 50 or above is High Risk, otherwise Low Risk.
      </p>
    </form>
  );
}
