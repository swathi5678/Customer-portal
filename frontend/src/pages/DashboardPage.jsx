import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Spinner from '../components/Spinner';
import StatCard from '../components/StatCard';
import { fetchDashboard } from '../services/portalService';

export default function DashboardPage() {
  const [state, setState] = useState({ loading: true, data: null });

  useEffect(() => {
    fetchDashboard()
      .then((data) => setState({ loading: false, data }))
      .catch((error) => {
        toast.error(error.response?.data?.message || 'Dashboard load failed');
        setState({ loading: false, data: null });
      });
  }, []);

  if (state.loading) return <Spinner />;
  if (!state.data) return <p>No dashboard data found.</p>;

  const { summary, salesOrders, deliveries } = state.data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Sales Orders" value={summary.totalSalesOrders} />
        <StatCard title="Total Deliveries" value={summary.totalDeliveries} />
        <StatCard title="Outstanding Amount" value={summary.outstandingAmount} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card">
          <h3 className="mb-3 font-medium">Recent Sales Orders</h3>
          {salesOrders.slice(0, 5).map((row, i) => (
            <p key={`${row.VBELN}-${i}`} className="py-1 text-sm text-slate-700">{row.VBELN} • {row.ERDAT || row.DATE}</p>
          ))}
        </section>
        <section className="card">
          <h3 className="mb-3 font-medium">Recent Deliveries</h3>
          {deliveries.slice(0, 5).map((row, i) => (
            <p key={`${row.VBELN}-${i}`} className="py-1 text-sm text-slate-700">{row.VBELN} • {row.WADAT || row.DATE}</p>
          ))}
        </section>
      </div>
    </div>
  );
}
