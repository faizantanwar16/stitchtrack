import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errorMessage } from '../api/client';
import OrderCard from '../components/OrderCard';
import StatsBar from '../components/StatsBar';
import { STATUSES } from '../utils/format';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]); // unfiltered list, used only for the summary cards
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0); // change this number to fetch the lists again

  // Summary numbers: fetch every order, whatever the search or filter says
  useEffect(() => {
    let ignore = false;
    api
      .get('/orders')
      .then(({ data }) => {
        if (!ignore) setAllOrders(data);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [reload]);

  // The visible list: fetch when the search, filter or reload counter changes.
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

  const filtering = Boolean(search.trim() || status);

  return (
    <div>
      <div className="page-head">
        <h1>Your Orders</h1>
        <Link className="btn" to="/orders/new">+ New order</Link>
      </div>

      <StatsBar orders={allOrders} />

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

      {/* Shimmering placeholders while the first load is in progress */}
      {loading && orders.length === 0 && (
        <div className="grid">
          {[1, 2, 3].map((n) => <div key={n} className="skeleton" />)}
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="empty">
          <span className="empty-icon">🧵</span>
          <h3>{filtering ? 'No orders match' : 'No orders yet'}</h3>
          <p className="muted">
            {filtering
              ? 'Try a different name, phone number or status.'
              : 'Add your first order and track it stitch by stitch.'}
          </p>
        </div>
      )}

      <div className="grid">
        {orders.map((order, i) => (
          <OrderCard key={order._id} order={order} index={i} onAdvance={handleAdvance} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}