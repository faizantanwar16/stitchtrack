export const STATUSES = ['Received', 'In Progress', 'Ready', 'Delivered'];

// The status an order can move to next, or null if it is already Delivered
export const nextStatus = (status) => STATUSES[STATUSES.indexOf(status) + 1] || null;

export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const formatMoney = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

// yyyy-mm-dd, the format a date input needs
export const toInputDate = (d) => new Date(d).toISOString().slice(0, 10);

// Overdue = due date has passed and the order is not Ready or Delivered
export const isOverdue = (order) => {
  if (order.status === 'Ready' || order.status === 'Delivered') return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(order.dueDate) < today;
};