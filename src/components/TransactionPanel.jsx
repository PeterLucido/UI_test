import { useEffect, useRef, useState } from "react";
import { calcBreakdown } from "../utils/rewards";

export default function TransactionsPanel({ transactions }) {
  const [open, setOpen] = useState(true);
  const [height, setHeight] = useState(220);

  const draggingRef = useRef(false);
  const startYRef = useRef(0);
  const startHeightRef = useRef(height);

  useEffect(() => {
    function onMove(e) {
      if (!draggingRef.current) return;
      const dy = e.clientY - startYRef.current;
      const next = Math.max(120, Math.min(520, startHeightRef.current + dy));
      setHeight(next);
    }

    function onUp() {
      draggingRef.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  function onDragStart(e) {
    draggingRef.current = true;
    startYRef.current = e.clientY;
    startHeightRef.current = height;
    document.body.style.cursor = "ns-resize";
    document.body.style.userSelect = "none";
  }

  return (
    <div className="tx-card">
      <div className="tx-header">
        <h3>Transactions ({transactions.length})</h3>
        <button className="tx-toggle" onClick={() => setOpen(o => !o)}>
          {open ? "Hide" : "Show"}
        </button>
      </div>

      {open && (
        <>
          <div
            className="tx-drag-handle"
            title="Drag to resize"
            onMouseDown={onDragStart}
          />

          <div className="tx-scroll" style={{ height }}>
            <ul>
              {transactions.map((t) => {
                const b = calcBreakdown(t.amount);

                const overPart =
                  b.over100Dollars > 0 ? `2×$${b.over100Dollars}` : null;
                const midPart =
                  b.between50and100Dollars > 0 ? `1×$${b.between50and100Dollars}` : null;

                const formula = [overPart, midPart].filter(Boolean).join(" + ");
                const readableFormula = formula.length ? formula : "No rewards";

                return (
                  <li key={t.id} className="tx-row">
                    <span className="tx-name">{t.customerName}</span>

                    <span className="tx-mid">
                      ${t.amount} • {t.date}
                      <span className="tx-formula">
                        {" "}→ ({readableFormula}) = {b.totalPoints} pts
                      </span>
                    </span>

                    <span className="tx-pts">{b.totalPoints} pts</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
