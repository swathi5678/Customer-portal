import api from './api';

export const login = async (payload) => (await api.post('/login', payload)).data;
export const fetchProfile = async () => (await api.get('/profile')).data;
export const fetchDashboard = async () => (await api.get('/dashboard')).data;
export const fetchFinance = async () => (await api.get('/finance')).data;
export const fetchInvoicePdf = async (payload) => (await api.post('/invoice/pdf', payload)).data;
