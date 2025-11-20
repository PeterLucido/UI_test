import { useEffect, useMemo, useState } from "react";
import { fetchTransactions } from "./api/rewardsApi";
import { buildRewardsReport } from "./utils/rewards";
import RewardsTable from "./components/rewardsTable";
import TransactionsPanel from "./components/TransactionPanel";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    fetchTransactions()
      .then((data) => {
        if (!alive) return;
        setTransactions(data);
        setLoading(false);
      })
      .catch((err) => {
        if (!alive) return;
        setError(err.message || "Something went wrong");
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  const report = useMemo(
    () => buildRewardsReport(transactions),
    [transactions]
  );

  return (
    <div className="page">
      <header className="header">
        <h1>Rewards Program</h1>
        <p>
          2 pts per $ over 100, plus 1 pt per $ between 50–100 (per transaction).
        </p>
      </header>

      {loading && <div className="card">Loading transactions…</div>}
      {error && <div className="card error">Error: {error}</div>}

      {!loading && !error && (
        <>
          <RewardsTable months={report.months} rows={report.rows} />
          <TransactionsPanel transactions={transactions} />
        </>
      )}
    </div>
  );
}
