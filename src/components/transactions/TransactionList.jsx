import { useState } from 'react';

export function TransactionList({ transactions, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({});

  function startEdit(tx) {
    setEditingId(tx._id);
    setEditDraft({
      amount: tx.amount,
      type: tx.type,
      category: tx.category,
      date: tx.date?.slice(0, 10),
      note: tx.note || '',
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditDraft({});
  }

  function handleEditChange(e) {
    const { name, value } = e.target;
    setEditDraft((d) => ({ ...d, [name]: value }));
  }

  function submitEdit(id) {
    onUpdate(id, { ...editDraft, amount: Number(editDraft.amount) });
    cancelEdit();
  }

  if (!transactions?.length) {
    return <p className="summary-sub">No transactions yet. Add your first one above.</p>;
  }

  return (
    <table className="transactions-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Category</th>
          <th>Amount</th>
          <th>Note</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {transactions.map((tx) => {
          const isEditing = editingId === tx._id;
          const date = new Date(tx.date);
          const dateLabel = date.toLocaleDateString();

          if (isEditing) {
            return (
              <tr key={tx._id}>
                <td>
                  <input
                    type="date"
                    name="date"
                    value={editDraft.date}
                    onChange={handleEditChange}
                  />
                </td>
                <td>
                  <select name="type" value={editDraft.type} onChange={handleEditChange}>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </td>
                <td>
                  <input
                    type="text"
                    name="category"
                    value={editDraft.category}
                    onChange={handleEditChange}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    name="amount"
                    value={editDraft.amount}
                    onChange={handleEditChange}
                  />
                </td>
                <td>
                  <input
                    type="text"
                    name="note"
                    value={editDraft.note}
                    onChange={handleEditChange}
                  />
                </td>
                <td className="table-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => submitEdit(tx._id)}
                  >
                    Save
                  </button>
                  <button type="button" className="icon-btn" onClick={cancelEdit}>
                    Cancel
                  </button>
                </td>
              </tr>
            );
          }

          return (
            <tr key={tx._id}>
              <td>{dateLabel}</td>
              <td>
                <span className={`chip ${tx.type}`}>{tx.type}</span>
              </td>
              <td>
                <span className="chip chip-category">
                  {tx.category || 'Uncategorized'}
                </span>
              </td>
              <td>
                {tx.type === 'expense' ? '-' : '+'}₹{tx.amount.toFixed(2)}
              </td>
              <td>{tx.note || '-'}</td>
              <td className="table-actions">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => startEdit(tx)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onDelete(tx._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

