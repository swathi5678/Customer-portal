import { Navigate, Route, Routes } from 'react-router-dom';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AppLayout from './layouts/AppLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import SalesPage from './pages/SalesPage';
import DeliveryPage from './pages/DeliveryPage';
import FinancePage from './pages/FinancePage';
import { useAuth } from './hooks/useAuth';
import { fetchDashboard } from './services/portalService';

export default function App() {
  const auth = useAuth();
  const [salesDelivery, setSalesDelivery] = useState({ salesOrders: [], deliveries: [] });

  useEffect(() => {
    if (!auth.isAuthenticated) return;
    fetchDashboard()
      .then((data) => setSalesDelivery({ salesOrders: data.salesOrders, deliveries: data.deliveries }))
      .catch(() => toast.error('Could not preload sales & delivery data'));
  }, [auth.isAuthenticated]);

  if (!auth.isAuthenticated) {
    return <LoginPage onAuth={auth.login} />;
  }

  return (
    <AppLayout onLogout={auth.logout}>
      <Routes>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/sales" element={<SalesPage rows={salesDelivery.salesOrders} />} />
        <Route path="/delivery" element={<DeliveryPage rows={salesDelivery.deliveries} />} />
        <Route path="/finance" element={<FinancePage customerId={auth.customerId} />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppLayout>
  );
}
