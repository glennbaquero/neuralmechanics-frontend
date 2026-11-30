import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import PatientsPage from './pages/PatientsPage.tsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<PatientsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
