import { Link, NavLink } from 'react-router-dom';

const nav = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/profile', label: 'Profile' },
  { to: '/sales', label: 'Sales' },
  { to: '/delivery', label: 'Delivery' },
  { to: '/finance', label: 'Finance' }
];

export default function AppLayout({ children, onLogout }) {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <aside className="w-full border-r bg-white p-4 md:w-60">
        <Link to="/dashboard" className="block text-xl font-semibold text-brand">SAP Portal</Link>
        <nav className="mt-6 space-y-1">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-brand text-white' : 'text-slate-600 hover:bg-slate-100'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1">
        <header className="flex items-center justify-between border-b bg-white px-6 py-4">
          <h1 className="text-lg font-medium text-slate-800">Customer Portal</h1>
          <button onClick={onLogout} className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white">Logout</button>
        </header>
        <section className="p-6">{children}</section>
      </main>
    </div>
  );
}
