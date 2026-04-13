import { useEffect, useState } from 'react';
import { Login } from './auth/Login';
import { Register } from './auth/Register';
import { TransactionForm } from './transactions/TransactionForm';
import { TransactionList } from './transactions/TransactionList';
import { SummaryCards } from './summary/SummaryCards';
import { Charts } from './summary/Charts';
import { ThemeToggle } from './layout/ThemeToggle';

const API_URL = 'http://localhost:5000/api';

export function Dashboard() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(
    localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null
  );
  const [view, setView] = useState('login'); // 'login' | 'register' | 'dashboard'
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'transactions' | 'analytics'
  const [summary, setSummary] = useState({
    income: 0,
    expenses: 0,
    balance: 0,
    transactions: [],
  });
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    type: '',
  });

  useEffect(() => {
    if (token) {
      fetchSummary();
      setView('dashboard');
    }
  }, [token]);

  async function fetchSummary() {
    try {
      const res = await fetch(`${API_URL}/transactions/summary`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to load summary');
      }
      setSummary(data);
    } catch (err) {
      console.error(err);
    }
  }

  function handleAuthSuccess({ token: newToken, user: newUser }) {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
    setView('dashboard');
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setView('login');
    setSummary({
      income: 0,
      expenses: 0,
      balance: 0,
      transactions: [],
    });
  }

  async function handleCreateTransaction(payload) {
    try {
      const res = await fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to create transaction');
      }
      await fetchSummary();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  async function handleUpdateTransaction(id, payload) {
    try {
      const res = await fetch(`${API_URL}/transactions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to update transaction');
      }
      await fetchSummary();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  async function handleDeleteTransaction(id) {
    try {
      const res = await fetch(`${API_URL}/transactions/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to delete transaction');
      }
      await fetchSummary();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  }

  const filteredTransactions = summary.transactions.filter((t) => {
    const d = new Date(t.date);
    if (filters.startDate && d < new Date(filters.startDate)) return false;
    if (filters.endDate && d > new Date(filters.endDate)) return false;
    if (filters.type && t.type !== filters.type) return false;
    return true;
  });

  if (!token && (view === 'login' || view === 'register')) {
    return (
      <div className="auth-layout">
        <div className="auth-card">
          <div className="auth-header">
            <h1>Expense Tracker</h1>
            <p>Track your income, expenses, and budgets beautifully.</p>
          </div>
          <div className="auth-toggle">
            <button
              type="button"
              className={view === 'login' ? 'auth-tab active' : 'auth-tab'}
              onClick={() => setView('login')}
            >
              Login
            </button>
            <button
              type="button"
              className={view === 'register' ? 'auth-tab active' : 'auth-tab'}
              onClick={() => setView('register')}
            >
              Register
            </button>
          </div>
          {view === 'login' ? (
            <Login onSuccess={handleAuthSuccess} />
          ) : (
            <Register onSuccess={handleAuthSuccess} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Expense Tracker</h2>
          <span className="sidebar-user">{user?.name}</span>
        </div>
        <nav className="sidebar-nav">
          <button
            type="button"
            className={activeTab === 'dashboard' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            type="button"
            className={activeTab === 'transactions' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActiveTab('transactions')}
          >
            Transactions
          </button>
          <button
            type="button"
            className={activeTab === 'analytics' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActiveTab('analytics')}
          >
            Analytics
          </button>
        </nav>
        <div className="sidebar-footer">
          <ThemeToggle />
          <button type="button" className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>
              {activeTab === 'dashboard' && 'Dashboard'}
              {activeTab === 'transactions' && 'Transactions'}
              {activeTab === 'analytics' && 'Analytics'}
            </h1>
            <p>
              {activeTab === 'dashboard' && 'Overview of your finances'}
              {activeTab === 'transactions' && 'Manage your income and expenses'}
              {activeTab === 'analytics' && 'Visual insights into your spending'}
            </p>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <>
            <SummaryCards
              income={summary.income}
              expenses={summary.expenses}
              balance={summary.balance}
            />

            <section className="dashboard-grid">
              <div className="dashboard-panel">
                <h2>Add Transaction</h2>
                <TransactionForm onSubmit={handleCreateTransaction} />
              </div>
              <div className="dashboard-panel">
                <h2>Spending Breakdown</h2>
                <Charts transactions={filteredTransactions} />
              </div>
            </section>

            <section className="dashboard-panel full-width">
              <div className="transactions-header">
                <div>
                  <h2>Recent Transactions</h2>
                  <p>View, filter, edit, or delete your history</p>
                </div>
                <div className="filters">
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, startDate: e.target.value }))
                    }
                  />
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, endDate: e.target.value }))
                    }
                  />
                  <select
                    value={filters.type}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, type: e.target.value }))
                    }
                  >
                    <option value="">All</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
              </div>
              <TransactionList
                transactions={filteredTransactions}
                onUpdate={handleUpdateTransaction}
                onDelete={handleDeleteTransaction}
              />
            </section>
          </>
        )}

        {activeTab === 'transactions' && (
          <>
            <section className="dashboard-grid">
              <div className="dashboard-panel">
                <h2>Add Transaction</h2>
                <TransactionForm onSubmit={handleCreateTransaction} />
              </div>
              <div className="dashboard-panel">
                <h2>Quick Stats</h2>
                <SummaryCards
                  income={summary.income}
                  expenses={summary.expenses}
                  balance={summary.balance}
                />
              </div>
            </section>

            <section className="dashboard-panel full-width">
              <div className="transactions-header">
                <div>
                  <h2>All Transactions</h2>
                  <p>View, filter, edit, or delete your history</p>
                </div>
                <div className="filters">
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, startDate: e.target.value }))
                    }
                  />
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, endDate: e.target.value }))
                    }
                  />
                  <select
                    value={filters.type}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, type: e.target.value }))
                    }
                  >
                    <option value="">All</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
              </div>
              <TransactionList
                transactions={filteredTransactions}
                onUpdate={handleUpdateTransaction}
                onDelete={handleDeleteTransaction}
              />
            </section>
          </>
        )}

        {activeTab === 'analytics' && (
          <>
            <SummaryCards
              income={summary.income}
              expenses={summary.expenses}
              balance={summary.balance}
            />

            <section className="dashboard-panel full-width">
              <h2>Spending Analytics</h2>
              <Charts transactions={filteredTransactions} />
            </section>

            <section className="dashboard-panel full-width">
              <div className="transactions-header">
                <div>
                  <h2>Filtered Transactions</h2>
                  <p>Use filters to analyze specific periods</p>
                </div>
                <div className="filters">
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, startDate: e.target.value }))
                    }
                  />
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, endDate: e.target.value }))
                    }
                  />
                  <select
                    value={filters.type}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, type: e.target.value }))
                    }
                  >
                    <option value="">All</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
              </div>
              <TransactionList
                transactions={filteredTransactions}
                onUpdate={handleUpdateTransaction}
                onDelete={handleDeleteTransaction}
              />
            </section>
          </>
        )}
      </main>
    </div>
  );
}

