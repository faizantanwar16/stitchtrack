import { useEffect, useState } from 'react';
import { formatMoney, isOverdue } from '../utils/format';

// Counts from 0 up to the target number, so the cards feel alive
function useCountUp(target, duration = 700) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

function Stat({ icon, label, value, money, tone }) {
  const shown = useCountUp(value);
  return (
    <div className={`stat ${tone || ''}`}>
      <span className="stat-icon">{icon}</span>
      <div>
        <div className="stat-value">{money ? formatMoney(shown) : shown}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

// Summary numbers calculated from the full (unfiltered) list of orders
export default function StatsBar({ orders }) {
  const active = orders.filter((o) => o.status !== 'Delivered').length;
  const ready = orders.filter((o) => o.status === 'Ready').length;
  const overdue = orders.filter(isOverdue).length;
  const balance = orders.reduce((sum, o) => sum + o.balance, 0);

  return (
    <div className="stats">
      <Stat icon="🧵" label="Active orders" value={active} />
      <Stat icon="👔" label="Ready for pickup" value={ready} />
      <Stat icon="⏰" label="Overdue" value={overdue} tone={overdue > 0 ? 'danger' : ''} />
      <Stat icon="💰" label="Balance to collect" value={balance} money />
    </div>
  );
}