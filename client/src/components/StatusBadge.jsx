const CLASSES = {
  Received: 'badge-received',
  'In Progress': 'badge-progress',
  Ready: 'badge-ready',
  Delivered: 'badge-delivered',
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${CLASSES[status]}`}>{status}</span>;
}