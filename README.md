# Patient Vitals App (Frontend)

Single-page application for the Patient Vitals Tracking System, built with **React 19**,
**TypeScript**, **React Router 7** and **Vite**. State is handled with standard React Hooks
(`useState`, `useEffect`, `useMemo`, `useCallback`).

```
frontend/
├── index.html
├── vercel.json                 SPA fallback so deep links work on Vercel
├── vite.config.ts              Dev server and /api proxy to the backend
└── src/
    ├── main.tsx                App entry, router setup
    ├── App.tsx                 Routes
    ├── types.ts                Patient, Visit and Risk types
    ├── styles.css
    ├── api/client.ts           Typed fetch client and ApiError
    ├── hooks/useApiResource.ts Data loading with abortable requests
    ├── lib/
    │   ├── fieldErrors.ts      Maps API validation errors to form fields
    │   ├── format.ts           Name and date formatting
    │   └── vitals.ts           Visit sorting and normal-range checks
    ├── components/
    │   ├── Layout.tsx          Header and navigation
    │   ├── PatientForm.tsx     Create patient form
    │   ├── PatientList.tsx     Registered patients
    │   ├── VitalsForm.tsx      Add visit vitals form
    │   ├── VitalsList.tsx      Visit history table (most recent first)
    │   ├── RiskAssessmentForm.tsx
    │   ├── FormField.tsx       Labelled input and textarea with errors
    │   └── ErrorAlert.tsx
    └── pages/
        ├── PatientsPage.tsx
        ├── PatientDetailsPage.tsx
        ├── RiskAssessmentPage.tsx
        └── NotFoundPage.tsx
```

---

## How to Run the Application

### Prerequisites

- **Node.js 20.19+ or 22.12+** (required by Vite). Check with `node -v`.
- npm (comes with Node.js)
- The backend API running on `http://localhost:4000` (see [`../backend/README.md`](../backend/README.md)).

### Install and start

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**. The Vite dev server forwards every `/api` request to
`http://localhost:4000`, so no CORS or environment setup is needed.

### Scripts

| Command             | Description                                          |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Start the dev server on port 5173                    |
| `npm run build`     | Type check, then build for production into `dist/`   |
| `npm run preview`   | Serve the production build locally                   |
| `npm run typecheck` | TypeScript strict type check only                    |

### Configuration (optional)

| Variable           | Default                 | Purpose                                         |
| ------------------ | ----------------------- | ----------------------------------------------- |
| `API_PROXY_TARGET` | `http://localhost:4000` | Where the dev server forwards `/api` requests   |
| `VITE_API_URL`     | `/api/v1`               | API base URL when the API is not proxied (set it to the backend URL on Vercel) |

See `.env.example`.

---

## Screens

| Route                   | Screen                  | What it does                                                                 |
| ----------------------- | ----------------------- | ---------------------------------------------------------------------------- |
| `/`                     | Patient Creation View   | Form to register a patient (first name, last name, date of birth) and the list of registered patients. A new patient opens their record. |
| `/patients/:patientId`  | Patient Details View    | Form to add visit vitals, and the list of all visits **sorted by visit date, most recent first**. Values outside typical adult ranges are labelled HIGH or LOW. Includes a risk panel prefilled with the patient's age and latest systolic blood pressure. |
| `/risk-assessment`      | Risk Assessment         | Standalone cardiovascular risk calculator showing the score and risk level. |

Server validation errors are shown inline under the matching field. The browser also checks
required fields and numeric ranges before submitting.

The API endpoints used by the app are documented in
[`../backend/README.md`](../backend/README.md#api-routes-documentation).

---

## Improvements if Given More Time
