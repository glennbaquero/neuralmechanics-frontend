import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="container header-inner">
          <NavLink to="/" className="brand">
            Patient Vitals
          </NavLink>
          <nav aria-label="Main">
            <NavLink to="/" end>Patients</NavLink>
            <NavLink to="/risk-assessment">Risk assessment</NavLink>
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
