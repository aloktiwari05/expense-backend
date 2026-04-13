export function Charts({ transactions }) {
  const totalsByType = transactions.reduce(
    (acc, t) => {
      if (t.type === 'income') acc.income += t.amount;
      if (t.type === 'expense') acc.expense += t.amount;
      return acc;
    },
    { income: 0, expense: 0 }
  );

  const totalsByCategory = transactions.reduce((acc, t) => {
    if (!acc[t.category]) acc[t.category] = 0;
    acc[t.category] += t.amount * (t.type === 'expense' ? 1 : -1);
    return acc;
  }, {});

  const maxAbs = Math.max(
    1,
    ...Object.values(totalsByCategory).map((v) => Math.abs(v))
  );

  return (
    <div className="chart-grid">
      <div className="chart-card">
        <h3>Income vs Expenses</h3>
        <div className="chart-wrapper">
          <div style={{ width: '100%' }}>
            <div className="summary-sub">Total income</div>
            <div
              style={{
                height: 10,
                borderRadius: 999,
                background: 'rgba(34,197,94,0.2)',
                overflow: 'hidden',
                marginBottom: 12,
                marginTop: 4,
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, (totalsByType.income / (totalsByType.income + totalsByType.expense || 1)) * 100)}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg,#22c55e,#4ade80)',
                }}
              />
            </div>
            <div className="summary-sub">Total expenses</div>
            <div
              style={{
                height: 10,
                borderRadius: 999,
                background: 'rgba(248,113,113,0.2)',
                overflow: 'hidden',
                marginTop: 4,
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, (totalsByType.expense / (totalsByType.income + totalsByType.expense || 1)) * 100)}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg,#f97373,#fb7185)',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="chart-card">
        <h3>By Category</h3>
        <div className="chart-wrapper" style={{ alignItems: 'stretch' }}>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {Object.entries(totalsByCategory).length === 0 && (
              <p className="summary-sub">No data yet. Add some transactions.</p>
            )}
            {Object.entries(totalsByCategory).map(([category, value]) => {
              const width = Math.max(4, (Math.abs(value) / maxAbs) * 100);
              const isNegative = value > 0; // expenses stored as positive
              return (
                <div key={category}>
                  <div className="summary-sub">{category}</div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 999,
                      background: 'rgba(15,23,42,1)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${width}%`,
                        height: '100%',
                        background: isNegative
                          ? 'linear-gradient(90deg,#f97373,#fb7185)'
                          : 'linear-gradient(90deg,#22c55e,#4ade80)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

