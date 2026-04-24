import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Spinner from '../components/Spinner';
import { fetchProfile } from '../services/portalService';

export default function ProfilePage() {
  const [state, setState] = useState({ loading: true, data: null });

  useEffect(() => {
    fetchProfile()
      .then((data) => setState({ loading: false, data }))
      .catch((error) => {
        toast.error(error.response?.data?.message || 'Profile load failed');
        setState({ loading: false, data: null });
      });
  }, []);

  if (state.loading) return <Spinner />;
  if (!state.data) return <p>No profile data found.</p>;

  const data = state.data;

  return (
    <div className="card grid gap-4 md:grid-cols-2">
      <p><b>Name:</b> {data.NAME1 || data.Name}</p>
      <p><b>Customer ID:</b> {data.KUNNR || data.CustomerId}</p>
      <p><b>Address:</b> {data.STRAS || data.Address}</p>
      <p><b>City:</b> {data.ORT01 || data.City}</p>
      <p><b>Email:</b> {data.SMTP_ADDR || data.Email}</p>
    </div>
  );
}
