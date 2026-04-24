export default function DeliveryPage({ rows = [] }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b text-left text-xs uppercase text-slate-500">
            <th className="table-cell">Delivery No</th><th className="table-cell">Date</th><th className="table-cell">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={`${row.VBELN}-${i}`} className="border-b last:border-b-0">
              <td className="table-cell">{row.VBELN}</td><td className="table-cell">{row.WADAT || row.DATE}</td><td className="table-cell">{row.STATUS || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
