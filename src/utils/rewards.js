export function calcPoints(amount) {
  const over100 = Math.max(0, amount - 100) * 2;
  const between50and100 = Math.max(0, Math.min(amount, 100) - 50);
  return over100 + between50and100;
}

export function buildRewardsReport(transactions) {
  const monthsSet = new Set();
  const customersMap = new Map();

  transactions.forEach((t) => {
    const monthKey = t.date.slice(0, 7);
    monthsSet.add(monthKey);

    const points = calcPoints(t.amount);

    if (!customersMap.has(t.customerId)) {
      customersMap.set(t.customerId, {
        customerId: t.customerId,
        customerName: t.customerName,
        monthly: {},
        total: 0,
      });
    }

    const customer = customersMap.get(t.customerId);
    customer.monthly[monthKey] = (customer.monthly[monthKey] || 0) + points;
    customer.total += points;
  });

  const months = Array.from(monthsSet).sort();
  const rows = Array.from(customersMap.values()).sort((a, b) =>
    a.customerName.localeCompare(b.customerName)
  );

  return { months, rows };
}

export function formatMonthLabel(monthKey) {
  const [year, month] = monthKey.split("-");
  const d = new Date(Number(year), Number(month) - 1, 1);
  return d.toLocaleString("en-US", { month: "short", year: "numeric" });
}

export function calcBreakdown(amount) {
  const over100Dollars = Math.max(0, amount - 100);
  const between50and100Dollars = Math.max(0, Math.min(amount, 100) - 50);

  const over100Points = over100Dollars * 2;
  const betweenPoints = between50and100Dollars * 1;

  return {
    over100Dollars,
    between50and100Dollars,
    over100Points,
    betweenPoints,
    totalPoints: over100Points + betweenPoints,
  };
}
