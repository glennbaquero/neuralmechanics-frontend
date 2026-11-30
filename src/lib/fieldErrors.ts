import { ApiError } from '../api/client.ts';

export interface FormErrors<Field extends string> {
  fields: Partial<Record<Field, string>>;
  general: string[];
}

export const emptyFormErrors = <Field extends string>(): FormErrors<Field> => ({
  fields: {},
  general: [],
});

export function splitApiErrors<Field extends string>(
  error: unknown,
  knownFields: readonly Field[],
): FormErrors<Field> {
  const result = emptyFormErrors<Field>();
  const details = error instanceof ApiError ? error.details : [];

  for (const { field, message } of details) {
    const knownField = knownFields.find((candidate) => candidate === field);
    if (knownField && !result.fields[knownField]) result.fields[knownField] = message;
    else result.general.push(message);
  }

  if (details.length === 0) {
    result.general.push(error instanceof Error ? error.message : 'Something went wrong');
  }
  return result;
}
