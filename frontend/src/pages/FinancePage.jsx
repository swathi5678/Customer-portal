import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Spinner from '../components/Spinner';
import { fetchFinance, fetchInvoicePdf } from '../services/portalService';

const downloadBase64Pdf = (base64, filename) => {
  const bytes = atob(base64);
  const arrays = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i += 1) arrays[i] = bytes.charCodeAt(i);
  const blob = new Blob([arrays], { type: 'application/pdf' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
};

export default function FinancePage({ customerId }) {
  const [state, setState] = useState({ loading: true, data: { invoices: [], aging: [], memos: [] } });

  useEffect(() => {
    fetchFinance()
      .then((data) => setState({ loading: false, data }))
      .catch((error) => {
        toast.error(error.response?.data?.message || 'Finance load failed');
        setState((prev) => ({ ...prev, loading: false }));
      });
  }, []);

  const handleDownload = async (vbeln) => {
    try {
      const { pdfBase64 } = await fetchInvoicePdf({ kunnr: customerId, vbeln });
      downloadBase64Pdf(pdfBase64, `invoice-${vbeln}.pdf`);
      toast.success('Invoice downloaded');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invoice download failed');
    }
  };

  if (state.loading) return <Spinner />;

  return (
    <div className="space-y-6">
      <section className="card overflow-x-auto">
        <h3 className="mb-3 font-medium">Invoice Table</h3>
        <table className="w-full">
          <thead><tr className="border-b text-left text-xs uppercase text-slate-500"><th className="table-cell">Invoice No</th><th className="table-cell">Date</th><th className="table-cell">Amount</th><th className="table-cell">Currency</th><th className="table-cell">Download</th></tr></thead>
          <tbody>
            {state.data.invoices.map((i, idx) => (
              <tr key={`${i.VBELN}-${idx}`} className="border-b last:border-b-0">
                <td className="table-cell">{i.VBELN}</td><td className="table-cell">{i.FKDAT || i.DATE}</td><td className="table-cell">{i.NETWR || i.AMOUNT}</td><td className="table-cell">{i.WAERK || i.CURRENCY}</td>
                <td className="table-cell"><button className="rounded bg-brand px-3 py-1 text-white" onClick={() => handleDownload(i.VBELN)}>PDF</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h3 className="mb-3 font-medium">Aging Table</h3>
        {state.data.aging.map((a, idx) => <p key={idx} className="py-1 text-sm">{a.BUCKET || a.TYPE}: {a.AMOUNT}</p>)}
      </section>

      <section className="card">
        <h3 className="mb-3 font-medium">Credit / Debit Memo</h3>
        {state.data.memos.map((m, idx) => <p key={idx} className="py-1 text-sm">{m.TYPE || 'Memo'} - {m.AMOUNT}</p>)}
      </section>
    </div>
  );
}
