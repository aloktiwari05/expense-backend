export function SummaryCards({ income, expenses, balance }) {
  return (
    <section className="summary-grid">
      <article className="summary-card">
        <span className="summary-label">Total Balance</span>
        <span className="summary-value">₹{balance.toFixed(2)}</span>
        <span className="summary-sub">
          Income ₹{income.toFixed(2)} · Expenses ₹{expenses.toFixed(2)}
        </span>
      </article>
      <article className="summary-card">
        <span className="summary-label">Income</span>
        <span className="summary-value" style={{ color: '#4ade80' }}>
          +₹{income.toFixed(2)}
        </span>
        <span className="summary-sub">Money coming in</span>
      </article>
      <article className="summary-card">
        <span className="summary-label">Expenses</span>
        <span className="summary-value" style={{ color: '#f97373' }}>
          -₹{expenses.toFixed(2)}
        </span>
        <span className="summary-sub">Money going out</span>
      </article>
    </section>
  );
}

