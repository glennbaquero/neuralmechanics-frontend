import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import PatientDetailsPage from './pages/PatientDetailsPage.tsx';
import PatientsPage from './pages/PatientsPage.tsx';
import RiskAssessmentPage from './pages/RiskAssessmentPage.tsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<PatientsPage />} />
        <Route path="patients/:patientId" element={<PatientDetailsPage />} />
        <Route path="risk-assessment" element={<RiskAssessmentPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
