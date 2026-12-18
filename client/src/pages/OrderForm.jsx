import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { errorMessage } from '../api/client';
import { toInputDate } from '../utils/format';

const emptyForm = {
  customerName: '',
  phone: '',
  item: '',
  workType: 'Alteration',
  dueDate: '',
  totalAmount: '',
  advancePaid: '0',
  notes: '',
};

export default function OrderForm() {
  const { id } = useParams(); // present on the edit page, missing on the new page
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  // When editing, load the existing order into the form
  useEffect(() => {
    if (!isEdit) return;
    let ignore = false;
    api
      .get(`/orders/${id}`)
      .then(({ data }) => {
        if (ignore) return;
        setForm({
          customerName: data.customerName,
          phone: data.phone,
          item: data.item,
          workType: data.workType,
          dueDate: toInputDate(data.dueDate),
          totalAmount: String(data.totalAmount),
          advancePaid: String(data.advancePaid),
          notes: data.notes || '',
        });
      })
      .catch((err) => {
        if (!ignore) setError(errorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const total = Number(form.totalAmount);
    const advance = Number(form.advancePaid);
    if (advance > total) {
      setError('Advance cannot be more than the total amount');
      return;
    }

    setSaving(true);
    try {
      const payload = { ...form, totalAmount: total, advancePaid: advance };
      if (isEdit) {
        await api.put(`/orders/${id}`, payload);
      } else {
        await api.post('/orders', payload);
      }
      navigate('/');
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="muted">Loading order...</p>;

  return (
    <div className="form-card">
      <h1>{isEdit ? 'Edit order' : 'New order'}</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          Customer name
          <input name="customerName" value={form.customerName} onChange={handleChange} required />
        </label>
        <label>
          Phone (10 digits)
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            pattern="\d{10}"
            title="Enter exactly 10 digits"
            required
          />
        </label>
        <label>
          Item
          <input name="item" value={form.item} onChange={handleChange} placeholder="e.g. Trousers" required />
        </label>
        <div className="row">
          <label>
            Work type
            <select name="workType" value={form.workType} onChange={handleChange}>
              <option>Alteration</option>
              <option>Stitching</option>
            </select>
          </label>
          <label>
            Due date
            <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} required />
          </label>
        </div>
        <div className="row">
          <label>
            Total amount (₹)
            <input type="number" min="0" name="totalAmount" value={form.totalAmount} onChange={handleChange} required />
          </label>
          <label>
            Advance paid (₹)
            <input type="number" min="0" name="advancePaid" value={form.advancePaid} onChange={handleChange} required />
          </label>
        </div>
        <label>
          Notes (optional)
          <textarea name="notes" rows="3" value={form.notes} onChange={handleChange} />
        </label>
        <div className="card-actions">
          <button className="btn" disabled={saving}>{saving ? 'Saving...' : 'Save order'}</button>
          <Link className="btn btn-ghost" to="/">Cancel</Link>
        </div>
      </form>
    </div>
  );
}