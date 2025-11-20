import { formatMonthLabel } from "../utils/rewards";

export default function RewardsTable({ months, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Customer</th>
            {months.map((m) => (
              <th key={m}>{formatMonthLabel(m)}</th>
            ))}
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.customerId}>
              <td className="customer">{r.customerName}</td>

              {months.map((m) => (
                <td key={m} className="num">
                  {r.monthly[m] || 0}
                </td>
              ))}

              <td className="num total">{r.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
