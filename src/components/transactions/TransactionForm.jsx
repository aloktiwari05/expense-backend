import { useState } from 'react';

const defaultState = {
  amount: '',
  type: 'expense',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10),
  note: '',
};

export function TransactionForm({ onSubmit }) {
  const [form, setForm] = useState(defaultState);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      ...form,
      amount: Number(form.amount),
    };
    onSubmit(payload);
    setForm(defaultState);
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            name="amount"
            type="number"
            step="0.01"
            required
            value={form.amount}
            onChange={handleChange}
          />
        </div>
        <div className="form-field">
          <label htmlFor="type">Type</label>
          <select id="type" name="type" value={form.type} onChange={handleChange}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Food</option>
            <option>Rent</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Salary</option>
            <option>Investment</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            required
            value={form.date}
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="note">Note (optional)</label>
        <textarea
          id="note"
          name="note"
          value={form.note}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="primary-btn">
        Add transaction
      </button>
    </form>
  );
}

