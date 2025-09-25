import React from 'react';
import { getCatalog, upsertProduct, deleteProduct } from '../utils/catalog';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const [orders, setOrders] = React.useState([]);
  const [tab, setTab] = React.useState('orders');
  const [catalog, setCatalog] = React.useState([]);
  const [editing, setEditing] = React.useState(null);
  const { logout } = useAuth();

  React.useEffect(() => {
    const existing = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(existing);
    setCatalog(getCatalog());

    // Auto-logout only when page is being closed/refreshed, not when navigating away
    const handleBeforeUnload = () => {
      try { logout(); } catch {}
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      // Don't auto-logout on component unmount (navigation)
    };
  }, []);

  function refreshCatalog() {
    setCatalog(getCatalog());
  }

  function handleDelete(id) {
    deleteProduct(id);
    refreshCatalog();
  }

  function handleEdit(product) {
    setEditing(product);
  }

  function handleSaveEdit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const updated = {
      id: form.get('id'),
      name: form.get('name'),
      price: Number(form.get('price')),
      image: form.get('image'),
      description: form.get('description'),
      category: form.get('category'),
      colors: form.get('colors').split(',').map((s) => s.trim()).filter(Boolean),
      sizes: form.get('sizes').split(',').map((s) => s.trim()).filter(Boolean)
    };
    upsertProduct(updated);
    setEditing(null);
    refreshCatalog();
  }

  function handleAddNew() {
    const id = `custom-${Date.now()}`;
    setEditing({ id, name: '', price: 0, image: '', description: '', category: 'T-Shirts', colors: ['Black'], sizes: ['M'] });
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Dashboard</h1>
        <p>Manage orders and products (local only).</p>
      </header>

      <div className="choices" style={{ marginBottom: 12 }}>
        <button className={`choice ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>Orders</button>
        <button className={`choice ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>Products</button>
      </div>

      {tab === 'orders' ? (
        orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <div className="orders">
            {orders.map((o) => (
              <div key={o.id} className="order-item">
                <img src={o.image} alt={o.name} />
                <div className="order-info">
                  <h3>{o.name}</h3>
                  <p>
                    <strong>Color:</strong> {o.color} · <strong>Size:</strong> {o.size} ·{' '}
                    <strong>Qty:</strong> {o.quantity}
                  </p>
                  <p className="price">₹{o.price}</p>
                  <p className="muted">{new Date(o.createdAt).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="card" style={{ overflowX: 'auto' }}>
          {!editing ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <h3 style={{ margin: 0 }}>Products</h3>
                <button className="btn btn-primary" onClick={handleAddNew}>Add product</button>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                {catalog.map((p) => (
                  <div key={p.id} className="order-item" style={{ gridTemplateColumns: '80px 1fr auto', alignItems: 'center' }}>
                    <img src={p.image} alt={p.name} />
                    <div>
                      <strong>{p.name}</strong>
                      <div className="muted">{p.category} · ₹{p.price}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn" onClick={() => handleEdit(p)}>Edit</button>
                      <button className="btn" onClick={() => handleDelete(p.id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <form className="form" onSubmit={handleSaveEdit}>
              <label>ID</label>
              <input name="id" defaultValue={editing.id} readOnly />
              <label>Name</label>
              <input name="name" defaultValue={editing.name} required />
              <label>Price (₹)</label>
              <input name="price" type="number" min="0" defaultValue={editing.price} required />
              <label>Image URL</label>
              <input name="image" defaultValue={editing.image} required />
              <label>Description</label>
              <textarea name="description" rows="4" defaultValue={editing.description} />
              <label>Category</label>
              <input name="category" defaultValue={editing.category || 'T-Shirts'} />
              <label>Colors (comma-separated)</label>
              <input name="colors" defaultValue={(editing.colors || []).join(', ')} />
              <label>Sizes (comma-separated)</label>
              <input name="sizes" defaultValue={(editing.sizes || []).join(', ')} />
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn" type="button" onClick={() => setEditing(null)}>Cancel</button>
                <button className="btn btn-primary" type="submit">Save</button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}


