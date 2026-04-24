export default function SalesPage({ rows = [] }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b text-left text-xs uppercase text-slate-500">
            <th className="table-cell">Sales Order No</th><th className="table-cell">Date</th><th className="table-cell">Status</th><th className="table-cell">Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={`${row.VBELN}-${i}`} className="border-b last:border-b-0">
              <td className="table-cell">{row.VBELN}</td><td className="table-cell">{row.ERDAT || row.DATE}</td><td className="table-cell">{row.STATUS || '-'}</td><td className="table-cell">{row.NETWR || row.AMOUNT}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
