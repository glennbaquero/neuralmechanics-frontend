import type {
  FieldError,
  NewPatient,
  NewVisit,
  Patient,
  PatientSummary,
  RiskAssessment,
  RiskInput,
  Visit,
} from '../types.ts';

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api/v1';

export class ApiError extends Error {
  readonly status: number;
  readonly details: FieldError[];

  constructor(status: number, message: string, details: FieldError[] = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST';
  body?: unknown;
  signal?: AbortSignal;
}

interface ErrorResponse {
  message?: string;
  details?: FieldError[];
}

async function request<ResponseBody>(path: string, options: RequestOptions = {}): Promise<ResponseBody> {
  const { method = 'GET', body, signal } = options;
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      signal,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new ApiError(0, 'Cannot reach the server.');
  }

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const errorBody = (data ?? {}) as ErrorResponse;
    const message = errorBody.message ?? `Request failed (${response.status})`;
    throw new ApiError(response.status, message, errorBody.details);
  }
  return data as ResponseBody;
}

const encode = encodeURIComponent;

export const api = {
  listPatients: (options?: RequestOptions) => request<PatientSummary[]>('/patients', options),
  getPatient: (patientId: string, options?: RequestOptions) => request<Patient>(`/patients/${encode(patientId)}`, options),
  createPatient: (patient: NewPatient) => request<Patient>('/patients', { method: 'POST', body: patient }),
  addVisit: (patientId: string, vitals: NewVisit) => request<Visit>(`/patients/${encode(patientId)}/visits`, { method: 'POST', body: vitals }),
  assessRisk: (input: RiskInput) => request<RiskAssessment>('/risk-assessment', { method: 'POST', body: input }),
};
