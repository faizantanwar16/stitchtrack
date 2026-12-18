import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import StitchProgress from './StitchProgress';
import { formatDate, formatMoney, isOverdue, nextStatus } from '../utils/format';

export default function OrderCard({ order, index, onAdvance, onDelete }) {
  const overdue = isOverdue(order);
  const next = nextStatus(order.status);

  return (
    // --i feeds the CSS so each card fades in a little after the previous one
    <div className={`card ${overdue ? 'overdue' : ''}`} style={{ '--i': index }}>
      <div className="page-head">
        <h3>{order.customerName}</h3>
        <StatusBadge status={order.status} />
      </div>
      <StitchProgress status={order.status} />
      <p className="muted">{order.phone}</p>
      <p>{order.item} ({order.workType})</p>
      <p>
        Due: {formatDate(order.dueDate)}{' '}
        {overdue && <span className="tag-overdue">OVERDUE</span>}
      </p>
      <p>
        Total {formatMoney(order.totalAmount)} · Paid {formatMoney(order.advancePaid)} ·{' '}
        <strong>Balance {formatMoney(order.balance)}</strong>
      </p>
      {order.notes && <p className="muted">{order.notes}</p>}

      <div className="card-actions">
        {next && (
          <button className="btn btn-small" onClick={() => onAdvance(order)}>
            Mark {next}
          </button>
        )}
        <Link className="btn btn-ghost btn-small" to={`/orders/${order._id}/edit`}>Edit</Link>
        <button className="btn btn-danger btn-small" onClick={() => onDelete(order)}>Delete</button>
      </div>
    </div>
  );
}