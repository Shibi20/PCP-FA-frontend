import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import PlacementDashboardPage from '../pages/PlacementDashboardPage.jsx';
import PlacementResourcePage from '../pages/PlacementResourcePage.jsx';
import ReportsPage from '../pages/ReportsPage.jsx';

const AppRouter = () => (
  <>
    <Navbar />
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<PlacementDashboardPage />} />
      </Route>
      <Route element={<ProtectedRoute allowedRoles={['admin', 'placement_officer']} />}>
        <Route path="/placement/:resource" element={<PlacementResourcePage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  </>
);

export default AppRouter;
