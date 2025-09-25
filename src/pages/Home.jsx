import React from 'react';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { getCatalog } from '../utils/catalog';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [category, setCategory] = React.useState('All');

  const products = React.useMemo(() => getCatalog(), []);
  const categories = React.useMemo(() => {
    const set = new Set(products.map((p) => p.category || 'Other'));
    return ['All', ...Array.from(set)];
  }, [products]);

  function handleBuy(product) {
    setSelectedProduct(product);
  }

  function handleCloseModal() {
    setSelectedProduct(null);
  }

  function handleConfirm({ color, size, quantity }) {
    const order = {
      id: `${selectedProduct.id}-${Date.now()}`,
      productId: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      color,
      size,
      quantity,
      image: selectedProduct.image,
      createdAt: new Date().toISOString()
    };

    const existing = JSON.parse(localStorage.getItem('orders') || '[]');
    existing.unshift(order);
    localStorage.setItem('orders', JSON.stringify(existing));

    const phone = '919023339696';
    const text = encodeURIComponent(
      `Hello! I want to buy:\n\n${order.name}\nColor: ${order.color}\nSize: ${order.size}\nQty: ${order.quantity}\nPrice: ₹${order.price}\nImage: ${order.image}`
    );
    const url = `https://wa.me/${phone}?text=${text}`;
    window.open(url, '_blank');
    setSelectedProduct(null);
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="hero-inner">
          <h1>Modern Menswear</h1>
          <p>Comfort-first essentials that elevate your everyday style.</p>
          <a className="btn btn-primary" href="#shop">Shop now</a>
        </div>
        <div className="hero-art" aria-hidden>
          <div className="blob a" />
          <div className="blob b" />
          <div className="blob c" />
        </div>
      </section>

      <div className="choices" style={{ marginTop: 8, marginBottom: 8 }}>
        {categories.map((c) => (
          <button key={c} className={`choice ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <section id="shop" className="grid">
        {products
          .filter((p) => category === 'All' || (p.category || 'Other') === category)
          .map((p) => (
          <ProductCard key={p.id} product={p} onBuy={handleBuy} />
        ))}
      </section>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={handleCloseModal}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
}


