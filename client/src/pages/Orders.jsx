import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errorMessage } from '../api/client';
import OrderCard from '../components/OrderCard';
import { STATUSES } from '../utils/format';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0); // change this number to fetch the list again

  // Fetch whenever the search, filter or reload counter changes.
  // The 300 ms delay waits for the user to stop typing before calling the API.
  useEffect(() => {
    let ignore = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/orders', {
          params: { search: search.trim() || undefined, status: status || undefined },
        });
        if (!ignore) {
          setOrders(data);
          setError('');
        }
      } catch (err) {
        if (!ignore) setError(errorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    }, 300);
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [search, status, reload]);

  const handleAdvance = async (order) => {
    const next = STATUSES[STATUSES.indexOf(order.status) + 1];
    try {
      await api.patch(`/orders/${order._id}/status`, { status: next });
      setReload((n) => n + 1);
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const handleDelete = async (order) => {
    if (!window.confirm(`Delete the order for ${order.customerName}?`)) return;
    try {
      await api.delete(`/orders/${order._id}`);
      setReload((n) => n + 1);
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div>
      <div className="page-head">
        <h1>Orders</h1>
        <Link className="btn" to="/orders/new">+ New order</Link>
      </div>

      <div className="toolbar">
        <input
          placeholder="Search by name or phone"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading orders...</p>}
      {!loading && !error && orders.length === 0 && (
        <p className="muted">No orders found. Add your first order.</p>
      )}

      <div className="grid">
        {orders.map((order) => (
          <OrderCard key={order._id} order={order} onAdvance={handleAdvance} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}