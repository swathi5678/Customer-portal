import { useMemo, useState } from 'react';

export const useAuth = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [customerId, setCustomerId] = useState(localStorage.getItem('customerId'));

  const login = ({ token: authToken, customerId: id }) => {
    localStorage.setItem('token', authToken);
    localStorage.setItem('customerId', id);
    setToken(authToken);
    setCustomerId(id);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('customerId');
    setToken(null);
    setCustomerId(null);
  };

  return useMemo(() => ({ token, customerId, isAuthenticated: Boolean(token), login, logout }), [token, customerId]);
};
